/* ==========================================================================
   View 5: Kangxi Radicals Explorer, 8 Basic Strokes (永), & 7 Golden Rules
   ========================================================================== */

import { CORE_RADICALS, BASIC_STROKES, STROKE_ORDER_RULES } from '../data/radicals.js';
import { hanziWriterDataLoader, buildGridSvg } from '../core/strokeLoader.js';

export function renderRadicalsView(container, app) {
  const { t, state } = app;
  const { lang } = state.settings;
  let activeTab = app.radTab || 'radicals'; // 'radicals' | 'strokes' | 'rules'

  function render() {
    app.radTab = activeTab;
    container.innerHTML = `
      <div class="view-max">
        <div class="section-header">
          <div>
            <h1 class="section-title">${t('radicals.title')}</h1>
            <p class="section-subtitle">${t('radicals.subtitle')}</p>
          </div>
          <div class="segmented">
            <button class="seg-btn ${activeTab === 'radicals' ? 'active' : ''}" data-rtab="radicals">🧩 ${t('radicals.tabRadicals')}</button>
            <button class="seg-btn ${activeTab === 'strokes' ? 'active' : ''}" data-rtab="strokes">🖌️ ${t('radicals.tabStrokes')}</button>
            <button class="seg-btn ${activeTab === 'rules' ? 'active' : ''}" data-rtab="rules">📏 ${t('radicals.tabRules')}</button>
          </div>
        </div>

        <div id="radicals-body"></div>
      </div>
    `;

    container.querySelectorAll('[data-rtab]').forEach((b) => {
      b.addEventListener('click', () => {
        activeTab = b.dataset.rtab;
        render();
      });
    });

    const body = container.querySelector('#radicals-body');

    if (activeTab === 'radicals') {
      body.innerHTML = `
        <div style="display:grid; grid-template-columns:repeat(auto-fill, minmax(220px, 1fr)); gap:12px;">
          ${CORE_RADICALS.map(
            (r) => `
              <div class="card card-compact" style="display:flex; flex-direction:column; gap:8px;">
                <div style="display:flex; align-items:center; justify-content:space-between;">
                  <div style="display:flex; align-items:baseline; gap:8px;">
                    <span class="hanzi-font" style="font-size:38px; line-height:1; color:var(--accent);">${r.rad}</span>
                    ${r.variant ? `<span class="badge">${r.variant}</span>` : ''}
                  </div>
                  <span class="badge">${r.strokes} ${t('common.strokes')}</span>
                </div>
                <div>
                  <strong>${r.pinyin}</strong> — <span style="color:var(--text-secondary);">${lang === 'pt' ? r.pt : r.en}</span>
                </div>
                <div style="display:flex; flex-wrap:wrap; gap:6px; margin-top:auto; padding-top:4px;">
                  ${r.examples
                    .map((ex) => `<button class="queue-pill" style="min-width:36px; height:36px; font-size:19px;" data-open-ex="${ex}">${ex}</button>`)
                    .join('')}
                </div>
              </div>
            `
          ).join('')}
        </div>
      `;

      body.querySelectorAll('[data-open-ex]').forEach((b) => {
        b.addEventListener('click', () => app.openStudioChar(b.dataset.openEx));
      });
      return;
    }

    if (activeTab === 'strokes') {
      body.innerHTML = `
        <div style="display:grid; grid-template-columns:repeat(auto-fill, minmax(260px, 1fr)); gap:14px;">
          ${BASIC_STROKES.map(
            (s) => `
              <div class="card card-compact" style="display:flex; gap:14px; align-items:center;">
                <div style="width:74px; height:74px; flex-shrink:0; border-radius:12px; background:var(--bg-canvas); border:1.5px solid var(--grid-outer); position:relative; display:grid; place-items:center;">
                  ${buildGridSvg('tian')}
                  <svg width="64" height="64" viewBox="0 0 100 100" style="position:relative; z-index:2;">
                    <path d="${s.svgPath}" stroke="var(--accent)" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
                  </svg>
                </div>
                <div style="flex:1; min-width:0;">
                  <div style="display:flex; align-items:baseline; gap:8px;">
                    <span class="hanzi-font" style="font-size:22px; font-weight:700;">${s.name}</span>
                    <strong style="color:var(--accent);">${s.pinyin}</strong>
                  </div>
                  <div style="font-size:13px; font-weight:700; margin:2px 0;">${lang === 'pt' ? s.pt : s.en}</div>
                  <div style="font-size:12.5px; color:var(--text-secondary);">${lang === 'pt' ? s.descPt : s.descEn}</div>
                  <button class="btn btn-soft btn-sm" style="margin-top:8px;" data-open-ex="${s.example}">
                    ✍️ ${t('common.practice')}: <span class="hanzi-font" style="font-size:16px;">${s.example}</span>
                  </button>
                </div>
              </div>
            `
          ).join('')}
        </div>
      `;

      body.querySelectorAll('[data-open-ex]').forEach((b) => {
        b.addEventListener('click', () => app.openStudioChar(b.dataset.openEx));
      });
      return;
    }

    // Tab 3: 7 Golden Rules with live mini HanziWriter animation!
    body.innerHTML = `
      <div style="display:grid; grid-template-columns:repeat(auto-fill, minmax(310px, 1fr)); gap:14px;">
        ${STROKE_ORDER_RULES.map(
          (r) => `
            <div class="card card-compact" style="display:flex; gap:14px; align-items:center;">
              <div style="width:94px; height:94px; flex-shrink:0; border-radius:12px; background:var(--bg-canvas); border:1.5px solid var(--grid-outer); position:relative; cursor:pointer;" data-rule-anim="${r.example}" id="rule-box-${r.num}">
                ${buildGridSvg('tian')}
                <div class="hanzi-writer-target" id="rule-writer-${r.num}"></div>
              </div>
              <div style="flex:1;">
                <span class="badge badge-accent" style="margin-bottom:4px;">#${r.num}</span>
                <div style="font-weight:800; font-size:15px; margin-bottom:4px;">${lang === 'pt' ? r.ptTitle : r.enTitle}</div>
                <div style="font-size:13px; color:var(--text-secondary); margin-bottom:8px;">${lang === 'pt' ? r.ptDesc : r.enDesc}</div>
                <div style="display:flex; gap:6px;">
                  <button class="btn btn-soft btn-sm" data-replay="${r.num}">▶ ${t('radicals.animateExample')}</button>
                  <button class="btn btn-sm" data-open-ex="${r.example}">✍️</button>
                </div>
              </div>
            </div>
          `
        ).join('')}
      </div>
    `;

    const writers = new Map();
    const ink = getComputedStyle(document.documentElement).getPropertyValue('--stroke-ink').trim() || '#1C1917';
    const outline = getComputedStyle(document.documentElement).getPropertyValue('--stroke-outline').trim() || '#E2D9CC';

    if (typeof window.HanziWriter !== 'undefined') {
      for (const r of STROKE_ORDER_RULES) {
        const el = body.querySelector(`#rule-writer-${r.num}`);
        if (!el) continue;
        const w = window.HanziWriter.create(el, r.example, {
          width: 90,
          height: 90,
          padding: 8,
          strokeColor: ink,
          outlineColor: outline,
          strokeAnimationSpeed: 1,
          delayBetweenStrokes: 260,
          charDataLoader: hanziWriterDataLoader
        });
        writers.set(r.num, w);
      }
    }

    body.querySelectorAll('[data-replay]').forEach((b) => {
      b.addEventListener('click', () => {
        const w = writers.get(Number(b.dataset.replay));
        w?.animateCharacter();
      });
    });

    body.querySelectorAll('[data-open-ex]').forEach((b) => {
      b.addEventListener('click', () => app.openStudioChar(b.dataset.openEx));
    });
  }

  render();
}
