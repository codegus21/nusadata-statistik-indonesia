# NusaData — Portal Statistik Indonesia

[![make.fun](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)
[![make.fun rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/codegus21/nusadata-statistik-indonesia/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)
[![make.fun reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/codegus21/nusadata-statistik-indonesia/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)

**NusaData** is an original national statistics site for Indonesia: population, economy, prices, employment, poverty and welfare, trade, and a comparison of all 38 provinces. Every figure carries its source and year. Entry for the [make.fun bounty "Make the best national statistics site"](https://make.fun/bounty/best-national-statistics-site-20261126-0539).

## What it is

- **Beranda** — dashboard with the headline figures (population 2026, GDP 2025, inflation, unemployment, poverty), a year selector that shows seven indicators for any year 2020–2026, and population and growth charts.
- **Penduduk** — population 2020–2026 (BPS projection), with growth rates.
- **Ekonomi** — GDP at current prices and growth 2015–2025, GDP per capita (BPS, 5 February 2026).
- **Harga** — annual December inflation 2016–2025, plus the October 2026 CPI release by component.
- **Tenaga kerja** — open unemployment rate (TPT) August 2021–2026 and the August 2026 detail.
- **Kemiskinan & kesejahteraan** — poverty rate March 2020–2026, the poverty line, Gini ratio, and HDI 2020–2026.
- **Perdagangan** — exports, imports and the trade balance 2024–2025 and January–September 2026.
- **Provinsi** — all 38 provinces with population (Kemendagri Dukcapil, December 2024) and area (BIG, 2024); searchable, filterable by island, sortable by every column; density is computed.
- **Sumber & metode** — the source of every group of figures and the method notes.

## How it works

Static files under `app/` — no build step, no network requests, no external fonts (system fonts only). Charts are SVG drawn in code (`app/charts.js`); the figures live in `app/data.js`; pages in `app/views.js`; routing and controls in `app/main.js`. Hash routes work on desktop and on a phone (responsive layout, tested at 390px).

```sh
# Serve locally
python3 -m http.server 8080 --directory app
# then open http://localhost:8080
```

## Hand-in

`main.ts` (Node 22, standard library only) copies `app/` and `screenshots/` to the output directory and writes `dossier.json` with `buildDossier` from `vendor/makefun-frontend.ts` (the kit's copy, unchanged):

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Sources

All figures are quoted from official publications: BPS (Badan Pusat Statistik), Bank Indonesia, Kemendagri (Ditjen Dukcapil), and BIG (Badan Informasi Geospasial). Each figure on the site names its source and year; figures that were not published for a year are shown as a dash, never estimated. See the site's "Sumber & metode" page for the full list.

## License

MIT — see [LICENSE](LICENSE).
