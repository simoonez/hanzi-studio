/* ==========================================================================
   View 8: Progress Analytics, Offline Pack Manager, Backup & Settings
   ========================================================================== */

import { HANZI_DB } from '../data/dictionary.js';
import {
  getState,
  updateSettings,
  getStreak,
  getTodayCount,
  getMasteredCount,
  getLast28DaysActivity,
  exportBackupJson,
  importBackupJson,
  resetAllProgress
} from '../core/storage.js';
import { getCachedStrokeCount, prefetchOfflinePack } from '../core/strokeLoader.js';

export function renderProgressView(container, app) {
  const { t, state } = app;
  const s = state.settings;
  const heatmap = getLast28DaysActivity();
  const steps = t('progress.ipadGuideSteps');

  container.innerHTML = `
    <div class="view-max">
      <div class="section-header">
        <div>
          <h1 class="section-title">${t('progress.title')}</h1>
          <p class="section-subtitle">${t('progress.subtitle')}</p>
        </div>
      </div>

      <!-- KPI Cards -->
      <div class="stats-grid">
        <div class="stat-card">
          <div class="stat-value" style="color:var(--accent);">🔥 ${getStreak()}</div>
          <div class="stat-label">${t('progress.statStreak')}</div>
        </div>
        <div class="stat-card">
          <div class="stat-value">${getTodayCount()} / ${s.dailyGoal}</div>
          <div class="stat-label">${t('progress.statToday')}</div>
        </div>
        <div class="stat-card">
          <div class="stat-value" style="color:var(--jade);">${getMasteredCount()}</div>
          <div class="stat-label">${t('progress.statMastered')}</div>
        </div>
        <div class="stat-card">
          <div class="stat-value" style="color:var(--gold);">${state.xp || 0}</div>
          <div class="stat-label">${t('progress.statXP')}</div>
        </div>
      </div>

      <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(320px, 1fr)); gap:16px;">
        <!-- Settings Card -->
        <div class="card" style="display:flex; flex-direction:column; gap:14px;">
          <h2 style="margin:0; font-size:17px;">⚙️ ${t('progress.settingsTitle')}</h2>

          <div style="display:flex; justify-content:space-between; align-items:center; gap:10px;">
            <span style="font-weight:600;">${t('progress.language')}</span>
            <div class="segmented">
              <button class="seg-btn ${s.lang === 'pt' ? 'active' : ''}" data-set-lang="pt">🇧🇷 Português</button>
              <button class="seg-btn ${s.lang === 'en' ? 'active' : ''}" data-set-lang="en">🇺🇸 English</button>
            </div>
          </div>

          <div style="display:flex; justify-content:space-between; align-items:center; gap:10px;">
            <span style="font-weight:600;">${t('progress.script')}</span>
            <div class="segmented">
              <button class="seg-btn ${s.script === 'simplified' ? 'active' : ''}" data-set-script="simplified">简体 ${t('common.simplified')}</button>
              <button class="seg-btn ${s.script === 'traditional' ? 'active' : ''}" data-set-script="traditional">繁體 ${t('common.traditional')}</button>
            </div>
          </div>

          <div style="display:flex; justify-content:space-between; align-items:center; gap:10px;">
            <span style="font-weight:600;">${t('progress.theme')}</span>
            <div class="segmented">
              <button class="seg-btn ${s.theme === 'light' ? 'active' : ''}" data-set-theme="light">☀️ ${t('progress.themeLight')}</button>
              <button class="seg-btn ${s.theme === 'dark' ? 'active' : ''}" data-set-theme="dark">🌙 ${t('progress.themeDark')}</button>
            </div>
          </div>

          <label style="display:flex; justify-content:space-between; align-items:center; cursor:pointer;">
            <span style="font-weight:600;">${t('progress.toneColors')}</span>
            <input type="checkbox" id="set-tone-colors" ${s.toneColors ? 'checked' : ''} style="width:20px; height:20px;" />
          </label>

          <div style="display:flex; justify-content:space-between; align-items:center; gap:10px;">
            <span style="font-weight:600;">${t('progress.dailyGoal')}</span>
            <select id="set-daily-goal" class="select" style="width:auto;">
              ${[5, 10, 15, 20, 30, 50]
                .map((n) => `<option value="${n}" ${s.dailyGoal === n ? 'selected' : ''}>${n}</option>`)
                .join('')}
            </select>
          </div>

          <div style="display:flex; justify-content:space-between; align-items:center; gap:10px;">
            <span style="font-weight:600;">${t('progress.speechRate')} (${s.speechRate}x)</span>
            <input type="range" id="set-speech-rate" min="0.55" max="1.2" step="0.05" value="${s.speechRate}" style="width:130px;" />
          </div>
        </div>

        <!-- Activity Heatmap + iPad Install Guide -->
        <div style="display:flex; flex-direction:column; gap:16px;">
          <div class="card">
            <h2 style="margin:0 0 12px; font-size:17px;">📅 ${t('progress.heatmapTitle')}</h2>
            <div class="heatmap-grid">
              ${heatmap
                .map((d) => {
                  const lvl = d.count === 0 ? '' : d.count < 3 ? 'l1' : d.count < 6 ? 'l2' : d.count < 12 ? 'l3' : 'l4';
                  return `<div class="heatmap-cell ${lvl}" title="${d.date}: ${d.count}"></div>`;
                })
                .join('')}
            </div>
          </div>

          <div class="card">
            <h2 style="margin:0 0 10px; font-size:17px;">📱 ${t('progress.ipadGuideTitle')}</h2>
            <ol style="margin:0; padding-left:20px; font-size:13.5px; color:var(--text-secondary); display:flex; flex-direction:column; gap:6px;">
              ${steps.map((st) => `<li>${st}</li>`).join('')}
            </ol>
          </div>
        </div>

        <!-- Offline Cache & Backup -->
        <div class="card" style="grid-column: 1 / -1; display:flex; flex-direction:column; gap:12px;">
          <h2 style="margin:0; font-size:17px;">✈️ ${t('progress.offlineTitle')}</h2>
          <p style="margin:0; font-size:13.5px; color:var(--text-secondary);">${t('progress.offlineDesc')}</p>
          <div id="offline-cached-status" class="badge badge-jade" style="align-self:flex-start;">...</div>

          <div style="display:flex; flex-wrap:wrap; gap:10px; align-items:center;">
            <button class="btn btn-primary" id="btn-download-offline">⬇️ ${t('progress.downloadOffline')}</button>
            <button class="btn" id="btn-export-backup">💾 ${t('progress.exportBackup')}</button>
            <label class="btn" style="cursor:pointer;">
              📂 ${t('progress.importBackup')}
              <input type="file" id="input-import-backup" accept="application/json" hidden />
            </label>
            <button class="btn" id="btn-reset-progress" style="margin-left:auto; color:var(--accent);">🗑️ ${t('progress.resetData')}</button>
          </div>
        </div>
      </div>
    </div>
  `;

  // Update cached stroke count
  const statusEl = container.querySelector('#offline-cached-status');
  const refreshCached = async () => {
    const n = await getCachedStrokeCount();
    statusEl.textContent = t('progress.cachedCount', { n });
  };
  refreshCached();

  // Wire settings
  container.querySelectorAll('[data-set-lang]').forEach((b) =>
    b.addEventListener('click', () => app.setLang(b.dataset.setLang))
  );
  container.querySelectorAll('[data-set-script]').forEach((b) =>
    b.addEventListener('click', () => app.setScript(b.dataset.setScript))
  );
  container.querySelectorAll('[data-set-theme]').forEach((b) =>
    b.addEventListener('click', () => app.setTheme(b.dataset.setTheme))
  );

  container.querySelector('#set-tone-colors').addEventListener('change', (e) => {
    updateSettings({ toneColors: e.target.checked });
    app.applyThemeAndAttrs();
  });

  container.querySelector('#set-daily-goal').addEventListener('change', (e) => {
    updateSettings({ dailyGoal: Number(e.target.value) });
    app.refreshChrome();
    app.renderCurrentView();
  });

  container.querySelector('#set-speech-rate').addEventListener('change', (e) => {
    updateSettings({ speechRate: Number(e.target.value) });
    app.renderCurrentView();
  });

  // Offline download
  container.querySelector('#btn-download-offline').addEventListener('click', async (e) => {
    const btn = e.currentTarget;
    btn.disabled = true;
    const allChars = [];
    for (const item of HANZI_DB) {
      allChars.push(item.s);
      if (item.t && item.t !== item.s) allChars.push(item.t);
    }
    const okCount = await prefetchOfflinePack(allChars, (done, total) => {
      btn.textContent = t('progress.downloading', { done, total });
    });
    btn.disabled = false;
    btn.textContent = `⬇️ ${t('progress.downloadOffline')}`;
    await refreshCached();
    app.toast(`✓ ${t('progress.cachedCount', { n: okCount })}`);
  });

  // Backup export
  container.querySelector('#btn-export-backup').addEventListener('click', () => {
    const blob = new Blob([exportBackupJson()], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `hanzi-studio-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(a.href);
  });

  // Backup import
  container.querySelector('#input-import-backup').addEventListener('change', async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const txt = await file.text();
      importBackupJson(txt);
      app.applyThemeAndAttrs();
      app.refreshChrome();
      app.renderCurrentView();
      app.toast('✓ Backup importado!');
    } catch {
      app.toast('⚠️ Arquivo inválido');
    }
  });

  // Reset
  container.querySelector('#btn-reset-progress').addEventListener('click', () => {
    if (window.confirm(`${t('progress.resetData')}?`)) {
      resetAllProgress();
      app.refreshChrome();
      app.renderCurrentView();
    }
  });
}
