/* ==========================================================================
   View 2: HSK 1–6 Curriculum, Thematic Collections & Custom Lists
   ========================================================================== */

import {
  HANZI_DB,
  THEMATIC_PACKS,
  findEntry,
  getDisplayChar,
  extractUniqueHanzi
} from '../data/dictionary.js';
import {
  getState,
  getCharStatus,
  createCustomDeck,
  deleteCustomDeck,
  addCharsToSrs
} from '../core/storage.js';
import { speakMandarin } from '../core/speech.js';

export function renderLibraryView(container, app) {
  const { t, state } = app;
  const { lang, script, speechRate } = state.settings;

  let activeTab = app.libTab || 'hsk-1'; // 'all' | 'hsk-1'..'hsk-6' | 'cat-...' | 'fav' | 'deck-...'
  let statusFilter = app.libStatusFilter || 'all'; // 'all' | 'unseen' | 'learning' | 'mastered'

  function getActiveCharsAndTitle() {
    if (activeTab === 'all') {
      return {
        title: t('library.allChars'),
        chars: HANZI_DB.map((e) => getDisplayChar(e, script))
      };
    }
    if (activeTab === 'fav') {
      return {
        title: `★ ${t('library.favorites')}`,
        chars: state.favorites.map((c) => {
          const e = findEntry(c);
          return e ? getDisplayChar(e, script) : c;
        })
      };
    }
    if (activeTab.startsWith('hsk-')) {
      const lvl = Number(activeTab.split('-')[1]);
      return {
        title: `HSK ${lvl}`,
        chars: HANZI_DB.filter((e) => e.hsk === lvl).map((e) => getDisplayChar(e, script))
      };
    }
    if (activeTab.startsWith('cat-')) {
      const catId = activeTab.slice(4);
      const pack = THEMATIC_PACKS.find((p) => p.id === catId);
      return {
        title: pack ? `${pack.icon} ${lang === 'pt' ? pack.pt : pack.en}` : catId,
        chars: HANZI_DB.filter((e) => e.cat === catId).map((e) => getDisplayChar(e, script))
      };
    }
    if (activeTab.startsWith('custom-')) {
      const id = activeTab.slice(7);
      const deck = state.customDecks.find((d) => d.id === id);
      if (deck) {
        return {
          title: `📁 ${deck.name}`,
          chars: deck.chars,
          customDeck: deck
        };
      }
    }
    return { title: 'HSK 1', chars: HANZI_DB.filter((e) => e.hsk === 1).map((e) => getDisplayChar(e, script)) };
  }

  function render() {
    app.libTab = activeTab;
    app.libStatusFilter = statusFilter;
    const { title, chars, customDeck } = getActiveCharsAndTitle();

    const filteredChars = chars.filter((ch) => {
      if (statusFilter === 'all') return true;
      return getCharStatus(ch) === statusFilter;
    });

    container.innerHTML = `
      <div class="view-max">
        <div class="section-header">
          <div>
            <h1 class="section-title">${t('library.title')}</h1>
            <p class="section-subtitle">${t('library.subtitle')}</p>
          </div>
          <button class="btn btn-primary" id="btn-new-deck">${t('library.newDeck')}</button>
        </div>

        <!-- HSK Levels Bar -->
        <div class="card card-compact" style="margin-bottom:14px; display:flex; flex-direction:column; gap:10px;">
          <div style="display:flex; flex-wrap:wrap; gap:6px; align-items:center;">
            <button class="btn btn-sm ${activeTab === 'all' ? 'btn-primary' : ''}" data-tab="all">${t('library.allChars')} (${HANZI_DB.length})</button>
            ${[1, 2, 3, 4, 5, 6]
              .map((lvl) => {
                const cnt = HANZI_DB.filter((e) => e.hsk === lvl).length;
                return `<button class="btn btn-sm ${activeTab === `hsk-${lvl}` ? 'btn-primary' : ''}" data-tab="hsk-${lvl}">HSK ${lvl} (${cnt})</button>`;
              })
              .join('')}
            <button class="btn btn-sm ${activeTab === 'fav' ? 'btn-primary' : ''}" data-tab="fav">★ ${t('library.favorites')} (${state.favorites.length})</button>
          </div>

          <!-- Thematic Packs -->
          <div style="display:flex; flex-wrap:wrap; gap:6px; align-items:center;">
            <span style="font-size:12px; font-weight:700; color:var(--text-muted); margin-right:4px;">${t('library.thematic')}:</span>
            ${THEMATIC_PACKS.map(
              (p) => `
                <button class="pill-btn" style="${activeTab === `cat-${p.id}` ? 'background:var(--accent-soft); color:var(--accent); border-color:var(--accent-border);' : ''}" data-tab="cat-${p.id}">
                  ${p.icon} ${lang === 'pt' ? p.pt : p.en}
                </button>
              `
            ).join('')}
          </div>

          <!-- Custom Decks -->
          ${
            state.customDecks.length
              ? `
                <div style="display:flex; flex-wrap:wrap; gap:6px; align-items:center;">
                  <span style="font-size:12px; font-weight:700; color:var(--text-muted); margin-right:4px;">${t('library.customDecks')}:</span>
                  ${state.customDecks
                    .map(
                      (d) => `
                        <button class="pill-btn" style="${activeTab === `custom-${d.id}` ? 'background:var(--accent-soft); color:var(--accent); border-color:var(--accent-border);' : ''}" data-tab="custom-${d.id}">
                          📁 ${d.name} (${d.chars.length})
                        </button>
                      `
                    )
                    .join('')}
                </div>
              `
              : ''
          }
        </div>

        <!-- Active Deck Header & Actions -->
        <div class="card card-compact" style="margin-bottom:16px; display:flex; flex-wrap:wrap; justify-content:space-between; align-items:center; gap:12px;">
          <div>
            <strong style="font-size:17px;">${title}</strong>
            <span class="badge" style="margin-left:8px;">${t('library.charsCount', { n: filteredChars.length })}</span>
          </div>

          <div style="display:flex; flex-wrap:wrap; gap:8px; align-items:center;">
            <div class="segmented">
              <button class="seg-btn ${statusFilter === 'all' ? 'active' : ''}" data-filter="all">${t('common.all')}</button>
              <button class="seg-btn ${statusFilter === 'unseen' ? 'active' : ''}" data-filter="unseen">${t('common.unseen')}</button>
              <button class="seg-btn ${statusFilter === 'learning' ? 'active' : ''}" data-filter="learning">${t('common.learning')}</button>
              <button class="seg-btn ${statusFilter === 'mastered' ? 'active' : ''}" data-filter="mastered">${t('common.mastered')}</button>
            </div>

            ${
              filteredChars.length
                ? `
                  <button class="btn btn-primary btn-sm" id="btn-practice-deck">✍️ ${t('library.practiceList')}</button>
                  <button class="btn btn-soft btn-sm" id="btn-srs-deck">🧠 ${t('library.addDeckToSrs')}</button>
                `
                : ''
            }
            ${
              customDeck
                ? `<button class="btn btn-sm" id="btn-delete-deck" style="color:var(--accent);">🗑️ ${t('common.delete')}</button>`
                : ''
            }
          </div>
        </div>

        <!-- Character Tiles Grid -->
        ${
          filteredChars.length
            ? `
              <div class="char-grid">
                ${filteredChars
                  .map((ch) => {
                    const entry = findEntry(ch);
                    const status = getCharStatus(ch);
                    const toneCls = entry ? `tone-${entry.tone}` : '';
                    const meaning = entry ? (lang === 'pt' ? entry.pt : entry.en) : '';
                    return `
                      <button class="char-tile" data-open-char="${ch}">
                        <span class="mastery-dot ${status}" title="${status}"></span>
                        <span class="char-tile-glyph ${toneCls}">${ch}</span>
                        <span class="char-tile-pinyin ${toneCls}">${entry ? entry.p : ''}</span>
                        <span class="char-tile-meaning">${meaning}</span>
                      </button>
                    `;
                  })
                  .join('')}
              </div>
            `
            : `<div class="card" style="text-align:center; padding:36px; color:var(--text-muted);">${t('library.emptyDeck')}</div>`
        }
      </div>
    `;

    // Wire events
    container.querySelectorAll('[data-tab]').forEach((b) => {
      b.addEventListener('click', () => {
        activeTab = b.dataset.tab;
        render();
      });
    });

    container.querySelectorAll('[data-filter]').forEach((b) => {
      b.addEventListener('click', () => {
        statusFilter = b.dataset.filter;
        render();
      });
    });

    container.querySelectorAll('[data-open-char]').forEach((tile) => {
      tile.addEventListener('click', () => {
        const ch = tile.dataset.openChar;
        speakMandarin(ch, { rate: speechRate, script });
        app.studioQueue = filteredChars.slice(0, 30);
        app.openStudioChar(ch);
      });
    });

    container.querySelector('#btn-practice-deck')?.addEventListener('click', () => {
      app.studioQueue = filteredChars;
      app.openStudioChar(filteredChars[0]);
    });

    container.querySelector('#btn-srs-deck')?.addEventListener('click', () => {
      const added = addCharsToSrs(filteredChars);
      app.refreshChrome();
      app.toast(t('library.addedToSrsCount', { n: added }));
    });

    container.querySelector('#btn-delete-deck')?.addEventListener('click', () => {
      if (!customDeck) return;
      deleteCustomDeck(customDeck.id);
      activeTab = 'hsk-1';
      app.toast(t('library.deckDeleted'));
      render();
    });

    container.querySelector('#btn-new-deck').addEventListener('click', () => {
      app.openModal(`
        <h3 style="margin:0 0 6px;">${t('library.extractTitle')}</h3>
        <p style="margin:0 0 14px; font-size:13.5px; color:var(--text-secondary);">${t('library.extractDesc')}</p>
        <div style="display:flex; flex-direction:column; gap:10px;">
          <input type="text" id="new-deck-name" class="input" placeholder="${t('library.deckNamePlaceholder')}" />
          <textarea id="new-deck-text" class="textarea" placeholder="${t('library.deckCharsPlaceholder')}"></textarea>
          <div id="new-deck-preview" style="font-size:13px; color:var(--text-muted);"></div>
          <div style="display:flex; justify-content:flex-end; gap:8px; margin-top:6px;">
            <button class="btn" data-close-modal>${t('common.cancel')}</button>
            <button class="btn btn-primary" id="confirm-create-deck">${t('common.create')}</button>
          </div>
        </div>
      `, (modalEl) => {
        const textEl = modalEl.querySelector('#new-deck-text');
        const previewEl = modalEl.querySelector('#new-deck-preview');
        textEl.addEventListener('input', () => {
          const uniq = extractUniqueHanzi(textEl.value);
          previewEl.textContent = uniq.length ? `${uniq.length}: ${uniq.join(' ')}` : '';
        });
        modalEl.querySelector('#confirm-create-deck').addEventListener('click', () => {
          const name = modalEl.querySelector('#new-deck-name').value.trim() || 'Minha Lista';
          const chars = extractUniqueHanzi(textEl.value);
          if (!chars.length) return;
          const created = createCustomDeck(name, chars);
          activeTab = `custom-${created.id}`;
          app.closeModal();
          app.toast(t('library.deckCreated'));
          render();
        });
      });
    });
  }

  render();
}
