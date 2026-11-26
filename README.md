[![make.fun bounty](https://make.fun/badge/best-household-budget-site-20261126-1457.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457)
[![rank](https://make.fun/badge/best-household-budget-site-20261126-1457/Aldrinxjarot/household-budget-site/rank.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457)
[![reward](https://make.fun/badge/best-household-budget-site-20261126-1457/Aldrinxjarot/household-budget-site/reward.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457)

# DompetKeluarga — Anggaran rumah tangga, rapi setiap bulan

A household budget site for Indonesia, built as plain static files that
run offline in any browser, on desktop and on a phone. No build step, no
network request, no library: the charts are drawn with the site's own
canvas code, and every figure is real sample data for one household.

## What it shows

- **Ringkasan** — monthly income, spending, remainder and savings rate,
  a spending-by-category donut chart, recent transactions, and a month
  selector covering June–November 2026.
- **Anggaran** — seven budget categories with monthly limits, progress
  bars and Aman / Hampir habis / Melebihi batas status; edit limits inline
  or add a category.
- **Transaksi** — add, edit, delete and filter transactions; totals update
  everywhere.
- **Tujuan Tabungan** — savings goals (Dana Darurat, Liburan Keluarga,
  DP Rumah) with targets, progress and deposits that record a transaction.
- **Laporan** — six-month bar chart, top categories, and insights computed
  from the data.

All state persists in localStorage, with a reset back to the sample data.
