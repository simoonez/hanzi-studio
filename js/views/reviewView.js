/* ==========================================================================
   View 3: Smart Review — SM-2 SRS, Multi-Deck Flashcards, Write, Dictation, Quiz
   ========================================================================== */

import { HANZI_DB, findEntry, getDisplayChar } from '../data/dictionary.js';
import {
  getDueSrsChars,
  previewSrsIntervals,
  reviewSrsCard,
  addCharsToSrs,
  getTodayCount,
  recordPractice
} from '../core/storage.js';
import { speakMandarin } from '../core/speech.js';
import { hanziWriterDataLoader, buildGridSvg } from '../core/strokeLoader.js';

export function renderReviewView(container, app) {
  const { t, state } = app;
  const { lang, script, speechRate } = state.settings;

  let mode = app.reviewMode || 'flashcard'; // 'flashcard' | 'write' | 'dictation' | 'quiz'
  let deckSource = app.reviewDeckSource || 'srs'; // 'srs' | 'hsk1' | 'hsk2' | 'hsk3' | 'hsk4plus' | 'fav' | 'all'
  let fcDirection = app.reviewFcDir || 'zh-to-trans'; // 'zh-to-trans' | 'trans-to-zh' | 'audio-to-zh'
  let drillQueue = [];
  let revealed = false;
  let quizAnswered = null;
  let activeWriter = null;

  function buildDrillQueue(source) {
    let list = [];
    if (source === 'hsk1') list = HANZI_DB.filter((e) => e.hsk === 1).map((e) => e.s);
    else if (source === 'hsk2') list = HANZI_DB.filter((e) => e.hsk === 2).map((e) => e.s);
    else if (source === 'hsk3') list = HANZI_DB.filter((e) => e.hsk === 3).map((e) => e.s);
    else if (source === 'hsk4plus') list = HANZI_DB.filter((e) => e.hsk >= 4).map((e) => e.s);
    else if (source === 'fav') list = [...state.favorites];
    else if (source === 'all') list = HANZI_DB.map((e) => e.s);
    return [...list].sort(() => Math.random() - 0.5);
  }

  function getQueue() {
    if (deckSource === 'srs') {
      const due = getDueSrsChars();
      return due.length ? due : drillQueue;
    }
    if (!drillQueue.length) {
      drillQueue = buildDrillQueue(deckSource);
    }
    return drillQueue;
  }

  function isUsingSrs() {
    return deckSource === 'srs' && getDueSrsChars().length > 0;
  }

  function currentSrsKey() {
    const q = getQueue();
    return q.length ? q[0] : null;
  }

  function currentChar() {
    const raw = currentSrsKey();
    if (!raw) return null;
    const e = findEntry(raw);
    return e ? getDisplayChar(e, script) : raw;
  }

  function render() {
    app.reviewMode = mode;
    app.reviewDeckSource = deckSource;
    app.reviewFcDir = fcDirection;

    const dueChars = getDueSrsChars();
    const totalSrs = Object.keys(state.srs).length;
    const activeKey = currentSrsKey();
    const ch = currentChar();
    const entry = ch ? findEntry(ch) : null;
    const usingSrs = isUsingSrs();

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

        <!-- Deck Source Bar -->
        <div class="card card-compact" style="margin-bottom:14px; display:flex; flex-wrap:wrap; gap:8px; align-items:center; justify-content:space-between;">
          <div style="display:flex; flex-wrap:wrap; gap:6px; align-items:center;">
            <span style="font-size:12px; font-weight:700; color:var(--text-muted);">${t('review.deckLabel')}:</span>
            <button class="btn btn-sm ${deckSource === 'srs' ? 'btn-primary' : ''}" data-dsrc="srs">🧠 SRS (${dueChars.length})</button>
            <button class="btn btn-sm ${deckSource === 'hsk1' ? 'btn-primary' : ''}" data-dsrc="hsk1">HSK 1</button>
            <button class="btn btn-sm ${deckSource === 'hsk2' ? 'btn-primary' : ''}" data-dsrc="hsk2">HSK 2</button>
            <button class="btn btn-sm ${deckSource === 'hsk3' ? 'btn-primary' : ''}" data-dsrc="hsk3">HSK 3</button>
            <button class="btn btn-sm ${deckSource === 'hsk4plus' ? 'btn-primary' : ''}" data-dsrc="hsk4plus">HSK 4–6</button>
            <button class="btn btn-sm ${deckSource === 'fav' ? 'btn-primary' : ''}" data-dsrc="fav">★ ${t('library.favorites')}</button>
            <button class="btn btn-sm ${deckSource === 'all' ? 'btn-primary' : ''}" data-dsrc="all">🎲 ${t('common.all')} (${HANZI_DB.length})</button>
          </div>
          <button class="btn btn-soft btn-sm" id="btn-go-phrase-fc">💬 ${t('phrases.flashcards')} →</button>
        </div>

        <!-- Mini SRS Stats -->
        <div class="stats-grid" style="margin-bottom:16px;">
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

    container.querySelectorAll('[data-dsrc]').forEach((b) => {
      b.addEventListener('click', () => {
        deckSource = b.dataset.dsrc;
        drillQueue = deckSource === 'srs' ? [] : buildDrillQueue(deckSource);
        revealed = false;
        quizAnswered = null;
        render();
      });
    });

    container.querySelector('#btn-go-phrase-fc').addEventListener('click', () => {
      app.navigate('phrases');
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
        drillQueue = buildDrillQueue('all').slice(0, 15);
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
    const firstEx = entry?.ex?.[0];

    const ratingBarHtml = `
      <div class="srs-rating-grid">
        <button class="rating-btn again" data-rate="1"><span>${t('review.rateAgain')}</span><small>${usingSrs ? intervals[1] : '↺'}</small></button>
        <button class="rating-btn hard" data-rate="2"><span>${t('review.rateHard')}</span><small>${usingSrs ? intervals[2] : '+5 XP'}</small></button>
        <button class="rating-btn good" data-rate="3"><span>${t('review.rateGood')}</span><small>${usingSrs ? intervals[3] : '+10 XP'}</small></button>
        <button class="rating-btn easy" data-rate="4"><span>${t('review.rateEasy')}</span><small>${usingSrs ? intervals[4] : '+15 XP'}</small></button>
      </div>
    `;

    function wireRatings() {
      stage.querySelectorAll('[data-rate]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const quality = Number(btn.dataset.rate);
          if (usingSrs) {
            reviewSrsCard(activeKey, quality);
          } else {
            recordPractice(ch, { mistakes: quality === 1 ? 1 : 0, xpGain: quality >= 3 ? 10 : 5 });
            if (quality === 1) drillQueue.push(drillQueue.shift());
            else drillQueue.shift();
          }
          app.refreshChrome();
          revealed = false;
          quizAnswered = null;
          render();
        });
      });
    }

    // ── MODE 1: Multi-Direction Flashcard ────────────────────────────────
    if (mode === 'flashcard') {
      let frontContent = '';
      if (fcDirection === 'zh-to-trans') {
        frontContent = `<div class="hanzi-font ${toneCls}" style="font-size:108px; line-height:1.1;">${ch}</div>`;
      } else if (fcDirection === 'trans-to-zh') {
        frontContent = `
          <div style="font-size:26px; font-weight:800;">${meaning}</div>
          <div style="font-size:15px; color:var(--text-muted);">${altMeaning}</div>
        `;
      } else {
        frontContent = `
          <div style="font-size:52px;">🎧</div>
          <div style="display:flex; gap:8px;">
            <button class="btn btn-primary" id="fc-speak-front">🔊 ${t('review.hearWord')}</button>
            <button class="btn" id="fc-slow-front">🐢 ${t('review.hearSlow')}</button>
          </div>
        `;
      }

      const exampleLine = firstEx
        ? `
          <div style="background:var(--bg-subtle); padding:8px 14px; border-radius:10px; font-size:14px; margin-top:4px;">
            <strong class="hanzi-font" style="font-size:18px;">${script === 'traditional' ? firstEx[1] : firstEx[0]}</strong>
            <span style="color:var(--accent); font-weight:700; margin-left:6px;">${firstEx[2]}</span>
            <span style="color:var(--text-secondary); margin-left:6px;">— ${lang === 'pt' ? firstEx[3] : firstEx[4]}</span>
          </div>
        `
        : '';

      stage.innerHTML = `
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px; flex-wrap:wrap; gap:8px;">
          <div class="segmented">
            <button class="seg-btn ${fcDirection === 'zh-to-trans' ? 'active' : ''}" data-fdir="zh-to-trans">汉字 → ${lang.toUpperCase()}</button>
            <button class="seg-btn ${fcDirection === 'trans-to-zh' ? 'active' : ''}" data-fdir="trans-to-zh">${lang.toUpperCase()} → 汉字</button>
            <button class="seg-btn ${fcDirection === 'audio-to-zh' ? 'active' : ''}" data-fdir="audio-to-zh">🎧 → 汉字</button>
          </div>
          ${entry ? `<span class="badge badge-accent">HSK ${entry.hsk}</span>` : ''}
        </div>

        <div class="card flashcard-box">
          ${!revealed ? frontContent : `<div class="hanzi-font ${toneCls}" style="font-size:92px; line-height:1.1;">${ch}</div>`}
          ${
            revealed
              ? `
                <div class="inspector-pinyin ${toneCls}" style="font-size:28px;">${entry ? entry.p : ''}</div>
                <div style="font-size:18px; font-weight:700;">${meaning}</div>
                <div style="font-size:14px; color:var(--text-muted);">${altMeaning}</div>
                ${exampleLine}
                <div style="display:flex; gap:8px; margin-top:6px;">
                  <button class="btn btn-soft btn-sm" id="fc-speak">🔊 ${t('review.hearWord')}</button>
                  <button class="btn btn-sm" id="fc-studio">✍️ ${t('common.practice')}</button>
                </div>
                <div style="width:100%;">${ratingBarHtml}</div>
              `
              : `
                <div style="display:flex; gap:10px; margin-top:14px;">
                  <button class="btn btn-primary" id="fc-reveal">${t('review.showAnswer')}</button>
                  ${fcDirection === 'zh-to-trans' ? `<button class="btn btn-soft" id="fc-speak">🔊 ${t('common.listen')}</button>` : ''}
                </div>
              `
          }
        </div>
      `;

      const speakNow = (slow = false) => speakMandarin(ch, { rate: speechRate, script, slow });
      if (fcDirection === 'audio-to-zh' && !revealed) setTimeout(() => speakNow(false), 140);

      stage.querySelectorAll('[data-fdir]').forEach((b) => {
        b.addEventListener('click', () => {
          fcDirection = b.dataset.fdir;
          revealed = false;
          render();
        });
      });
      stage.querySelector('#fc-speak')?.addEventListener('click', () => speakNow(false));
      stage.querySelector('#fc-speak-front')?.addEventListener('click', () => speakNow(false));
      stage.querySelector('#fc-slow-front')?.addEventListener('click', () => speakNow(true));
      stage.querySelector('#fc-reveal')?.addEventListener('click', () => {
        revealed = true;
        speakNow(false);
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
