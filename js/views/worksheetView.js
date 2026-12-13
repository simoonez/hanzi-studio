/* ==========================================================================
   View 7: Printable Calligraphy Worksheet Generator (Tian Zi Ge / Mi Zi Ge PDF)
   ========================================================================== */

import { HANZI_DB, findEntry, getDisplayChar, extractUniqueHanzi } from '../data/dictionary.js';
import { loadCharStrokeData, buildGridSvg, buildStrokeStepSvg, buildFullCharSvg } from '../core/strokeLoader.js';

export function renderWorksheetView(container, app) {
  const { t, state } = app;
  const { lang, script } = state.settings;

  let charsText = app.worksheetChars || '永爱学好中国茶水';
  let gridStyle = 'mi';
  let boxesPerRow = 8;
  let traceCount = 3;
  let showStrokes = true;
  let showPinyin = true;
  let strokeMap = new Map();

  async function renderPreview() {
    const previewEl = container.querySelector('#ws-preview-sheet');
    if (!previewEl) return;
    const chars = extractUniqueHanzi(charsText).slice(0, 24);
    app.worksheetChars = chars.join('');

    previewEl.innerHTML = `<div style="padding:20px; text-align:center; color:#666;">${t('common.loading')}</div>`;

    // Preload vector stroke data for crisp SVG printing
    await Promise.all(
      chars.map(async (ch) => {
        if (!strokeMap.has(ch)) {
          try {
            const data = await loadCharStrokeData(ch);
            strokeMap.set(ch, data);
          } catch {
            strokeMap.set(ch, null);
          }
        }
      })
    );

    const gridColor = 'rgba(200, 62, 55, 0.30)';
    const rowsHtml = chars
      .map((ch) => {
        const entry = findEntry(ch);
        const sData = strokeMap.get(ch);
        const meaning = entry ? (lang === 'pt' ? entry.pt : entry.en) : '';

        const stepStrip =
          showStrokes && sData
            ? `
              <div style="display:flex; flex-wrap:wrap; gap:4px; margin-bottom:7px;">
                ${sData.strokes
                  .map(
                    (_, i) => `
                      <div style="border:1px solid #E6DDD0; border-radius:4px; padding:2px; background:#FFFDF9;">
                        ${buildStrokeStepSvg(sData, i, {
                          size: 28,
                          inkColor: '#1C1917',
                          highlightColor: '#C83E37',
                          ghostColor: '#E6DDD0'
                        })}
                      </div>
                    `
                  )
                  .join('')}
              </div>
            `
            : '';

        const boxesHtml = Array.from({ length: boxesPerRow }, (_, i) => {
          let inner = '';
          if (i === 0) {
            // Model box (full solid dark character)
            inner = sData
              ? buildFullCharSvg(sData, { size: 58, inkColor: '#1C1917', opacity: 0.95 })
              : `<span class="hanzi-font" style="font-size:42px; color:#1C1917; position:relative; z-index:2;">${ch}</span>`;
          } else if (i <= traceCount) {
            // Traceable ghost guide boxes
            inner = sData
              ? buildFullCharSvg(sData, { size: 58, inkColor: '#9E958C', opacity: 0.28 })
              : `<span class="hanzi-font" style="font-size:42px; color:#1C1917; opacity:0.22; position:relative; z-index:2;">${ch}</span>`;
          }
          return `
            <div class="ws-box">
              ${buildGridSvg(gridStyle, gridColor)}
              <div style="position:relative; z-index:2; display:grid; place-items:center; width:100%; height:100%;">${inner}</div>
            </div>
          `;
        }).join('');

        return `
          <div class="ws-row">
            ${
              showPinyin
                ? `
                  <div class="ws-row-meta">
                    <div>
                      <strong class="hanzi-font" style="font-size:18px; margin-right:6px;">${ch}</strong>
                      <strong style="color:#C83E37;">${entry ? entry.p : ''}</strong>
                      <span style="color:#57534E; margin-left:8px;">${meaning}</span>
                    </div>
                    <div style="color:#8B857D; font-size:12px;">
                      ${sData ? `${sData.strokes.length} ${t('common.strokes')}` : ''}
                      ${entry ? ` · ${t('common.radical')}: ${entry.rad}` : ''}
                    </div>
                  </div>
                `
                : ''
            }
            ${stepStrip}
            <div class="ws-boxes" style="grid-template-columns: repeat(${boxesPerRow}, 1fr);">
              ${boxesHtml}
            </div>
          </div>
        `;
      })
      .join('');

    previewEl.innerHTML = `
      <div style="display:flex; justify-content:space-between; align-items:baseline; border-bottom:2px solid #C83E37; padding-bottom:8px; margin-bottom:16px;">
        <div>
          <strong style="font-size:18px;">墨韵 Hanzi Studio</strong>
          <span style="font-size:12.5px; color:#57534E; margin-left:8px;">${t('worksheet.previewTitle')}</span>
        </div>
        <div style="font-size:12px; color:#8B857D;">${new Date().toLocaleDateString()}</div>
      </div>
      ${rowsHtml || `<div style="padding:24px; text-align:center; color:#888;">${t('library.emptyDeck')}</div>`}
    `;
  }

  container.innerHTML = `
    <div class="view-max">
      <div class="section-header no-print">
        <div>
          <h1 class="section-title">${t('worksheet.title')}</h1>
          <p class="section-subtitle">${t('worksheet.subtitle')}</p>
        </div>
        <button class="btn btn-primary" id="ws-print-btn">🖨️ ${t('worksheet.printPdf')}</button>
      </div>

      <!-- Controls (hidden on print) -->
      <div class="card card-compact no-print" style="margin-bottom:16px; display:flex; flex-direction:column; gap:12px;">
        <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(220px, 1fr)); gap:10px;">
          <div>
            <label style="display:block; font-size:12px; font-weight:700; color:var(--text-secondary); margin-bottom:4px;">${t('worksheet.charsInput')}</label>
            <input type="text" id="ws-chars-input" class="input" value="${charsText}" />
          </div>
          <div>
            <label style="display:block; font-size:12px; font-weight:700; color:var(--text-secondary); margin-bottom:4px;">${t('worksheet.loadFrom')}</label>
            <select id="ws-preset" class="select">
              <option value="">—</option>
              <option value="hsk1">HSK 1 (12)</option>
              <option value="hsk2">HSK 2 (12)</option>
              <option value="hsk3">HSK 3 (12)</option>
              <option value="numbers">${lang === 'pt' ? 'Números 1–10' : 'Numbers 1–10'}</option>
              <option value="fav">★ ${t('library.favorites')}</option>
            </select>
          </div>
          <div>
            <label style="display:block; font-size:12px; font-weight:700; color:var(--text-secondary); margin-bottom:4px;">${t('worksheet.gridStyle')}</label>
            <select id="ws-grid-sel" class="select">
              <option value="mi" selected>米字格 (Mi Zi Ge)</option>
              <option value="tian">田字格 (Tian Zi Ge)</option>
              <option value="jiu">九宫格 (Jiu Gong Ge)</option>
            </select>
          </div>
        </div>

        <div style="display:flex; flex-wrap:wrap; gap:16px; align-items:center;">
          <label style="font-size:13px; font-weight:600;">
            ${t('worksheet.boxesPerRow')}:
            <select id="ws-cols" class="select" style="width:auto; display:inline-block; margin-left:6px; padding:5px 8px;">
              <option value="6">6</option>
              <option value="8" selected>8</option>
              <option value="10">10</option>
            </select>
          </label>
          <label style="font-size:13px; font-weight:600;">
            ${t('worksheet.traceCount')}:
            <select id="ws-trace" class="select" style="width:auto; display:inline-block; margin-left:6px; padding:5px 8px;">
              <option value="1">1</option>
              <option value="2">2</option>
              <option value="3" selected>3</option>
              <option value="5">5</option>
            </select>
          </label>
          <label style="display:inline-flex; align-items:center; gap:6px; font-size:13px; font-weight:600; cursor:pointer;">
            <input type="checkbox" id="ws-strokes" checked /> ${t('worksheet.showStrokes')}
          </label>
          <label style="display:inline-flex; align-items:center; gap:6px; font-size:13px; font-weight:600; cursor:pointer;">
            <input type="checkbox" id="ws-pinyin" checked /> ${t('worksheet.showPinyin')}
          </label>
        </div>

        <div style="font-size:12.5px; color:var(--text-secondary); background:var(--bg-subtle); padding:8px 12px; border-radius:8px;">
          💡 ${t('worksheet.ipadPdfTip')}
        </div>
      </div>

      <!-- Printable Sheet Preview -->
      <div class="worksheet-sheet" id="ws-preview-sheet"></div>
    </div>
  `;

  // Wire controls
  let timer = null;
  container.querySelector('#ws-chars-input').addEventListener('input', (e) => {
    charsText = e.target.value;
    clearTimeout(timer);
    timer = setTimeout(renderPreview, 250);
  });

  container.querySelector('#ws-preset').addEventListener('change', (e) => {
    const v = e.target.value;
    if (!v) return;
    if (v === 'hsk1') charsText = HANZI_DB.filter((x) => x.hsk === 1).slice(0, 12).map((x) => getDisplayChar(x, script)).join('');
    if (v === 'hsk2') charsText = HANZI_DB.filter((x) => x.hsk === 2).slice(0, 12).map((x) => getDisplayChar(x, script)).join('');
    if (v === 'hsk3') charsText = HANZI_DB.filter((x) => x.hsk === 3).slice(0, 12).map((x) => getDisplayChar(x, script)).join('');
    if (v === 'numbers') charsText = '一二三四五六七八九十';
    if (v === 'fav') charsText = state.favorites.join('') || '永爱学茶';
    container.querySelector('#ws-chars-input').value = charsText;
    renderPreview();
  });

  container.querySelector('#ws-grid-sel').addEventListener('change', (e) => {
    gridStyle = e.target.value;
    renderPreview();
  });
  container.querySelector('#ws-cols').addEventListener('change', (e) => {
    boxesPerRow = Number(e.target.value);
    renderPreview();
  });
  container.querySelector('#ws-trace').addEventListener('change', (e) => {
    traceCount = Number(e.target.value);
    renderPreview();
  });
  container.querySelector('#ws-strokes').addEventListener('change', (e) => {
    showStrokes = e.target.checked;
    renderPreview();
  });
  container.querySelector('#ws-pinyin').addEventListener('change', (e) => {
    showPinyin = e.target.checked;
    renderPreview();
  });
  container.querySelector('#ws-print-btn').addEventListener('click', () => {
    window.print();
  });

  renderPreview();
}
