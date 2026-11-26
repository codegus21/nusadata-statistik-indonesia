// NusaData pages — HTML for every route, built from the verified figures in
// data.js. Every figure on a page carries its source and year in plain text.

import { barChart, lineChart, rankBars, fmtNum } from './charts.js';
import {
  POPULATION,
  GDP,
  INFLATION,
  EMPLOYMENT,
  POVERTY,
  HDI,
  TRADE,
  PROVINCES,
  YEAR_OPTIONS,
  yearRow,
} from './data.js';

export function esc(s) {
  return String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
}

function sourceLine(text) {
  return `<p class="source">Sumber: ${esc(text)}</p>`;
}

function chartCard(id, title, source, svg, kinds) {
  const kind = kinds[id] || 'bar';
  return `<section class="card chart-card">
    <div class="chart-head">
      <h3>${esc(title)}</h3>
      <div class="toggle" role="group" aria-label="Jenis grafik ${esc(title)}">
        <button type="button" data-chart="${id}" data-kind="bar" class="${kind === 'bar' ? 'active' : ''}" aria-pressed="${kind === 'bar'}">Batang</button>
        <button type="button" data-chart="${id}" data-kind="line" class="${kind === 'line' ? 'active' : ''}" aria-pressed="${kind === 'line'}">Garis</button>
      </div>
    </div>
    <div class="chart" data-chart-box="${id}">${svg}</div>
    ${sourceLine(source)}
  </section>`;
}

export function chartSvg(id, kinds) {
  const kind = kinds[id] || 'bar';
  const draw = kind === 'line' ? lineChart : barChart;
  switch (id) {
    case 'populasi':
      return draw(POPULATION.series, { label: 'Jumlah penduduk Indonesia 2020 sampai 2026', decimals: 1 });
    case 'pdb-nominal':
      return draw(GDP.nominal.series, { label: 'PDB harga berlaku 2021 sampai 2025', decimals: 0 });
    case 'pdb-tumbuh':
      return draw(GDP.growth.series, { label: 'Pertumbuhan ekonomi 2015 sampai 2025', decimals: 2 });
    case 'inflasi':
      return draw(INFLATION.annual.series, { label: 'Inflasi tahunan Desember 2016 sampai 2025', decimals: 2 });
    case 'tpt':
      return draw(EMPLOYMENT.tpt.series, { label: 'Tingkat pengangguran terbuka Agustus 2021 sampai 2026', decimals: 2 });
    case 'kemiskinan':
      return draw(POVERTY.rate.series, { label: 'Tingkat kemiskinan Maret 2020 sampai 2026', decimals: 2 });
    case 'ipm':
      return draw(HDI.series, { label: 'Indeks Pembangunan Manusia 2020 sampai 2026', decimals: 2 });
    case 'perdagangan':
      return draw(
        TRADE.yearly.map((y) => ({ year: y.year, value: y.exports })),
        { label: 'Nilai ekspor 2024 dan 2025', decimals: 2 },
      );
    default:
      return '';
  }
}

function kpi(label, value, sub, href) {
  return `<a class="kpi" href="${href}">
    <span class="kpi-label">${esc(label)}</span>
    <span class="kpi-value">${esc(value)}</span>
    <span class="kpi-sub">${esc(sub)}</span>
  </a>`;
}

function statTable(rows) {
  return `<table class="data-table"><tbody>${rows
    .map(([k, v]) => `<tr><th scope="row">${esc(k)}</th><td>${v}</td></tr>`)
    .join('')}</tbody></table>`;
}

function dash(value) {
  return value === null || value === undefined ? '—' : value;
}

// ---------------- Beranda ----------------

export function homeView(selectedYear, kinds) {
  const row = yearRow(selectedYear);
  const pop = POPULATION.series.find((p) => p.year === 2026);
  const gdp = GDP.nominal.series.find((p) => p.year === 2025);
  return `<section class="hero">
    <p class="eyebrow">Portal Statistik Indonesia</p>
    <h1>Angka Indonesia,<br>dalam satu tempat.</h1>
    <p class="lede">Penduduk, ekonomi, harga, tenaga kerja, kemiskinan, perdagangan, dan
    perbandingan 38 provinsi. Setiap angka memakai sumber resmi dan tahunnya
    tercantum, jadi Anda tahu persis dari mana angka itu berasal.</p>
    <p class="hero-meta">Terakhir diperbarui 26 November 2026 &middot; Angka terbaru dari BPS</p>
  </section>

  <section aria-label="Angka utama">
    <h2 class="section-title">Angka utama</h2>
    <div class="kpi-grid">
      ${kpi('Penduduk', `${fmtNum(pop.value, 1)} jt`, '2026 · BPS, proyeksi', '#/penduduk')}
      ${kpi('PDB', `Rp${fmtNum(gdp.value, 1)} T`, '2025 · BPS, harga berlaku', '#/ekonomi')}
      ${kpi('Pertumbuhan ekonomi', '5,11%', '2025 (c-to-c) · BPS', '#/ekonomi')}
      ${kpi('Inflasi', '2,92%', 'Des 2025 (y-on-y) · BPS', '#/harga')}
      ${kpi('Pengangguran (TPT)', '4,75%', 'Agu 2026 · BPS', '#/tenaga-kerja')}
      ${kpi('Kemiskinan', '8,07%', 'Mar 2026 · BPS', '#/kemiskinan')}
    </div>
  </section>

  <section aria-label="Angka per tahun">
    <h2 class="section-title">Angka per tahun</h2>
    <p class="section-intro">Pilih satu tahun untuk melihat tujuh indikator utama tahun itu dalam
    satu tabel. Tanda — berarti angka tahun itu belum diterbitkan.</p>
    <label class="year-picker">Tahun
      <select id="year-select" aria-label="Pilih tahun">
        ${YEAR_OPTIONS.map((y) => `<option value="${y}" ${y === selectedYear ? 'selected' : ''}>${y}</option>`).join('')}
      </select>
    </label>
    <div id="year-table">${yearTable(row)}</div>
  </section>

  <div class="chart-grid">
    ${chartCard('populasi', 'Jumlah penduduk 2020–2026', POPULATION.source, chartSvg('populasi', kinds), kinds)}
    ${chartCard('pdb-tumbuh', 'Pertumbuhan ekonomi 2015–2025', GDP.source, chartSvg('pdb-tumbuh', kinds), kinds)}
  </div>

  <section aria-label="Sorotan terbaru">
    <h2 class="section-title">Sorotan terbaru</h2>
    <ul class="highlights">
      <li><strong>Ekspor 2025 mencapai US$282,91 miliar</strong> (naik 6,15%), dengan surplus perdagangan US$41,05 miliar. <span class="muted">BPS, 2026</span></li>
      <li><strong>IPM 2026 mencapai 76,59</strong>, naik 0,69 poin dari 75,90 pada 2025. <span class="muted">BPS, 5 November 2026</span></li>
      <li><strong>Inflasi Oktober 2026 sebesar 3,23%</strong> (y-on-y), dengan IHK 112,56. <span class="muted">BPS, 2026</span></li>
      <li><strong>Garis kemiskinan Maret 2026 Rp669.235</strong> per kapita per bulan. <span class="muted">BPS, 5 Agustus 2026</span></li>
    </ul>
    <p><a class="button" href="#/provinsi">Bandingkan 38 provinsi &rarr;</a></p>
  </section>

  <section aria-label="Jelajahi">
    <h2 class="section-title">Jelajahi berdasarkan topik</h2>
    <nav class="topic-grid" aria-label="Topik statistik">
      <a href="#/penduduk"><strong>Penduduk</strong><span>287,2 juta jiwa (2026)</span></a>
      <a href="#/ekonomi"><strong>Ekonomi</strong><span>PDB Rp23.821,1 triliun (2025)</span></a>
      <a href="#/harga"><strong>Harga</strong><span>Inflasi 2,92% (Des 2025)</span></a>
      <a href="#/tenaga-kerja"><strong>Tenaga kerja</strong><span>TPT 4,75% (Agu 2026)</span></a>
      <a href="#/kemiskinan"><strong>Kemiskinan &amp; kesejahteraan</strong><span>8,07% (Mar 2026)</span></a>
      <a href="#/perdagangan"><strong>Perdagangan</strong><span>Surplus US$41,05 miliar (2025)</span></a>
      <a href="#/provinsi"><strong>Provinsi</strong><span>38 provinsi, penduduk dan luas</span></a>
      <a href="#/sumber"><strong>Sumber &amp; metode</strong><span>Dari mana setiap angka berasal</span></a>
    </nav>
  </section>`;
}

export function yearTable(row) {
  const cell = (v, suffix = '') => (v === null ? '—' : `${fmtNum(v, 2)}${suffix}`);
  return `<table class="data-table year-table">
    <thead><tr><th scope="col">Indikator</th><th scope="col">${row.year}</th><th scope="col">Keterangan</th></tr></thead>
    <tbody>
      <tr><th scope="row">Penduduk</th><td>${dash(row.population) === '—' ? '—' : `${fmtNum(row.population, 1)} jt`}</td><td>BPS, proyeksi</td></tr>
      <tr><th scope="row">PDB (harga berlaku)</th><td>${row.gdpNominal === null ? '—' : `Rp${fmtNum(row.gdpNominal, 1)} T`}</td><td>BPS</td></tr>
      <tr><th scope="row">Pertumbuhan ekonomi</th><td>${cell(row.gdpGrowth, '%')}</td><td>BPS, c-to-c</td></tr>
      <tr><th scope="row">Inflasi (Des, y-on-y)</th><td>${cell(row.inflation, '%')}</td><td>BPS, IHK</td></tr>
      <tr><th scope="row">Pengangguran, TPT (Agu)</th><td>${cell(row.tpt, '%')}</td><td>BPS, Sakernas</td></tr>
      <tr><th scope="row">Kemiskinan (Mar)</th><td>${cell(row.poverty, '%')}</td><td>BPS, Susenas</td></tr>
      <tr><th scope="row">IPM</th><td>${cell(row.hdi, '')}</td><td>BPS</td></tr>
    </tbody>
  </table>`;
}

// ---------------- Penduduk ----------------

export function populationView(kinds) {
  return `<p class="crumb"><a href="#/">&larr; Beranda</a></p>
  <h1>Penduduk</h1>
  <p class="lede">Jumlah penduduk Indonesia terus tumbuh di bawah satu persen per tahun.
  Pada 2026 penduduk diperkirakan mencapai <strong>287.198.383 jiwa</strong>.</p>
  <div class="kpi-grid">
    ${kpi('Penduduk 2026', '287,2 jt', 'BPS, proyeksi', '#/penduduk')}
    ${kpi('Pertumbuhan 2026', '0,97%', 'BPS, proyeksi', '#/penduduk')}
    ${kpi('Penduduk 2024', '281,6 jt', 'BPS, proyeksi', '#/penduduk')}
  </div>
  <div class="chart-grid">
    ${chartCard('populasi', 'Jumlah penduduk 2020–2026 (juta jiwa)', POPULATION.source, chartSvg('populasi', kinds), kinds)}
  </div>
  ${statTable([
    ['2020', '270,20 juta'],
    ['2021', '272,7 juta'],
    ['2022', '275,8 juta'],
    ['2023', '278,7 juta'],
    ['2024', '281.603.800 jiwa'],
    ['2025', '284.415.400 jiwa'],
    ['2026', '287.198.383 jiwa'],
  ])}
  ${sourceLine(POPULATION.source + '. Pertumbuhan penduduk: 2024 sebesar 1,04%, 2025 sebesar 1,01%, 2026 sebesar 0,97%.')}
  <p class="note">Catatan: angka Dukcapil per Desember 2024 mencatat 284.973.643 jiwa dari
  data administrasi kependudukan. Angka itu berbeda dengan proyeksi BPS karena
  sumber dan metodenya berbeda; lihat penjelasan di
  <a href="#/sumber">Sumber &amp; metode</a>.</p>`;
}

// ---------------- Ekonomi ----------------

export function economyView(kinds) {
  return `<p class="crumb"><a href="#/">&larr; Beranda</a></p>
  <h1>Ekonomi</h1>
  <p class="lede">PDB Indonesia 2025 mencapai <strong>Rp23.821,1 triliun</strong> (harga berlaku)
  dan tumbuh <strong>5,11%</strong> (c-to-c). PDB per kapita 2025 sebesar
  <strong>Rp83,7 juta</strong> atau <strong>US$5.083,4</strong>.</p>
  <div class="kpi-grid">
    ${kpi('PDB 2025', 'Rp23.821,1 T', 'BPS, harga berlaku', '#/ekonomi')}
    ${kpi('Tumbuh 2025', '5,11%', 'BPS, c-to-c', '#/ekonomi')}
    ${kpi('PDB per kapita', 'Rp83,7 jt', '2025 · BPS', '#/ekonomi')}
    ${kpi('Triwulan IV-2025', '5,39%', 'y-on-y · BPS', '#/ekonomi')}
  </div>
  <div class="chart-grid">
    ${chartCard('pdb-nominal', 'PDB harga berlaku 2021–2025 (Rp triliun)', GDP.source, chartSvg('pdb-nominal', kinds), kinds)}
    ${chartCard('pdb-tumbuh', 'Pertumbuhan ekonomi 2015–2025 (%)', GDP.source, chartSvg('pdb-tumbuh', kinds), kinds)}
  </div>
  ${statTable([
    ['PDB 2021', 'Rp16.977 triliun'],
    ['PDB 2022', 'Rp18.587 triliun'],
    ['PDB 2023', 'Rp20.168 triliun'],
    ['PDB 2024', 'Rp22.074 triliun'],
    ['PDB 2025', 'Rp23.821,1 triliun'],
    ['PDB per kapita 2024', 'Rp78,6 juta'],
    ['PDB per kapita 2025', 'Rp83,7 juta (US$5.083,4)'],
  ])}
  ${sourceLine(GDP.source + '. Tahun 2020 ekonomi terkontraksi 2,07% karena pandemi; sejak 2021 pertumbuhan kembali di atas 3,7% setiap tahun.')}
  <p><a class="button" href="#/perdagangan">Lihat perdagangan luar negeri &rarr;</a></p>`;
}

// ---------------- Harga ----------------

export function pricesView(kinds) {
  const l = INFLATION.latest;
  return `<p class="crumb"><a href="#/">&larr; Beranda</a></p>
  <h1>Harga</h1>
  <p class="lede">Inflasi diukur dari Indeks Harga Konsumen (IHK). Inflasi tahunan Desember 2025
  sebesar <strong>2,92%</strong>. Pada Oktober 2026 inflasi tahunan tercatat
  <strong>3,23%</strong> dengan IHK 112,56.</p>
  <div class="kpi-grid">
    ${kpi('Inflasi Des 2025', '2,92%', 'y-on-y · BPS', '#/harga')}
    ${kpi('Inflasi Okt 2026', '3,23%', 'y-on-y · BPS', '#/harga')}
    ${kpi('IHK Okt 2026', '112,56', 'BPS', '#/harga')}
    ${kpi('Inflasi inti', '2,56%', 'Okt 2026 y-on-y · BPS', '#/harga')}
  </div>
  <div class="chart-grid">
    ${chartCard('inflasi', 'Inflasi tahunan, Desember y-on-y, 2016–2025 (%)', INFLATION.source, chartSvg('inflasi', kinds), kinds)}
  </div>
  <h2>Oktober 2026, per komponen</h2>
  ${statTable([
    ['Inflasi umum (y-on-y)', `${fmtNum(l.yoy, 2)}%`],
    ['Inflasi bulanan (m-to-m)', `${fmtNum(l.mom, 2)}%`],
    ['Inflasi tahun berjalan (y-to-d)', `${fmtNum(l.ytd, 2)}%`],
    ['IHK', fmtNum(l.ihk, 2)],
    ['Inflasi inti', `${fmtNum(l.core, 2)}%`],
    ['Bahan makanan bergejolak (volatile food)', `${fmtNum(l.volatileFood, 2)}%`],
    ['Harga diatur pemerintah (administered prices)', `${fmtNum(l.administered, 2)}%`],
    ['Inflasi provinsi tertinggi', `${esc(l.highestProvince.name)} ${fmtNum(l.highestProvince.value, 2)}%`],
    ['Inflasi provinsi terendah', `${esc(l.lowestProvince.name)} ${fmtNum(l.lowestProvince.value, 2)}%`],
  ])}
  ${sourceLine(INFLATION.source + '. Target inflasi Bank Indonesia 2025 dan 2026 adalah 2,5% plus minus 1%.')}
  <p class="note">Inflasi tertinggi sepanjang satu dekade terakhir terjadi pada 2022 (5,51%),
  lalu kembali ke kisaran 1,57%–2,92% pada 2023–2025.</p>`;
}

// ---------------- Tenaga kerja ----------------

export function employmentView(kinds) {
  const a = EMPLOYMENT.aug2026;
  return `<p class="crumb"><a href="#/">&larr; Beranda</a></p>
  <h1>Tenaga kerja</h1>
  <p class="lede">Tingkat Pengangguran Terbuka (TPT) Agustus 2026 sebesar <strong>4,75%</strong>,
  turun dari 4,85% pada Agustus 2025. Jumlah penganggur <strong>7,38 juta orang</strong>,
  turun 77 ribu orang dalam setahun.</p>
  <div class="kpi-grid">
    ${kpi('TPT Agu 2026', '4,75%', 'BPS, Sakernas', '#/tenaga-kerja')}
    ${kpi('Penganggur', '7,38 jt', 'Agu 2026 · BPS', '#/tenaga-kerja')}
    ${kpi('Angkatan kerja', '157,66 jt', 'Agu 2026 · BPS', '#/tenaga-kerja')}
    ${kpi('Usia kerja', '220,91 jt', 'Agu 2026 · BPS', '#/tenaga-kerja')}
  </div>
  <div class="chart-grid">
    ${chartCard('tpt', 'TPT Agustus 2021–2026 (%)', EMPLOYMENT.source, chartSvg('tpt', kinds), kinds)}
  </div>
  <h2>Agustus 2026, lebih rinci</h2>
  ${statTable([
    ['TPT laki-laki', `${fmtNum(a.male, 2)}%`],
    ['TPT perempuan', `${fmtNum(a.female, 2)}%`],
    ['TPT perkotaan', `${fmtNum(a.urban, 2)}%`],
    ['TPT usia 15–24 tahun', `${fmtNum(a.youth1524, 2)}%`],
  ])}
  ${sourceLine(EMPLOYMENT.source)}
  <h2>TPT provinsi tertinggi, Agustus 2026</h2>
  <div class="card">${rankBars(EMPLOYMENT.provincesAug2026, { label: 'TPT empat provinsi tertinggi Agustus 2026' })}</div>
  ${sourceLine(EMPLOYMENT.source + '. Papua 7,12%, Jawa Barat 6,67%, Banten 6,61%, Kalimantan Timur 5,23%.')}`;
}

// ---------------- Kemiskinan & kesejahteraan ----------------

export function povertyView(kinds) {
  const m = POVERTY.mar2026;
  const c = HDI.components2025;
  return `<p class="crumb"><a href="#/">&larr; Beranda</a></p>
  <h1>Kemiskinan &amp; kesejahteraan</h1>
  <p class="lede">Tingkat kemiskinan Maret 2026 sebesar <strong>8,07%</strong> atau
  <strong>22,93 juta orang</strong>, turun dari 8,47% (23,85 juta orang) pada
  Maret 2025. Indeks Pembangunan Manusia (IPM) 2026 mencapai <strong>76,59</strong>.</p>
  <div class="kpi-grid">
    ${kpi('Kemiskinan Mar 2026', '8,07%', 'BPS', '#/kemiskinan')}
    ${kpi('Penduduk miskin', '22,93 jt', 'Mar 2026 · BPS', '#/kemiskinan')}
    ${kpi('Garis kemiskinan', 'Rp669.235', 'per kapita/bulan · BPS', '#/kemiskinan')}
    ${kpi('IPM 2026', '76,59', 'BPS', '#/kemiskinan')}
  </div>
  <div class="chart-grid">
    ${chartCard('kemiskinan', 'Tingkat kemiskinan Maret 2020–2026 (%)', POVERTY.source, chartSvg('kemiskinan', kinds), kinds)}
    ${chartCard('ipm', 'Indeks Pembangunan Manusia 2020–2026', HDI.source, chartSvg('ipm', kinds), kinds)}
  </div>
  <h2>Maret 2026, lebih rinci</h2>
  ${statTable([
    ['Kemiskinan perkotaan', `${fmtNum(m.urban, 2)}%`],
    ['Kemiskinan perdesaan', `${fmtNum(m.rural, 2)}%`],
    ['Garis kemiskinan', `Rp${fmtNum(m.lineRupiah, 0)} per kapita per bulan`],
    ['Komponen makanan', `Rp${fmtNum(m.foodRupiah, 0)} (${fmtNum(m.foodShare, 2)}% dari garis kemiskinan)`],
    ['Komponen bukan makanan', `Rp${fmtNum(m.nonFoodRupiah, 0)}`],
    ['Penduduk miskin Maret 2024', '25,22 juta'],
    ['Penduduk miskin Maret 2025', '23,85 juta'],
    ['Rasio Gini Maret 2026', '0,368'],
  ])}
  ${sourceLine(POVERTY.source + '. Rasio Gini: Maret 2024 sebesar 0,379; September 2025 sebesar 0,36.')}
  <h2>Penyusun IPM 2025</h2>
  ${statTable([
    ['Umur harapan hidup saat lahir', `${fmtNum(c.lifeExpectancy, 2)} tahun`],
    ['Harapan lama sekolah', `${fmtNum(c.expectedSchooling, 2)} tahun`],
    ['Rata-rata lama sekolah', `${fmtNum(c.meanSchooling, 2)} tahun`],
    ['Pengeluaran riil per kapita (disesuaikan)', `Rp${fmtNum(c.realExpenditureMillion, 2)} juta per tahun`],
    ['IPM provinsi tertinggi', `${esc(c.highest.name)} ${fmtNum(c.highest.value, 2)}`],
    ['IPM provinsi terendah', `${esc(c.lowest.name)} ${fmtNum(c.lowest.value, 2)}`],
  ])}
  ${sourceLine(HDI.source)}`;
}

// ---------------- Perdagangan ----------------

export function tradeView(kinds) {
  const y = TRADE.y2025;
  return `<p class="crumb"><a href="#/">&larr; Beranda</a></p>
  <h1>Perdagangan luar negeri</h1>
  <p class="lede">Ekspor 2025 mencapai <strong>US$282,91 miliar</strong> (naik 6,15%) dan impor
  <strong>US$241,86 miliar</strong> (naik 2,83%), sehingga neraca perdagangan surplus
  <strong>US$41,05 miliar</strong>.</p>
  <div class="kpi-grid">
    ${kpi('Ekspor 2025', 'US$282,91 M', 'BPS', '#/perdagangan')}
    ${kpi('Impor 2025', 'US$241,86 M', 'BPS', '#/perdagangan')}
    ${kpi('Surplus 2025', 'US$41,05 M', 'BPS', '#/perdagangan')}
    ${kpi('Surplus Jan–Sep 2026', 'US$10,61 M', 'BPS', '#/perdagangan')}
  </div>
  <div class="chart-grid">
    ${chartCard('perdagangan', 'Nilai ekspor 2024–2025 (US$ miliar)', TRADE.source, chartSvg('perdagangan', kinds), kinds)}
  </div>
  <h2>2025, lebih rinci</h2>
  ${statTable([
    ['Ekspor 2024', 'US$266,53 miliar'],
    ['Impor 2024', 'US$235,20 miliar'],
    ['Surplus 2024', 'US$31,33 miliar'],
    ['Surplus nonmigas 2025', `US$${fmtNum(y.nonOilSurplus, 2)} miliar`],
    ['Defisit migas 2025', `US$${fmtNum(y.oilDeficit, 2)} miliar`],
    ['Ekspor Desember 2025', `US$${fmtNum(y.decExports, 2)} miliar`],
    ['Impor Desember 2025', `US$${fmtNum(y.decImports, 2)} miliar`],
    ['Surplus Desember 2025', `US$${fmtNum(y.decSurplus, 2)} miliar`],
    ['Pangsa manufaktur dari ekspor', `${fmtNum(y.manufacturingShareExports, 2)}%`],
    ['Pangsa bahan baku dari impor', `${fmtNum(y.rawMaterialShareImports, 2)}%`],
    ['Pangsa barang modal dari impor', `${fmtNum(y.capitalGoodsShareImports, 2)}%`],
    ['Pangsa barang konsumsi dari impor', `${fmtNum(y.consumerShareImports, 2)}%`],
  ])}
  ${sourceLine(TRADE.source)}
  <h2>2026 berjalan</h2>
  ${statTable([
    ['Ekspor Januari–September 2026', `US$${fmtNum(TRADE.janSep2026.exports, 2)} miliar (naik ${fmtNum(TRADE.janSep2026.exportsGrowth, 2)}%)`],
    ['Impor Januari–September 2026', `US$${fmtNum(TRADE.janSep2026.imports, 2)} miliar (naik ${fmtNum(TRADE.janSep2026.importsGrowth, 2)}%)`],
    ['Ekspor September 2026', `US$${fmtNum(TRADE.sep2026.exports, 2)} miliar (naik ${fmtNum(TRADE.sep2026.exportsGrowth, 2)}% y-on-y)`],
    ['Impor September 2026', `US$${fmtNum(TRADE.sep2026.imports, 2)} miliar (naik ${fmtNum(TRADE.sep2026.importsGrowth, 2)}% y-on-y)`],
    ['Surplus September 2026', `US$${fmtNum(TRADE.sep2026.surplus, 2)} miliar`],
  ])}
  ${sourceLine(TRADE.source)}`;
}

// ---------------- Provinsi ----------------

export function provincesView() {
  const islands = [...new Set(PROVINCES.rows.map((r) => r.island))];
  return `<p class="crumb"><a href="#/">&larr; Beranda</a></p>
  <h1>Provinsi</h1>
  <p class="lede">Jumlah penduduk dan luas wilayah 38 provinsi. Cari berdasarkan nama, saring
  berdasarkan pulau, atau klik judul kolom untuk mengurutkan. Kepadatan dihitung
  dari penduduk dibagi luas wilayah.</p>
  <div class="controls">
    <label class="search-box">Cari provinsi
      <input id="prov-search" type="search" placeholder="Ketik nama provinsi, mis. Jawa Barat" autocomplete="off">
    </label>
    <label class="filter-box">Pulau
      <select id="prov-island">
        <option value="">Semua pulau</option>
        ${islands.map((i) => `<option value="${esc(i)}">${esc(i)}</option>`).join('')}
      </select>
    </label>
    <button type="button" id="prov-reset" class="button small">Atur ulang</button>
  </div>
  <p id="prov-count" class="muted" aria-live="polite"></p>
  <div class="table-wrap">
    <table class="data-table sortable" id="prov-table">
      <thead>
        <tr>
          <th scope="col"><button type="button" data-sort="name">Provinsi</button></th>
          <th scope="col"><button type="button" data-sort="island">Pulau</button></th>
          <th scope="col" class="num"><button type="button" data-sort="pop">Penduduk</button></th>
          <th scope="col" class="num"><button type="button" data-sort="area">Luas (km²)</button></th>
          <th scope="col" class="num"><button type="button" data-sort="density">Kepadatan (jiwa/km²)</button></th>
        </tr>
      </thead>
      <tbody id="prov-rows"></tbody>
    </table>
  </div>
  <p class="muted" id="prov-empty" hidden>Tidak ada provinsi yang cocok dengan pencarian Anda.</p>
  <h2>Lima provinsi terpadat penduduknya</h2>
  ${statTable([
    ['Jawa Barat', '51.316.378 jiwa'],
    ['Jawa Timur', '41.919.906 jiwa'],
    ['Jawa Tengah', '38.430.645 jiwa'],
    ['Sumatera Utara', '15.640.905 jiwa'],
    ['Banten', '12.881.374 jiwa'],
  ])}
  ${sourceLine(PROVINCES.source + '. Total 38 provinsi: 284.973.643 jiwa.')}
  <p class="note">Catatan metode: jumlah penduduk nasional menurut proyeksi BPS pertengahan
  2024 adalah 281,6 juta jiwa, sedangkan catatan administrasi Dukcapil per
  Desember 2024 adalah 284.973.643 jiwa. Keduanya benar menurut metodenya
  masing-masing: proyeksi memakai hasil sensus dan asumsi kependudukan,
  sedangkan Dukcapil memakai data administrasi yang terus diperbarui.
  Luas wilayah memakai angka resmi Badan Informasi Geospasial (BIG) 2024.</p>`;
}

// ---------------- Sumber & metode ----------------

export function sourcesView() {
  return `<p class="crumb"><a href="#/">&larr; Beranda</a></p>
  <h1>Sumber &amp; metode</h1>
  <p class="lede">Setiap angka di NusaData berasal dari publikasi resmi. Halaman ini mencatat
  sumber setiap kelompok angka, supaya Anda bisa memeriksa sendiri.</p>
  ${statTable([
    ['Penduduk', POPULATION.source],
    ['PDB dan pertumbuhan ekonomi', GDP.source],
    ['Inflasi dan IHK', INFLATION.source],
    ['Pengangguran (TPT)', EMPLOYMENT.source],
    ['Kemiskinan dan Gini', POVERTY.source],
    ['Indeks Pembangunan Manusia', HDI.source],
    ['Perdagangan luar negeri', TRADE.source],
    ['Penduduk provinsi', PROVINCES.source],
  ])}
  <h2>Catatan metode</h2>
  <ul class="notes">
    <li><strong>Proyeksi vs administrasi.</strong> Angka penduduk nasional memakai proyeksi BPS (pertengahan tahun). Tabel provinsi memakai Data Agregat Kependudukan Dukcapil (Desember 2024), karena itu satu-satunya tabel provinsi terbaru yang lengkap beserta luas wilayahnya. Total keduanya berbeda (281,6 juta berbanding 284.973.643 jiwa) karena sumber dan waktunya berbeda.</li>
    <li><strong>Kepadatan provinsi</strong> dihitung di situs ini dari penduduk dibagi luas wilayah (BIG 2024), dan dibulatkan ke jiwa per km persegi terdekat.</li>
    <li><strong>Angka yang belum diterbitkan</strong> ditandai dengan tanda —, bukan diisi perkiraan. Misalnya PDB harga berlaku 2020 dan 2026 belum dipakai di tabel tahunan karena angka yang terverifikasi hanya tersedia untuk 2021–2025.</li>
    <li><strong>Pembulatan.</strong> Angka ditampilkan apa adanya dari sumbernya; persen memakai koma desimal mengikuti penulisan Indonesia.</li>
    <li><strong>Tidak ada data langsung.</strong> Situs ini statis: semua angka tersimpan di berkas situs dan tidak mengambil apa pun dari internet saat dibuka.</li>
  </ul>
  <p class="note">NusaData adalah situs independen dan bukan situs resmi Badan Pusat
  Statistik. Nama, desain, dan teks situs ini asli; angka-angkanya dikutip dari
  publikasi resmi yang tercantum di atas.</p>`;
}

export function notFoundView() {
  return `<h1>Halaman tidak ditemukan</h1>
  <p>Alamat yang Anda buka tidak ada di NusaData.</p>
  <p><a class="button" href="#/">Kembali ke Beranda</a></p>`;
}
