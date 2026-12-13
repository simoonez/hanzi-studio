/* ==========================================================================
   View 6: Guided Mandarin Reader & Custom Text Analyzer
   ========================================================================== */

import { GRADED_STORIES } from '../data/pinyin.js';
import { findEntry, isChineseChar, extractUniqueHanzi } from '../data/dictionary.js';
import { speakMandarin, stopSpeaking } from '../core/speech.js';

export function renderReaderView(container, app) {
  const { t, state } = app;
  const { lang, script, speechRate } = state.settings;

  let activeTab = 'stories'; // 'stories' | 'custom'
  let storyId = GRADED_STORIES[0].id;
  let customText = '你好！我喜欢在iPad上学习汉字，每天练习写字和听发音。';
  let showPinyin = true;
  let showTrans = true;
  let inspectedChar = null;

  function renderTextTokens(text) {
    return [...text]
      .map((ch, idx) => {
        if (!isChineseChar(ch)) {
          return `<span style="margin-right:2px;">${ch}</span>`;
        }
        const entry = findEntry(ch);
        const toneCls = entry ? `tone-${entry.tone}` : '';
        const isSel = inspectedChar === ch;
        return `
          <span class="ruby-token ${isSel ? 'selected' : ''}" data-rchar="${ch}" data-idx="${idx}">
            ${showPinyin ? `<span class="ruby-py ${toneCls}">${entry ? entry.p : '·'}</span>` : ''}
            <span class="${toneCls}">${ch}</span>
          </span>
        `;
      })
      .join('');
  }

  function render() {
    const story = GRADED_STORIES.find((s) => s.id === storyId) || GRADED_STORIES[0];
    const activeText = activeTab === 'stories'
      ? (script === 'traditional' ? story.textT : story.textS)
      : customText;
    const inspectedEntry = inspectedChar ? findEntry(inspectedChar) : null;

    container.innerHTML = `
      <div class="view-max">
        <div class="section-header">
          <div>
            <h1 class="section-title">${t('reader.title')}</h1>
            <p class="section-subtitle">${t('reader.subtitle')}</p>
          </div>
          <div class="segmented">
            <button class="seg-btn ${activeTab === 'stories' ? 'active' : ''}" data-rdtab="stories">📚 ${t('reader.stories')}</button>
            <button class="seg-btn ${activeTab === 'custom' ? 'active' : ''}" data-rdtab="custom">📋 ${t('reader.customText')}</button>
          </div>
        </div>

        ${
          activeTab === 'stories'
            ? `
              <div style="display:flex; gap:8px; flex-wrap:wrap; margin-bottom:14px;">
                ${GRADED_STORIES.map(
                  (s) => `
                    <button class="btn btn-sm ${s.id === storyId ? 'btn-primary' : ''}" data-story="${s.id}">
                      <span class="badge" style="background:rgba(255,255,255,0.2); color:inherit; border:none;">${s.level}</span>
                      ${lang === 'pt' ? s.titlePt : s.titleEn}
                    </button>
                  `
                ).join('')}
              </div>
            `
            : `
              <div class="card card-compact" style="margin-bottom:14px;">
                <textarea class="textarea" id="reader-custom-ta" placeholder="${t('reader.pastePlaceholder')}">${customText}</textarea>
                <div style="display:flex; justify-content:flex-end; margin-top:8px;">
                  <button class="btn btn-primary btn-sm" id="btn-analyze-text">${t('reader.analyze')}</button>
                </div>
              </div>
            `
        }

        <div class="studio-grid" style="grid-template-columns: minmax(320px, 1.45fr) minmax(260px, 0.85fr);">
          <!-- Reader Pane -->
          <div class="card">
            <div style="display:flex; flex-wrap:wrap; justify-content:space-between; align-items:center; gap:8px; padding-bottom:12px; margin-bottom:14px; border-bottom:1px solid var(--border);">
              <div style="display:flex; gap:12px; align-items:center; flex-wrap:wrap;">
                <label style="display:inline-flex; align-items:center; gap:6px; font-size:13.5px; font-weight:600; cursor:pointer;">
                  <input type="checkbox" id="rd-toggle-py" ${showPinyin ? 'checked' : ''} /> ${t('reader.showPinyin')}
                </label>
                ${
                  activeTab === 'stories'
                    ? `
                      <label style="display:inline-flex; align-items:center; gap:6px; font-size:13.5px; font-weight:600; cursor:pointer;">
                        <input type="checkbox" id="rd-toggle-tr" ${showTrans ? 'checked' : ''} /> ${t('reader.showTranslation')}
                      </label>
                    `
                    : ''
                }
              </div>

              <div style="display:flex; gap:6px; flex-wrap:wrap;">
                <button class="btn btn-soft btn-sm" id="rd-speak">🔊 ${t('reader.readAloud')}</button>
                <button class="btn btn-sm" id="rd-speak-slow">🐢 ${t('common.slow')}</button>
                <button class="btn btn-primary btn-sm" id="rd-to-studio">✍️ ${t('reader.sendToStudio')}</button>
              </div>
            </div>

            <div class="reader-body">${renderTextTokens(activeText)}</div>

            ${
              activeTab === 'stories' && showTrans
                ? `
                  <div class="etymology-box" style="margin-top:18px; margin-bottom:0;">
                    <strong style="display:block; font-size:12px; color:var(--accent); margin-bottom:4px;">${t('reader.showTranslation')}</strong>
                    ${lang === 'pt' ? story.transPt : story.transEn}
                  </div>
                `
                : ''
            }
          </div>

          <!-- Tap-to-Inspect Side Card -->
          <div class="card">
            ${
              inspectedChar
                ? `
                  <div style="display:flex; align-items:center; gap:14px; margin-bottom:12px;">
                    <div class="hanzi-font ${inspectedEntry ? `tone-${inspectedEntry.tone}` : ''}" style="font-size:64px; line-height:1;">${inspectedChar}</div>
                    <div>
                      <div class="${inspectedEntry ? `tone-${inspectedEntry.tone}` : ''}" style="font-size:22px; font-weight:800;">
                        ${inspectedEntry ? inspectedEntry.p : inspectedChar}
                      </div>
                      <div style="font-size:15px; font-weight:600;">
                        ${inspectedEntry ? (lang === 'pt' ? inspectedEntry.pt : inspectedEntry.en) : t('studio.noDictEntry')}
                      </div>
                      ${inspectedEntry ? `<div style="font-size:13px; color:var(--text-muted);">${lang === 'pt' ? inspectedEntry.en : inspectedEntry.pt}</div>` : ''}
                    </div>
                  </div>
                  ${
                    inspectedEntry
                      ? `
                        <div class="meta-chips">
                          <span class="badge badge-accent">HSK ${inspectedEntry.hsk}</span>
                          <span class="badge">${t('common.radical')}: ${inspectedEntry.rad}</span>
                          <span class="badge">${inspectedEntry.strokes} ${t('common.strokes')}</span>
                        </div>
                        <div class="etymology-box">${lang === 'pt' ? inspectedEntry.etymPt : inspectedEntry.etymEn}</div>
                      `
                      : ''
                  }
                  <div style="display:flex; gap:8px; flex-wrap:wrap;">
                    <button class="btn btn-soft btn-sm" id="rd-char-speak">🔊 ${t('common.listen')}</button>
                    <button class="btn btn-primary btn-sm" id="rd-char-practice">✍️ ${t('common.practice')}</button>
                  </div>
                `
                : `
                  <div style="text-align:center; padding:32px 12px; color:var(--text-muted);">
                    <div style="font-size:38px; margin-bottom:8px;">👆</div>
                    <div style="font-size:14px;">${t('reader.tapHint')}</div>
                  </div>
                `
            }
          </div>
        </div>
      </div>
    `;

    // Wire events
    container.querySelectorAll('[data-rdtab]').forEach((b) => {
      b.addEventListener('click', () => {
        activeTab = b.dataset.rdtab;
        render();
      });
    });

    container.querySelectorAll('[data-story]').forEach((b) => {
      b.addEventListener('click', () => {
        storyId = b.dataset.story;
        inspectedChar = null;
        render();
      });
    });

    container.querySelector('#btn-analyze-text')?.addEventListener('click', () => {
      customText = container.querySelector('#reader-custom-ta').value;
      inspectedChar = null;
      render();
    });

    container.querySelector('#rd-toggle-py').addEventListener('change', (e) => {
      showPinyin = e.target.checked;
      render();
    });
    container.querySelector('#rd-toggle-tr')?.addEventListener('change', (e) => {
      showTrans = e.target.checked;
      render();
    });

    container.querySelector('#rd-speak').addEventListener('click', () => {
      speakMandarin(activeText, { rate: speechRate, script });
    });
    container.querySelector('#rd-speak-slow').addEventListener('click', () => {
      speakMandarin(activeText, { rate: speechRate, script, slow: true });
    });

    container.querySelector('#rd-to-studio').addEventListener('click', () => {
      const uniq = extractUniqueHanzi(activeText);
      if (!uniq.length) return;
      app.studioQueue = uniq;
      app.openStudioChar(uniq[0]);
    });

    container.querySelectorAll('[data-rchar]').forEach((tok) => {
      tok.addEventListener('click', () => {
        inspectedChar = tok.dataset.rchar;
        speakMandarin(inspectedChar, { rate: speechRate, script });
        render();
      });
    });

    container.querySelector('#rd-char-speak')?.addEventListener('click', () => {
      if (inspectedChar) speakMandarin(inspectedChar, { rate: speechRate, script });
    });
    container.querySelector('#rd-char-practice')?.addEventListener('click', () => {
      if (inspectedChar) app.openStudioChar(inspectedChar);
    });
  }

  render();
  return () => stopSpeaking();
}
