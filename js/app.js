/* ==========================================================================
   墨韵 Hanzi Studio — Main App Shell, Router, Global Search & State Wiring
   ========================================================================== */

import { createTranslator } from './i18n.js';
import { searchDictionary, getDisplayChar, extractUniqueHanzi } from './data/dictionary.js';
import {
  getState,
  updateSettings,
  getStreak,
  getTodayCount,
  getDueSrsChars
} from './core/storage.js';
import { renderStudioView } from './views/studioView.js';
import { renderLibraryView } from './views/libraryView.js';
import { renderReviewView } from './views/reviewView.js';
import { renderPhrasesView } from './views/phrasesView.js';
import { renderPinyinView } from './views/pinyinView.js';
import { renderRadicalsView } from './views/radicalsView.js';
import { renderReaderView } from './views/readerView.js';
import { renderWorksheetView } from './views/worksheetView.js';
import { renderProgressView } from './views/progressView.js';

const VIEWS = {
  studio: renderStudioView,
  library: renderLibraryView,
  review: renderReviewView,
  phrases: renderPhrasesView,
  pinyin: renderPinyinView,
  radicals: renderRadicalsView,
  reader: renderReaderView,
  worksheet: renderWorksheetView,
  progress: renderProgressView
};

const app = {
  currentView: 'studio',
  studioChar: '永',
  studioMode: 'trace',
  studioSpeed: 1,
  studioQueue: ['永', '爱', '学', '好', '中', '国', '茶', '水'],
  worksheetChars: '永爱学好中国茶水',
  cleanupFn: null,

  get state() {
    return getState();
  },

  t: null,

  applyThemeAndAttrs() {
    const { theme, script, lang, toneColors } = this.state.settings;
    document.documentElement.dataset.theme = theme;
    document.documentElement.dataset.script = script;
    document.documentElement.lang = lang === 'pt' ? 'pt-BR' : 'en';
    document.body.classList.toggle('no-tone-colors', !toneColors);

    // Update quick toggle labels
    const langLabel = lang.toUpperCase();
    const scriptLabel = script === 'traditional' ? '繁體' : '简体';
    const themeLabel = theme === 'dark' ? '🌙' : '☀️';

    ['toggle-lang', 'mobile-lang'].forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.textContent = langLabel;
    });
    ['toggle-script', 'mobile-script'].forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.textContent = scriptLabel;
    });
    ['toggle-theme', 'mobile-theme'].forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.textContent = themeLabel;
    });

    // Translate static chrome
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      el.textContent = this.t(el.dataset.i18n);
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
      el.placeholder = this.t(el.dataset.i18nPlaceholder);
    });
  },

  refreshChrome() {
    const streak = getStreak();
    const today = getTodayCount();
    const goal = this.state.settings.dailyGoal || 10;
    const pct = Math.min(100, Math.round((today / goal) * 100));

    const streakEl = document.getElementById('daily-streak');
    const goalEl = document.getElementById('daily-goal-label');
    const fillEl = document.getElementById('daily-progress-fill');
    if (streakEl) streakEl.textContent = `🔥 ${streak}`;
    if (goalEl) goalEl.textContent = `${today} / ${goal}`;
    if (fillEl) fillEl.style.width = `${pct}%`;

    const dueCount = getDueSrsChars().length;
    const badge = document.getElementById('srs-due-badge');
    if (badge) {
      badge.hidden = dueCount === 0;
      badge.textContent = String(dueCount);
    }
  },

  setLang(lang) {
    updateSettings({ lang });
    this.applyThemeAndAttrs();
    this.renderCurrentView();
  },

  setScript(script) {
    updateSettings({ script });
    this.applyThemeAndAttrs();
    this.renderCurrentView();
  },

  setTheme(theme) {
    updateSettings({ theme });
    this.applyThemeAndAttrs();
    this.renderCurrentView();
  },

  navigate(viewName) {
    if (!VIEWS[viewName]) return;
    this.currentView = viewName;

    document.querySelectorAll('[data-view]').forEach((el) => {
      el.classList.toggle('active', el.dataset.view === viewName);
    });

    this.renderCurrentView();
    const vc = document.getElementById('view-container');
    if (vc) vc.scrollTop = 0;
  },

  openStudioChar(ch) {
    this.studioChar = ch;
    this.navigate('studio');
  },

  renderCurrentView() {
    if (typeof this.cleanupFn === 'function') {
      try {
        this.cleanupFn();
      } catch {
        // ignore cleanup errors
      }
      this.cleanupFn = null;
    }
    const container = document.getElementById('view-container');
    const renderer = VIEWS[this.currentView];
    if (container && renderer) {
      const cleanup = renderer(container, this);
      if (typeof cleanup === 'function') this.cleanupFn = cleanup;
    }
  },

  openModal(html, onReady) {
    const root = document.getElementById('modal-root');
    root.innerHTML = `<div class="modal-panel">${html}</div>`;
    root.hidden = false;
    root.querySelectorAll('[data-close-modal]').forEach((b) =>
      b.addEventListener('click', () => this.closeModal())
    );
    if (onReady) onReady(root.querySelector('.modal-panel'));
  },

  closeModal() {
    const root = document.getElementById('modal-root');
    root.hidden = true;
    root.innerHTML = '';
  },

  toast(message) {
    const root = document.getElementById('toast-root');
    const el = document.createElement('div');
    el.className = 'toast';
    el.textContent = message;
    root.appendChild(el);
    setTimeout(() => {
      el.style.opacity = '0';
      el.style.transition = 'opacity 0.25s';
      setTimeout(() => el.remove(), 260);
    }, 2600);
  }
};

app.t = createTranslator(() => app.state.settings.lang);

// ── Wire Global Chrome & Search ───────────────────────────────────────────
function initChrome() {
  // Navigation items (sidebar + bottom bar)
  document.querySelectorAll('[data-view]').forEach((btn) => {
    btn.addEventListener('click', () => app.navigate(btn.dataset.view));
  });

  // Quick toggles
  const flipLang = () => app.setLang(app.state.settings.lang === 'pt' ? 'en' : 'pt');
  const flipScript = () =>
    app.setScript(app.state.settings.script === 'simplified' ? 'traditional' : 'simplified');
  const flipTheme = () => app.setTheme(app.state.settings.theme === 'light' ? 'dark' : 'light');

  ['toggle-lang', 'mobile-lang'].forEach((id) =>
    document.getElementById(id)?.addEventListener('click', flipLang)
  );
  ['toggle-script', 'mobile-script'].forEach((id) =>
    document.getElementById(id)?.addEventListener('click', flipScript)
  );
  ['toggle-theme', 'mobile-theme'].forEach((id) =>
    document.getElementById(id)?.addEventListener('click', flipTheme)
  );

  // Close modal on backdrop click
  const modalRoot = document.getElementById('modal-root');
  modalRoot.addEventListener('click', (e) => {
    if (e.target === modalRoot) app.closeModal();
  });

  // Global Search
  const searchInput = document.getElementById('global-search');
  const searchClear = document.getElementById('search-clear');
  const dropdown = document.getElementById('search-dropdown');

  function closeDropdown() {
    dropdown.hidden = true;
    dropdown.innerHTML = '';
  }

  function renderDropdown(query) {
    const q = query.trim();
    searchClear.hidden = !q;
    if (!q) {
      closeDropdown();
      return;
    }

    const { lang, script } = app.state.settings;
    const matches = searchDictionary(q);
    const directHanzi = extractUniqueHanzi(q);

    let html = '';

    // If user typed any Chinese characters directly (even outside curated dictionary!)
    if (directHanzi.length) {
      html += `
        <button class="search-item" data-direct-chars="${directHanzi.join('')}">
          <span class="search-char" style="color:var(--accent);">${directHanzi[0]}</span>
          <div class="search-meta">
            <div class="search-pinyin">${directHanzi.join(' ')}</div>
            <div class="search-meaning">${
              lang === 'pt'
                ? 'Abrir diretamente no Estúdio de Traços (base de 9.500+ caracteres)'
                : 'Open directly in Stroke Studio (9,500+ character database)'
            }</div>
          </div>
          <span class="badge badge-accent">✍️</span>
        </button>
      `;
    }

    for (const entry of matches) {
      const ch = getDisplayChar(entry, script);
      const meaning = lang === 'pt' ? entry.pt : entry.en;
      html += `
        <button class="search-item" data-pick-char="${ch}">
          <span class="search-char tone-${entry.tone}">${ch}</span>
          <div class="search-meta">
            <div class="search-pinyin tone-${entry.tone}">${entry.p}</div>
            <div class="search-meaning">${meaning}</div>
          </div>
          <span class="badge">HSK ${entry.hsk}</span>
        </button>
      `;
    }

    if (!html) {
      html = `<div style="padding:14px; text-align:center; font-size:13px; color:var(--text-muted);">${
        lang === 'pt' ? 'Nenhum resultado encontrado.' : 'No matching characters found.'
      }</div>`;
    }

    dropdown.innerHTML = html;
    dropdown.hidden = false;

    dropdown.querySelectorAll('[data-pick-char]').forEach((b) => {
      b.addEventListener('click', () => {
        closeDropdown();
        searchInput.value = '';
        searchClear.hidden = true;
        app.openStudioChar(b.dataset.pickChar);
      });
    });

    dropdown.querySelectorAll('[data-direct-chars]').forEach((b) => {
      b.addEventListener('click', () => {
        const chars = [...b.dataset.directChars];
        closeDropdown();
        searchInput.value = '';
        searchClear.hidden = true;
        app.studioQueue = chars;
        app.openStudioChar(chars[0]);
      });
    });
  }

  searchInput.addEventListener('input', (e) => renderDropdown(e.target.value));
  searchInput.addEventListener('focus', (e) => {
    if (e.target.value.trim()) renderDropdown(e.target.value);
  });
  searchClear.addEventListener('click', () => {
    searchInput.value = '';
    searchClear.hidden = true;
    closeDropdown();
    searchInput.focus();
  });
  document.addEventListener('click', (e) => {
    if (!e.target.closest('.topbar-search-wrap')) closeDropdown();
  });
}

// ── Boot App ──────────────────────────────────────────────────────────────
initChrome();
app.applyThemeAndAttrs();
app.refreshChrome();
app.renderCurrentView();

// Register Service Worker for offline iPad PWA support
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  });
}
