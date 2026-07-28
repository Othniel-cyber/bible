const STORAGE_KEYS = {
  NOTES: 'manne_notes',
  HIGHLIGHTS: 'manne_highlights',
  BOOKMARKS: 'manne_bookmarks',
  FONT_SIZE: 'manne_font_size',
  DARK_MODE: 'manne_dark_mode',
  DAILY_VERSE: 'manne_daily_verse',
  CURRENT_VIEW: 'manne_current_view'
};

let state = {
  currentView: 'home',
  currentTestament: null,
  currentBook: null,
  currentChapter: null,
  highlightMode: false,
  selectedColor: '#c8a951',
  notes: JSON.parse(localStorage.getItem(STORAGE_KEYS.NOTES) || '[]'),
  highlights: JSON.parse(localStorage.getItem(STORAGE_KEYS.HIGHLIGHTS) || '[]'),
  bookmarks: JSON.parse(localStorage.getItem(STORAGE_KEYS.BOOKMARKS) || '[]'),
  fontSize: parseInt(localStorage.getItem(STORAGE_KEYS.FONT_SIZE) || '16'),
  darkMode: localStorage.getItem(STORAGE_KEYS.DARK_MODE) !== 'false',
  dailyVerseData: JSON.parse(localStorage.getItem(STORAGE_KEYS.DAILY_VERSE) || 'null'),
  editingNoteId: null
};

const NT_BOOKS = typeof NT_DATA !== 'undefined' ? NT_DATA.books : [];
const ALL_BOOKS = [...BIBLE_DATA.ancien.books, ...NT_BOOKS];

function getBookById(id) {
  return ALL_BOOKS.find(b => b.id === id);
}

function getVerseText(book, chapter, verse) {
  if (!book || !book.content || !book.content[chapter]) return '';
  const v = book.content[chapter][verse];
  return v || '';
}

function saveState() {
  localStorage.setItem(STORAGE_KEYS.NOTES, JSON.stringify(state.notes));
  localStorage.setItem(STORAGE_KEYS.HIGHLIGHTS, JSON.stringify(state.highlights));
  localStorage.setItem(STORAGE_KEYS.BOOKMARKS, JSON.stringify(state.bookmarks));
  localStorage.setItem(STORAGE_KEYS.FONT_SIZE, state.fontSize.toString());
  localStorage.setItem(STORAGE_KEYS.DARK_MODE, state.darkMode.toString());
  localStorage.setItem(STORAGE_KEYS.DAILY_VERSE, JSON.stringify(state.dailyVerseData));
}

function toast(msg) {
  const t = document.createElement('div');
  t.className = 'toast';
  t.textContent = msg;
  document.body.appendChild(t);
  setTimeout(() => t.remove(), 3000);
}

function showView(id) {
  document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
  const view = document.getElementById('view-' + id);
  if (view) view.classList.add('active');
  state.currentView = id;
  const breadcrumb = document.getElementById('breadcrumb');
  if (id === 'home') {
    breadcrumb.classList.add('hidden');
  } else {
    breadcrumb.classList.remove('hidden');
  }
  updateSidebarActive(id);
  updateBreadcrumb();
}

function switchView(id) {
  showView(id);
  if (id === 'home') loadHome();
  else if (id === 'notes') loadNotes();
  else if (id === 'highlights') loadHighlights();
  else if (id === 'bookmarks') loadBookmarks();
  closeSidebar();
}

function updateSidebarActive(id) {
  document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
  const nav = document.querySelector(`.nav-item[data-view="${id}"]`);
  if (nav) nav.classList.add('active');
}

function updateBreadcrumb() {
  document.getElementById('bc-testament').textContent = state.currentTestament || '';
  const bcBook = document.getElementById('bc-book');
  if (state.currentBook) {
    bcBook.textContent = getBookById(state.currentBook)?.name || '';
    bcBook.style.display = 'inline';
  } else {
    bcBook.style.display = 'none';
  }
  const bcChapter = document.getElementById('bc-chapter');
  if (state.currentChapter) {
    bcChapter.textContent = `Chapitre ${state.currentChapter}`;
    bcChapter.style.display = 'inline';
  } else {
    bcChapter.style.display = 'none';
  }
}

document.querySelectorAll('.breadcrumb-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const action = btn.dataset.action;
    if (action === 'home') {
      state.currentTestament = null;
      state.currentBook = null;
      state.currentChapter = null;
      switchView('home');
    }
  });
});
document.getElementById('bc-testament').addEventListener('click', () => {
  if (state.currentTestament) {
    const t = state.currentTestament === BIBLE_DATA.ancien.name ? 'ancien' : 'nouveau';
    openTestament(t);
  }
});
document.getElementById('bc-book').addEventListener('click', () => {
  if (state.currentBook) openBook(state.currentBook);
});

function loadHome() {
  const atCount = document.getElementById('at-count');
  atCount.textContent = `${BIBLE_DATA.ancien.books.length} livres`;
  const ntCount = document.getElementById('nt-count');
  if (typeof NT_DATA !== 'undefined') {
    ntCount.textContent = `${NT_DATA.books.length} livres`;
  } else {
    ntCount.textContent = `0 livres`;
  }
  showDailyVerse();
}

function showDailyVerse() {
  const today = new Date().toDateString();
  if (state.dailyVerseData && state.dailyVerseData.date === today) {
    document.getElementById('daily-verse-text').textContent = state.dailyVerseData.text;
    document.getElementById('daily-verse-ref').textContent = state.dailyVerseData.ref;
    return;
  }
  const allBooks = ALL_BOOKS.filter(b => b.content && Object.keys(b.content).length > 0);
  if (allBooks.length === 0) return;
  const book = allBooks[Math.floor(Math.random() * allBooks.length)];
  const chapters = Object.keys(book.content);
  const ch = chapters[Math.floor(Math.random() * chapters.length)];
  const verses = Object.keys(book.content[ch]);
  const v = verses[Math.floor(Math.random() * verses.length)];
  const text = book.content[ch][v];
  const ref = `${book.name} ${ch}:${v}`;
  document.getElementById('daily-verse-text').textContent = text;
  document.getElementById('daily-verse-ref').textContent = ref;
  state.dailyVerseData = { date: today, text, ref };
  saveState();
}

document.querySelectorAll('.testament-card').forEach(card => {
  card.addEventListener('click', () => {
    const t = card.dataset.testament;
    openTestament(t);
  });
});

function openTestament(t) {
  const data = t === 'ancien' ? BIBLE_DATA.ancien : NT_DATA;
  state.currentTestament = data.name;
  state.currentBook = null;
  state.currentChapter = null;
  document.getElementById('testament-title').textContent = data.name;
  const grid = document.getElementById('books-list');
  grid.innerHTML = '';
  data.books.forEach(book => {
    const card = document.createElement('div');
    card.className = 'book-card';
    card.innerHTML = `<div class="book-abbr">${book.abbr}</div><div class="book-name">${book.name}</div>`;
    card.addEventListener('click', () => openBook(book.id));
    grid.appendChild(card);
  });
  showView('testament');
}

function openBook(bookId) {
  const book = getBookById(bookId);
  if (!book) return;
  state.currentBook = bookId;
  state.currentChapter = null;
  document.getElementById('book-title').textContent = book.name;
  const grid = document.getElementById('chapters-grid');
  grid.innerHTML = '';
  for (let i = 1; i <= book.chapters; i++) {
    const btn = document.createElement('button');
    btn.className = 'chapter-btn';
    btn.textContent = i;
    btn.addEventListener('click', () => openChapter(bookId, i));
    grid.appendChild(btn);
  }
  showView('chapters');
}

function openChapter(bookId, ch) {
  const book = getBookById(bookId);
  if (!book) return;
  state.currentBook = bookId;
  state.currentChapter = ch;
  document.getElementById('verses-title').textContent = `${book.name} ${ch}`;
  const content = document.getElementById('verses-content');
  content.innerHTML = '';
  const chapterData = book.content && book.content[ch];
  if (!chapterData) {
    content.innerHTML = '<p style="color: var(--text-muted); text-align: center; padding: 40px;">Ce chapitre n\'est pas encore disponible.</p>';
  } else {
    const verses = Object.keys(chapterData);
    verses.forEach(v => {
      const line = document.createElement('div');
      line.className = 'verse-line';
      const num = document.createElement('span');
      num.className = 'verse-num';
      num.textContent = v;
      const text = document.createElement('span');
      text.className = 'verse-text';
      text.textContent = chapterData[v];
      const hl = state.highlights.find(h => h.book === bookId && h.chapter === ch && h.verse === parseInt(v));
      if (hl) text.classList.add('highlighted', hl.className);
      line.appendChild(num);
      line.appendChild(text);
      line.addEventListener('click', (e) => {
        if (state.highlightMode) {
          e.stopPropagation();
          toggleHighlight(bookId, ch, parseInt(v));
        }
      });
      num.addEventListener('click', (e) => {
        e.stopPropagation();
        toggleBookmark(bookId, ch, parseInt(v), chapterData[v]);
      });
      content.appendChild(line);
    });
  }
  document.getElementById('prev-chapter').disabled = ch <= 1;
  document.getElementById('next-chapter').disabled = ch >= book.chapters;
  showView('verses');
}

document.getElementById('prev-chapter').addEventListener('click', () => {
  if (state.currentChapter > 1) {
    openChapter(state.currentBook, state.currentChapter - 1);
  }
});

document.getElementById('next-chapter').addEventListener('click', () => {
  const book = getBookById(state.currentBook);
  if (book && state.currentChapter < book.chapters) {
    openChapter(state.currentBook, state.currentChapter + 1);
  }
});

document.getElementById('highlight-mode-btn').addEventListener('click', () => {
  state.highlightMode = !state.highlightMode;
  document.getElementById('highlight-mode-btn').classList.toggle('active');
  document.getElementById('color-picker').classList.toggle('hidden');
});

document.querySelectorAll('.color-dot').forEach(dot => {
  dot.addEventListener('click', () => {
    document.querySelectorAll('.color-dot').forEach(d => d.classList.remove('active'));
    dot.classList.add('active');
    state.selectedColor = dot.dataset.color;
  });
});
document.querySelector('.color-dot')?.classList.add('active');

function toggleHighlight(bookId, ch, verse) {
  const book = getBookById(bookId);
  if (!book) return;
  const idx = state.highlights.findIndex(h => h.book === bookId && h.chapter === ch && h.verse === verse);
  if (idx >= 0) {
    state.highlights.splice(idx, 1);
  } else {
    const colorMap = {
      '#c8a951': 'hl-gold',
      '#e06c75': 'hl-red',
      '#98c379': 'hl-green',
      '#ff7f50': 'hl-coral',
      '#c678dd': 'hl-purple',
      '#8b0000': 'hl-burgundy'
    };
    const cls = colorMap[state.selectedColor] || 'hl-gold';
    state.highlights.push({ book: bookId, chapter: ch, verse, color: state.selectedColor, className: cls });
  }
  saveState();
  openChapter(bookId, ch);
  toast(idx >= 0 ? 'Surlignage retiré' : 'Verset surligné');
}

function toggleBookmark(bookId, ch, verse, text) {
  const book = getBookById(bookId);
  if (!book) return;
  const idx = state.bookmarks.findIndex(b => b.book === bookId && b.chapter === ch && b.verse === verse);
  if (idx >= 0) {
    state.bookmarks.splice(idx, 1);
    toast('Signet retiré');
  } else {
    state.bookmarks.push({ book: bookId, chapter: ch, verse, text, bookName: book.name, date: new Date().toISOString() });
    toast('Signet ajouté');
  }
  saveState();
}

document.getElementById('menu-btn').addEventListener('click', openSidebar);
document.getElementById('settings-btn').addEventListener('click', () => {
  closeSidebar();
  switchView('settings');
});
document.getElementById('close-sidebar').addEventListener('click', closeSidebar);
document.getElementById('sidebar-overlay').addEventListener('click', closeSidebar);

document.querySelectorAll('.nav-item[data-view]').forEach(item => {
  item.addEventListener('click', () => {
    const view = item.dataset.view;
    switchView(view);
  });
});

function openSidebar() {
  document.getElementById('sidebar').classList.remove('hidden');
}

function closeSidebar() {
  document.getElementById('sidebar').classList.add('hidden');
}

document.getElementById('search-input').addEventListener('input', (e) => {
  const q = e.target.value.trim().toLowerCase();
  const container = document.getElementById('search-suggestions');
  if (q.length < 1) {
    container.classList.add('hidden');
    return;
  }
  const results = ALL_BOOKS.filter(b => b.name.toLowerCase().includes(q) || b.abbr.toLowerCase().includes(q)).slice(0, 8);
  if (results.length === 0) {
    const chapterMatch = q.match(/(\d+)\s*:\s*(\d+)/);
    if (chapterMatch) {
      const ref = q.replace(/\s+/g, ' ').trim();
      const bookMatch = ALL_BOOKS.filter(b => ref.includes(b.name.toLowerCase()) || ref.includes(b.abbr.toLowerCase()));
      if (bookMatch.length > 0) {
        container.innerHTML = `<div class="suggestion-item" style="cursor:default;color:var(--text-muted);justify-content:center;">Recherche de versets pas encore disponible</div>`;
        container.classList.remove('hidden');
        return;
      }
    }
    container.classList.add('hidden');
    return;
  }
  container.innerHTML = results.map(b => `
    <div class="suggestion-item" data-book="${b.id}">
      <span class="sug-book">${b.abbr}</span>
      <span class="sug-info">${b.name} — ${b.chapters} chapitres</span>
    </div>
  `).join('');
  container.querySelectorAll('.suggestion-item').forEach(el => {
    el.addEventListener('click', () => {
      document.getElementById('search-input').value = '';
      container.classList.add('hidden');
      openBook(el.dataset.book);
    });
  });
  container.classList.remove('hidden');
});

document.addEventListener('click', (e) => {
  if (!e.target.closest('.search-container')) {
    document.getElementById('search-suggestions').classList.add('hidden');
  }
});

document.getElementById('search-input').addEventListener('keydown', (e) => {
  if (e.key === 'Enter') {
    const first = document.querySelector('.suggestion-item');
    if (first) first.click();
  }
});

function loadNotes() {
  const list = document.getElementById('notes-list');
  list.innerHTML = '';
  if (state.notes.length === 0) {
    list.innerHTML = '<div class="empty-state"><div class="empty-icon">📝</div><p>Aucune note pour le moment</p></div>';
    return;
  }
  state.notes.sort((a, b) => new Date(b.updated) - new Date(a.updated));
  state.notes.forEach(note => {
    const card = document.createElement('div');
    card.className = 'note-card';
    card.innerHTML = `<h3>${note.title || 'Sans titre'}</h3><p>${note.content || ''}</p><div class="note-date">${new Date(note.updated).toLocaleDateString('fr-FR')}</div>`;
    card.addEventListener('click', () => openNoteEditor(note.id));
    list.appendChild(card);
  });
  document.getElementById('note-editor').classList.add('hidden');
}

document.getElementById('new-note-btn').addEventListener('click', () => {
  state.editingNoteId = null;
  document.getElementById('note-title').value = '';
  document.getElementById('note-content').value = '';
  document.getElementById('note-editor').classList.remove('hidden');
});

document.getElementById('save-note').addEventListener('click', () => {
  const title = document.getElementById('note-title').value.trim() || 'Sans titre';
  const content = document.getElementById('note-content').value.trim();
  if (!content) { toast('Écrivez quelque chose dans votre note'); return; }
  if (state.editingNoteId) {
    const note = state.notes.find(n => n.id === state.editingNoteId);
    if (note) { note.title = title; note.content = content; note.updated = new Date().toISOString(); }
  } else {
    state.notes.push({ id: Date.now().toString(), title, content, created: new Date().toISOString(), updated: new Date().toISOString() });
  }
  saveState();
  toast('Note enregistrée');
  document.getElementById('note-editor').classList.add('hidden');
  loadNotes();
});

document.getElementById('close-note').addEventListener('click', () => {
  document.getElementById('note-editor').classList.add('hidden');
});

document.getElementById('delete-note').addEventListener('click', () => {
  if (state.editingNoteId) {
    state.notes = state.notes.filter(n => n.id !== state.editingNoteId);
    saveState();
    toast('Note supprimée');
    document.getElementById('note-editor').classList.add('hidden');
    loadNotes();
  }
});

function openNoteEditor(id) {
  const note = state.notes.find(n => n.id === id);
  if (!note) return;
  state.editingNoteId = id;
  document.getElementById('note-title').value = note.title;
  document.getElementById('note-content').value = note.content;
  document.getElementById('note-editor').classList.remove('hidden');
}

function loadHighlights() {
  const list = document.getElementById('highlights-list');
  list.innerHTML = '';
  if (state.highlights.length === 0) {
    list.innerHTML = '<div class="empty-state"><div class="empty-icon">🎨</div><p>Aucun surlignage</p></div>';
    return;
  }
  const grouped = {};
  state.highlights.forEach(h => {
    const key = `${h.book}-${h.chapter}`;
    if (!grouped[key]) grouped[key] = { book: h.book, chapter: h.chapter, verses: [] };
    grouped[key].verses.push(h);
  });
  Object.values(grouped).forEach(g => {
    const book = getBookById(g.book);
    if (!book) return;
    const card = document.createElement('div');
    card.className = 'highlight-card';
    card.innerHTML = `
      <div class="hl-ref">${book.name} ${g.chapter}, versets ${g.verses.map(v => v.verse).join(', ')}</div>
      <div class="hl-text">${g.verses.map(v => `${v.verse}. ${book.content?.[g.chapter]?.[v.verse] || ''}`).join(' ')}</div>
    `;
    card.addEventListener('click', () => openChapter(g.book, g.chapter));
    list.appendChild(card);
  });
}

function loadBookmarks() {
  const list = document.getElementById('bookmarks-list');
  list.innerHTML = '';
  if (state.bookmarks.length === 0) {
    list.innerHTML = '<div class="empty-state"><div class="empty-icon">🔖</div><p>Aucun signet</p></div>';
    return;
  }
  state.bookmarks.forEach(b => {
    const card = document.createElement('div');
    card.className = 'bookmark-card';
    card.innerHTML = `<div class="bm-ref">${b.bookName} ${b.chapter}:${b.verse}</div><div class="hl-text">"${b.text || ''}"</div>`;
    card.addEventListener('click', () => openChapter(b.book, b.chapter));
    list.appendChild(card);
  });
}

document.getElementById('font-decrease').addEventListener('click', () => {
  if (state.fontSize > 12) {
    state.fontSize -= 2;
    applyFontSize();
  }
});

document.getElementById('font-increase').addEventListener('click', () => {
  if (state.fontSize < 28) {
    state.fontSize += 2;
    applyFontSize();
  }
});

function applyFontSize() {
  document.documentElement.style.fontSize = state.fontSize + 'px';
  document.getElementById('font-size-display').textContent = state.fontSize + 'px';
  saveState();
}

document.getElementById('dark-mode-toggle').addEventListener('change', (e) => {
  state.darkMode = e.target.checked;
  applyTheme();
  saveState();
});

function applyTheme() {
  if (!state.darkMode) {
    document.documentElement.style.setProperty('--bg-primary', '#f5f0e8');
    document.documentElement.style.setProperty('--bg-secondary', '#e8e0d0');
    document.documentElement.style.setProperty('--bg-card', '#dcd0bc');
    document.documentElement.style.setProperty('--bg-card-hover', '#d0c4a8');
    document.documentElement.style.setProperty('--text-primary', '#1a1510');
    document.documentElement.style.setProperty('--text-secondary', '#5a4d3a');
    document.documentElement.style.setProperty('--text-muted', '#8a7d65');
    document.documentElement.style.setProperty('--border', '#c4b89a');
    document.getElementById('dark-mode-toggle').checked = false;
  } else {
    document.documentElement.style.setProperty('--bg-primary', '#0f0c08');
    document.documentElement.style.setProperty('--bg-secondary', '#1a1510');
    document.documentElement.style.setProperty('--bg-card', '#231d14');
    document.documentElement.style.setProperty('--bg-card-hover', '#2e261a');
    document.documentElement.style.setProperty('--text-primary', '#f5f0e8');
    document.documentElement.style.setProperty('--text-secondary', '#c4b89a');
    document.documentElement.style.setProperty('--text-muted', '#8a7d65');
    document.documentElement.style.setProperty('--border', '#3a3020');
    document.getElementById('dark-mode-toggle').checked = true;
  }
}

document.getElementById('export-data').addEventListener('click', () => {
  const data = {
    notes: state.notes,
    highlights: state.highlights,
    bookmarks: state.bookmarks,
    fontSize: state.fontSize,
    darkMode: state.darkMode,
    exportedAt: new Date().toISOString()
  };
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url; a.download = `manne-de-vie-export-${Date.now()}.json`;
  a.click(); URL.revokeObjectURL(url);
  toast('Données exportées');
});

document.getElementById('clear-data').addEventListener('click', () => {
  if (confirm('Effacer toutes les données ? (notes, surlignages, signets)')) {
    state.notes = []; state.highlights = []; state.bookmarks = [];
    saveState(); toast('Données effacées');
    if (state.currentView === 'notes') loadNotes();
    else if (state.currentView === 'highlights') loadHighlights();
    else if (state.currentView === 'bookmarks') loadBookmarks();
  }
});

document.getElementById('daily-verse-toggle').addEventListener('change', (e) => {
  toast(e.target.checked ? 'Notifications activées' : 'Notifications désactivées');
});

if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('sw.js').catch(() => {});
}

applyFontSize();
applyTheme();
loadHome();
