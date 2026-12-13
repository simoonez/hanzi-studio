/* ==========================================================================
   View 4: Tone & Pinyin Lab (Interactive Chart + Ear Trainer + Sandhi Rules)
   ========================================================================== */

import {
  PINYIN_INITIALS,
  PINYIN_FINALS,
  getChartSyllable,
  addToneMark,
  TONE_TRAINER_ITEMS,
  TONE_PAIR_ITEMS,
  TONE_RULES
} from '../data/pinyin.js';
import { speakMandarin } from '../core/speech.js';

const PITCH_SVGS = {
  1: `<svg width="64" height="34" viewBox="0 0 64 34"><path d="M8 8 L56 8" stroke="var(--tone-1)" stroke-width="3.5" stroke-linecap="round" fill="none"/></svg>`,
  2: `<svg width="64" height="34" viewBox="0 0 64 34"><path d="M8 24 Q32 16 56 6" stroke="var(--tone-2)" stroke-width="3.5" stroke-linecap="round" fill="none"/></svg>`,
  3: `<svg width="64" height="34" viewBox="0 0 64 34"><path d="M8 18 Q26 32 56 12" stroke="var(--tone-3)" stroke-width="3.5" stroke-linecap="round" fill="none"/></svg>`,
  4: `<svg width="64" height="34" viewBox="0 0 64 34"><path d="M8 7 L56 28" stroke="var(--tone-4)" stroke-width="3.5" stroke-linecap="round" fill="none"/></svg>`
};

export function renderPinyinView(container, app) {
  const { t, state } = app;
  const { lang, script, speechRate } = state.settings;

  let activeTab = app.pinyinTab || 'chart'; // 'chart' | 'trainer' | 'rules'
  let selectedSyllable = 'ma';

  // Tone trainer state
  let trainerMode = 'single'; // 'single' | 'pair'
  let trainerStreak = 0;
  let trainerCorrect = 0;
  let trainerTotal = 0;
  let currentQ = null;
  let answered = false;

  function pickQuestion() {
    answered = false;
    if (trainerMode === 'single') {
      const group = TONE_TRAINER_ITEMS[Math.floor(Math.random() * TONE_TRAINER_ITEMS.length)];
      const toneIdx = Math.floor(Math.random() * 4);
      currentQ = {
        type: 'single',
        char: group.chars[toneIdx],
        pinyin: addToneMark(group.base, toneIdx + 1),
        tone: toneIdx + 1,
        meaning: lang === 'pt' ? group.meaningsPt[toneIdx] : group.meaningsEn[toneIdx]
      };
    } else {
      const item = TONE_PAIR_ITEMS[Math.floor(Math.random() * TONE_PAIR_ITEMS.length)];
      currentQ = {
        type: 'pair',
        word: item.word,
        pinyin: item.pinyin,
        tones: item.tones,
        key: `${item.tones[0]}+${item.tones[1]}`,
        meaning: lang === 'pt' ? item.pt : item.en
      };
    }
  }

  function render() {
    app.pinyinTab = activeTab;
    const toneNames = t('pinyin.toneNames');

    container.innerHTML = `
      <div class="view-max">
        <div class="section-header">
          <div>
            <h1 class="section-title">${t('pinyin.title')}</h1>
            <p class="section-subtitle">${t('pinyin.subtitle')}</p>
          </div>
          <div class="segmented">
            <button class="seg-btn ${activeTab === 'chart' ? 'active' : ''}" data-ptab="chart">🔤 ${t('pinyin.tabChart')}</button>
            <button class="seg-btn ${activeTab === 'trainer' ? 'active' : ''}" data-ptab="trainer">🎧 ${t('pinyin.tabTrainer')}</button>
            <button class="seg-btn ${activeTab === 'rules' ? 'active' : ''}" data-ptab="rules">📘 ${t('pinyin.tabRules')}</button>
          </div>
        </div>

        <div id="pinyin-tab-body"></div>
      </div>
    `;

    container.querySelectorAll('[data-ptab]').forEach((b) => {
      b.addEventListener('click', () => {
        activeTab = b.dataset.ptab;
        if (activeTab === 'trainer' && !currentQ) pickQuestion();
        render();
      });
    });

    const body = container.querySelector('#pinyin-tab-body');

    // ── TAB 1: Interactive Pinyin Chart ──────────────────────────────────
    if (activeTab === 'chart') {
      const matchedGroup = TONE_TRAINER_ITEMS.find((g) => g.base === selectedSyllable);

      body.innerHTML = `
        <div class="card" style="margin-bottom:16px;">
          <div style="font-size:13.5px; color:var(--text-secondary); margin-bottom:12px;">
            ${t('pinyin.selectSyllable')}
          </div>
          <div class="tone-cards-grid">
            ${[1, 2, 3, 4]
              .map((tone) => {
                const marked = addToneMark(selectedSyllable, tone);
                const sampleChar = matchedGroup ? matchedGroup.chars[tone - 1] : '';
                const sampleMean = matchedGroup
                  ? (lang === 'pt' ? matchedGroup.meaningsPt[tone - 1] : matchedGroup.meaningsEn[tone - 1])
                  : '';
                return `
                  <button class="tone-card" data-play-tone="${tone}">
                    ${PITCH_SVGS[tone]}
                    <div class="tone-${tone}" style="font-size:26px; font-weight:800;">${marked}</div>
                    ${sampleChar ? `<div class="hanzi-font" style="font-size:22px;">${sampleChar} <small style="font-family:var(--font-ui); font-size:12px; color:var(--text-muted);">${sampleMean}</small></div>` : ''}
                    <div style="font-size:11.5px; color:var(--text-muted);">${toneNames[tone - 1]}</div>
                  </button>
                `;
              })
              .join('')}
          </div>
        </div>

        <div class="pinyin-table-wrap">
          <table class="pinyin-table">
            <thead>
              <tr>
                <th>∅ / 声母</th>
                ${PINYIN_FINALS.slice(0, 16).map((f) => `<th>${f}</th>`).join('')}
              </tr>
            </thead>
            <tbody>
              ${PINYIN_INITIALS.map(
                (init) => `
                  <tr>
                    <th>${init || '∅'}</th>
                    ${PINYIN_FINALS.slice(0, 16)
                      .map((fin) => {
                        const syl = getChartSyllable(init, fin);
                        if (!syl) return `<td style="background:var(--bg-subtle); opacity:0.35;"></td>`;
                        return `<td><button class="pinyin-cell-btn ${selectedSyllable === syl ? 'active' : ''}" data-syl="${syl}">${syl}</button></td>`;
                      })
                      .join('')}
                  </tr>
                `
              ).join('')}
            </tbody>
          </table>
        </div>
      `;

      body.querySelectorAll('[data-syl]').forEach((btn) => {
        btn.addEventListener('click', () => {
          selectedSyllable = btn.dataset.syl;
          render();
          // Speak first tone representative or syllable
          const g = TONE_TRAINER_ITEMS.find((x) => x.base === selectedSyllable);
          speakMandarin(g ? g.chars[0] : addToneMark(selectedSyllable, 1), { rate: speechRate, script });
        });
      });

      body.querySelectorAll('[data-play-tone]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const tone = Number(btn.dataset.playTone);
          const textToSpeak = matchedGroup ? matchedGroup.chars[tone - 1] : addToneMark(selectedSyllable, tone);
          speakMandarin(textToSpeak, { rate: speechRate, script });
        });
      });
      return;
    }

    // ── TAB 2: Tone Ear Trainer ──────────────────────────────────────────
    if (activeTab === 'trainer') {
      if (!currentQ) pickQuestion();
      const acc = trainerTotal ? Math.round((trainerCorrect / trainerTotal) * 100) : 100;

      const pairChoices = currentQ.type === 'pair'
        ? [...new Set([currentQ.key, '1+2', '2+1', '3+1', '4+4', '2+2', '1+4', '4+2', '2+3', '3+3'])]
            .slice(0, 6)
            .sort(() => Math.random() - 0.5)
        : [];

      body.innerHTML = `
        <div class="srs-stage">
          <div class="card" style="text-align:center; display:flex; flex-direction:column; align-items:center; gap:16px;">
            <div style="display:flex; justify-content:space-between; width:100%; align-items:center; flex-wrap:wrap; gap:8px;">
              <div class="segmented">
                <button class="seg-btn ${trainerMode === 'single' ? 'active' : ''}" data-tmode="single">${t('pinyin.singleTone')}</button>
                <button class="seg-btn ${trainerMode === 'pair' ? 'active' : ''}" data-tmode="pair">${t('pinyin.tonePair')}</button>
              </div>
              <div style="display:flex; gap:10px;">
                <span class="badge badge-accent">🔥 ${t('pinyin.streak')}: ${trainerStreak}</span>
                <span class="badge badge-jade">🎯 ${t('pinyin.accuracy')}: ${acc}%</span>
              </div>
            </div>

            <p style="margin:0; color:var(--text-secondary);">${t('pinyin.trainerDesc')}</p>

            <div style="display:flex; gap:10px;">
              <button class="btn btn-primary" id="tr-play">🔊 ${t('pinyin.playAudio')}</button>
              <button class="btn" id="tr-slow">🐢 ${t('pinyin.playSlow')}</button>
            </div>

            ${
              currentQ.type === 'single'
                ? `
                  <div class="tone-cards-grid" style="width:100%;">
                    ${[1, 2, 3, 4]
                      .map(
                        (tone) => `
                          <button class="tone-card" data-answer="${tone}">
                            ${PITCH_SVGS[tone]}
                            <strong class="tone-${tone}">${toneNames[tone - 1]}</strong>
                          </button>
                        `
                      )
                      .join('')}
                  </div>
                `
                : `
                  <div style="display:grid; grid-template-columns:repeat(3, 1fr); gap:10px; width:100%;">
                    ${pairChoices
                      .map(
                        (pair) => `
                          <button class="btn" style="font-size:17px; font-weight:800; padding:14px;" data-answer="${pair}">
                            ${pair}
                          </button>
                        `
                      )
                      .join('')}
                  </div>
                `
            }

            <div id="tr-feedback" style="min-height:48px;"></div>
          </div>
        </div>
      `;

      const speakQ = (slow = false) =>
        speakMandarin(currentQ.type === 'single' ? currentQ.char : currentQ.word, {
          rate: speechRate,
          script,
          slow
        });

      body.querySelector('#tr-play').addEventListener('click', () => speakQ(false));
      body.querySelector('#tr-slow').addEventListener('click', () => speakQ(true));
      setTimeout(() => speakQ(false), 120);

      body.querySelectorAll('[data-tmode]').forEach((b) => {
        b.addEventListener('click', () => {
          trainerMode = b.dataset.tmode;
          pickQuestion();
          render();
        });
      });

      body.querySelectorAll('[data-answer]').forEach((btn) => {
        btn.addEventListener('click', () => {
          if (answered) return;
          answered = true;
          trainerTotal++;
          const guess = btn.dataset.answer;
          const expected = currentQ.type === 'single' ? String(currentQ.tone) : currentQ.key;
          const ok = guess === expected;
          if (ok) {
            trainerCorrect++;
            trainerStreak++;
          } else {
            trainerStreak = 0;
          }

          btn.style.borderColor = ok ? 'var(--jade)' : 'var(--accent)';
          btn.style.background = ok ? 'var(--jade-soft)' : 'var(--accent-soft)';

          const fb = body.querySelector('#tr-feedback');
          const displayGlyph = currentQ.type === 'single' ? currentQ.char : currentQ.word;
          fb.innerHTML = `
            <div style="font-size:16px; font-weight:800; color:${ok ? 'var(--jade)' : 'var(--accent)'}; margin-bottom:8px;">
              ${ok ? `✓ ${t('review.correct')}` : `✕ ${t('review.incorrect')} ${expected}`}
              — <span class="hanzi-font" style="font-size:22px;">${displayGlyph}</span> (${currentQ.pinyin}: ${currentQ.meaning})
            </div>
            <button class="btn btn-primary btn-sm" id="tr-next">${t('pinyin.nextQuestion')} →</button>
          `;
          fb.querySelector('#tr-next').addEventListener('click', () => {
            pickQuestion();
            render();
          });
        });
      });
      return;
    }

    // ── TAB 3: Tone Sandhi & Pronunciation Rules ─────────────────────────
    body.innerHTML = `
      <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(300px, 1fr)); gap:14px;">
        ${TONE_RULES.map(
          (r) => `
            <div class="card">
              <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; margin-bottom:8px;">
                <strong style="font-size:15.5px;">${lang === 'pt' ? r.titlePt : r.titleEn}</strong>
                <button class="btn btn-soft btn-sm" data-say-rule="${r.sample}">🔊 ${r.sample}</button>
              </div>
              <p style="margin:0; font-size:14px; color:var(--text-secondary); line-height:1.6;">
                ${lang === 'pt' ? r.bodyPt : r.bodyEn}
              </p>
            </div>
          `
        ).join('')}
      </div>
    `;

    body.querySelectorAll('[data-say-rule]').forEach((b) => {
      b.addEventListener('click', () => speakMandarin(b.dataset.sayRule, { rate: speechRate, script }));
    });
  }

  render();
}
