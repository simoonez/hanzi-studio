/* ==========================================================================
   View 1: Stroke Order & Writing Studio (Core HanziStroke Experience)
   ========================================================================== */

import {
  findEntry,
  getDisplayChar,
  getVariantChar,
  extractUniqueHanzi,
  isChineseChar
} from '../data/dictionary.js';
import {
  getState,
  updateSettings,
  isFavorite,
  toggleFavorite,
  recordPractice,
  addCharsToSrs,
  addCharToDeck,
  pushRecentChar
} from '../core/storage.js';
import { speakMandarin } from '../core/speech.js';
import {
  loadCharStrokeData,
  hanziWriterDataLoader,
  buildGridSvg,
  buildStrokeStepSvg
} from '../core/strokeLoader.js';
import { CalligraphyBrushCanvas } from '../core/brushCanvas.js';

export function renderStudioView(container, app) {
  const { t, state } = app;
  const settings = state.settings;
  const lang = settings.lang;

  // Ensure active character respects Simplified / Traditional toggle if it's in dictionary
  let activeChar = app.studioChar || '永';
  const entry = findEntry(activeChar);
  if (entry) {
    activeChar = getDisplayChar(entry, settings.script);
    app.studioChar = activeChar;
  }
  pushRecentChar(activeChar);

  // Build queue (either current list queue or recent characters)
  if (!app.studioQueue || !app.studioQueue.length) {
    app.studioQueue = ['永', '爱', '学', '好', '中', '国', '茶', '水'];
  }
  const displayQueue = app.studioQueue.map((ch) => {
    const e = findEntry(ch);
    return e ? getDisplayChar(e, settings.script) : ch;
  });
  if (!displayQueue.includes(activeChar)) {
    displayQueue.unshift(activeChar);
  }

  let mode = app.studioMode || 'trace'; // 'watch' | 'trace' | 'memory' | 'freehand'
  let speed = app.studioSpeed || 1;
  let writer = null;
  let brush = null;
  let strokeData = null;
  let currentStep = -1;
  let isLooping = false;
  let quizMistakes = 0;
  let quizStrokeIdx = 0;
  let freehandColor = settings.theme === 'dark' ? '#F4EFE7' : '#1C1917';
  let freehandSize = 18;
  let freehandGhost = true;

  const variantChar = entry ? getVariantChar(entry, settings.script) : null;
  const fav = isFavorite(activeChar);
  const inSrs = Boolean(state.srs[activeChar]);

  const toneClass = entry ? `tone-${entry.tone}` : '';
  const primaryMeaning = entry ? (lang === 'pt' ? entry.pt : entry.en) : '';
  const secondaryMeaning = entry ? (lang === 'pt' ? entry.en : entry.pt) : '';
  const etymText = entry ? (lang === 'pt' ? entry.etymPt : entry.etymEn) : '';
  const radName = entry ? (lang === 'pt' ? entry.radPt : entry.radEn) : '';

  container.innerHTML = `
    <div class="view-max">
      <!-- Quick Custom Phrase / Queue Loader -->
      <div class="card card-compact" style="margin-bottom: 16px;">
        <div style="display:flex; gap:8px; flex-wrap:wrap; align-items:center; margin-bottom:10px;">
          <input
            type="text"
            id="studio-custom-input"
            class="input"
            style="flex:1; min-width:220px;"
            placeholder="${t('studio.practiceCustomPlaceholder')}"
          />
          <button class="btn btn-primary" id="studio-load-btn">${t('studio.loadChars')}</button>
        </div>
        <div class="char-queue-bar" id="studio-queue-bar">
          ${displayQueue
            .map((ch) => {
              const isActive = ch === activeChar;
              const status = state.mastery[ch]?.status || '';
              return `<button class="queue-pill ${isActive ? 'active' : ''} ${status === 'mastered' ? 'done' : ''}" data-qchar="${ch}">${ch}</button>`;
            })
            .join('')}
        </div>
      </div>

      <!-- Main iPad Split Workspace -->
      <div class="studio-grid">
        <!-- LEFT COLUMN: Interactive Calligraphy Canvas -->
        <div class="card canvas-card">
          <!-- Mode Tabs -->
          <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; flex-wrap:wrap;">
            <div class="segmented" id="studio-mode-seg">
              <button class="seg-btn ${mode === 'watch' ? 'active' : ''}" data-mode="watch">▶ ${t('studio.modeWatch')}</button>
              <button class="seg-btn ${mode === 'trace' ? 'active' : ''}" data-mode="trace">✍️ ${t('studio.modeTrace')}</button>
              <button class="seg-btn ${mode === 'memory' ? 'active' : ''}" data-mode="memory">🧠 ${t('studio.modeMemory')}</button>
              <button class="seg-btn ${mode === 'freehand' ? 'active' : ''}" data-mode="freehand">🖌️ ${t('studio.modeFreehand')}</button>
            </div>
          </div>

          <!-- Canvas Stage -->
          <div class="canvas-stage-wrap" id="canvas-stage-wrap">
            <div id="canvas-grid-layer">${buildGridSvg(settings.gridType)}</div>
            <div class="canvas-overlay-badge" id="canvas-status-badge">${t('common.loading')}</div>
            <div class="hanzi-writer-target" id="hanzi-writer-target"></div>
            <div class="freehand-ghost" id="freehand-ghost" hidden>${activeChar}</div>
            <canvas class="freehand-canvas" id="freehand-canvas" hidden></canvas>
            <div class="seal-stamp" id="seal-stamp">${t('studio.perfectStamp')}</div>
          </div>

          <!-- Dynamic Mode Controls -->
          <div id="studio-mode-controls" class="canvas-controls-row"></div>

          <!-- Grid & Radical Toolbar -->
          <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; padding-top:8px; border-top:1px solid var(--border);">
            <div class="segmented" id="grid-seg">
              <button class="seg-btn ${settings.gridType === 'tian' ? 'active' : ''}" data-grid="tian">${t('studio.gridTian')}</button>
              <button class="seg-btn ${settings.gridType === 'mi' ? 'active' : ''}" data-grid="mi">${t('studio.gridMi')}</button>
              <button class="seg-btn ${settings.gridType === 'jiu' ? 'active' : ''}" data-grid="jiu">${t('studio.gridJiu')}</button>
              <button class="seg-btn ${settings.gridType === 'none' ? 'active' : ''}" data-grid="none">${t('studio.gridNone')}</button>
            </div>
            <label style="display:inline-flex; align-items:center; gap:6px; font-size:13px; font-weight:600; cursor:pointer;">
              <input type="checkbox" id="toggle-radical-hl" ${settings.highlightRadical ? 'checked' : ''} />
              <span>${t('studio.radicalHighlight')}</span>
            </label>
          </div>

          <div style="font-size:12px; color:var(--text-muted); text-align:center;">
            ✏️ ${t('studio.pencilTip')}
          </div>
        </div>

        <!-- RIGHT COLUMN: Character Inspector + Progressive Stroke Order Strip -->
        <div style="display:flex; flex-direction:column; gap:16px;">
          <!-- Inspector Card -->
          <div class="card">
            <div class="inspector-head">
              <div class="inspector-char-group">
                <div class="inspector-big-char ${toneClass}">${activeChar}</div>
                <div>
                  ${
                    entry
                      ? `
                        <div class="inspector-pinyin ${toneClass}">${entry.p}</div>
                        <div class="inspector-meaning">${primaryMeaning}</div>
                        <div class="inspector-meaning-alt">${secondaryMeaning}</div>
                      `
                      : `
                        <div class="inspector-pinyin">${activeChar}</div>
                        <div class="inspector-meaning" style="font-size:13px;">${t('studio.noDictEntry')}</div>
                      `
                  }
                </div>
              </div>

              <div style="display:flex; gap:6px; flex-wrap:wrap;">
                <button class="btn btn-soft btn-sm" id="btn-speak">🔊 ${t('common.listen')}</button>
                <button class="btn btn-sm" id="btn-speak-slow">🐢 ${t('common.slow')}</button>
              </div>
            </div>

            <!-- Metadata Badges -->
            <div class="meta-chips" id="inspector-meta-chips">
              ${entry ? `<span class="badge badge-accent">HSK ${entry.hsk}</span>` : ''}
              ${entry ? `<span class="badge">${t('common.radical')}: <strong class="hanzi-font" style="font-size:14px;">${entry.rad}</strong> (${radName})</span>` : ''}
              <span class="badge" id="stroke-count-badge">${entry ? `${entry.strokes} ${t('common.strokes')}` : '...'}</span>
              ${
                variantChar
                  ? `<button class="badge badge-gold" id="btn-switch-variant" style="cursor:pointer;">${t('studio.variantLabel')}: <strong class="hanzi-font" style="font-size:14px;">${variantChar}</strong> ⇄</button>`
                  : ''
              }
            </div>

            <!-- Quick Study Actions -->
            <div style="display:flex; flex-wrap:wrap; gap:8px; margin-bottom:16px;">
              <button class="btn btn-sm ${fav ? 'btn-soft' : ''}" id="btn-fav">${fav ? '★' : '☆'} ${t('common.favorite')}</button>
              <button class="btn btn-sm ${inSrs ? 'btn-jade' : ''}" id="btn-add-srs">🧠 ${t('common.addToSrs')}</button>
              <button class="btn btn-sm" id="btn-add-deck">📁 ${t('common.addToDeck')}</button>
              <button class="btn btn-sm" id="btn-open-ws">🖨️ ${t('studio.openWorksheet')}</button>
            </div>

            <!-- Etymology / Mnemonic -->
            ${
              etymText
                ? `
                  <div class="etymology-box">
                    <div style="font-size:11.5px; font-weight:800; text-transform:uppercase; letter-spacing:0.04em; color:var(--accent); margin-bottom:3px;">
                      💡 ${t('studio.etymology')}
                    </div>
                    ${etymText}
                  </div>
                `
                : ''
            }

            <!-- Example Words & Sentences -->
            ${
              entry && entry.ex?.length
                ? `
                  <div>
                    <div style="font-size:13px; font-weight:800; margin-bottom:8px; color:var(--text-secondary);">
                      💬 ${t('studio.examples')}
                    </div>
                    <div class="example-list">
                      ${entry.ex
                        .map(([exS, exT, exPy, exPt, exEn]) => {
                          const word = settings.script === 'traditional' ? exT : exS;
                          const trans = lang === 'pt' ? exPt : exEn;
                          const charSpans = [...word]
                            .map((c) =>
                              isChineseChar(c)
                                ? `<button class="clickable-char" data-jump="${c}" title="${t('common.practice')}">${c}</button>`
                                : `<span>${c}</span>`
                            )
                            .join('');
                          return `
                            <div class="example-row">
                              <div>
                                <div class="example-hanzi">${charSpans}</div>
                                <div style="font-size:12.5px; color:var(--text-secondary);">
                                  <strong>${exPy}</strong> — ${trans}
                                </div>
                              </div>
                              <button class="btn btn-icon btn-sm" data-say="${word}" title="${t('common.listen')}">🔊</button>
                            </div>
                          `;
                        })
                        .join('')}
                    </div>
                  </div>
                `
                : ''
            }
          </div>

          <!-- Progressive Step-by-Step Stroke Order Strip -->
          <div class="card card-compact">
            <div style="display:flex; justify-content:space-between; align-items:baseline; margin-bottom:6px; gap:8px; flex-wrap:wrap;">
              <strong style="font-size:14px;">🖌️ ${t('studio.strokeOrderStrip')}</strong>
              <span style="font-size:12px; color:var(--text-muted);">${t('studio.strokeOrderHint')}</span>
            </div>
            <div class="stroke-strip" id="stroke-strip">
              <span style="font-size:13px; color:var(--text-muted);">${t('common.loading')}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;

  // ── Helper References ───────────────────────────────────────────────────
  const targetEl = container.querySelector('#hanzi-writer-target');
  const freehandCanvas = container.querySelector('#freehand-canvas');
  const freehandGhostEl = container.querySelector('#freehand-ghost');
  const statusBadge = container.querySelector('#canvas-status-badge');
  const sealStamp = container.querySelector('#seal-stamp');
  const controlsEl = container.querySelector('#studio-mode-controls');
  const strokeStripEl = container.querySelector('#stroke-strip');

  function getCssVar(name) {
    return getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  }

  function showSeal() {
    sealStamp.classList.add('show');
    setTimeout(() => sealStamp.classList.remove('show'), 2200);
  }

  function destroyBrush() {
    if (brush) {
      brush.destroy();
      brush = null;
    }
  }

  function renderStrokeStrip() {
    if (!strokeData || !strokeData.strokes) return;
    const total = strokeData.strokes.length;
    const badge = container.querySelector('#stroke-count-badge');
    if (badge) badge.textContent = `${total} ${total === 1 ? t('common.stroke') : t('common.strokes')}`;

    strokeStripEl.innerHTML = strokeData.strokes
      .map(
        (_, i) => `
          <button class="stroke-step-card ${currentStep === i ? 'active' : ''}" data-step="${i}">
            ${buildStrokeStepSvg(strokeData, i, { size: 52 })}
            <span class="stroke-step-num">${i + 1}</span>
          </button>
        `
      )
      .join('');

    strokeStripEl.querySelectorAll('[data-step]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.step);
        if (mode !== 'watch') {
          setMode('watch');
        }
        currentStep = idx;
        highlightStepCard(idx);
        if (writer) {
          writer.showCharacter();
          writer.animateStroke(idx);
        }
        statusBadge.textContent = `${idx + 1} / ${strokeData.strokes.length}`;
      });
    });
  }

  function highlightStepCard(idx) {
    strokeStripEl.querySelectorAll('.stroke-step-card').forEach((el) => {
      el.classList.toggle('active', Number(el.dataset.step) === idx);
    });
  }

  function renderModeControls() {
    if (mode === 'watch') {
      controlsEl.innerHTML = `
        <button class="btn btn-primary btn-sm" id="ctrl-play">▶ ${t('studio.play')}</button>
        <button class="btn btn-sm ${isLooping ? 'btn-soft' : ''}" id="ctrl-loop">🔁 ${t('studio.loop')}</button>
        <button class="btn btn-sm" id="ctrl-prev-stroke">⏮ ${t('studio.stepBack')}</button>
        <button class="btn btn-sm" id="ctrl-next-stroke">⏭ ${t('studio.stepNext')}</button>
        <select class="select" id="ctrl-speed" style="width:auto; min-height:35px; padding:4px 10px;">
          <option value="0.55" ${speed === 0.55 ? 'selected' : ''}>0.5x</option>
          <option value="1" ${speed === 1 ? 'selected' : ''}>1.0x</option>
          <option value="1.8" ${speed === 1.8 ? 'selected' : ''}>1.8x</option>
        </select>
      `;

      controlsEl.querySelector('#ctrl-play').addEventListener('click', () => {
        isLooping = false;
        currentStep = -1;
        highlightStepCard(-1);
        if (writer) writer.animateCharacter();
      });
      controlsEl.querySelector('#ctrl-loop').addEventListener('click', () => {
        isLooping = !isLooping;
        renderModeControls();
        if (writer) {
          if (isLooping) writer.loopCharacterAnimation();
          else writer.animateCharacter();
        }
      });
      controlsEl.querySelector('#ctrl-prev-stroke').addEventListener('click', () => {
        if (!strokeData || !writer) return;
        currentStep = currentStep <= 0 ? strokeData.strokes.length - 1 : currentStep - 1;
        highlightStepCard(currentStep);
        writer.animateStroke(currentStep);
        statusBadge.textContent = `${currentStep + 1} / ${strokeData.strokes.length}`;
      });
      controlsEl.querySelector('#ctrl-next-stroke').addEventListener('click', () => {
        if (!strokeData || !writer) return;
        currentStep = (currentStep + 1) % strokeData.strokes.length;
        highlightStepCard(currentStep);
        writer.animateStroke(currentStep);
        statusBadge.textContent = `${currentStep + 1} / ${strokeData.strokes.length}`;
      });
      controlsEl.querySelector('#ctrl-speed').addEventListener('change', (e) => {
        speed = Number(e.target.value);
        app.studioSpeed = speed;
        initWriter();
      });
    } else if (mode === 'trace' || mode === 'memory') {
      controlsEl.innerHTML = `
        <button class="btn btn-soft btn-sm" id="ctrl-hint">💡 ${t('common.hint')}</button>
        <button class="btn btn-sm" id="ctrl-restart">↺ ${t('studio.restart')}</button>
        <button class="btn btn-sm" id="ctrl-next-char">${t('common.next')} →</button>
      `;
      controlsEl.querySelector('#ctrl-hint').addEventListener('click', () => {
        if (writer && strokeData) {
          const targetIdx = Math.min(quizStrokeIdx, strokeData.strokes.length - 1);
          writer.highlightStroke(targetIdx);
        }
      });
      controlsEl.querySelector('#ctrl-restart').addEventListener('click', () => {
        startQuiz();
      });
      controlsEl.querySelector('#ctrl-next-char').addEventListener('click', () => {
        const idx = displayQueue.indexOf(activeChar);
        const next = displayQueue[(idx + 1) % displayQueue.length];
        app.openStudioChar(next);
      });
    } else if (mode === 'freehand') {
      const colors = [
        { hex: settings.theme === 'dark' ? '#F4EFE7' : '#1C1917', label: 'Sumi' },
        { hex: '#C83E37', label: 'Vermilion' },
        { hex: '#2A7B63', label: 'Jade' },
        { hex: '#3664B5', label: 'Indigo' }
      ];
      controlsEl.innerHTML = `
        <div style="display:flex; gap:6px; align-items:center;">
          ${colors
            .map(
              (c) => `
                <button
                  data-ink="${c.hex}"
                  title="${c.label}"
                  style="width:28px; height:28px; border-radius:50%; background:${c.hex}; border:2.5px solid ${freehandColor === c.hex ? 'var(--accent)' : 'var(--border-strong)'};"
                ></button>
              `
            )
            .join('')}
        </div>
        <input type="range" id="brush-size" min="8" max="34" value="${freehandSize}" style="width:90px;" title="Tamanho" />
        <label style="display:inline-flex; align-items:center; gap:4px; font-size:12.5px; font-weight:600; cursor:pointer;">
          <input type="checkbox" id="toggle-ghost" ${freehandGhost ? 'checked' : ''} /> ${t('studio.ghostGuide')}
        </label>
        <button class="btn btn-sm" id="brush-undo">↩ ${t('common.undo')}</button>
        <button class="btn btn-sm" id="brush-clear">🗑️ ${t('common.clear')}</button>
        <button class="btn btn-soft btn-sm" id="brush-save">💾 ${t('studio.savePng')}</button>
      `;

      controlsEl.querySelectorAll('[data-ink]').forEach((b) => {
        b.addEventListener('click', () => {
          freehandColor = b.dataset.ink;
          if (brush) brush.setColor(freehandColor);
          renderModeControls();
        });
      });
      controlsEl.querySelector('#brush-size').addEventListener('input', (e) => {
        freehandSize = Number(e.target.value);
        if (brush) brush.setSize(freehandSize);
      });
      controlsEl.querySelector('#toggle-ghost').addEventListener('change', (e) => {
        freehandGhost = e.target.checked;
        freehandGhostEl.hidden = !freehandGhost;
      });
      controlsEl.querySelector('#brush-undo').addEventListener('click', () => brush?.undo());
      controlsEl.querySelector('#brush-clear').addEventListener('click', () => brush?.clear());
      controlsEl.querySelector('#brush-save').addEventListener('click', () => brush?.exportPng(activeChar));
    }
  }

  function startQuiz() {
    if (!writer || !strokeData) return;
    quizMistakes = 0;
    quizStrokeIdx = 0;
    const total = strokeData.strokes.length;
    statusBadge.textContent = `0 / ${total} · ${t('studio.mistakes')}: 0`;
    sealStamp.classList.remove('show');

    if (mode === 'trace') writer.showOutline();
    else writer.hideOutline();

    writer.quiz({
      showHintAfterMisses: mode === 'memory' ? 3 : 2,
      highlightOnComplete: true,
      onMistake() {
        quizMistakes++;
        statusBadge.textContent = `${quizStrokeIdx} / ${total} · ${t('studio.mistakes')}: ${quizMistakes}`;
      },
      onCorrectStroke(data) {
        quizStrokeIdx = data.strokeNum + 1;
        highlightStepCard(data.strokeNum);
        statusBadge.textContent = `${quizStrokeIdx} / ${total} · ${t('studio.mistakes')}: ${quizMistakes}`;
      },
      onComplete(summary) {
        const m = summary.totalMistakes || 0;
        recordPractice(activeChar, { mistakes: m, xpGain: m === 0 ? 20 : 12 });
        app.refreshChrome();
        showSeal();
        speakMandarin(activeChar, { rate: settings.speechRate, script: settings.script });
        app.toast(m === 0 ? `${activeChar} — ${t('studio.greatJob')} (+20 XP)` : `${activeChar} — ${t('studio.completedWithMistakes', { n: m })}`);
        // Update queue pill done indicator
        const pill = container.querySelector(`[data-qchar="${activeChar}"]`);
        if (pill && state.mastery[activeChar]?.status === 'mastered') {
          pill.classList.add('done');
        }
      }
    });
  }

  async function initWriter() {
    destroyBrush();
    freehandCanvas.hidden = true;
    freehandGhostEl.hidden = true;
    targetEl.hidden = false;
    targetEl.innerHTML = '';

    if (mode === 'freehand') {
      targetEl.hidden = true;
      freehandCanvas.hidden = false;
      freehandGhostEl.hidden = !freehandGhost;
      statusBadge.textContent = `🖌️ ${t('studio.modeFreehand')}`;
      brush = new CalligraphyBrushCanvas(freehandCanvas, {
        color: freehandColor,
        baseSize: freehandSize
      });
      renderModeControls();
      return;
    }

    statusBadge.textContent = t('common.loading');
    try {
      strokeData = await loadCharStrokeData(activeChar);
      renderStrokeStrip();
    } catch {
      statusBadge.textContent = '⚠️ Offline';
      targetEl.innerHTML = `<div style="padding:24px; text-align:center; font-size:13.5px; color:var(--text-secondary);">${t('common.offlineError')}</div>`;
      return;
    }

    if (typeof window.HanziWriter === 'undefined') {
      targetEl.innerHTML = buildStrokeStepSvg(strokeData, strokeData.strokes.length, { size: 320 });
      statusBadge.textContent = activeChar;
      return;
    }

    const rect = targetEl.getBoundingClientRect();
    const size = Math.max(240, Math.round(rect.width || 360));

    writer = window.HanziWriter.create(targetEl, activeChar, {
      width: size,
      height: size,
      padding: Math.round(size * 0.08),
      showOutline: mode !== 'memory',
      showCharacter: mode === 'watch',
      strokeColor: getCssVar('--stroke-ink') || '#1C1917',
      outlineColor: getCssVar('--stroke-outline') || '#E2D9CC',
      radicalColor: settings.highlightRadical ? (getCssVar('--stroke-radical') || '#C83E37') : null,
      drawingColor: getCssVar('--accent') || '#C83E37',
      highlightColor: getCssVar('--gold') || '#B67D28',
      drawingWidth: 26,
      strokeAnimationSpeed: speed,
      delayBetweenStrokes: Math.round(320 / speed),
      delayBetweenLoops: 1200,
      charDataLoader: hanziWriterDataLoader
    });

    renderModeControls();

    if (mode === 'watch') {
      statusBadge.textContent = `${strokeData.strokes.length} ${t('common.strokes')}`;
      writer.animateCharacter();
    } else {
      startQuiz();
    }
  }

  function setMode(nextMode) {
    mode = nextMode;
    app.studioMode = nextMode;
    isLooping = false;
    container.querySelectorAll('#studio-mode-seg .seg-btn').forEach((b) => {
      b.classList.toggle('active', b.dataset.mode === mode);
    });
    initWriter();
  }

  // ── Event Wiring ────────────────────────────────────────────────────────
  container.querySelectorAll('#studio-mode-seg .seg-btn').forEach((btn) => {
    btn.addEventListener('click', () => setMode(btn.dataset.mode));
  });

  container.querySelectorAll('#grid-seg .seg-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      updateSettings({ gridType: btn.dataset.grid });
      container.querySelector('#canvas-grid-layer').innerHTML = buildGridSvg(btn.dataset.grid);
      container.querySelectorAll('#grid-seg .seg-btn').forEach((b) =>
        b.classList.toggle('active', b.dataset.grid === btn.dataset.grid)
      );
    });
  });

  container.querySelector('#toggle-radical-hl').addEventListener('change', (e) => {
    updateSettings({ highlightRadical: e.target.checked });
    if (mode !== 'freehand') initWriter();
  });

  container.querySelectorAll('[data-qchar]').forEach((btn) => {
    btn.addEventListener('click', () => app.openStudioChar(btn.dataset.qchar));
  });

  const loadCustom = () => {
    const val = container.querySelector('#studio-custom-input').value.trim();
    const chars = extractUniqueHanzi(val);
    if (!chars.length) return;
    app.studioQueue = chars;
    app.openStudioChar(chars[0]);
  };
  container.querySelector('#studio-load-btn').addEventListener('click', loadCustom);
  container.querySelector('#studio-custom-input').addEventListener('keydown', (e) => {
    if (e.key === 'Enter') loadCustom();
  });

  container.querySelector('#btn-speak').addEventListener('click', () => {
    speakMandarin(activeChar, { rate: settings.speechRate, script: settings.script });
  });
  container.querySelector('#btn-speak-slow').addEventListener('click', () => {
    speakMandarin(activeChar, { rate: settings.speechRate, script: settings.script, slow: true });
  });

  const variantBtn = container.querySelector('#btn-switch-variant');
  if (variantBtn) {
    variantBtn.addEventListener('click', () => {
      const nextScript = settings.script === 'simplified' ? 'traditional' : 'simplified';
      app.setScript(nextScript);
    });
  }

  container.querySelector('#btn-fav').addEventListener('click', () => {
    toggleFavorite(activeChar);
    app.renderCurrentView();
  });

  container.querySelector('#btn-add-srs').addEventListener('click', () => {
    const added = addCharsToSrs([activeChar]);
    app.refreshChrome();
    app.toast(added ? t('studio.inSrs') : t('studio.alreadyInSrs'));
    app.renderCurrentView();
  });

  container.querySelector('#btn-add-deck').addEventListener('click', () => {
    const decks = getState().customDecks;
    app.openModal(`
      <h3 style="margin:0 0 12px;">📁 ${t('common.addToDeck')}: <span class="hanzi-font">${activeChar}</span></h3>
      <div style="display:flex; flex-direction:column; gap:8px; margin-bottom:14px;">
        ${decks
          .map(
            (d) => `
              <button class="btn" style="justify-content:space-between;" data-pick-deck="${d.id}">
                <span>${d.name}</span>
                <span class="badge">${d.chars.length}</span>
              </button>
            `
          )
          .join('')}
      </div>
      <div style="display:flex; justify-content:flex-end;">
        <button class="btn" data-close-modal>${t('common.close')}</button>
      </div>
    `, (modalEl) => {
      modalEl.querySelectorAll('[data-pick-deck]').forEach((btn) => {
        btn.addEventListener('click', () => {
          addCharToDeck(btn.dataset.pickDeck, activeChar);
          app.closeModal();
          app.toast(`${activeChar} → ✓`);
        });
      });
    });
  });

  container.querySelector('#btn-open-ws').addEventListener('click', () => {
    app.worksheetChars = displayQueue.slice(0, 12).join('');
    app.navigate('worksheet');
  });

  container.querySelectorAll('[data-jump]').forEach((btn) => {
    btn.addEventListener('click', () => app.openStudioChar(btn.dataset.jump));
  });
  container.querySelectorAll('[data-say]').forEach((btn) => {
    btn.addEventListener('click', () => {
      speakMandarin(btn.dataset.say, { rate: settings.speechRate, script: settings.script });
    });
  });

  // Boot writer & load stroke breakdown
  initWriter();

  // Also load stroke strip even when starting in freehand mode
  if (mode === 'freehand') {
    loadCharStrokeData(activeChar)
      .then((d) => {
        strokeData = d;
        renderStrokeStrip();
      })
      .catch(() => {});
  }

  return () => {
    destroyBrush();
  };
}
