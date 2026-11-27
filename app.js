/* ===== Romcom Corner – app.js =====
   Marked with the concepts used: FUNCTION, DOM, EVENT */

const KEYS = { fav: "romcom_favorites", wish: "romcom_wishlist" };
const PALETTE = [["#ffe3ea", "#ffd2c4"], ["#e9e1ff", "#d6e4ff"], ["#d9f5ea", "#ffe7f1"], ["#dcecff", "#f3e4ff"], ["#fff0d9", "#ffe3ea"]];
const state = { query: "", genre: "All" };
const page = document.body.dataset.page;

/* ---------- FUNCTION: storage (favorites & wishlist) ---------- */
function loadList(kind) {
  try { return JSON.parse(localStorage.getItem(KEYS[kind])) || []; } catch (e) { return []; }
}
function saveList(kind, list) {
  try { localStorage.setItem(KEYS[kind], JSON.stringify(list)); } catch (e) { /* storage blocked */ }
}
function hasItem(kind, id) { return loadList(kind).includes(id); }
function toggleItem(kind, id) {
  const list = loadList(kind);
  const i = list.indexOf(id);
  if (i > -1) list.splice(i, 1); else list.push(id);
  saveList(kind, list);
}
function getMovie(id) { return MOVIES.find(m => m.id === id); }

/* ---------- DOM: small helper to create elements ---------- */
function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

/* Poster images live in the images/ folder.
   Default file name = film id (e.g. images/clueless.jpg). To use another name, add  poster: "images/my-file.png"  to the film in movies.js */
const POSTER_FOLDER = "images/";
const POSTER_EXTS = ["jpg", "jpeg", "png", "webp"];
function posterSources(m) {
  if (m.poster) return [m.poster];
  return POSTER_EXTS.map(ext => POSTER_FOLDER + m.id + "." + ext);
}

function buildPoster(m) {
  const index = [...m.id].reduce((sum, ch) => sum + ch.charCodeAt(0), 0) % PALETTE.length;
  const box = el("div", "poster");
  box.style.setProperty("--a", PALETTE[index][0]);
  box.style.setProperty("--b", PALETTE[index][1]);
  box.appendChild(el("span", "", m.title));
  const img = document.createElement("img");
  const sources = posterSources(m);
  let tried = 0;
  img.src = sources[0];
  img.alt = "Poster of " + m.title;
  img.loading = "lazy";
  // EVENT: if a file is missing, try the next extension, then fall back to the colored poster
  img.addEventListener("error", () => {
    tried++;
    if (tried < sources.length) img.src = sources[tried]; else img.remove();
  });
  box.appendChild(img);
  return box;
}

function buildActionButton(kind, id, compact) {
  const btn = el("button", "act act-" + kind + (compact ? " compact" : ""));
  btn.type = "button";
  btn.dataset.action = kind;
  btn.dataset.id = id;
  if (compact) btn.dataset.compact = "1";
  return btn;
}

function buildFacts(rows) {
  const table = el("table", "facts");
  const body = document.createElement("tbody");
  rows.forEach(([label, value]) => {
    const tr = document.createElement("tr");
    const th = el("th", "", label); th.scope = "row";
    tr.append(th, el("td", "", value));
    body.appendChild(tr);
  });
  table.appendChild(body);
  return table;
}

function buildCard(m) {
  const col = el("div", "col-6 col-md-4 col-lg-3");
  const card = el("article", "movie");
  const posterBtn = el("button", "poster-btn");
  posterBtn.type = "button";
  posterBtn.dataset.action = "open";
  posterBtn.dataset.id = m.id;
  posterBtn.setAttribute("aria-label", "Open details for " + m.title);
  posterBtn.appendChild(buildPoster(m));

  const body = el("div", "movie-body");
  body.appendChild(el("h3", "movie-title", m.title));
  body.appendChild(el("small", "movie-year", m.year + " – " + m.genres[0]));
  const actions = el("div", "movie-actions");
  actions.append(buildActionButton("fav", m.id, true), buildActionButton("wish", m.id, true));
  body.appendChild(actions);

  card.append(posterBtn, body);
  col.appendChild(card);
  return col;
}

function renderMovies(list) {
  const grid = document.getElementById("movieGrid");
  grid.replaceChildren(...list.map(buildCard));
  syncButtons();
}

/* ---------- FUNCTION: keep every button and counter in sync ---------- */
function syncButtons() {
  document.querySelectorAll("[data-action='fav'], [data-action='wish']").forEach(btn => {
    const kind = btn.dataset.action;
    const on = hasItem(kind, btn.dataset.id);
    const icon = kind === "fav" ? (on ? "♥" : "♡") : (on ? "✓" : "+");
    const text = kind === "fav" ? (on ? "Favorited" : "Favorite") : (on ? "In wishlist" : "Wishlist");
    btn.textContent = btn.dataset.compact ? icon : icon + " " + text;
    btn.title = (on ? "Remove from " : "Add to ") + (kind === "fav" ? "favorites" : "wishlist");
    btn.classList.toggle("on", on);
    btn.setAttribute("aria-pressed", String(on));
  });
}
function updateCounts() {
  [["fav", "favCount"], ["wish", "wishCount"]].forEach(([kind, id]) => {
    const badge = document.getElementById(id);
    if (!badge) return;
    const n = loadList(kind).length;
    badge.textContent = n;
    badge.classList.toggle("d-none", n === 0);
  });
}

/* ---------- DOM: popup (Bootstrap modal) with synopsis and details ---------- */
function ensureModal() {
  if (document.getElementById("movieModal")) return;
  const wrap = document.createElement("div");
  wrap.innerHTML =
    '<div class="modal" id="movieModal" tabindex="-1" aria-hidden="true">' +
    '<div class="modal-dialog modal-lg modal-dialog-centered modal-dialog-scrollable">' +
    '<div class="modal-content movie-modal">' +
    '<div class="modal-header border-0 pb-0"><button type="button" class="btn-close ms-auto" data-bs-dismiss="modal" aria-label="Close"></button></div>' +
    '<div class="modal-body pt-0"><div class="row g-4" id="modalContent"></div></div>' +
    '</div></div></div>';
  document.body.appendChild(wrap.firstElementChild);
}

function openMovie(id) {
  const m = getMovie(id);
  if (!m) return;
  ensureModal();
  const left = el("div", "col-md-5");
  left.appendChild(buildPoster(m));

  const right = el("div", "col-md-7");
  right.appendChild(el("h2", "modal-heading", m.title));
  const badges = el("div", "d-flex flex-wrap gap-2 mb-3");
  badges.appendChild(el("span", "badge badge-year", String(m.year)));
  m.genres.forEach(g => badges.appendChild(el("span", "badge badge-genre", g)));
  right.append(badges, el("p", "synopsis", m.synopsis));
  right.appendChild(buildFacts([["Director", m.director], ["Starring", m.cast.join(", ")], ["Released", String(m.year)]]));
  const actions = el("div", "d-flex flex-wrap gap-2 mt-3");
  actions.append(buildActionButton("fav", m.id, false), buildActionButton("wish", m.id, false));
  right.appendChild(actions);

  document.getElementById("modalContent").replaceChildren(left, right);
  syncButtons();
  bootstrap.Modal.getOrCreateInstance(document.getElementById("movieModal")).show();
}

/* ---------- FUNCTION: search + genre filter (More Romcoms page) ---------- */
function matches(m) {
  const q = state.query.trim().toLowerCase();
  const text = [m.title, m.year, m.director, m.cast.join(" "), m.genres.join(" ")].join(" ").toLowerCase();
  return (state.genre === "All" || m.genres.includes(state.genre)) && (!q || text.includes(q));
}
function applyFilters() {
  const pool = MOVIES.filter(m => !m.big4);
  const result = pool.filter(matches);
  renderMovies(result);
  document.getElementById("resultCount").textContent = "Showing " + result.length + " of " + pool.length + " films";
  document.getElementById("emptyState").classList.toggle("d-none", result.length > 0);
}
function buildGenrePills() {
  const box = document.getElementById("genrePills");
  const genres = ["All", ...new Set(MOVIES.filter(m => !m.big4).flatMap(m => m.genres))];
  box.replaceChildren(...genres.map(g => {
    const b = el("button", "pill" + (g === state.genre ? " active" : ""), g);
    b.type = "button";
    b.dataset.genre = g;
    return b;
  }));
}

/* ---------- FUNCTION: favorites / wishlist pages ---------- */
function renderListPage(kind) {
  const list = loadList(kind).map(getMovie).filter(Boolean);
  renderMovies(list);
  document.getElementById("resultCount").textContent = list.length + (list.length === 1 ? " film" : " films");
  document.getElementById("emptyState").classList.toggle("d-none", list.length > 0);
}

function refreshAll() {
  syncButtons();
  updateCounts();
  if (page === "favorites") renderListPage("fav");
  if (page === "wishlist") renderListPage("wish");
}

/* ---------- EVENT: listeners ---------- */
document.addEventListener("click", (e) => {
  const target = e.target.closest("[data-action]");
  if (target) {
    const { action, id } = target.dataset;
    if (action === "open") openMovie(id);
    if (action === "fav" || action === "wish") { toggleItem(action, id); refreshAll(); }
    return;
  }
  const pill = e.target.closest("[data-genre]");
  if (pill) {
    state.genre = pill.dataset.genre;
    buildGenrePills();
    applyFilters();
  }
  // close the mobile navbar after choosing a link
  if (e.target.closest(".navbar-collapse .nav-link")) {
    const nav = document.getElementById("mainNav");
    if (nav && nav.classList.contains("show")) bootstrap.Collapse.getOrCreateInstance(nav).hide();
  }
});

window.addEventListener("storage", refreshAll); // keeps other open tabs in sync

document.addEventListener("DOMContentLoaded", () => {
  ensureModal();
  const search = document.getElementById("searchInput");
  if (page === "recs") {
    buildGenrePills();
    applyFilters();
    search.addEventListener("input", () => { state.query = search.value; applyFilters(); });
    document.addEventListener("keydown", (e) => {
      if (e.key === "/" && document.activeElement !== search) { e.preventDefault(); search.focus(); }
    });
  }
  refreshAll();
});
