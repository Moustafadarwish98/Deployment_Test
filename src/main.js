import './style.css';
import { products, collections, designers, categories } from './data.js';
import { renderArt, swatchStyle } from './art.js';

const state = { category: 'All', collection: 'all', q: '', sort: 'featured', favsOnly: false };
const FAV_KEY = 'orvelle-favourites';
const favs = new Set(JSON.parse(localStorage.getItem(FAV_KEY) || '[]'));
const saveFavs = () => localStorage.setItem(FAV_KEY, JSON.stringify([...favs]));
const byId = Object.fromEntries(products.map((p) => [p.id, p]));
const featured = products.filter((p) => p.featured);

const esc = (s) => String(s).replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[ch]);
const heart = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20.5s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7.6a4.3 4.3 0 0 1 7.5 2.7c0 5.6-7.5 10.2-7.5 10.2Z"/></svg>`;

const app = document.querySelector('#app');
app.innerHTML = `
<a class="skip" href="#archive">Skip to the archive</a>
<header class="nav" id="top">
  <a class="logo" href="#top" aria-label="Orvelle Atelier home"><span class="logo-mark"></span>Orvelle<em>Atelier</em></a>
  <nav aria-label="Primary">
    <a href="#collections">Collections</a>
    <a href="#archive">Archive</a>
    <a href="#studio">Studio</a>
    <a href="#process">Process</a>
  </nav>
  <span class="nav-tag">Lookbook 2027</span>
</header>

<main>
  <section class="hero">
    <div class="hero-copy reveal">
      <p class="eyebrow">Design archive · Seasons 2026–2027</p>
      <h1>Small objects,<br/><em>quietly</em> considered.</h1>
      <p class="lede">Orvelle is an accessories atelier drawing jewellery, eyewear, leather and silk in small editions. This is our working archive: every design, every colourway, nothing for sale.</p>
      <div class="hero-actions">
        <a class="btn btn-dark" href="#archive">Browse the archive</a>
        <a class="btn btn-ghost" href="#studio">Meet the studio</a>
      </div>
      <dl class="stats">
        <div><dt>Designs</dt><dd>${products.length}</dd></div>
        <div><dt>Collections</dt><dd>${collections.length}</dd></div>
        <div><dt>Colourways</dt><dd>${products.reduce((n, p) => n + p.colorways.length, 0)}</dd></div>
      </dl>
    </div>
    <figure class="hero-stage reveal">
      <button class="hero-art" aria-label="Open featured design"></button>
      <figcaption>
        <span class="hero-index"></span>
        <span class="hero-name"></span>
        <span class="hero-meta"></span>
      </figcaption>
      <div class="hero-dots" role="tablist" aria-label="Featured designs">
        ${featured.map((p, i) => `<button role="tab" aria-label="${esc(p.name)}" data-i="${i}"></button>`).join('')}
      </div>
    </figure>
  </section>

  <div class="marquee" aria-hidden="true"><div class="marquee-track">
    ${Array(2).fill('<span>Recycled 18k gold</span><span>Lab-grown stones</span><span>Vegetable-tanned leather</span><span>Mulberry silk</span><span>Bio-acetate</span><span>Sterling silver</span><span>Freshwater pearls</span><span>Made in small editions</span>').join('')}
  </div></div>

  <section class="section" id="collections">
    <div class="section-head reveal">
      <p class="eyebrow">01 — Collections</p>
      <h2>Four stories, told in metal, stone and cloth.</h2>
    </div>
    <div class="collections">
      ${collections.map((c, i) => {
        const items = products.filter((p) => p.collection === c.id);
        return `<button class="collection reveal" data-collection="${c.id}" style="--tone:${c.tone}">
          <span class="collection-art">${renderArt(items[0])}</span>
          <span class="collection-body">
            <span class="collection-num">0${i + 1}</span>
            <span class="collection-name">${c.name}</span>
            <span class="collection-season">${c.season}</span>
            <span class="collection-blurb">${c.blurb}</span>
            <span class="collection-link">${items.length} designs <span aria-hidden="true">→</span></span>
          </span>
        </button>`;
      }).join('')}
    </div>
  </section>

  <section class="section" id="archive">
    <div class="section-head reveal">
      <p class="eyebrow">02 — The archive</p>
      <h2>Every design, every colourway.</h2>
    </div>
    <div class="toolbar">
      <div class="chips" role="group" aria-label="Filter by category">
        ${categories.map((c) => `<button class="chip" data-category="${c}" aria-pressed="${c === 'All'}">${c}</button>`).join('')}
      </div>
      <div class="controls">
        <label class="field search"><span class="sr">Search</span>
          <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6.5"/><path d="m16 16 4.5 4.5"/></svg>
          <input type="search" id="q" placeholder="Search name, material, designer…" autocomplete="off" />
        </label>
        <label class="field"><span class="sr">Collection</span>
          <select id="collection">
            <option value="all">All collections</option>
            ${collections.map((c) => `<option value="${c.id}">${c.name}</option>`).join('')}
          </select>
        </label>
        <label class="field"><span class="sr">Sort</span>
          <select id="sort">
            <option value="featured">Curated order</option>
            <option value="newest">Newest first</option>
            <option value="name">Name A–Z</option>
            <option value="colorways">Most colourways</option>
          </select>
        </label>
        <button class="fav-toggle" id="favsOnly" aria-pressed="false">${heart}<span>Saved <b id="favCount">${favs.size}</b></span></button>
      </div>
    </div>
    <p class="result-count" id="count" aria-live="polite"></p>
    <div class="grid" id="grid"></div>
  </section>

  <section class="section studio" id="studio">
    <div class="section-head reveal">
      <p class="eyebrow">03 — The studio</p>
      <h2>Four designers, one long table.</h2>
    </div>
    <div class="designers">
      ${Object.entries(designers).map(([key, d]) => {
        const count = products.filter((p) => p.designer === key).length;
        const initials = d.name.split(' ').map((w) => w[0]).join('');
        return `<article class="designer reveal">
          <div class="monogram" style="--c:${d.color}">${initials}</div>
          <h3>${d.name}</h3>
          <p class="designer-role">${d.role} · ${d.city}</p>
          <p>${d.bio}</p>
          <button class="text-link" data-designer="${key}">${count} designs in the archive →</button>
        </article>`;
      }).join('')}
    </div>
  </section>

  <section class="section process" id="process">
    <div class="section-head reveal">
      <p class="eyebrow">04 — Process</p>
      <h2>From a pencil line to an archive number.</h2>
    </div>
    <ol class="steps">
      <li class="reveal"><span>I</span><h3>Sketch</h3><p>Every piece begins as a graphite drawing at 1:1 scale, pinned to the studio wall for a week before anyone comments.</p></li>
      <li class="reveal"><span>II</span><h3>Model</h3><p>Jewellery is carved in wax; leather and eyewear are cut in card. Nothing is approved on screen.</p></li>
      <li class="reveal"><span>III</span><h3>Colour</h3><p>Two to three colourways are developed per design, each named for the material or the hour it was finished.</p></li>
      <li class="reveal"><span>IV</span><h3>Archive</h3><p>Approved designs receive an OR number and a place here, whether or not they are ever produced.</p></li>
    </ol>
  </section>
</main>

<footer class="footer">
  <div class="footer-mark">Orvelle</div>
  <div class="footer-cols">
    <p>Orvelle Atelier is a fictional studio. This site is a design showcase: the products, people and data are invented and nothing is for sale.</p>
    <p>Studio<br/>Rua das Flores 41<br/>Lisbon (imaginary)</p>
    <p><a href="#collections">Collections</a><br/><a href="#archive">Archive</a><br/><a href="#studio">Studio</a></p>
  </div>
  <p class="footer-small">© 2027 Orvelle Atelier · Archive v1.0</p>
</footer>

<dialog class="viewer" id="viewer" aria-labelledby="v-name">
  <div class="viewer-inner">
    <div class="viewer-media">
      <div class="viewer-art" id="v-art"></div>
      <div class="viewer-pager">
        <button class="round" id="v-prev" aria-label="Previous design">←</button>
        <span id="v-pos"></span>
        <button class="round" id="v-next" aria-label="Next design">→</button>
      </div>
    </div>
    <div class="viewer-info">
      <button class="round close" id="v-close" aria-label="Close">✕</button>
      <p class="eyebrow" id="v-eyebrow"></p>
      <h2 id="v-name"></h2>
      <p class="v-code" id="v-code"></p>
      <p class="v-desc" id="v-desc"></p>
      <div class="v-colorways">
        <p class="label">Colourway — <span id="v-cw-name"></span></p>
        <div class="swatches lg" id="v-swatches"></div>
      </div>
      <dl class="specs" id="v-specs"></dl>
      <div class="v-designer" id="v-designer"></div>
      <button class="btn btn-ghost v-fav" id="v-fav" aria-pressed="false">${heart}<span>Save to moodboard</span></button>
    </div>
  </div>
</dialog>
`;

/* ---------------- Archive grid ---------------- */
const grid = document.querySelector('#grid');
const countEl = document.querySelector('#count');
let visible = [];

function filtered() {
  const q = state.q.trim().toLowerCase();
  let list = products.filter((p) =>
    (state.category === 'All' || p.category === state.category) &&
    (state.collection === 'all' || p.collection === state.collection) &&
    (!state.favsOnly || favs.has(p.id)) &&
    (!q || [p.name, p.material, p.category, p.collectionName, designers[p.designer].name, p.id, ...p.colorways.map((c) => c.name)]
      .join(' ').toLowerCase().includes(q))
  );
  const sorters = {
    featured: (a, b) => a.order - b.order,
    newest: (a, b) => b.year - a.year || (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0) || a.order - b.order,
    name: (a, b) => a.name.localeCompare(b.name),
    colorways: (a, b) => b.colorways.length - a.colorways.length || a.order - b.order,
  };
  return list.sort(sorters[state.sort]);
}

function cardHTML(p) {
  return `<article class="card" data-id="${p.id}">
    <button class="card-media" aria-label="View ${esc(p.name)}">
      <span class="card-art">${renderArt(p, 0)}</span>
      ${p.isNew ? '<span class="badge">New</span>' : ''}
    </button>
    <button class="fav" aria-label="Save ${esc(p.name)}" aria-pressed="${favs.has(p.id)}">${heart}</button>
    <div class="card-body">
      <div class="card-top"><h3>${esc(p.name)}</h3><span class="code">${p.id}</span></div>
      <p class="card-meta">${p.collectionName} · ${p.category} · ${p.year}</p>
      <div class="swatches" role="group" aria-label="Colourways">
        ${p.colorways.map((c, i) => `<button class="swatch" style="${swatchStyle(c)}" data-cw="${i}" aria-label="${esc(c.name)}" aria-pressed="${i === 0}"></button>`).join('')}
      </div>
    </div>
  </article>`;
}

function renderGrid() {
  visible = filtered();
  countEl.textContent = `${visible.length} of ${products.length} designs`;
  if (!visible.length) {
    grid.innerHTML = `<div class="empty"><p>No designs match that view.</p><button class="btn btn-ghost" id="reset">Clear filters</button></div>`;
    return;
  }
  grid.innerHTML = visible.map(cardHTML).join('');
}

function syncControls() {
  document.querySelectorAll('.chip').forEach((b) => b.setAttribute('aria-pressed', b.dataset.category === state.category));
  document.querySelector('#collection').value = state.collection;
  document.querySelector('#sort').value = state.sort;
  document.querySelector('#q').value = state.q;
  document.querySelector('#favsOnly').setAttribute('aria-pressed', state.favsOnly);
}

function update(patch) {
  Object.assign(state, patch);
  syncControls();
  renderGrid();
}

function toggleFav(id) {
  favs.has(id) ? favs.delete(id) : favs.add(id);
  saveFavs();
  document.querySelector('#favCount').textContent = favs.size;
  document.querySelectorAll(`.card[data-id="${id}"] .fav`).forEach((b) => b.setAttribute('aria-pressed', favs.has(id)));
  if (viewer.open && current?.id === id) document.querySelector('#v-fav').setAttribute('aria-pressed', favs.has(id));
  if (state.favsOnly) renderGrid();
}

document.querySelector('.chips').addEventListener('click', (e) => {
  const b = e.target.closest('.chip');
  if (b) update({ category: b.dataset.category });
});
document.querySelector('#collection').addEventListener('change', (e) => update({ collection: e.target.value }));
document.querySelector('#sort').addEventListener('change', (e) => update({ sort: e.target.value }));
document.querySelector('#q').addEventListener('input', (e) => { state.q = e.target.value; renderGrid(); });
document.querySelector('#favsOnly').addEventListener('click', () => update({ favsOnly: !state.favsOnly }));

grid.addEventListener('click', (e) => {
  if (e.target.closest('#reset')) return update({ category: 'All', collection: 'all', q: '', favsOnly: false });
  const card = e.target.closest('.card');
  if (!card) return;
  const id = card.dataset.id;
  if (e.target.closest('.fav')) return toggleFav(id);
  const sw = e.target.closest('.swatch');
  if (sw) return setCardColorway(card, +sw.dataset.cw);
  if (e.target.closest('.card-media')) {
    const cw = +(card.querySelector('.swatch[aria-pressed="true"]')?.dataset.cw || 0);
    openViewer(id, cw);
  }
});
grid.addEventListener('mouseover', (e) => {
  const sw = e.target.closest('.swatch');
  if (sw) setCardColorway(sw.closest('.card'), +sw.dataset.cw);
});

function setCardColorway(card, i) {
  const pressed = card.querySelector('.swatch[aria-pressed="true"]');
  if (pressed && +pressed.dataset.cw === i) return;
  card.querySelectorAll('.swatch').forEach((s) => s.setAttribute('aria-pressed', +s.dataset.cw === i));
  card.querySelector('.card-art').innerHTML = renderArt(byId[card.dataset.id], i);
}

/* ---------------- Collections & designers shortcuts ---------------- */
const goToArchive = () => document.querySelector('#archive').scrollIntoView({ behavior: 'smooth' });
document.querySelectorAll('.collection').forEach((b) =>
  b.addEventListener('click', () => { update({ collection: b.dataset.collection, category: 'All', q: '', favsOnly: false }); goToArchive(); })
);
document.querySelectorAll('[data-designer]').forEach((b) =>
  b.addEventListener('click', () => { update({ q: designers[b.dataset.designer].name, category: 'All', collection: 'all', favsOnly: false }); goToArchive(); })
);

/* ---------------- Viewer dialog ---------------- */
const viewer = document.querySelector('#viewer');
let current = null;
let currentCw = 0;

function openViewer(id, cw = 0) {
  current = byId[id];
  currentCw = cw;
  paintViewer();
  if (!viewer.open) viewer.showModal();
}

function paintViewer() {
  const p = current;
  const d = designers[p.designer];
  const list = visible.length && visible.some((v) => v.id === p.id) ? visible : products;
  const pos = list.findIndex((v) => v.id === p.id);
  document.querySelector('#v-art').innerHTML = renderArt(p, currentCw);
  document.querySelector('#v-art').style.setProperty('--bg', p.colorways[currentCw].bg);
  document.querySelector('#v-eyebrow').textContent = `${p.collectionName} · ${p.category}`;
  document.querySelector('#v-name').textContent = p.name;
  document.querySelector('#v-code').textContent = `${p.id}${p.isNew ? ' · New this season' : ''}`;
  document.querySelector('#v-desc').textContent = p.description;
  document.querySelector('#v-cw-name').textContent = p.colorways[currentCw].name;
  document.querySelector('#v-pos').textContent = `${pos + 1} / ${list.length}`;
  document.querySelector('#v-swatches').innerHTML = p.colorways
    .map((c, i) => `<button class="swatch" style="${swatchStyle(c)}" data-cw="${i}" aria-label="${esc(c.name)}" aria-pressed="${i === currentCw}"></button>`)
    .join('');
  const specs = [['Material', p.material], ['Finish', p.finish], ['Dimensions', p.dimensions], ['Edition', p.edition], ['Year', p.year], ['Colourways', p.colorways.length]];
  document.querySelector('#v-specs').innerHTML = specs.map(([k, v]) => `<div><dt>${k}</dt><dd>${esc(v)}</dd></div>`).join('');
  document.querySelector('#v-designer').innerHTML = `<span class="monogram sm" style="--c:${d.color}">${d.name.split(' ').map((w) => w[0]).join('')}</span>
    <span><b>${d.name}</b><br/>${d.role}, ${d.city}</span>`;
  document.querySelector('#v-fav').setAttribute('aria-pressed', favs.has(p.id));
  viewer.dataset.list = list.map((v) => v.id).join(',');
}

function step(dir) {
  const ids = viewer.dataset.list.split(',');
  const i = ids.indexOf(current.id);
  openViewer(ids[(i + dir + ids.length) % ids.length], 0);
}

document.querySelector('#v-swatches').addEventListener('click', (e) => {
  const sw = e.target.closest('.swatch');
  if (!sw) return;
  currentCw = +sw.dataset.cw;
  paintViewer();
});
document.querySelector('#v-prev').addEventListener('click', () => step(-1));
document.querySelector('#v-next').addEventListener('click', () => step(1));
document.querySelector('#v-close').addEventListener('click', () => viewer.close());
document.querySelector('#v-fav').addEventListener('click', () => toggleFav(current.id));
viewer.addEventListener('click', (e) => { if (e.target === viewer) viewer.close(); });
viewer.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowRight') step(1);
  if (e.key === 'ArrowLeft') step(-1);
});

/* ---------------- Hero carousel ---------------- */
const heroArt = document.querySelector('.hero-art');
let heroI = 0;
let heroTimer;
function paintHero(i) {
  heroI = (i + featured.length) % featured.length;
  const p = featured[heroI];
  const next = document.createElement('span');
  next.className = 'hero-layer';
  next.innerHTML = renderArt(p, 0);
  next.firstElementChild.setAttribute('preserveAspectRatio', 'xMidYMid slice');
  heroArt.append(next);
  requestAnimationFrame(() => next.classList.add('in'));
  [...heroArt.children].slice(0, -2).forEach((n) => n.remove());
  document.querySelector('.hero-index').textContent = `Featured ${String(heroI + 1).padStart(2, '0')} / ${String(featured.length).padStart(2, '0')}`;
  document.querySelector('.hero-name').textContent = p.name;
  document.querySelector('.hero-meta').textContent = `${p.collectionName} · ${p.material}`;
  document.querySelectorAll('.hero-dots button').forEach((b, j) => b.setAttribute('aria-selected', j === heroI));
}
function startHero() {
  clearInterval(heroTimer);
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) heroTimer = setInterval(() => paintHero(heroI + 1), 4500);
}
heroArt.addEventListener('click', () => openViewer(featured[heroI].id));
document.querySelector('.hero-dots').addEventListener('click', (e) => {
  const b = e.target.closest('button');
  if (b) { paintHero(+b.dataset.i); startHero(); }
});

/* ---------------- Scroll reveal & nav ---------------- */
const io = new IntersectionObserver((entries) => entries.forEach((en) => {
  if (en.isIntersecting) { en.target.classList.add('shown'); io.unobserve(en.target); }
}), { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach((el) => io.observe(el));

const nav = document.querySelector('.nav');
addEventListener('scroll', () => nav.classList.toggle('scrolled', scrollY > 24), { passive: true });

paintHero(0);
startHero();
renderGrid();
