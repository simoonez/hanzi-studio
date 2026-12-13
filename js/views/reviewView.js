/* ==========================================================================
   View 3: Smart Review — SM-2 SRS Flashcards, Write-to-Recall, Dictation, Quiz
   ========================================================================== */

import { HANZI_DB, findEntry, getDisplayChar } from '../data/dictionary.js';
import {
  getState,
  getDueSrsChars,
  previewSrsIntervals,
  reviewSrsCard,
  addCharsToSrs,
  getTodayCount
} from '../core/storage.js';
import { speakMandarin } from '../core/speech.js';
import { hanziWriterDataLoader, buildGridSvg } from '../core/strokeLoader.js';

export function renderReviewView(container, app) {
  const { t, state } = app;
  const { lang, script, speechRate } = state.settings;

  let mode = app.reviewMode || 'flashcard'; // 'flashcard' | 'write' | 'dictation' | 'quiz'
  let extraQueue = [];
  let revealed = false;
  let quizAnswered = null;
  let activeWriter = null;

  function getQueue() {
    const due = getDueSrsChars();
    return due.length ? due : extraQueue;
  }

  function currentChar() {
    const q = getQueue();
    if (!q.length) return null;
    const raw = q[0];
    const e = findEntry(raw);
    return e ? getDisplayChar(e, script) : raw;
  }

  function currentSrsKey() {
    const q = getQueue();
    return q.length ? q[0] : null;
  }

  function render() {
    app.reviewMode = mode;
    const dueChars = getDueSrsChars();
    const totalSrs = Object.keys(state.srs).length;
    const activeKey = currentSrsKey();
    const ch = currentChar();
    const entry = ch ? findEntry(ch) : null;

    container.innerHTML = `
      <div class="view-max">
        <div class="section-header">
          <div>
            <h1 class="section-title">${t('review.title')}</h1>
            <p class="section-subtitle">${t('review.subtitle')}</p>
          </div>
          <div class="segmented" id="review-mode-seg">
            <button class="seg-btn ${mode === 'flashcard' ? 'active' : ''}" data-rmode="flashcard">🃏 ${t('review.modeFlashcard')}</button>
            <button class="seg-btn ${mode === 'write' ? 'active' : ''}" data-rmode="write">✍️ ${t('review.modeWrite')}</button>
            <button class="seg-btn ${mode === 'dictation' ? 'active' : ''}" data-rmode="dictation">🎧 ${t('review.modeDictation')}</button>
            <button class="seg-btn ${mode === 'quiz' ? 'active' : ''}" data-rmode="quiz">🎯 ${t('review.modeQuiz')}</button>
          </div>
        </div>

        <!-- Mini SRS Stats -->
        <div class="stats-grid" style="margin-bottom:18px;">
          <div class="stat-card">
            <div class="stat-value" style="color:var(--accent);">${dueChars.length}</div>
            <div class="stat-label">${t('review.dueNow')}</div>
          </div>
          <div class="stat-card">
            <div class="stat-value">${totalSrs}</div>
            <div class="stat-label">${t('review.totalInDeck')}</div>
          </div>
          <div class="stat-card">
            <div class="stat-value" style="color:var(--jade);">${getTodayCount()}</div>
            <div class="stat-label">${t('review.reviewedToday')}</div>
          </div>
        </div>

        <div class="srs-stage" id="srs-stage"></div>
      </div>
    `;

    container.querySelectorAll('[data-rmode]').forEach((b) => {
      b.addEventListener('click', () => {
        mode = b.dataset.rmode;
        revealed = false;
        quizAnswered = null;
        render();
      });
    });

    const stage = container.querySelector('#srs-stage');

    if (!ch) {
      stage.innerHTML = `
        <div class="card flashcard-box">
          <div style="font-size:52px;">🎉</div>
          <h2 style="margin:0;">${t('review.allCaughtUp')}</h2>
          <p style="margin:0; max-width:460px; color:var(--text-secondary);">${t('review.allCaughtUpDesc')}</p>
          <div style="display:flex; flex-wrap:wrap; gap:10px; justify-content:center; margin-top:12px;">
            <button class="btn btn-primary" id="btn-extra-drill">🔀 ${t('review.practiceExtra')}</button>
            <button class="btn btn-soft" id="btn-seed-hsk1">📚 ${t('review.seedHsk1')}</button>
          </div>
        </div>
      `;
      stage.querySelector('#btn-extra-drill').addEventListener('click', () => {
        const shuffled = [...HANZI_DB].sort(() => Math.random() - 0.5).slice(0, 10);
        extraQueue = shuffled.map((e) => getDisplayChar(e, script));
        revealed = false;
        render();
      });
      stage.querySelector('#btn-seed-hsk1').addEventListener('click', () => {
        const hsk1 = HANZI_DB.filter((e) => e.hsk === 1).map((e) => e.s);
        const added = addCharsToSrs(hsk1);
        app.refreshChrome();
        app.toast(t('library.addedToSrsCount', { n: added }));
        render();
      });
      return;
    }

    const meaning = entry ? (lang === 'pt' ? entry.pt : entry.en) : ch;
    const altMeaning = entry ? (lang === 'pt' ? entry.en : entry.pt) : '';
    const toneCls = entry ? `tone-${entry.tone}` : '';
    const intervals = previewSrsIntervals(activeKey, lang);

    const ratingBarHtml = `
      <div class="srs-rating-grid">
        <button class="rating-btn again" data-rate="1"><span>${t('review.rateAgain')}</span><small>${intervals[1]}</small></button>
        <button class="rating-btn hard" data-rate="2"><span>${t('review.rateHard')}</span><small>${intervals[2]}</small></button>
        <button class="rating-btn good" data-rate="3"><span>${t('review.rateGood')}</span><small>${intervals[3]}</small></button>
        <button class="rating-btn easy" data-rate="4"><span>${t('review.rateEasy')}</span><small>${intervals[4]}</small></button>
      </div>
    `;

    function wireRatings() {
      stage.querySelectorAll('[data-rate]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const quality = Number(btn.dataset.rate);
          if (dueChars.length) {
            reviewSrsCard(activeKey, quality);
          } else {
            // Extra practice queue
            if (quality === 1) extraQueue.push(extraQueue.shift());
            else extraQueue.shift();
          }
          app.refreshChrome();
          revealed = false;
          quizAnswered = null;
          render();
        });
      });
    }

    // ── MODE 1: Classic Flashcard ────────────────────────────────────────
    if (mode === 'flashcard') {
      stage.innerHTML = `
        <div class="card flashcard-box">
          <div class="hanzi-font ${toneCls}" style="font-size:108px; line-height:1.1;">${ch}</div>
          ${
            revealed
              ? `
                <div class="inspector-pinyin ${toneCls}" style="font-size:28px;">${entry ? entry.p : ''}</div>
                <div style="font-size:18px; font-weight:700;">${meaning}</div>
                <div style="font-size:14px; color:var(--text-muted);">${altMeaning}</div>
                <div style="display:flex; gap:8px; margin-top:6px;">
                  <button class="btn btn-soft btn-sm" id="fc-speak">🔊 ${t('review.hearWord')}</button>
                  <button class="btn btn-sm" id="fc-studio">✍️ ${t('common.practice')}</button>
                </div>
                <div style="width:100%;">${ratingBarHtml}</div>
              `
              : `
                <div style="display:flex; gap:10px; margin-top:14px;">
                  <button class="btn btn-primary" id="fc-reveal">${t('review.showAnswer')}</button>
                  <button class="btn btn-soft" id="fc-speak">🔊 ${t('common.listen')}</button>
                </div>
              `
          }
        </div>
      `;
      stage.querySelector('#fc-speak')?.addEventListener('click', () => speakMandarin(ch, { rate: speechRate, script }));
      stage.querySelector('#fc-reveal')?.addEventListener('click', () => {
        revealed = true;
        speakMandarin(ch, { rate: speechRate, script });
        render();
      });
      stage.querySelector('#fc-studio')?.addEventListener('click', () => app.openStudioChar(ch));
      if (revealed) wireRatings();
      return;
    }

    // ── MODE 2 & 3: Write Recall & Audio Dictation ───────────────────────
    if (mode === 'write' || mode === 'dictation') {
      const isDict = mode === 'dictation';
      stage.innerHTML = `
        <div class="card" style="display:flex; flex-direction:column; align-items:center; gap:14px;">
          <div style="text-align:center;">
            <div style="font-size:13px; color:var(--text-muted); margin-bottom:6px;">
              ${isDict ? t('review.dictationPrompt') : t('review.writePrompt')}
            </div>
            ${
              isDict
                ? `
                  <div style="display:flex; gap:8px; justify-content:center;">
                    <button class="btn btn-primary" id="rev-speak">🔊 ${t('review.hearWord')}</button>
                    <button class="btn" id="rev-speak-slow">🐢 ${t('review.hearSlow')}</button>
                  </div>
                `
                : `
                  <div class="inspector-pinyin ${toneCls}" style="font-size:26px;">${entry ? entry.p : ch}</div>
                  <div style="font-size:17px; font-weight:700;">${meaning}</div>
                  <button class="btn btn-soft btn-sm" style="margin-top:6px;" id="rev-speak">🔊 ${t('common.listen')}</button>
                `
            }
          </div>

          <div class="canvas-stage-wrap" style="max-width:320px;">
            ${buildGridSvg(state.settings.gridType)}
            <div class="hanzi-writer-target" id="rev-writer"></div>
          </div>

          <div style="display:flex; gap:8px; flex-wrap:wrap; justify-content:center;">
            <button class="btn btn-soft btn-sm" id="rev-hint">💡 ${t('common.hint')}</button>
            <button class="btn btn-sm" id="rev-reveal">${t('review.showAnswer')}</button>
          </div>

          <div id="rev-result" style="width:100%; text-align:center;" ${revealed ? '' : 'hidden'}>
            <div style="margin-bottom:8px;">
              <span class="hanzi-font ${toneCls}" style="font-size:40px; vertical-align:middle;">${ch}</span>
              <span class="${toneCls}" style="font-size:18px; font-weight:800; margin-left:8px;">${entry ? entry.p : ''}</span>
              <span style="color:var(--text-secondary); margin-left:8px;">${meaning}</span>
            </div>
            ${ratingBarHtml}
          </div>
        </div>
      `;

      const speakNow = () => speakMandarin(ch, { rate: speechRate, script });
      stage.querySelector('#rev-speak')?.addEventListener('click', speakNow);
      stage.querySelector('#rev-speak-slow')?.addEventListener('click', () =>
        speakMandarin(ch, { rate: speechRate, script, slow: true })
      );
      if (isDict && !revealed) setTimeout(speakNow, 150);

      const target = stage.querySelector('#rev-writer');
      if (typeof window.HanziWriter !== 'undefined') {
        const ink = getComputedStyle(document.documentElement).getPropertyValue('--stroke-ink').trim() || '#1C1917';
        const acc = getComputedStyle(document.documentElement).getPropertyValue('--accent').trim() || '#C83E37';
        activeWriter = window.HanziWriter.create(target, ch, {
          width: 300,
          height: 300,
          padding: 22,
          showOutline: false,
          showCharacter: revealed,
          strokeColor: ink,
          drawingColor: acc,
          drawingWidth: 24,
          charDataLoader: hanziWriterDataLoader
        });

        let curStroke = 0;
        if (!revealed) {
          activeWriter.quiz({
            showHintAfterMisses: 3,
            onCorrectStroke(d) {
              curStroke = d.strokeNum + 1;
            },
            onComplete() {
              revealed = true;
              speakNow();
              stage.querySelector('#rev-result').hidden = false;
              wireRatings();
            }
          });
        }

        stage.querySelector('#rev-hint').addEventListener('click', () => {
          activeWriter.highlightStroke(curStroke);
        });
      }

      stage.querySelector('#rev-reveal').addEventListener('click', () => {
        revealed = true;
        activeWriter?.cancelQuiz();
        activeWriter?.showCharacter();
        stage.querySelector('#rev-result').hidden = false;
        speakNow();
        wireRatings();
      });

      if (revealed) wireRatings();
      return;
    }

    // ── MODE 4: Quick Multiple-Choice Quiz ───────────────────────────────
    if (mode === 'quiz') {
      const distractors = HANZI_DB.filter((e) => getDisplayChar(e, script) !== ch)
        .sort(() => Math.random() - 0.5)
        .slice(0, 3);
      const options = [entry || HANZI_DB[0], ...distractors].sort(() => Math.random() - 0.5);

      stage.innerHTML = `
        <div class="card flashcard-box">
          <div class="hanzi-font ${toneCls}" style="font-size:96px; line-height:1.1;">${ch}</div>
          <button class="btn btn-soft btn-sm" id="qz-speak">🔊 ${t('common.listen')}</button>
          <div style="display:grid; grid-template-columns:repeat(2, 1fr); gap:10px; width:100%; margin-top:14px;">
            ${options
              .map((opt) => {
                const optCh = getDisplayChar(opt, script);
                const optMean = lang === 'pt' ? opt.pt : opt.en;
                return `
                  <button class="btn" style="flex-direction:column; height:auto; padding:14px 10px; white-space:normal;" data-opt="${optCh}">
                    <strong style="font-size:16px;">${opt.p}</strong>
                    <span style="font-size:13px; color:var(--text-secondary);">${optMean}</span>
                  </button>
                `;
              })
              .join('')}
          </div>
          <div id="qz-feedback" style="margin-top:12px; width:100%;"></div>
        </div>
      `;

      stage.querySelector('#qz-speak').addEventListener('click', () => speakMandarin(ch, { rate: speechRate, script }));

      stage.querySelectorAll('[data-opt]').forEach((btn) => {
        btn.addEventListener('click', () => {
          if (quizAnswered) return;
          quizAnswered = btn.dataset.opt;
          const isRight = quizAnswered === ch;
          speakMandarin(ch, { rate: speechRate, script });
          btn.style.borderColor = isRight ? 'var(--jade)' : 'var(--accent)';
          btn.style.background = isRight ? 'var(--jade-soft)' : 'var(--accent-soft)';

          const fb = stage.querySelector('#qz-feedback');
          fb.innerHTML = `
            <div style="font-weight:800; color:${isRight ? 'var(--jade)' : 'var(--accent)'}; margin-bottom:10px;">
              ${isRight ? `✓ ${t('review.correct')}` : `✕ ${t('review.incorrect')} ${entry?.p || ''} — ${meaning}`}
            </div>
            ${ratingBarHtml}
          `;
          wireRatings();
        });
      });
    }
  }

  render();
}
