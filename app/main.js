// NusaData — hash router and the wiring for every control on the site.
//
//   #/                Beranda (dasbor + angka per tahun)
//   #/penduduk        Penduduk
//   #/ekonomi         Ekonomi
//   #/harga           Harga (inflasi)
//   #/tenaga-kerja    Tenaga kerja
//   #/kemiskinan      Kemiskinan dan kesejahteraan
//   #/perdagangan     Perdagangan luar negeri
//   #/provinsi        38 provinsi (cari, saring, urutkan)
//   #/sumber          Sumber dan metode
//
// window.__shotReady is false while a page renders and true once it is on
// screen, so a screenshot script knows when to capture.

import { PROVINCES, yearRow } from './data.js';
import { fmtNum } from './charts.js';
import {
  homeView,
  populationView,
  economyView,
  pricesView,
  employmentView,
  povertyView,
  tradeView,
  provincesView,
  sourcesView,
  notFoundView,
  yearTable,
  esc,
} from './views.js';

const app = document.getElementById('app');

// What the visitor chose: the year on the home page, the bar/line choice of
// each chart, and the province table's search, island filter and sort.
const ui = {
  year: 2026,
  chartKinds: {},
  provQuery: '',
  provIsland: '',
  provSort: { key: 'pop', dir: 'desc' },
};

const ROUTES = {
  '': { title: 'NusaData — Portal Statistik Indonesia', view: () => homeView(ui.year, ui.chartKinds) },
  penduduk: { title: 'Penduduk | NusaData', view: () => populationView(ui.chartKinds) },
  ekonomi: { title: 'Ekonomi | NusaData', view: () => economyView(ui.chartKinds) },
  harga: { title: 'Harga | NusaData', view: () => pricesView(ui.chartKinds) },
  'tenaga-kerja': { title: 'Tenaga kerja | NusaData', view: () => employmentView(ui.chartKinds) },
  kemiskinan: { title: 'Kemiskinan dan kesejahteraan | NusaData', view: () => povertyView(ui.chartKinds) },
  perdagangan: { title: 'Perdagangan | NusaData', view: () => tradeView(ui.chartKinds) },
  provinsi: { title: 'Provinsi | NusaData', view: () => provincesView() },
  sumber: { title: 'Sumber dan metode | NusaData', view: () => sourcesView() },
};

function routeName() {
  const hash = location.hash.replace(/^#\/?/, '').split('?')[0];
  return ROUTES[hash] ? hash : null;
}

function render() {
  window.__shotReady = false;
  const name = routeName();
  const route = name === null ? null : ROUTES[name];
  document.title = route ? route.title : 'Halaman tidak ditemukan | NusaData';
  app.innerHTML = route ? route.view() : notFoundView();
  markNav(name);
  wireControls(name);
  if (name === 'provinsi') renderProvRows();
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

function markNav(name) {
  document.querySelectorAll('#site-nav a').forEach((a) => {
    const target = a.getAttribute('href').replace(/^#\/?/, '');
    a.classList.toggle('current', target === (name || ''));
    if (target === (name || '')) a.setAttribute('aria-current', 'page');
    else a.removeAttribute('aria-current');
  });
}

function wireControls(name) {
  // Home page: the year selector swaps only the year table.
  const yearSelect = document.getElementById('year-select');
  if (yearSelect) {
    yearSelect.addEventListener('change', () => {
      ui.year = Number(yearSelect.value);
      const table = document.getElementById('year-table');
      if (table) table.innerHTML = yearTable(yearRow(ui.year));
    });
  }

  // Every chart card: the Batang/Garis buttons re-draw that one chart.
  document.querySelectorAll('[data-chart][data-kind]').forEach((button) => {
    button.addEventListener('click', () => {
      ui.chartKinds[button.dataset.chart] = button.dataset.kind;
      render();
    });
  });

  if (name !== 'provinsi') return;

  const search = document.getElementById('prov-search');
  const island = document.getElementById('prov-island');
  const reset = document.getElementById('prov-reset');
  search.value = ui.provQuery;
  island.value = ui.provIsland;
  search.addEventListener('input', () => {
    ui.provQuery = search.value;
    renderProvRows();
  });
  island.addEventListener('change', () => {
    ui.provIsland = island.value;
    renderProvRows();
  });
  reset.addEventListener('click', () => {
    ui.provQuery = '';
    ui.provIsland = '';
    ui.provSort = { key: 'pop', dir: 'desc' };
    search.value = '';
    island.value = '';
    renderProvRows();
  });
  document.querySelectorAll('#prov-table [data-sort]').forEach((button) => {
    button.addEventListener('click', () => {
      const key = button.dataset.sort;
      if (ui.provSort.key === key) {
        ui.provSort.dir = ui.provSort.dir === 'asc' ? 'desc' : 'asc';
      } else {
        ui.provSort = { key, dir: key === 'name' || key === 'island' ? 'asc' : 'desc' };
      }
      renderProvRows();
    });
  });
}

function density(row) {
  return row.pop / row.area;
}

function filteredProvinces() {
  const q = ui.provQuery.trim().toLowerCase();
  let rows = PROVINCES.rows.filter((r) => {
    if (ui.provIsland && r.island !== ui.provIsland) return false;
    if (q && !r.name.toLowerCase().includes(q)) return false;
    return true;
  });
  const { key, dir } = ui.provSort;
  const mult = dir === 'asc' ? 1 : -1;
  const valueOf = (r) => (key === 'density' ? density(r) : r[key]);
  rows = rows.slice().sort((a, b) => {
    const va = valueOf(a);
    const vb = valueOf(b);
    if (typeof va === 'string') return va.localeCompare(vb, 'id') * mult;
    return (va - vb) * mult;
  });
  return rows;
}

function renderProvRows() {
  const rows = filteredProvinces();
  const tbody = document.getElementById('prov-rows');
  const count = document.getElementById('prov-count');
  const empty = document.getElementById('prov-empty');
  if (!tbody) return;
  tbody.innerHTML = rows
    .map(
      (r) => `<tr>
        <th scope="row">${esc(r.name)}</th>
        <td>${esc(r.island)}</td>
        <td class="num">${fmtNum(r.pop, 0)}</td>
        <td class="num">${fmtNum(r.area, 3)}</td>
        <td class="num">${fmtNum(density(r), 0)}</td>
      </tr>`,
    )
    .join('');
  const total = PROVINCES.rows.length;
  count.textContent =
    rows.length === total
      ? `Menampilkan ${total} provinsi. Klik judul kolom untuk mengurutkan.`
      : `Menampilkan ${rows.length} dari ${total} provinsi.`;
  empty.hidden = rows.length !== 0;
  document.querySelectorAll('#prov-table [data-sort]').forEach((button) => {
    const active = button.dataset.sort === ui.provSort.key;
    button.setAttribute('aria-sort', active ? (ui.provSort.dir === 'asc' ? 'ascending' : 'descending') : 'none');
    button.textContent = button.dataset.sort === 'name'
      ? `Provinsi${active ? (ui.provSort.dir === 'asc' ? ' ↑' : ' ↓') : ''}`
      : button.dataset.sort === 'island'
        ? `Pulau${active ? (ui.provSort.dir === 'asc' ? ' ↑' : ' ↓') : ''}`
        : button.dataset.sort === 'pop'
          ? `Penduduk${active ? (ui.provSort.dir === 'asc' ? ' ↑' : ' ↓') : ''}`
          : button.dataset.sort === 'area'
            ? `Luas (km²)${active ? (ui.provSort.dir === 'asc' ? ' ↑' : ' ↓') : ''}`
            : `Kepadatan (jiwa/km²)${active ? (ui.provSort.dir === 'asc' ? ' ↑' : ' ↓') : ''}`;
  });
}

window.addEventListener('hashchange', render);
render();
