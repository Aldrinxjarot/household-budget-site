// DompetKeluarga — views. One job: turn the shared state into the HTML of
// each hash route (Ringkasan, Anggaran, Transaksi, Tujuan Tabungan, Laporan)
// and wire up every control on the page.
import {
  getState, monthLabel, monthTotals, monthTransactions, spendingByCategory,
  categorySpent, categoryName, categoryColor, monthlyHistory, rupiah,
  formatDate, addTransaction, updateTransaction, deleteTransaction,
  addCategory, updateCategoryLimit, addGoal, depositToGoal,
} from './store.js';
import { INCOME_CATEGORIES, HOUSEHOLD_NAME, MONTHS } from './data.js';
import { drawDonut, drawMonthBars } from './charts.js';

export function esc(s) {
  return String(s).replace(/[&<>"']/g, (c) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  }[c]));
}

const SHORT_MONTH = {
  '2026-06': 'Jun', '2026-07': 'Jul', '2026-08': 'Agu',
  '2026-09': 'Sep', '2026-10': 'Okt', '2026-11': 'Nov',
};

function txRow(t) {
  const sign = t.type === 'in' ? '+' : '−';
  return `<li>
    <span class="tx-dot" style="background:${categoryColor(t.categoryId)}"></span>
    <span class="tx-main"><span class="desc">${esc(t.desc)}</span><br>
    <span class="meta">${formatDate(t.date)} · ${esc(categoryName(t.categoryId))}</span></span>
    <span class="tx-amount ${t.type}">${sign}${rupiah(t.amount)}</span>
  </li>`;
}

function statusPill(spent, limit) {
  if (spent > limit) return '<span class="pill over">Melebihi batas</span>';
  if (spent / limit >= 0.8) return '<span class="pill warn">Hampir habis</span>';
  return '<span class="pill ok">Aman</span>';
}

// ---- Ringkasan ----
export function renderDashboard() {
  const state = getState();
  const { income, expense, left } = monthTotals(state.month);
  const byCat = spendingByCategory(state.month);
  const recent = monthTransactions(state.month).slice(0, 6);
  const savedThisMonth = categorySpent('tabungan', state.month);
  return `
  <h1>Ringkasan ${esc(monthLabel(state.month))}</h1>
  <p class="lede">Keuangan ${esc(HOUSEHOLD_NAME)} bulan ini, sekilas: berapa yang masuk,
  berapa yang keluar, dan berapa yang tersisa.</p>
  <section class="grid-4">
    <div class="card kpi in"><div class="label">Pemasukan</div><div class="value">${rupiah(income)}</div><div class="sub">Gaji + usaha sampingan</div></div>
    <div class="card kpi out"><div class="label">Pengeluaran</div><div class="value">${rupiah(expense)}</div><div class="sub">Semua kategori bulan ini</div></div>
    <div class="card kpi left"><div class="label">Sisa</div><div class="value">${rupiah(left)}</div><div class="sub">${left >= 0 ? 'Masih dalam anggaran' : 'Pengeluaran melebihi pemasukan'}</div></div>
    <div class="card kpi"><div class="label">Ditabung</div><div class="value">${rupiah(savedThisMonth)}</div><div class="sub">${income ? Math.round((savedThisMonth / income) * 100) : 0}% dari pemasukan</div></div>
  </section>
  <section class="grid-2">
    <div class="card">
      <h2>Pengeluaran per kategori</h2>
      <canvas id="donutChart" class="chart" width="600" height="260" aria-label="Diagram pengeluaran per kategori"></canvas>
      <ul class="legend">${byCat.map((c) => `<li><span class="swatch" style="background:${c.color}"></span>${esc(c.name)}<span class="amt">${rupiah(c.spent)}</span></li>`).join('')}</ul>
    </div>
    <div class="card">
      <h2>Transaksi terbaru</h2>
      <ul class="tx-list">${recent.map(txRow).join('') || '<li class="mini">Belum ada transaksi bulan ini.</li>'}</ul>
      <p style="margin-top:14px"><a class="btn btn-ghost" href="#/transaksi">Lihat semua transaksi</a>
      <a class="btn" href="#/transaksi">+ Tambah transaksi</a></p>
    </div>
  </section>
  <section class="card">
    <h2>Anggaran bulan ini</h2>
    <p class="lede">Tiga kategori dengan pengeluaran terbesar — selengkapnya di halaman Anggaran.</p>
    ${byCat.slice(0, 3).map((c) => {
      const pct = c.limit ? Math.min(100, Math.round((c.spent / c.limit) * 100)) : 0;
      const cls = c.spent > c.limit ? 'over' : pct >= 80 ? 'warn' : '';
      return `<div class="bar-row"><span>${esc(c.name)}</span><span>${rupiah(c.spent)} / ${rupiah(c.limit)} (${pct}%)</span></div>
      <div class="bar ${cls}"><span style="width:${pct}%"></span></div>`;
    }).join('')}
    <p style="margin-top:14px"><a class="btn btn-ghost" href="#/anggaran">Buka Anggaran</a></p>
  </section>`;
}

export function bindDashboard() {
  const state = getState();
  const canvas = document.getElementById('donutChart');
  if (canvas) drawDonut(canvas, spendingByCategory(state.month));
}

// ---- Anggaran ----
export function renderBudget() {
  const state = getState();
  const cards = state.categories.map((c) => {
    const spent = categorySpent(c.id, state.month);
    const pct = c.limit ? Math.min(100, Math.round((spent / c.limit) * 100)) : 0;
    const cls = spent > c.limit ? 'over' : pct >= 80 ? 'warn' : '';
    const remaining = c.limit - spent;
    return `<div class="card cat-card">
      <div class="head"><h3>${esc(c.name)}</h3>${statusPill(spent, c.limit)}</div>
      <div class="spent">${rupiah(spent)}</div>
      <div class="limit">dari batas ${rupiah(c.limit)} · ${remaining >= 0 ? 'sisa ' + rupiah(remaining) : 'lebih ' + rupiah(-remaining)}</div>
      <div class="bar ${cls}" style="margin-top:10px"><span style="width:${pct}%"></span></div>
      <div class="bar-row"><span>${pct}% terpakai</span><span>${esc(monthLabel(state.month))}</span></div>
      <div class="cat-actions">
        <button type="button" class="btn btn-ghost btn-small" data-edit-limit="${c.id}">Ubah batas</button>
      </div>
      <div class="inline-edit" id="edit-${c.id}" hidden>
        <input type="number" min="0" step="50000" value="${c.limit}" aria-label="Batas baru ${esc(c.name)}">
        <button type="button" class="btn btn-small" data-save-limit="${c.id}">Simpan</button>
      </div>
    </div>`;
  }).join('');
  return `
  <h1>Anggaran ${esc(monthLabel(state.month))}</h1>
  <p class="lede">Batas belanja tiap kategori. Ubah batasnya kapan saja — pengeluaran dihitung
  otomatis dari semua transaksi bulan ini.</p>
  <section class="grid-3">${cards}</section>
  <section class="card">
    <h2>Tambah kategori baru</h2>
    <form id="addCategoryForm">
      <div class="form-row">
        <div class="field"><label for="catName">Nama kategori</label>
          <input id="catName" required maxlength="40" placeholder="cth. Langganan"></div>
        <div class="field"><label for="catLimit">Batas bulanan (Rp)</label>
          <input id="catLimit" type="number" min="0" step="50000" required placeholder="500000"></div>
      </div>
      <button class="btn" type="submit">Tambah kategori</button>
    </form>
  </section>`;
}

export function bindBudget(rerender) {
  document.querySelectorAll('[data-edit-limit]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const row = document.getElementById('edit-' + btn.dataset.editLimit);
      if (row) row.hidden = !row.hidden;
    });
  });
  document.querySelectorAll('[data-save-limit]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const row = document.getElementById('edit-' + btn.dataset.saveLimit);
      const input = row && row.querySelector('input');
      const value = input ? Number(input.value) : 0;
      if (value > 0) { updateCategoryLimit(btn.dataset.saveLimit, value); rerender(); }
    });
  });
  const form = document.getElementById('addCategoryForm');
  if (form) form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('catName').value.trim();
    const limit = Number(document.getElementById('catLimit').value);
    if (name && limit > 0) { addCategory(name, limit); rerender(); }
  });
}

// ---- Transaksi ----
let txFilter = { category: 'semua', type: 'semua' };
let editingId = null;

export function renderTransactions() {
  const state = getState();
  const all = monthTransactions(state.month);
  const filtered = all.filter((t) =>
    (txFilter.category === 'semua' || t.categoryId === txFilter.category) &&
    (txFilter.type === 'semua' || t.type === txFilter.type));
  const totalIn = filtered.filter((t) => t.type === 'in').reduce((s, t) => s + t.amount, 0);
  const totalOut = filtered.filter((t) => t.type === 'out').reduce((s, t) => s + t.amount, 0);
  const catOptions = ['<option value="semua">Semua kategori</option>']
    .concat(state.categories.map((c) => `<option value="${c.id}" ${txFilter.category === c.id ? 'selected' : ''}>${esc(c.name)}</option>`))
    .concat(INCOME_CATEGORIES.map((c) => `<option value="${c.id}" ${txFilter.category === c.id ? 'selected' : ''}>${esc(c.name)}</option>`))
    .join('');
  const rows = filtered.map((t) => `<li>
    <span class="tx-dot" style="background:${categoryColor(t.categoryId)}"></span>
    <span class="tx-main"><span class="desc">${esc(t.desc)}</span><br>
    <span class="meta">${formatDate(t.date)} · ${esc(categoryName(t.categoryId))}</span></span>
    <span class="tx-amount ${t.type}">${t.type === 'in' ? '+' : '−'}${rupiah(t.amount)}</span>
    <button type="button" class="btn btn-ghost btn-small" data-edit-tx="${t.id}">Ubah</button>
    <button type="button" class="btn btn-danger btn-small" data-del-tx="${t.id}">Hapus</button>
  </li>`).join('');
  return `
  <h1>Transaksi ${esc(monthLabel(state.month))}</h1>
  <p class="lede">${filtered.length} transaksi ditampilkan · masuk ${rupiah(totalIn)} · keluar ${rupiah(totalOut)}</p>
  <section class="card">
    <h2 id="formTitle">${editingId ? 'Ubah transaksi' : 'Tambah transaksi'}</h2>
    <form id="txForm">
      <div class="form-row">
        <div class="field"><label for="txDate">Tanggal</label>
          <input id="txDate" type="date" required value="2026-11-26"></div>
        <div class="field"><label for="txType">Jenis</label>
          <select id="txType"><option value="out">Pengeluaran</option><option value="in">Pemasukan</option></select></div>
      </div>
      <div class="form-row">
        <div class="field"><label for="txCategory">Kategori</label>
          <select id="txCategory"></select></div>
        <div class="field"><label for="txAmount">Jumlah (Rp)</label>
          <input id="txAmount" type="number" min="0" step="1000" required placeholder="250000"></div>
      </div>
      <div class="field"><label for="txDesc">Deskripsi</label>
        <input id="txDesc" required maxlength="60" placeholder="cth. Belanja pasar"></div>
      <div class="btn-row">
        <button class="btn" type="submit">${editingId ? 'Simpan perubahan' : 'Tambah transaksi'}</button>
        ${editingId ? '<button class="btn btn-ghost" type="button" id="cancelEdit">Batal</button>' : ''}
      </div>
    </form>
  </section>
  <section class="card">
    <h2>Daftar transaksi</h2>
    <div class="form-row" style="margin-bottom:12px">
      <div class="field"><label for="filterCat">Filter kategori</label>
        <select id="filterCat">${catOptions}</select></div>
      <div class="field"><label for="filterType">Filter jenis</label>
        <select id="filterType">
          <option value="semua" ${txFilter.type === 'semua' ? 'selected' : ''}>Semua</option>
          <option value="in" ${txFilter.type === 'in' ? 'selected' : ''}>Pemasukan</option>
          <option value="out" ${txFilter.type === 'out' ? 'selected' : ''}>Pengeluaran</option>
        </select></div>
    </div>
    <ul class="tx-list">${rows || '<li class="mini">Tidak ada transaksi yang cocok dengan filter.</li>'}</ul>
  </section>`;
}

function fillCategoryOptions(select, type) {
  const state = getState();
  const list = type === 'in' ? INCOME_CATEGORIES : state.categories;
  select.innerHTML = list.map((c) => `<option value="${c.id}">${esc(c.name)}</option>`).join('');
}

export function bindTransactions(rerender) {
  const state = getState();
  const typeSel = document.getElementById('txType');
  const catSel = document.getElementById('txCategory');
  const form = document.getElementById('txForm');
  if (!form) return;
  fillCategoryOptions(catSel, typeSel.value);
  if (editingId) {
    const t = state.transactions.find((x) => x.id === editingId);
    if (t) {
      document.getElementById('txDate').value = t.date;
      typeSel.value = t.type;
      fillCategoryOptions(catSel, t.type);
      catSel.value = t.categoryId;
      document.getElementById('txAmount').value = String(t.amount);
      document.getElementById('txDesc').value = t.desc;
    }
  }
  typeSel.addEventListener('change', () => fillCategoryOptions(catSel, typeSel.value));
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const patch = {
      date: document.getElementById('txDate').value,
      type: typeSel.value,
      categoryId: catSel.value,
      amount: Number(document.getElementById('txAmount').value),
      desc: document.getElementById('txDesc').value.trim(),
    };
    if (!patch.date || !patch.desc || !(patch.amount > 0)) return;
    if (editingId) { updateTransaction(editingId, patch); editingId = null; }
    else { addTransaction(patch); }
    rerender();
  });
  const cancel = document.getElementById('cancelEdit');
  if (cancel) cancel.addEventListener('click', () => { editingId = null; rerender(); });
  document.getElementById('filterCat').addEventListener('change', (e) => {
    txFilter.category = e.target.value; rerender();
  });
  document.getElementById('filterType').addEventListener('change', (e) => {
    txFilter.type = e.target.value; rerender();
  });
  document.querySelectorAll('[data-del-tx]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const t = state.transactions.find((x) => x.id === btn.dataset.delTx);
      if (t && window.confirm(`Hapus transaksi "${t.desc}" (${rupiah(t.amount)})?`)) {
        if (editingId === t.id) editingId = null;
        deleteTransaction(t.id);
        rerender();
      }
    });
  });
  document.querySelectorAll('[data-edit-tx]').forEach((btn) => {
    btn.addEventListener('click', () => { editingId = btn.dataset.editTx; rerender(); });
  });
}

// ---- Tujuan Tabungan ----
export function renderGoals() {
  const state = getState();
  const totalSaved = state.goals.reduce((s, g) => s + g.saved, 0);
  const totalTarget = state.goals.reduce((s, g) => s + g.target, 0);
  const cards = state.goals.map((g) => {
    const pct = g.target ? Math.min(100, Math.round((g.saved / g.target) * 100)) : 0;
    return `<div class="card goal-card">
      <h3>${esc(g.name)}</h3>
      <p class="saved-line">${esc(g.note || '')}</p>
      <div class="target">${rupiah(g.saved)} <span class="mini">dari ${rupiah(g.target)}</span></div>
      <div class="bar" style="margin:8px 0 4px"><span style="width:${pct}%"></span></div>
      <div class="bar-row"><span>${pct}% tercapai</span><span>Target: ${formatDate(g.deadline)}</span></div>
      <div class="deposit">
        <input type="number" min="1000" step="50000" placeholder="Jumlah setoran (Rp)" aria-label="Setoran untuk ${esc(g.name)}" data-deposit-input="${g.id}">
        <button type="button" class="btn" data-deposit="${g.id}">+ Setor</button>
      </div>
      <p class="mini" style="margin:8px 0 0">Setoran tercatat sebagai pengeluaran Tabungan bulan ini.</p>
    </div>`;
  }).join('');
  return `
  <h1>Tujuan Tabungan</h1>
  <p class="lede">Total terkumpul ${rupiah(totalSaved)} dari target ${rupiah(totalTarget)}
  (${totalTarget ? Math.round((totalSaved / totalTarget) * 100) : 0}%). Setoran langsung mengurangi sisa bulan ini
  karena tercatat sebagai pengeluaran Tabungan.</p>
  <section class="grid-3">${cards}</section>
  <section class="card">
    <h2>Buat tujuan baru</h2>
    <form id="goalForm">
      <div class="form-row">
        <div class="field"><label for="goalName">Nama tujuan</label>
          <input id="goalName" required maxlength="40" placeholder="cth. Umrah"></div>
        <div class="field"><label for="goalTarget">Target (Rp)</label>
          <input id="goalTarget" type="number" min="0" step="50000" required placeholder="10000000"></div>
      </div>
      <div class="form-row">
        <div class="field"><label for="goalDeadline">Target tercapai</label>
          <input id="goalDeadline" type="date" required value="2027-12-31"></div>
        <div class="field"><label for="goalNote">Catatan (opsional)</label>
          <input id="goalNote" maxlength="80" placeholder="cth. Untuk keluarga"></div>
      </div>
      <button class="btn" type="submit">Tambah tujuan</button>
    </form>
  </section>`;
}

export function bindGoals(rerender) {
  document.querySelectorAll('[data-deposit]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const input = document.querySelector(`[data-deposit-input="${btn.dataset.deposit}"]`);
      const amount = input ? Number(input.value) : 0;
      if (amount > 0 && depositToGoal(btn.dataset.deposit, amount)) rerender();
    });
  });
  const form = document.getElementById('goalForm');
  if (form) form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('goalName').value.trim();
    const target = Number(document.getElementById('goalTarget').value);
    const deadline = document.getElementById('goalDeadline').value;
    const note = document.getElementById('goalNote').value.trim();
    if (name && target > 0 && deadline) {
      addGoal({ name, target, deadline, note });
      rerender();
    }
  });
}

// ---- Laporan ----
export function renderReport() {
  const state = getState();
  const history = monthlyHistory();
  const byCat = spendingByCategory(state.month);
  const { income, expense, left } = monthTotals(state.month);
  const prev = history.length > 1 ? history[history.length - 2] : null;
  const insights = [];
  if (byCat.length) {
    const top = byCat[0];
    insights.push({ cls: '', text: `Kategori terbesar bulan ini adalah ${top.name}: ${rupiah(top.spent)}, ` +
      `${Math.round((top.spent / Math.max(expense, 1)) * 100)}% dari seluruh pengeluaran.` });
  }
  if (prev) {
    const diff = expense - prev.expense;
    const pct = prev.expense ? Math.round((diff / prev.expense) * 100) : 0;
    insights.push({ cls: diff > 0 ? 'warn' : '', text: diff >= 0
      ? `Pengeluaran naik ${rupiah(diff)} (${pct}%) dibanding ${monthLabel(prev.month)}. Periksa kategori yang melonjak di halaman Anggaran.`
      : `Pengeluaran turun ${rupiah(-diff)} (${-pct}%) dibanding ${monthLabel(prev.month)}. Pertahankan pola ini.` });
  }
  const saveRate = income ? Math.round((categorySpent('tabungan', state.month) / income) * 100) : 0;
  insights.push({ cls: saveRate >= 15 ? '' : 'warn', text: saveRate >= 15
    ? `Tingkat tabungan bulan ini ${saveRate}% dari pemasukan — sudah di atas anjuran minimal 15%.`
    : `Tingkat tabungan bulan ini ${saveRate}% dari pemasukan, di bawah anjuran 15%. Sisihkan dulu di awal bulan, sebelum belanja.` });
  const over = state.categories.filter((c) => categorySpent(c.id, state.month) > c.limit);
  insights.push({ cls: over.length ? 'bad' : '', text: over.length
    ? `Batas terlampaui: ${over.map((c) => c.name).join(', ')}. Naikkan batasnya bila memang kebutuhan, atau kurangi belanja di kategori itu minggu depan.`
    : 'Semua kategori masih dalam batas bulan ini. Bagus — tidak ada kategori yang melebihi anggaran.' });
  const rows = history.map((h) => ({
    label: SHORT_MONTH[h.month], income: h.income, expense: h.expense,
  }));
  const topList = byCat.slice(0, 5).map((c, i) => `<li><span class="swatch" style="background:${c.color}"></span>
    ${i + 1}. ${esc(c.name)}<span class="amt">${rupiah(c.spent)}</span></li>`).join('');
  return `
  <h1>Laporan ${esc(monthLabel(state.month))}</h1>
  <p class="lede">Enam bulan terakhir: pemasukan ${rupiah(income)}, pengeluaran ${rupiah(expense)},
  sisa ${rupiah(left)}.</p>
  <section class="card">
    <h2>Perbandingan 6 bulan</h2>
    <canvas id="barsChart" class="chart" width="900" height="280" aria-label="Diagram batang pemasukan dan pengeluaran 6 bulan"></canvas>
    <p class="mini">Hijau = pemasukan, merah = pengeluaran. Angka di atas batang adalah total pengeluaran bulan itu.</p>
  </section>
  <section class="grid-2">
    <div class="card">
      <h2>Kategori terbesar bulan ini</h2>
      <ul class="legend">${topList || '<li class="mini">Belum ada pengeluaran.</li>'}</ul>
    </div>
    <div class="card">
      <h2>Wawasan dari data Anda</h2>
      ${insights.map((i) => `<div class="insight ${i.cls}">${esc(i.text)}</div>`).join('')}
    </div>
  </section>`;
}

export function bindReport() {
  const canvas = document.getElementById('barsChart');
  if (!canvas) return;
  const rows = monthlyHistory().map((h) => ({
    label: SHORT_MONTH[h.month], income: h.income, expense: h.expense,
  }));
  drawMonthBars(canvas, rows);
}
