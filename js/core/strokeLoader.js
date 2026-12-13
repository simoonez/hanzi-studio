/* ==========================================================================
   Smart Hanzi Stroke Data Loader + IndexedDB Offline Cache + SVG Builders
   ========================================================================== */

const IDB_NAME = 'hanzi-studio-strokes-db';
const IDB_STORE = 'chars';
const memCache = new Map();
let dbPromise = null;

function openDb() {
  if (dbPromise) return dbPromise;
  dbPromise = new Promise((resolve) => {
    if (!('indexedDB' in window)) return resolve(null);
    const req = indexedDB.open(IDB_NAME, 1);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(IDB_STORE)) {
        db.createObjectStore(IDB_STORE);
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => resolve(null);
  });
  return dbPromise;
}

async function idbGet(char) {
  const db = await openDb();
  if (!db) return null;
  return new Promise((resolve) => {
    const tx = db.transaction(IDB_STORE, 'readonly');
    const req = tx.objectStore(IDB_STORE).get(char);
    req.onsuccess = () => resolve(req.result || null);
    req.onerror = () => resolve(null);
  });
}

async function idbPut(char, data) {
  const db = await openDb();
  if (!db) return;
  return new Promise((resolve) => {
    const tx = db.transaction(IDB_STORE, 'readwrite');
    tx.objectStore(IDB_STORE).put(data, char);
    tx.oncomplete = () => resolve();
    tx.onerror = () => resolve();
  });
}

export async function getCachedStrokeCount() {
  const db = await openDb();
  if (!db) return memCache.size;
  return new Promise((resolve) => {
    const tx = db.transaction(IDB_STORE, 'readonly');
    const req = tx.objectStore(IDB_STORE).count();
    req.onsuccess = () => resolve(req.result || 0);
    req.onerror = () => resolve(memCache.size);
  });
}

const DATA_SOURCES = [
  (ch) => `https://cdn.jsdelivr.net/npm/hanzi-writer-data@2.0.1/${encodeURIComponent(ch)}.json`,
  (ch) => `https://unpkg.com/hanzi-writer-data@2.0.1/${encodeURIComponent(ch)}.json`
];

export async function loadCharStrokeData(char) {
  if (!char) throw new Error('Empty char');
  if (memCache.has(char)) return memCache.get(char);

  const cached = await idbGet(char);
  if (cached && Array.isArray(cached.strokes)) {
    memCache.set(char, cached);
    return cached;
  }

  let lastErr = null;
  for (const makeUrl of DATA_SOURCES) {
    try {
      const res = await fetch(makeUrl(char));
      if (!res.ok) continue;
      const json = await res.json();
      if (json && Array.isArray(json.strokes)) {
        memCache.set(char, json);
        idbPut(char, json);
        return json;
      }
    } catch (err) {
      lastErr = err;
    }
  }
  throw lastErr || new Error(`Stroke data not found for ${char}`);
}

// Adapter for HanziWriter.create({ charDataLoader })
export function hanziWriterDataLoader(char, onComplete, onError) {
  loadCharStrokeData(char)
    .then((data) => onComplete(data))
    .catch((err) => {
      if (onError) onError(err);
    });
}

export async function prefetchOfflinePack(chars, onProgress) {
  const unique = [...new Set(chars)];
  let done = 0;
  let success = 0;
  const BATCH = 6;
  for (let i = 0; i < unique.length; i += BATCH) {
    const slice = unique.slice(i, i + BATCH);
    await Promise.all(
      slice.map(async (ch) => {
        try {
          await loadCharStrokeData(ch);
          success++;
        } catch {
          // ignore individual failure
        } finally {
          done++;
          if (onProgress) onProgress(done, unique.length, success);
        }
      })
    );
  }
  return success;
}

// ── Calligraphy Grid SVG Builder ──────────────────────────────────────────
export function buildGridSvg(type = 'mi', strokeColor = 'var(--grid-inner)') {
  if (type === 'none') return '';
  let lines = '';
  if (type === 'tian' || type === 'mi') {
    lines += `
      <line x1="50" y1="0" x2="50" y2="100" stroke="${strokeColor}" stroke-width="0.6" stroke-dasharray="2.5 2.5"/>
      <line x1="0" y1="50" x2="100" y2="50" stroke="${strokeColor}" stroke-width="0.6" stroke-dasharray="2.5 2.5"/>
    `;
  }
  if (type === 'mi') {
    lines += `
      <line x1="0" y1="0" x2="100" y2="100" stroke="${strokeColor}" stroke-width="0.5" stroke-dasharray="2.5 2.5"/>
      <line x1="100" y1="0" x2="0" y2="100" stroke="${strokeColor}" stroke-width="0.5" stroke-dasharray="2.5 2.5"/>
    `;
  }
  if (type === 'jiu') {
    lines += `
      <line x1="33.33" y1="0" x2="33.33" y2="100" stroke="${strokeColor}" stroke-width="0.55" stroke-dasharray="2 2"/>
      <line x1="66.66" y1="0" x2="66.66" y2="100" stroke="${strokeColor}" stroke-width="0.55" stroke-dasharray="2 2"/>
      <line x1="0" y1="33.33" x2="100" y2="33.33" stroke="${strokeColor}" stroke-width="0.55" stroke-dasharray="2 2"/>
      <line x1="0" y1="66.66" x2="100" y2="66.66" stroke="${strokeColor}" stroke-width="0.55" stroke-dasharray="2 2"/>
    `;
  }
  return `<svg class="canvas-grid-svg" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">${lines}</svg>`;
}

// ── Progressive Step-by-Step Stroke Order SVG Frame ───────────────────────
// Make Me a Hanzi coordinate system: x in [0,1024], y in [-124, 900] (Y-up)
// Transform translate(0, 900) scale(1, -1) maps into standard SVG [0..1024]
export function buildStrokeStepSvg(strokeData, stepIndex, {
  size = 52,
  inkColor = 'var(--stroke-ink)',
  highlightColor = 'var(--accent)',
  ghostColor = 'var(--stroke-outline)'
} = {}) {
  if (!strokeData || !Array.isArray(strokeData.strokes)) return '';
  const paths = strokeData.strokes.map((d, i) => {
    let fill = ghostColor;
    if (i < stepIndex) fill = inkColor;
    else if (i === stepIndex) fill = highlightColor;
    return `<path d="${d}" fill="${fill}"/>`;
  }).join('');

  return `
    <svg width="${size}" height="${size}" viewBox="-60 -60 1144 1144" aria-hidden="true">
      <g transform="translate(0, 900) scale(1, -1)">${paths}</g>
    </svg>
  `;
}

export function buildFullCharSvg(strokeData, {
  size = 52,
  inkColor = '#1C1917',
  opacity = 1
} = {}) {
  if (!strokeData || !Array.isArray(strokeData.strokes)) return '';
  const paths = strokeData.strokes
    .map((d) => `<path d="${d}" fill="${inkColor}" fill-opacity="${opacity}"/>`)
    .join('');
  return `
    <svg width="${size}" height="${size}" viewBox="-60 -60 1144 1144" aria-hidden="true">
      <g transform="translate(0, 900) scale(1, -1)">${paths}</g>
    </svg>
  `;
}
