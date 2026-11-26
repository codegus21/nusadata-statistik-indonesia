// NusaData — every figure on this site, with its source and year.
//
// Sources used throughout:
//   BPS   Badan Pusat Statistik (Berita Resmi Statistik / publikasi BPS)
//   BI    Bank Indonesia (target inflasi, memakai angka BPS)
//   DUK   Kemendagri, Ditjen Dukcapil — Data Agregat Kependudukan, Desember 2024
//         (Keputusan Menteri Dalam Negeri No. 300.2.2-2430 Tahun 2025)
//   BIG   Badan Informasi Geospasial — luas wilayah provinsi, 2024
//
// A null means the figure was not published for that year; the site shows
// a dash instead of inventing a number.

export const META = {
  name: 'NusaData',
  tagline: 'Portal Statistik Indonesia',
  updated: '26 November 2026',
  note: 'Semua angka di situs ini memakai angka resmi yang diterbitkan. Setiap angka mencantumkan sumber dan tahunnya.',
};

// ---- Population: BPS, proyeksi pertengahan tahun (juta jiwa) ----
export const POPULATION = {
  source: 'BPS — Proyeksi Penduduk Indonesia 2020–2026',
  unit: 'juta jiwa',
  series: [
    { year: 2020, value: 270.2, exact: 270200000 },
    { year: 2021, value: 272.7, exact: null },
    { year: 2022, value: 275.8, exact: null },
    { year: 2023, value: 278.7, exact: null },
    { year: 2024, value: 281.6, exact: 281603800 },
    { year: 2025, value: 284.4, exact: 284415400 },
    { year: 2026, value: 287.2, exact: 287198383 },
  ],
  growth: [
    { year: 2024, value: 1.04 },
    { year: 2025, value: 1.01 },
    { year: 2026, value: 0.97 },
  ],
};

// ---- Economy: BPS, Berita Resmi Statistik 5 Februari 2026 ----
export const GDP = {
  source: 'BPS — Berita Resmi Statistik, 5 Februari 2026',
  nominal: {
    unit: 'Rp triliun (harga berlaku)',
    series: [
      { year: 2021, value: 16977 },
      { year: 2022, value: 18587 },
      { year: 2023, value: 20168 },
      { year: 2024, value: 22074 },
      { year: 2025, value: 23821.1 },
    ],
  },
  growth: {
    unit: '% (c-to-c)',
    series: [
      { year: 2015, value: 4.88 },
      { year: 2016, value: 5.03 },
      { year: 2017, value: 5.07 },
      { year: 2018, value: 5.17 },
      { year: 2019, value: 5.02 },
      { year: 2020, value: -2.07 },
      { year: 2021, value: 3.7 },
      { year: 2022, value: 5.31 },
      { year: 2023, value: 5.05 },
      { year: 2024, value: 5.03 },
      { year: 2025, value: 5.11 },
    ],
  },
  perCapita: [
    { year: 2024, rupiah: 78.6, usd: null },
    { year: 2025, rupiah: 83.7, usd: 5083.4 },
  ],
  q4_2025_yoy: 5.39,
};

// ---- Prices: BPS, Berita Resmi Statistik (IHK) ----
export const INFLATION = {
  source: 'BPS — Berita Resmi Statistik (IHK); Bank Indonesia — Target Inflasi',
  annual: {
    unit: '% (y-on-y Desember)',
    series: [
      { year: 2016, value: 3.02 },
      { year: 2017, value: 3.61 },
      { year: 2018, value: 3.13 },
      { year: 2019, value: 2.72 },
      { year: 2020, value: 1.68 },
      { year: 2021, value: 1.87 },
      { year: 2022, value: 5.51 },
      { year: 2023, value: 2.61 },
      { year: 2024, value: 1.57 },
      { year: 2025, value: 2.92 },
    ],
  },
  latest: {
    month: 'Oktober 2026',
    yoy: 3.23,
    mom: 0.22,
    ytd: 2.4,
    ihk: 112.56,
    core: 2.56,
    volatileFood: 5.81,
    administered: 3.24,
    highestProvince: { name: 'Sulawesi Utara', value: 8.07 },
    lowestProvince: { name: 'DKI Jakarta', value: 2.52 },
  },
};

// ---- Employment: BPS, Berita Resmi Statistik 5 November 2026 ----
export const EMPLOYMENT = {
  source: 'BPS — Berita Resmi Statistik, 5 November 2026',
  tpt: {
    unit: '% (Agustus)',
    series: [
      { year: 2021, value: 6.49 },
      { year: 2022, value: 5.86 },
      { year: 2023, value: 5.32 },
      { year: 2024, value: 4.91 },
      { year: 2025, value: 4.85 },
      { year: 2026, value: 4.75 },
    ],
  },
  aug2026: {
    unemployedMillion: 7.38,
    labourForceMillion: 157.66,
    workingAgeMillion: 220.91,
    male: 4.64,
    female: 4.93,
    urban: 5.53,
    youth1524: 17.32,
  },
  provincesAug2026: [
    { name: 'Papua', value: 7.12 },
    { name: 'Jawa Barat', value: 6.67 },
    { name: 'Banten', value: 6.61 },
    { name: 'Kalimantan Timur', value: 5.23 },
  ],
};

// ---- Poverty and welfare: BPS, Berita Resmi Statistik ----
export const POVERTY = {
  source: 'BPS — Berita Resmi Statistik Kemiskinan, 5 Agustus 2026',
  rate: {
    unit: '% (Maret)',
    series: [
      { year: 2020, value: 9.78 },
      { year: 2021, value: 10.14 },
      { year: 2022, value: 9.54 },
      { year: 2023, value: 9.36 },
      { year: 2024, value: 9.03 },
      { year: 2025, value: 8.47 },
      { year: 2026, value: 8.07 },
    ],
  },
  mar2026: {
    peopleMillion: 22.93,
    urban: 6.34,
    rural: 10.67,
    lineRupiah: 669235,
    foodShare: 74.7,
    foodRupiah: 499886,
    nonFoodRupiah: 169349,
  },
  counts: [
    { year: 2024, value: 25.22 },
    { year: 2025, value: 23.85 },
    { year: 2026, value: 22.93 },
  ],
  gini: [
    { year: 2024, month: 'Maret', value: 0.379 },
    { year: 2025, month: 'September', value: 0.36 },
    { year: 2026, month: 'Maret', value: 0.368 },
  ],
};

// ---- Human development: BPS, Berita Resmi Statistik ----
export const HDI = {
  source: 'BPS — Berita Resmi Statistik IPM, 5 November 2025 dan 5 November 2026',
  series: [
    { year: 2020, value: 72.81 },
    { year: 2021, value: 73.16 },
    { year: 2022, value: 73.77 },
    { year: 2023, value: 74.39 },
    { year: 2024, value: 75.02 },
    { year: 2025, value: 75.9 },
    { year: 2026, value: 76.59 },
  ],
  components2025: {
    lifeExpectancy: 74.47,
    expectedSchooling: 13.3,
    meanSchooling: 9.07,
    realExpenditureMillion: 12.8,
    highest: { name: 'DKI Jakarta', value: 85.05 },
    lowest: { name: 'Papua Pegunungan', value: 54.91 },
  },
};

// ---- Trade: BPS, Berita Resmi Statistik ----
export const TRADE = {
  source: 'BPS — Berita Resmi Statistik Perdagangan Luar Negeri',
  yearly: [
    { year: 2024, exports: 266.53, imports: 235.2, surplus: 31.33 },
    { year: 2025, exports: 282.91, imports: 241.86, surplus: 41.05 },
  ],
  y2025: {
    exportGrowth: 6.15,
    importGrowth: 2.83,
    nonOilSurplus: 60.75,
    oilDeficit: 19.7,
    manufacturingShareExports: 80.27,
    rawMaterialShareImports: 70.0,
    capitalGoodsShareImports: 20.73,
    consumerShareImports: 9.27,
    decExports: 26.35,
    decImports: 23.83,
    decSurplus: 2.51,
  },
  janSep2026: { exports: 221.23, exportsGrowth: 5.58, imports: 210.63, importsGrowth: 19.67, surplus: 10.61 },
  sep2026: { exports: 27.59, exportsGrowth: 11.87, imports: 24.23, importsGrowth: 18.41, surplus: 3.36 },
};

// ---- Provinces: Kemendagri Dukcapil, Desember 2024; luas dari BIG, 2024 ----
// Population is the administrative count (284.973.643 jiwa seluruh Indonesia).
// Area is the official provincial area in km persegi. Density is computed.
export const PROVINCES = {
  source: 'Kemendagri (Dukcapil) — Data Agregat Kependudukan, Desember 2024; luas wilayah: BIG, 2024',
  total: 284973643,
  rows: [
    { name: 'Aceh', island: 'Sumatera', pop: 5623479, area: 56835.019 },
    { name: 'Sumatera Utara', island: 'Sumatera', pop: 15640905, area: 72437.755 },
    { name: 'Sumatera Barat', island: 'Sumatera', pop: 5820359, area: 42107.674 },
    { name: 'Riau', island: 'Sumatera', pop: 7099297, area: 89900.78 },
    { name: 'Jambi', island: 'Sumatera', pop: 3834439, area: 49023.037 },
    { name: 'Sumatera Selatan', island: 'Sumatera', pop: 9064690, area: 86771.918 },
    { name: 'Bengkulu', island: 'Sumatera', pop: 2127957, area: 20122.21 },
    { name: 'Lampung', island: 'Sumatera', pop: 9144263, area: 33570.758 },
    { name: 'Kep. Bangka Belitung', island: 'Sumatera', pop: 1549562, area: 16670.225 },
    { name: 'Kep. Riau', island: 'Sumatera', pop: 2271890, area: 8170.375 },
    { name: 'DKI Jakarta', island: 'Jawa', pop: 11038216, area: 661.53 },
    { name: 'Jawa Barat', island: 'Jawa', pop: 51316378, area: 37053.331 },
    { name: 'Jawa Tengah', island: 'Jawa', pop: 38430645, area: 34347.428 },
    { name: 'DI Yogyakarta', island: 'Jawa', pop: 3743365, area: 3170.363 },
    { name: 'Jawa Timur', island: 'Jawa', pop: 41919906, area: 48055.876 },
    { name: 'Banten', island: 'Jawa', pop: 12881374, area: 9355.763 },
    { name: 'Bali', island: 'Bali & Nusa Tenggara', pop: 4375263, area: 5582.827 },
    { name: 'Nusa Tenggara Barat', island: 'Bali & Nusa Tenggara', pop: 5751295, area: 19631.991 },
    { name: 'Nusa Tenggara Timur', island: 'Bali & Nusa Tenggara', pop: 5700772, area: 46378.105 },
    { name: 'Kalimantan Barat', island: 'Kalimantan', pop: 5646268, area: 147018.063 },
    { name: 'Kalimantan Tengah', island: 'Kalimantan', pop: 2825290, area: 153430.363 },
    { name: 'Kalimantan Selatan', island: 'Kalimantan', pop: 4305281, area: 37125.426 },
    { name: 'Kalimantan Timur', island: 'Kalimantan', pop: 4123303, area: 126951.758 },
    { name: 'Kalimantan Utara', island: 'Kalimantan', pop: 770627, area: 69900.886 },
    { name: 'Sulawesi Utara', island: 'Sulawesi', pop: 2645291, area: 14488.429 },
    { name: 'Sulawesi Tengah', island: 'Sulawesi', pop: 3219494, area: 61496.983 },
    { name: 'Sulawesi Selatan', island: 'Sulawesi', pop: 9528276, area: 45323.975 },
    { name: 'Sulawesi Tenggara', island: 'Sulawesi', pop: 2824589, area: 36139.303 },
    { name: 'Gorontalo', island: 'Sulawesi', pop: 1250960, area: 12024.982 },
    { name: 'Sulawesi Barat', island: 'Sulawesi', pop: 1466741, area: 16590.667 },
    { name: 'Maluku', island: 'Maluku & Papua', pop: 1935586, area: 46133.832 },
    { name: 'Maluku Utara', island: 'Maluku & Papua', pop: 1394231, area: 31465.977 },
    { name: 'Papua', island: 'Maluku & Papua', pop: 1102360, area: 81383.315 },
    { name: 'Papua Barat', island: 'Maluku & Papua', pop: 576255, area: 60308.59 },
    { name: 'Papua Selatan', island: 'Maluku & Papua', pop: 562220, area: 117858.969 },
    { name: 'Papua Tengah', island: 'Maluku & Papua', pop: 1369112, area: 61079.587 },
    { name: 'Papua Pegunungan', island: 'Maluku & Papua', pop: 1470518, area: 52508.656 },
    { name: 'Papua Barat Daya', island: 'Maluku & Papua', pop: 623186, area: 39103.058 },
  ],
};

// ---- Year-by-year comparison for the home page's year selector ----
export function yearRow(year) {
  const find = (series) => {
    const hit = series.find((p) => p.year === year);
    return hit ? hit.value : null;
  };
  return {
    year,
    population: find(POPULATION.series),
    gdpNominal: find(GDP.nominal.series),
    gdpGrowth: find(GDP.growth.series),
    inflation: find(INFLATION.annual.series),
    tpt: find(EMPLOYMENT.tpt.series),
    poverty: find(POVERTY.rate.series),
    hdi: find(HDI.series),
  };
}

export const YEAR_OPTIONS = [2020, 2021, 2022, 2023, 2024, 2025, 2026];
