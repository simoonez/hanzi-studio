/* ==========================================================================
   Persistent Storage, SM-2 Spaced Repetition Engine, Streaks & Backups
   ========================================================================== */

const STORAGE_KEY = 'hanzi_studio_state_v1';

export function todayKey() {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function defaultState() {
  return {
    settings: {
      lang: 'pt',              // 'pt' | 'en'
      script: 'simplified',    // 'simplified' | 'traditional'
      theme: 'light',          // 'light' | 'dark'
      toneColors: true,
      dailyGoal: 10,
      speechRate: 0.9,
      gridType: 'mi',          // 'tian' | 'mi' | 'jiu' | 'none'
      highlightRadical: true
    },
    favorites: ['爱', '学', '永', '茶'],
    customDecks: [
      {
        id: 'starter-fav',
        name: 'Primeiros Traços / Starter',
        chars: ['你', '好', '我', '爱', '中', '国', '学', '习']
      }
    ],
    // mastery[char] = { practiced: number, perfect: number, lastSeen: ts, status: 'learning'|'mastered' }
    mastery: {},
    // srs[char] = { reps, interval, ease, due: timestamp, lapses }
    srs: {
      '你': { reps: 0, interval: 0, ease: 2.5, due: Date.now(), lapses: 0 },
      '好': { reps: 0, interval: 0, ease: 2.5, due: Date.now(), lapses: 0 },
      '我': { reps: 0, interval: 0, ease: 2.5, due: Date.now(), lapses: 0 },
      '爱': { reps: 0, interval: 0, ease: 2.5, due: Date.now(), lapses: 0 },
      '学': { reps: 0, interval: 0, ease: 2.5, due: Date.now(), lapses: 0 },
      '水': { reps: 0, interval: 0, ease: 2.5, due: Date.now(), lapses: 0 }
    },
    // activity[YYYY-MM-DD] = count of completed writings / reviews
    activity: {},
    xp: 0,
    recentChars: ['永', '爱', '学', '好', '中', '茶']
  };
}

let state = loadState();

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultState();
    const parsed = JSON.parse(raw);
    const base = defaultState();
    return {
      ...base,
      ...parsed,
      settings: { ...base.settings, ...(parsed.settings || {}) }
    };
  } catch {
    return defaultState();
  }
}

export function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (err) {
    console.warn('Storage save failed:', err);
  }
}

export function getState() {
  return state;
}

export function updateSettings(patch) {
  state.settings = { ...state.settings, ...patch };
  saveState();
}

export function toggleFavorite(char) {
  const idx = state.favorites.indexOf(char);
  if (idx >= 0) {
    state.favorites.splice(idx, 1);
    saveState();
    return false;
  }
  state.favorites.unshift(char);
  saveState();
  return true;
}

export function isFavorite(char) {
  return state.favorites.includes(char);
}

export function pushRecentChar(char) {
  state.recentChars = [char, ...state.recentChars.filter((c) => c !== char)].slice(0, 16);
  saveState();
}

export function recordPractice(char, { mistakes = 0, xpGain = 15 } = {}) {
  const key = todayKey();
  state.activity[key] = (state.activity[key] || 0) + 1;
  state.xp = (state.xp || 0) + xpGain;

  const cur = state.mastery[char] || { practiced: 0, perfect: 0, lastSeen: 0, status: 'learning' };
  cur.practiced += 1;
  if (mistakes === 0) cur.perfect += 1;
  cur.lastSeen = Date.now();
  if (cur.perfect >= 2 || cur.practiced >= 4) {
    cur.status = 'mastered';
  } else {
    cur.status = 'learning';
  }
  state.mastery[char] = cur;
  saveState();
}

export function getCharStatus(char) {
  return state.mastery[char]?.status || 'unseen';
}

export function getTodayCount() {
  return state.activity[todayKey()] || 0;
}

export function getStreak() {
  let streak = 0;
  const d = new Date();
  // If nothing done today yet, allow streak from yesterday
  if (!state.activity[todayKey()]) {
    d.setDate(d.getDate() - 1);
  }
  while (true) {
    const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    if (state.activity[key] > 0) {
      streak++;
      d.setDate(d.getDate() - 1);
    } else {
      break;
    }
  }
  return streak;
}

export function getLast28DaysActivity() {
  const out = [];
  const d = new Date();
  d.setDate(d.getDate() - 27);
  for (let i = 0; i < 28; i++) {
    const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    out.push({ date: key, count: state.activity[key] || 0 });
    d.setDate(d.getDate() + 1);
  }
  return out;
}

export function getMasteredCount() {
  return Object.values(state.mastery).filter((m) => m.status === 'mastered').length;
}

// ── Custom Decks ──────────────────────────────────────────────────────────
export function createCustomDeck(name, chars) {
  const deck = {
    id: 'deck-' + Date.now().toString(36),
    name: name.trim(),
    chars: [...new Set(chars)]
  };
  state.customDecks.unshift(deck);
  saveState();
  return deck;
}

export function deleteCustomDeck(id) {
  state.customDecks = state.customDecks.filter((d) => d.id !== id);
  saveState();
}

export function addCharToDeck(deckId, char) {
  const deck = state.customDecks.find((d) => d.id === deckId);
  if (!deck) return false;
  if (!deck.chars.includes(char)) {
    deck.chars.push(char);
    saveState();
    return true;
  }
  return false;
}

// ── SM-2 Spaced Repetition System ─────────────────────────────────────────
export function addCharsToSrs(chars) {
  let added = 0;
  for (const ch of chars) {
    if (!state.srs[ch]) {
      state.srs[ch] = { reps: 0, interval: 0, ease: 2.5, due: Date.now(), lapses: 0 };
      added++;
    }
  }
  if (added > 0) saveState();
  return added;
}

export function getDueSrsChars() {
  const now = Date.now();
  return Object.entries(state.srs)
    .filter(([, card]) => card.due <= now)
    .sort((a, b) => a[1].due - b[1].due)
    .map(([ch]) => ch);
}

export function previewSrsIntervals(char, lang = 'pt') {
  const card = state.srs[char] || { reps: 0, interval: 0, ease: 2.5, lapses: 0 };
  const fmtDays = (d) => {
    if (d < 1) return lang === 'pt' ? '10 min' : '10m';
    if (d === 1) return lang === 'pt' ? '1 dia' : '1d';
    return lang === 'pt' ? `${d} dias` : `${d}d`;
  };
  return {
    1: fmtDays(0),
    2: fmtDays(computeNext(card, 2).interval),
    3: fmtDays(computeNext(card, 3).interval),
    4: fmtDays(computeNext(card, 4).interval)
  };
}

function computeNext(card, quality) {
  // quality: 1 = Again, 2 = Hard, 3 = Good, 4 = Easy
  let { reps, interval, ease, lapses } = card;
  if (quality === 1) {
    reps = 0;
    interval = 0;
    lapses = (lapses || 0) + 1;
    ease = Math.max(1.3, ease - 0.2);
  } else {
    if (reps === 0) {
      interval = quality === 2 ? 1 : quality === 3 ? 1 : 4;
    } else if (reps === 1) {
      interval = quality === 2 ? 2 : quality === 3 ? 6 : 8;
    } else {
      const mult = quality === 2 ? 1.2 : quality === 3 ? ease : ease * 1.3;
      interval = Math.max(1, Math.round(interval * mult));
    }
    reps += 1;
    if (quality === 2) ease = Math.max(1.3, ease - 0.15);
    if (quality === 4) ease = ease + 0.15;
  }
  const due =
    interval === 0
      ? Date.now() + 10 * 60 * 1000
      : Date.now() + interval * 24 * 60 * 60 * 1000;

  return { reps, interval, ease, due, lapses };
}

export function reviewSrsCard(char, quality) {
  const cur = state.srs[char] || { reps: 0, interval: 0, ease: 2.5, due: Date.now(), lapses: 0 };
  state.srs[char] = computeNext(cur, quality);
  recordPractice(char, { mistakes: quality === 1 ? 2 : 0, xpGain: quality >= 3 ? 12 : 5 });
  saveState();
}

// ── Backup Export / Import / Reset ────────────────────────────────────────
export function exportBackupJson() {
  return JSON.stringify(state, null, 2);
}

export function importBackupJson(jsonText) {
  const parsed = JSON.parse(jsonText);
  if (!parsed || typeof parsed !== 'object' || !parsed.settings) {
    throw new Error('Invalid backup format');
  }
  const base = defaultState();
  state = {
    ...base,
    ...parsed,
    settings: { ...base.settings, ...parsed.settings }
  };
  saveState();
}

export function resetAllProgress() {
  const keepSettings = { ...state.settings };
  state = defaultState();
  state.settings = keepSettings;
  saveState();
}
