import { books, sources } from './catalog.js';

const copy = {
  id: {
    skip:'Langsung ke katalog', catalog:'Jelajahi', sources:'Sumber ebook', saved:'Tersimpan',
    heroLabel:'PERPUSTAKAAN DIGITAL TERBUKA', heroTitle:'Baca bebas.', heroAccent:'Belajar tanpa batas.',
    heroDescription:'Temukan ebook gratis dari seluruh dunia. Dari cerita pertama hingga ilmu untuk sepanjang hayat.',
    search:'Cari Ebook', searchShort:'Cari', placeholder:'Cari judul, penulis, atau topik…',
    free:'100% gratis', freeHint:'Baca tanpa berlangganan', world:'Koleksi global', worldHint:'Bacaan dari berbagai bahasa',
    ages:'Untuk semua usia', agesHint:'Dari anak hingga dewasa', catalogTitle:'Jelajahi Koleksi',
    catalogHint:'Temukan bacaan yang cocok dengan minat dan kebutuhanmu.', online:'Cari di Gutenberg',
    filters:'Filter', reset:'Atur ulang', sort:'Urutkan', recommended:'Rekomendasi', titleAZ:'Judul A–Z', authorAZ:'Penulis A–Z',
    age:'Usia pembaca', level:'Jenjang pendidikan', lang:'Bahasa ebook', tags:'Tag', category:'Kategori', nav:'Menu',
    sourceTitle:'Perpustakaan digital dunia', sourceHint:'Jelajahi lebih banyak ebook lewat katalog resmi dan penerbit terbuka.',
    licenseNote:'Cakupan katalog bertambah sesuai sumber yang tersedia. Periksa keterangan hak cipta dan ketentuan akses di situs sumber sebelum mengunduh atau membagikan buku.',
    footer:'Akses bacaan gratis untuk belajar sepanjang hayat.', backCatalog:'Kembali ke koleksi',
    count:n=>`Menampilkan ${n} ebook`, freeBadge:'Gratis', save:'Simpan ebook', unsave:'Hapus dari tersimpan',
    details:'Lihat ebook', close:'Tutup', interface:'Bahasa situs', bookSource:'Sumber', openSource:'Katalog sumber',
    read:'Baca online', download:'Unduh EPUB', searchSource:'Cari di sumber', allBooks:'Lihat semua ebook',
    noResults:'Ebook belum ditemukan', noResultsHint:'Coba kata kunci lain atau atur ulang filter.',
    noSaved:'Belum ada ebook tersimpan', noSavedHint:'Pilih ikon penanda pada ebook untuk menyimpannya di perangkat ini.',
    previous:'Sebelumnya', next:'Berikutnya', page:(a,b)=>`Halaman ${a} dari ${b}`,
    publicDomain:'Domain publik menurut Project Gutenberg (AS)', publicDocument:'Dokumen publik', open:'Buku teks terbuka',
    sourceSearch:'Telusuri edisi gratis di situs sumber', anon:'Anonim',
    onlineHint:'Telusuri judul domain publik dalam katalog Project Gutenberg melalui Gutendex.',
    official:'Buka katalog resmi', more:'Lihat lainnya', searching:'Sedang mencari…',
    unavailable:'Pencarian Gutenberg sedang tidak tersedia. Kamu tetap bisa membuka katalog resmi di bawah.',
    noOnline:'Tidak ada ebook domain publik pada hasil ini.', anyLanguage:'Semua bahasa', unknown:'Penulis tidak diketahui',
  },
  en: {
    skip:'Skip to catalog', catalog:'Explore', sources:'Ebook sources', saved:'Saved',
    heroLabel:'OPEN DIGITAL LIBRARY', heroTitle:'Read freely.', heroAccent:'Learn without limits.',
    heroDescription:'Find free ebooks from around the world. From first stories to a lifetime of learning.',
    search:'Find ebooks', searchShort:'Search', placeholder:'Search titles, authors, or topics…',
    free:'100% free', freeHint:'Read without a subscription', world:'Global collection', worldHint:'Books in multiple languages',
    ages:'For all ages', agesHint:'From children to adults', catalogTitle:'Explore the Collection',
    catalogHint:'Find books that match your interests and learning goals.', online:'Search Gutenberg',
    filters:'Filters', reset:'Reset', sort:'Sort by', recommended:'Recommended', titleAZ:'Title A–Z', authorAZ:'Author A–Z',
    age:'Reader age', level:'Education level', lang:'Ebook language', tags:'Tags', category:'Categories', nav:'Menu',
    sourceTitle:'Digital libraries worldwide', sourceHint:'Find more ebooks in official catalogs and through open publishers.',
    licenseNote:'Catalog coverage grows with the sources available. Check the source’s copyright and access terms before downloading or sharing a book.',
    footer:'Free access to books for lifelong learning.', backCatalog:'Back to the collection',
    count:n=>`Showing ${n} ebooks`, freeBadge:'Free', save:'Save ebook', unsave:'Remove from saved',
    details:'View ebook', close:'Close', interface:'Site language', bookSource:'Source', openSource:'Source catalog',
    read:'Read online', download:'Download EPUB', searchSource:'Search at source', allBooks:'View all ebooks',
    noResults:'No ebooks found', noResultsHint:'Try a different keyword or reset the filters.',
    noSaved:'No saved ebooks', noSavedHint:'Select the bookmark icon on any ebook to save it on this device.',
    previous:'Previous', next:'Next', page:(a,b)=>`Page ${a} of ${b}`,
    publicDomain:'Public domain in the US according to Project Gutenberg', publicDocument:'Public document', open:'Open textbook',
    sourceSearch:'Find free editions at the source', anon:'Anonymous',
    onlineHint:'Search for public-domain titles in the Project Gutenberg catalog through Gutendex.',
    official:'Open official catalog', more:'Show more', searching:'Searching…',
    unavailable:'Gutenberg search is temporarily unavailable. You can still open the official catalog below.',
    noOnline:'There are no public-domain ebooks in these results.', anyLanguage:'All languages', unknown:'Unknown author',
  },
};

const facets = {
  category: {
    all:['Semua','All books','grid'], children:['Anak & Remaja','Kids & Teens','smile'],
    education:['Pendidikan','Education','graduation'], science:['Sains & Teknologi','Science & Technology','flask'],
    literature:['Sastra & Fiksi','Literature & Fiction','book'], history:['Sejarah & Budaya','History & Culture','landmark'],
    skills:['Keterampilan','Skills','bulb'],
  },
  age: {preschool:['Prasekolah · 0–5 tahun','Preschool · 0–5'], kids:['Anak · 6–12 tahun','Children · 6–12'], teen:['Remaja · 13–17 tahun','Teens · 13–17'], adult:['Dewasa · 18+','Adults · 18+']},
  level: {early:['PAUD / TK','Preschool / kindergarten'], primary:['SD','Primary school'],secondary:['SMP / SMA','Secondary school'],university:['Perguruan tinggi','Higher education'],general:['Umum','General reading']},
  lang: {id:['Indonesia','Indonesian'],en:['Inggris','English'],ms:['Melayu','Malay'],de:['Jerman','German'],fr:['Prancis','French'],es:['Spanyol','Spanish']},
  tags: {
    adventure:['Petualangan','Adventure'], imagination:['Imajinasi','Imagination'], heritage:['Warisan budaya','Cultural heritage'],
    biology:['Biologi','Biology'], textbook:['Buku teks','Textbooks'], classics:['Klasik','Classics'], civics:['Kewarganegaraan','Civics'],
    humor:['Humor','Humor'], nature:['Alam','Nature'], animals:['Hewan','Animals'], theatre:['Teater','Theatre'],
    writing:['Menulis','Writing'], art:['Seni','Art'], economics:['Ekonomi','Economics'], philosophy:['Filsafat','Philosophy'],
  },
};

const paths = {
  book:'<path d="M12 7c-3.5-3.1-7-3.4-10-2v14c3-1.4 6.5-1.1 10 2 3.5-3.1 7-3.4 10-2V5c-3-1.4-6.5-1.1-10 2v14"/>',
  bookmark:'<path d="M6 4h12v17l-6-4-6 4z"/>',
  globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a17 17 0 0 1 0 18 17 17 0 0 1 0-18Z"/>',
  chevron:'<path d="m6 9 6 6 6-6"/>',
  sparkles:'<path d="m11 3 2.2 5.8L19 11l-5.8 2.2L11 19l-2.2-5.8L3 11l5.8-2.2L11 3Zm8 12v6m-3-3h6M20 2v4m-2-2h4"/>',
  search:'<circle cx="10.8" cy="10.8" r="6.3"/><path d="m16 16 4.3 4.3"/>',
  gift:'<rect x="3" y="8" width="18" height="4" rx="1"/><path d="M5 12v8h14v-8M12 8v12m0-12H8.5A2.5 2.5 0 1 1 11 5.5L12 8Zm0 0h3.5A2.5 2.5 0 1 0 13 5.5L12 8Z"/>',
  graduation:'<path d="m2 9 10-5 10 5-10 5L2 9Zm4 2v6c4 3 8 3 12 0v-6m4-2v6"/>',
  filter:'<path d="M3 6h18M3 12h18M3 18h18"/><circle cx="8" cy="6" r="2" fill="white"/><circle cx="16" cy="12" r="2" fill="white"/><circle cx="10" cy="18" r="2" fill="white"/>',
  grid:'<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
  smile:'<circle cx="12" cy="12" r="9"/><path d="M8 14a4 4 0 0 0 8 0M9 9h.01M15 9h.01"/>',
  flask:'<path d="M9 3h6m-5 0v6l-5.5 8.7A2 2 0 0 0 6.2 21h11.6a2 2 0 0 0 1.7-3.3L14 9V3M8 15h8"/>',
  landmark:'<path d="m2 8 10-5 10 5H2Zm3 3v6m5-6v6m4-6v6m5-6v6M3 21h18"/>',
  bulb:'<path d="M8 15a6 6 0 1 1 8 0l-1 2H9l-1-2Zm1 5h6m-5 2h4"/>',
  'arrow-up-right':'<path d="M6 18 18 6M8 6h10v10"/>',
  arrow:'<path d="M4 12h15m-6-6 6 6-6 6"/>',
  close:'<path d="m6 6 12 12M18 6 6 18"/>',
  layers:'<path d="m2 10 10-6 10 6-10 6-10-6Zm0 5 10 6 10-6"/>',
  download:'<path d="M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5"/>',
};

const byId = id => document.getElementById(id);
const icon = name => `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[name]}</svg>`;
const escape = value => String(value).replace(/[&<>"']/g, character => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[character]);
const normalize = text => String(text).toLowerCase().normalize('NFD').replace(/\p{Diacritic}/gu, '').replace(/[’']/g, '');
const pageSize = 12;

function readStorage(key, fallback) {
  try { return JSON.parse(localStorage.getItem(key)) ?? fallback; }
  catch { return fallback; }
}
function writeStorage(key, value) {
  try { localStorage.setItem(key, JSON.stringify(value)); }
  catch { /* The session still works when storage is unavailable. */ }
}
const stored = readStorage('mm-saved', []);
const saved = new Set(Array.isArray(stored) ? stored.filter(id => books.some(book => book.id === id)) : []);
const state = {
  language: readStorage('mm-language', 'id') === 'en' ? 'en' : 'id',
  category: 'all', term: '', sort: 'recommended', savedOnly: false, page: 1,
  age: new Set(), level: new Set(), lang: new Set(), tags: new Set(),
};
const filterGroups = ['age','level','lang','tags'];
let openFilters = new Set(['age','level']);
let currentBook = null;
let onlineRequest = null;
let onlinePage = 0;
let onlineHasNext = false;
let onlineSearch = null;
let onlineMessage = '';

const t = key => copy[state.language][key];
const pick = entries => entries[state.language === 'en' ? 1 : 0];
const label = (group, key) => pick(facets[group][key]);
const author = book => book.author === 'Anonim' ? t('anon') : book.author;
const tagButton = (key, removable = false) => `<button type="button" class="tag" data-tag="${key}" aria-pressed="${state.tags.has(key)}">${escape(label('tags', key))}${removable ? ' ×' : ''}</button>`;
const link = (href, cls, text, symbol) => `<a class="${cls}" href="${escape(href)}" target="_blank" rel="noopener noreferrer">${escape(text)}${icon(symbol)}</a>`;

function renderLanguage() {
  document.documentElement.lang = state.language;
  document.title = state.language === 'id' ? 'Merdeka Membaca — Perpustakaan Ebook Gratis' : 'Merdeka Membaca — Free Ebook Library';
  byId('interface-lang').value = state.language;
  for (const element of document.querySelectorAll('[data-t]')) element.textContent = t(element.dataset.t);
  for (const [element, labelKey] of [
    [byId('query'),'placeholder'],[byId('interface-lang'),'interface'],[byId('sort'),'sort'],
    [byId('online-query'),'online'],[byId('online-language'),'lang'],[byId('categories'),'category'],
    [document.querySelector('.main-nav'),'nav'],[document.querySelector('.filters'),'filters'],
  ]) element.setAttribute('aria-label', t(labelKey));
  byId('query').placeholder = t('placeholder');
  byId('online-query').placeholder = t('placeholder');
  document.querySelectorAll('.dialog-close').forEach(button => { button.setAttribute('aria-label', t('close')); });
  byId('sort').innerHTML = ['recommended','titleAZ','authorAZ'].map(key => `<option value="${key}">${t(key)}</option>`).join('');
  byId('sort').value = state.sort;
  const onlineLanguage = byId('online-language').value;
  byId('online-language').innerHTML = `<option value="">${t('anyLanguage')}</option>` +
    Object.keys(facets.lang).map(key => `<option value="${key}">${label('lang', key)}</option>`).join('');
  byId('online-language').value = onlineLanguage;
  byId('source-grid').innerHTML = sources.map(source => `
    <a class="source-card" href="${source.url}" target="_blank" rel="noopener noreferrer">
      <span class="source-icon ${source.tone}">${icon(source.icon)}</span>
      <span><strong>${escape(source.name)}</strong><small>${escape(pick(source.text))}</small></span>${icon('arrow-up-right')}
    </a>`).join('');
  renderFilters();
  renderCatalog();
  if (currentBook) renderDetails();
  if (onlineMessage) byId('online-status').textContent = t(onlineMessage);
}

function renderFilters() {
  byId('filters').innerHTML = filterGroups.map(group => {
    const selected = state[group].size;
    const options = Object.keys(facets[group]);
    return `<details class="filter-group" data-group="${group}" ${openFilters.has(group) ? 'open' : ''}>
      <summary><span>${t(group)} <sup data-total="${group}">${selected || ''}</sup></span>${icon('chevron')}</summary>
      <div class="filter-options ${group === 'tags' ? 'filter-tags' : ''}">
        ${options.map(key => group === 'tags' ? tagButton(key) :
          `<label><input type="checkbox" data-filter="${group}" value="${key}" ${state[group].has(key) ? 'checked' : ''}> ${escape(label(group,key))}</label>`).join('')}
      </div></details>`;
  }).join('');
}
function syncFilters() {
  for (const group of filterGroups) byId('filters').querySelector(`[data-total="${group}"]`).textContent = state[group].size || '';
  for (const input of byId('filters').querySelectorAll('[data-filter]')) input.checked = state[input.dataset.filter].has(input.value);
  for (const button of byId('filters').querySelectorAll('[data-tag]')) button.setAttribute('aria-pressed', state.tags.has(button.dataset.tag));
}
function renderCategories() {
  byId('categories').innerHTML = Object.entries(facets.category).map(([key, values]) =>
    `<button class="category" type="button" data-category="${key}" aria-pressed="${state.category === key}">${icon(values[2])}${escape(label('category', key))}</button>`
  ).join('');
}

function matchingBooks() {
  const words = normalize(state.term).split(/\s+/).filter(Boolean);
  const matches = books.filter(book => {
    if (state.savedOnly && !saved.has(book.id)) return false;
    if (state.category !== 'all' && book.category !== state.category) return false;
    if (filterGroups.some(group => group !== 'tags' && state[group].size && !state[group].has(book[group]))) return false;
    if ([...state.tags].some(tag => !book.tags.includes(tag))) return false;
    if (!words.length) return true;
    const text = normalize([
      book.title, book.author, book.source, book.description,
      ...facets.category[book.category].slice(0, 2),
      ...facets.lang[book.lang],
      ...book.tags.flatMap(tag => facets.tags[tag]),
    ].flat().join(' '));
    return words.every(word => text.includes(word));
  });
  if (state.sort !== 'recommended') {
    const field = state.sort === 'titleAZ' ? 'title' : 'author';
    matches.sort((a,b) => a[field].localeCompare(b[field], state.language, {sensitivity:'base'}));
  }
  return matches;
}

function coverArt(book) {
  const picture = ['alice','ship','biology','tom'].includes(book.cover);
  return `<div class="cover-art" aria-hidden="true">
    ${picture ? `<img src="./assets/${book.cover}.webp" alt="" width="480" height="320">` : '<span class="cover-lines"></span>'}
    <strong>${escape(book.title)}</strong>
  </div>`;
}
function card(book) {
  const stored = saved.has(book.id);
  return `<article class="book-card">
    <div class="cover-zone tone-${book.cover}">
      <span class="cover-badge">${book.access === 'sourceSearch' ? t('bookSource') : t('freeBadge')}</span>
      ${coverArt(book)}
      <button type="button" class="button bookmark-button" data-save="${book.id}" aria-label="${t(stored ? 'unsave' : 'save')}: ${escape(book.title)}" aria-pressed="${stored}">${icon('bookmark')}</button>
    </div>
    <div class="card-body">
      <div class="card-meta"><span>${escape(label('category',book.category))}</span><span>${escape(book.lang.toUpperCase())}</span></div>
      <h3 class="book-title"><button type="button" data-book="${book.id}">${escape(book.title)}</button></h3>
      <p class="author">${escape(author(book))}</p>
      <div class="card-bottom">${book.tags.map(tag => tagButton(tag)).join('')}</div>
      <button type="button" data-book="${book.id}" class="read-link">${t('details')}${icon('arrow')}</button>
    </div></article>`;
}
function renderCatalog() {
  renderCategories();
  syncFilters();
  const matches = matchingBooks();
  const pageCount = Math.max(1, Math.ceil(matches.length / pageSize));
  state.page = Math.min(state.page,pageCount);
  byId('result-count').textContent = t('count')(matches.length);
  byId('saved-count').hidden = saved.size === 0;
  byId('saved-count').textContent = saved.size;
  byId('saved-header').setAttribute('aria-pressed', state.savedOnly);
  byId('active-tags').hidden = !state.tags.size;
  byId('active-tags').innerHTML = [...state.tags].map(tag => tagButton(tag,true)).join('');
  const savedEmpty = state.savedOnly && !saved.size;
  byId('books').innerHTML = matches.length ? matches.slice((state.page-1)*pageSize,state.page*pageSize).map(card).join('') :
    `<div class="empty">${icon(savedEmpty ? 'bookmark' : 'search')}<h3>${t(savedEmpty ? 'noSaved' : 'noResults')}</h3>
      <p>${t(savedEmpty ? 'noSavedHint' : 'noResultsHint')}</p>
      <button type="button" class="button primary" data-empty>${t(savedEmpty ? 'allBooks' : 'reset')}</button></div>`;
  byId('pagination').innerHTML = pageCount > 1 ?
    `<button class="button" type="button" data-page="-1" ${state.page === 1 ? 'disabled' : ''}>${t('previous')}</button>
      <span class="page-label">${t('page')(state.page,pageCount)}</span>
      <button class="button" type="button" data-page="1" ${state.page === pageCount ? 'disabled' : ''}>${t('next')}</button>` : '';
}

function renderDetails() {
  const book = currentBook;
  const actions = [];
  if (book.read) actions.push(link(book.read,'button primary',t('read'),'arrow-up-right'));
  if (book.download) actions.push(link(book.download,'button secondary',t('download'),'download'));
  actions.push(link(book.url,book.read ? 'button secondary' : 'button primary',t(book.access === 'sourceSearch' ? 'searchSource' : 'openSource'),'arrow-up-right'));
  byId('detail-body').innerHTML = `<div class="detail-layout">
    <div class="cover-zone tone-${book.cover}">${coverArt(book)}</div>
    <div><h2 id="detail-title">${escape(book.title)}</h2><p>${escape(author(book))}</p>
      ${book.description ? `<p>${escape(pick(book.description))}</p>` : ''}
      <p>${escape([label('category',book.category),label('lang',book.lang),label('age',book.age),label('level',book.level)].join(' · '))}</p>
      <div class="card-bottom">${book.tags.map(tag => `<span class="tag">${escape(label('tags',tag))}</span>`).join('')}</div>
      <p><strong>${t('bookSource')}:</strong> ${escape(book.source)} · ${t(book.access)}</p>
      <div class="detail-actions">${actions.join('')}</div>
    </div></div>`;
}

function reset() {
  for (const group of filterGroups) state[group].clear();
  state.term = '';
  state.category = 'all';
  state.page = 1;
  state.sort = 'recommended';
  byId('query').value = '';
  byId('sort').value = state.sort;
  renderCatalog();
}
function scrollToCatalog() { byId('catalog').scrollIntoView({block:'start'}); }

for (const element of document.querySelectorAll('[data-icon]')) element.innerHTML = icon(element.dataset.icon);
byId('interface-lang').addEventListener('change', event => {
  state.language = event.target.value;
  writeStorage('mm-language',state.language);
  renderLanguage();
});
byId('search-form').addEventListener('submit', event => {
  event.preventDefault();
  state.term = byId('query').value.trim();
  state.page = 1;
  renderCatalog();
  scrollToCatalog();
});
byId('query').addEventListener('search', event => {
  if (event.target.value) return;
  state.term = '';
  state.page = 1;
  renderCatalog();
});
byId('saved-header').addEventListener('click', () => {
  state.savedOnly = !state.savedOnly;
  reset();
  scrollToCatalog();
});
document.querySelector('.main-nav a[href="#catalog"]').addEventListener('click', () => {
  if (!state.savedOnly) return;
  state.savedOnly = false;
  reset();
});
byId('categories').addEventListener('click', event => {
  const button = event.target.closest('[data-category]');
  if (!button) return;
  const key = button.dataset.category;
  const offset = byId('categories').scrollLeft;
  state.category = key;
  state.page = 1;
  renderCatalog();
  byId('categories').scrollLeft = offset;
  byId('categories').querySelector(`[data-category="${key}"]`).focus({preventScroll:true});
});
byId('filters').addEventListener('toggle', event => {
  const group = event.target.dataset.group;
  if (!group || !event.target.isConnected) return;
  if (event.target.open) openFilters.add(group);
  else openFilters.delete(group);
}, true);
byId('filters').addEventListener('change', event => {
  const group = event.target.dataset.filter;
  if (!group) return;
  if (event.target.checked) state[group].add(event.target.value);
  else state[group].delete(event.target.value);
  state.page = 1;
  renderCatalog();
});
byId('reset').addEventListener('click',reset);
byId('toggle-filters').addEventListener('click', event => {
  const button = event.currentTarget;
  button.setAttribute('aria-expanded', button.getAttribute('aria-expanded') === 'false');
});
byId('sort').addEventListener('change', event => {
  state.sort = event.target.value;
  state.page = 1;
  renderCatalog();
});
byId('pagination').addEventListener('click', event => {
  const button = event.target.closest('[data-page]');
  if (!button) return;
  state.page += Number(button.dataset.page);
  renderCatalog();
  byId('results-heading').focus({preventScroll:true});
  byId('results-heading').scrollIntoView({block:'start'});
});
byId('catalog').addEventListener('click', event => {
  const tag = event.target.closest('[data-tag]');
  const bookmark = event.target.closest('[data-save]');
  const item = event.target.closest('[data-book]');
  if (tag) {
    const key = tag.dataset.tag;
    if (state.tags.has(key)) state.tags.delete(key);
    else state.tags.add(key);
    state.page = 1;
    renderCatalog();
    if (!tag.isConnected) {
      const fallback = byId('active-tags').querySelector(`[data-tag="${key}"]`) ?? byId('results-heading');
      fallback.focus({preventScroll:true});
    }
  }
  if (bookmark) {
    const id = bookmark.dataset.save;
    if (saved.has(id)) saved.delete(id);
    else saved.add(id);
    writeStorage('mm-saved',[...saved]);
    renderCatalog();
    (byId('books').querySelector(`[data-save="${id}"]`) ?? byId('results-heading')).focus({preventScroll:true});
  }
  if (item) {
    currentBook = books.find(book => book.id === item.dataset.book);
    renderDetails();
    byId('details').showModal();
  }
  if (event.target.closest('[data-empty]')) {
    if (!saved.size) state.savedOnly = false;
    reset();
  }
});
document.querySelectorAll('dialog').forEach(dialog => {
  dialog.querySelector('.dialog-close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
});
byId('details').addEventListener('close', () => { currentBook = null; });

function setOnlineMessage(key) {
  onlineMessage = key;
  byId('online-status').textContent = key ? t(key) : '';
}

async function fetchOnline(append = false) {
  onlineRequest?.abort();
  const controller = new AbortController();
  onlineRequest = controller;
  const list = byId('online-results');
  const more = byId('online-more');
  if (!append) {
    const term = byId('online-query').value.trim();
    onlineSearch = {term, language:byId('online-language').value};
    onlinePage = 0;
    onlineHasNext = false;
    list.replaceChildren();
    const official = new URL('https://www.gutenberg.org/ebooks/search/');
    official.searchParams.set('query', [term, onlineSearch.language && `l.${onlineSearch.language}`].filter(Boolean).join(' '));
    byId('official-search').href = official.href;
  }
  setOnlineMessage('searching');
  more.hidden = true;
  const url = new URL('https://gutendex.com/books/');
  url.searchParams.set('copyright','false');
  url.searchParams.set('page',String(onlinePage + 1));
  if (onlineSearch.term) url.searchParams.set('search',onlineSearch.term);
  if (onlineSearch.language) url.searchParams.set('languages',onlineSearch.language);
  const timeout = setTimeout(() => controller.abort(), 8000);
  try {
    const response = await fetch(url, {signal:controller.signal,credentials:'omit'});
    if (!response.ok) throw new Error('Catalog request failed');
    const data = await response.json();
    if (!Array.isArray(data.results)) throw new Error('Unexpected catalog format');
    if (onlineRequest !== controller) return;
    const results = data.results.filter(book => book.copyright === false && Number.isSafeInteger(book.id) && book.id > 0 && typeof book.title === 'string');
    if (results.length) {
      let items = list.querySelector('ul');
      if (!items) {
        items = document.createElement('ul');
        items.className = 'online-list';
        list.append(items);
      }
      for (const book of results) {
        const item = document.createElement('li');
        const source = document.createElement('a');
        source.href = `https://www.gutenberg.org/ebooks/${book.id}`;
        source.target = '_blank';
        source.rel = 'noopener noreferrer';
        source.textContent = book.title;
        const names = Array.isArray(book.authors) ? book.authors.map(person => person?.name).filter(name => typeof name === 'string') : [];
        item.append(source, ` · ${names.join(', ') || t('unknown')}`);
        items.append(item);
      }
    }
    onlinePage += 1;
    onlineHasNext = typeof data.next === 'string' && data.next.length > 0;
    setOnlineMessage(list.children.length ? '' : 'noOnline');
  } catch {
    if (onlineRequest === controller) setOnlineMessage('unavailable');
  } finally {
    clearTimeout(timeout);
    if (onlineRequest === controller) more.hidden = !onlineHasNext;
  }
}

byId('online-open').addEventListener('click', () => {
  byId('online-query').value = state.term || byId('query').value.trim();
  byId('online-dialog').showModal();
  fetchOnline();
});
byId('online-form').addEventListener('submit', event => {
  event.preventDefault();
  fetchOnline();
});
byId('online-more').addEventListener('click', () => fetchOnline(true));
byId('online-dialog').addEventListener('close', () => {
  const request = onlineRequest;
  onlineRequest = null;
  request?.abort();
});
renderLanguage();
