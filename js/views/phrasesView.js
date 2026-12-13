/* ==========================================================================
   View 9: Everyday Mandarin Phrasebook, Dialogues & Chengyu Idioms
   Includes Interactive Sentence Flashcard Mode + Clickable Hanzi Breakdown
   ========================================================================== */

import { PHRASES_DB, PHRASE_CATEGORIES } from '../data/phrases.js';
import { isChineseChar, extractUniqueHanzi } from '../data/dictionary.js';
import { speakMandarin } from '../core/speech.js';

export function renderPhrasesView(container, app) {
  const { t, state } = app;
  const { lang, script, speechRate } = state.settings;

  let activeCat = app.phraseCat || 'all';
  let query = '';
  let showPinyin = true;
  let showTrans = true;
  let studyMode = 'browse'; // 'browse' | 'flashcards'

  // Flashcards state for phrases
  let fcList = [];
  let fcIdx = 0;
  let fcFlipped = false;
  let fcDirection = 'zh-to-trans'; // 'zh-to-trans' | 'trans-to-zh' | 'audio-to-trans'

  function getFiltered() {
    const q = query.trim().toLowerCase();
    return PHRASES_DB.filter((item) => {
      if (activeCat !== 'all' && item.cat !== activeCat) return false;
      if (!q) return true;
      return (
        item.s.includes(q) ||
        item.t.includes(q) ||
        item.p.toLowerCase().includes(q) ||
        item.pt.toLowerCase().includes(q) ||
        item.en.toLowerCase().includes(q)
      );
    });
  }

  function startFlashcards(items) {
    fcList = [...items].sort(() => Math.random() - 0.5);
    fcIdx = 0;
    fcFlipped = false;
    studyMode = 'flashcards';
    render();
  }

  function render() {
    app.phraseCat = activeCat;
    const filtered = getFiltered();

    container.innerHTML = `
      <div class="view-max">
        <div class="section-header">
          <div>
            <h1 class="section-title">${t('phrases.title')}</h1>
            <p class="section-subtitle">${t('phrases.subtitle')}</p>
          </div>
          <div class="segmented">
            <button class="seg-btn ${studyMode === 'browse' ? 'active' : ''}" data-pmode="browse">📖 ${t('phrases.browse')}</button>
            <button class="seg-btn ${studyMode === 'flashcards' ? 'active' : ''}" data-pmode="flashcards">🃏 ${t('phrases.flashcards')}</button>
          </div>
        </div>

        <!-- Category Chips -->
        <div class="card card-compact" style="margin-bottom:16px; display:flex; flex-direction:column; gap:10px;">
          <div style="display:flex; flex-wrap:wrap; gap:6px;">
            ${PHRASE_CATEGORIES.map((c) => {
              const cnt = c.id === 'all' ? PHRASES_DB.length : PHRASES_DB.filter((x) => x.cat === c.id).length;
              return `
                <button class="btn btn-sm ${activeCat === c.id ? 'btn-primary' : ''}" data-pcat="${c.id}">
                  ${c.icon} ${lang === 'pt' ? c.pt : c.en} (${cnt})
                </button>
              `;
            }).join('')}
          </div>

          ${
            studyMode === 'browse'
              ? `
                <div style="display:flex; flex-wrap:wrap; gap:10px; align-items:center;">
                  <input
                    type="search"
                    id="phrase-search"
                    class="input"
                    style="flex:1; min-width:220px;"
                    value="${query}"
                    placeholder="${t('phrases.searchPlaceholder')}"
                  />
                  <label style="display:inline-flex; align-items:center; gap:5px; font-size:13px; font-weight:600; cursor:pointer;">
                    <input type="checkbox" id="ph-toggle-py" ${showPinyin ? 'checked' : ''} /> Pinyin
                  </label>
                  <label style="display:inline-flex; align-items:center; gap:5px; font-size:13px; font-weight:600; cursor:pointer;">
                    <input type="checkbox" id="ph-toggle-tr" ${showTrans ? 'checked' : ''} /> ${t('reader.showTranslation')}
                  </label>
                  ${
                    filtered.length
                      ? `<button class="btn btn-soft btn-sm" id="btn-launch-fc">🃏 ${t('phrases.studyCategory')} (${filtered.length})</button>`
                      : ''
                  }
                </div>
              `
              : ''
          }
        </div>

        <div id="phrases-body"></div>
      </div>
    `;

    // Wire common controls
    container.querySelectorAll('[data-pmode]').forEach((b) => {
      b.addEventListener('click', () => {
        if (b.dataset.pmode === 'flashcards') {
          startFlashcards(filtered.length ? filtered : PHRASES_DB);
        } else {
          studyMode = 'browse';
          render();
        }
      });
    });

    container.querySelectorAll('[data-pcat]').forEach((b) => {
      b.addEventListener('click', () => {
        activeCat = b.dataset.pcat;
        if (studyMode === 'flashcards') {
          const nextItems = getFiltered();
          startFlashcards(nextItems.length ? nextItems : PHRASES_DB);
        } else {
          render();
        }
      });
    });

    const body = container.querySelector('#phrases-body');

    // ── MODE A: Browse Phrasebook ────────────────────────────────────────
    if (studyMode === 'browse') {
      const searchEl = container.querySelector('#phrase-search');
      searchEl?.addEventListener('input', (e) => {
        query = e.target.value;
        renderBrowseList(body, getFiltered());
      });
      container.querySelector('#ph-toggle-py')?.addEventListener('change', (e) => {
        showPinyin = e.target.checked;
        renderBrowseList(body, getFiltered());
      });
      container.querySelector('#ph-toggle-tr')?.addEventListener('change', (e) => {
        showTrans = e.target.checked;
        renderBrowseList(body, getFiltered());
      });
      container.querySelector('#btn-launch-fc')?.addEventListener('click', () => {
        startFlashcards(getFiltered());
      });

      renderBrowseList(body, filtered);
      return;
    }

    // ── MODE B: Interactive Sentence Flashcards ──────────────────────────
    if (!fcList.length) fcList = [...PHRASES_DB];
    const item = fcList[fcIdx % fcList.length];
    const text = script === 'traditional' ? item.t : item.s;
    const trans = lang === 'pt' ? item.pt : item.en;
    const altTrans = lang === 'pt' ? item.en : item.pt;
    const lit = lang === 'pt' ? item.litPt : item.litEn;
    const note = lang === 'pt' ? item.notePt : item.noteEn;

    let frontHtml = '';
    if (fcDirection === 'zh-to-trans') {
      frontHtml = `
        <div class="hanzi-font" style="font-size:36px; line-height:1.4; font-weight:700;">${text}</div>
        <button class="btn btn-soft btn-sm" id="pfc-speak">🔊 ${t('common.listen')}</button>
      `;
    } else if (fcDirection === 'trans-to-zh') {
      frontHtml = `
        <div style="font-size:22px; font-weight:800; max-width:520px;">${trans}</div>
        <div style="font-size:14px; color:var(--text-muted);">${altTrans}</div>
      `;
    } else {
      frontHtml = `
        <div style="font-size:48px;">🎧</div>
        <div style="font-size:15px; color:var(--text-secondary);">${t('phrases.audioPrompt')}</div>
        <div style="display:flex; gap:8px;">
          <button class="btn btn-primary" id="pfc-speak">🔊 ${t('review.hearWord')}</button>
          <button class="btn" id="pfc-slow">🐢 ${t('review.hearSlow')}</button>
        </div>
      `;
    }

    body.innerHTML = `
      <div class="srs-stage">
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; margin-bottom:12px;">
          <div class="segmented">
            <button class="seg-btn ${fcDirection === 'zh-to-trans' ? 'active' : ''}" data-dir="zh-to-trans">汉字 → ${lang.toUpperCase()}</button>
            <button class="seg-btn ${fcDirection === 'trans-to-zh' ? 'active' : ''}" data-dir="trans-to-zh">${lang.toUpperCase()} → 汉字</button>
            <button class="seg-btn ${fcDirection === 'audio-to-trans' ? 'active' : ''}" data-dir="audio-to-trans">🎧 → 汉字</button>
          </div>
          <span class="badge badge-accent">${(fcIdx % fcList.length) + 1} / ${fcList.length}</span>
        </div>

        <div class="card flashcard-box" style="min-height:330px;">
          <span class="badge" style="margin-bottom:4px;">HSK ${item.hsk}</span>
          ${frontHtml}

          ${
            fcFlipped
              ? `
                <div style="width:100%; border-top:1px solid var(--border); padding-top:16px; margin-top:10px; display:flex; flex-direction:column; align-items:center; gap:8px;">
                  <div class="hanzi-font" style="font-size:30px; font-weight:700;">${text}</div>
                  <div style="font-size:17px; font-weight:700; color:var(--accent);">${item.p}</div>
                  <div style="font-size:16px; font-weight:700;">${trans}</div>
                  <div style="font-size:13px; color:var(--text-muted);">${altTrans}</div>
                  <div class="etymology-box" style="text-align:left; width:100%; margin:8px 0 4px;">
                    <div><strong>${t('phrases.literal')}:</strong> ${lit}</div>
                    <div style="margin-top:4px;">💡 ${note}</div>
                  </div>
                  <div style="display:flex; gap:8px; flex-wrap:wrap; justify-content:center; margin-top:6px;">
                    <button class="btn btn-soft btn-sm" id="pfc-speak-back">🔊 ${t('common.listen')}</button>
                    <button class="btn btn-sm" id="pfc-slow-back">🐢 ${t('common.slow')}</button>
                    <button class="btn btn-sm" id="pfc-practice">✍️ ${t('phrases.practiceChars')}</button>
                  </div>
                </div>
              `
              : `
                <button class="btn btn-primary" id="pfc-flip" style="margin-top:14px;">${t('review.showAnswer')}</button>
              `
          }
        </div>

        <div style="display:flex; justify-content:space-between; gap:10px; margin-top:12px;">
          <button class="btn" id="pfc-prev">← ${t('common.prev')}</button>
          <button class="btn" id="pfc-shuffle">🔀 ${t('phrases.shuffle')}</button>
          <button class="btn btn-primary" id="pfc-next">${t('common.next')} →</button>
        </div>
      </div>
    `;

    const speakCur = (slow = false) => speakMandarin(text, { rate: speechRate, script, slow });
    if (fcDirection === 'audio-to-trans' && !fcFlipped) setTimeout(() => speakCur(false), 150);

    body.querySelectorAll('[data-dir]').forEach((b) => {
      b.addEventListener('click', () => {
        fcDirection = b.dataset.dir;
        fcFlipped = false;
        render();
      });
    });
    body.querySelector('#pfc-speak')?.addEventListener('click', () => speakCur(false));
    body.querySelector('#pfc-slow')?.addEventListener('click', () => speakCur(true));
    body.querySelector('#pfc-speak-back')?.addEventListener('click', () => speakCur(false));
    body.querySelector('#pfc-slow-back')?.addEventListener('click', () => speakCur(true));
    body.querySelector('#pfc-flip')?.addEventListener('click', () => {
      fcFlipped = true;
      speakCur(false);
      render();
    });
    body.querySelector('#pfc-practice')?.addEventListener('click', () => {
      const uniq = extractUniqueHanzi(text);
      if (!uniq.length) return;
      app.studioQueue = uniq;
      app.openStudioChar(uniq[0]);
    });
    body.querySelector('#pfc-prev').addEventListener('click', () => {
      fcIdx = (fcIdx - 1 + fcList.length) % fcList.length;
      fcFlipped = false;
      render();
    });
    body.querySelector('#pfc-next').addEventListener('click', () => {
      fcIdx = (fcIdx + 1) % fcList.length;
      fcFlipped = false;
      render();
    });
    body.querySelector('#pfc-shuffle').addEventListener('click', () => {
      startFlashcards(fcList);
    });
  }

  function renderBrowseList(body, items) {
    if (!items.length) {
      body.innerHTML = `<div class="card" style="text-align:center; padding:32px; color:var(--text-muted);">${t('library.emptyDeck')}</div>`;
      return;
    }

    body.innerHTML = `
      <div style="display:grid; grid-template-columns:repeat(auto-fill, minmax(340px, 1fr)); gap:14px;">
        ${items
          .map((item) => {
            const text = script === 'traditional' ? item.t : item.s;
            const trans = lang === 'pt' ? item.pt : item.en;
            const altTrans = lang === 'pt' ? item.en : item.pt;
            const lit = lang === 'pt' ? item.litPt : item.litEn;
            const note = lang === 'pt' ? item.notePt : item.noteEn;

            const charSpans = [...text]
              .map((c) =>
                isChineseChar(c)
                  ? `<button class="clickable-char" data-jump-ch="${c}" title="${t('common.practice')}">${c}</button>`
                  : `<span>${c}</span>`
              )
              .join('');

            return `
              <div class="card card-compact" style="display:flex; flex-direction:column; gap:8px;">
                <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:8px;">
                  <div class="hanzi-font" style="font-size:24px; line-height:1.4; font-weight:700; display:flex; flex-wrap:wrap; align-items:center;">
                    ${charSpans}
                  </div>
                  <span class="badge badge-accent" style="flex-shrink:0;">HSK ${item.hsk}</span>
                </div>

                ${showPinyin ? `<div style="font-size:14.5px; font-weight:700; color:var(--accent);">${item.p}</div>` : ''}
                ${
                  showTrans
                    ? `
                      <div>
                        <div style="font-size:14.5px; font-weight:700;">${trans}</div>
                        <div style="font-size:12.5px; color:var(--text-muted);">${altTrans}</div>
                      </div>
                    `
                    : ''
                }

                <div style="font-size:12.5px; color:var(--text-secondary); background:var(--bg-subtle); padding:8px 10px; border-radius:8px;">
                  <div><strong>${t('phrases.literal')}:</strong> ${lit}</div>
                  <div style="margin-top:3px;">💡 ${note}</div>
                </div>

                <div style="display:flex; gap:6px; flex-wrap:wrap; margin-top:auto; padding-top:4px;">
                  <button class="btn btn-soft btn-sm" data-say-ph="${text}">🔊 ${t('common.listen')}</button>
                  <button class="btn btn-sm" data-say-slow="${text}">🐢 ${t('common.slow')}</button>
                  <button class="btn btn-sm" style="margin-left:auto;" data-prac-ph="${text}">✍️ ${t('phrases.practiceChars')}</button>
                </div>
              </div>
            `;
          })
          .join('')}
      </div>
    `;

    body.querySelectorAll('[data-jump-ch]').forEach((b) =>
      b.addEventListener('click', () => app.openStudioChar(b.dataset.jumpCh))
    );
    body.querySelectorAll('[data-say-ph]').forEach((b) =>
      b.addEventListener('click', () => speakMandarin(b.dataset.sayPh, { rate: speechRate, script }))
    );
    body.querySelectorAll('[data-say-slow]').forEach((b) =>
      b.addEventListener('click', () => speakMandarin(b.dataset.saySlow, { rate: speechRate, script, slow: true }))
    );
    body.querySelectorAll('[data-prac-ph]').forEach((b) =>
      b.addEventListener('click', () => {
        const uniq = extractUniqueHanzi(b.dataset.pracPh);
        if (!uniq.length) return;
        app.studioQueue = uniq;
        app.openStudioChar(uniq[0]);
      })
    );
  }

  render();
}
