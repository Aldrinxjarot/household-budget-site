// DompetKeluarga — store. One job: hold the shared state, persist it to
// localStorage, and answer every derived question (monthly totals, category
// spending, goal progress) from that one state.
import { sampleState, MONTHS, DEFAULT_MONTH } from './data.js';

const STORAGE_KEY = 'dompetkeluarga-v1';

export const rupiah = (n) =>
  'Rp' + new Intl.NumberFormat('id-ID').format(Math.round(n));

export const MONTH_NAMES = {
  '2026-06': 'Juni 2026', '2026-07': 'Juli 2026', '2026-08': 'Agustus 2026',
  '2026-09': 'September 2026', '2026-10': 'Oktober 2026', '2026-11': 'November 2026',
};

export function monthLabel(month) { return MONTH_NAMES[month] || month; }

export function monthOf(dateStr) { return dateStr.slice(0, 7); }

export function formatDate(dateStr) {
  const [y, m, d] = dateStr.split('-').map(Number);
  const names = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
  return `${d} ${names[m - 1]} ${y}`;
}

let state = loadState();

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && Array.isArray(parsed.transactions) && Array.isArray(parsed.goals)) {
        parsed.month = MONTHS.includes(parsed.month) ? parsed.month : DEFAULT_MONTH;
        return parsed;
      }
    }
  } catch (e) { /* corrupt storage: fall through to the sample data */ }
  return sampleState();
}

export function getState() { return state; }

export function saveState() {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (e) { /* storage full or blocked */ }
}

export function resetToSample() {
  state = sampleState();
  saveState();
}

export function setMonth(month) {
  if (MONTHS.includes(month)) { state.month = month; saveState(); }
}

// ---- derived figures, all from the one shared state ----
export function monthTransactions(month) {
  return state.transactions
    .filter((t) => monthOf(t.date) === month)
    .sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0));
}

export function monthTotals(month) {
  let income = 0, expense = 0;
  for (const t of state.transactions) {
    if (monthOf(t.date) !== month) continue;
    if (t.type === 'in') income += t.amount; else expense += t.amount;
  }
  return { income, expense, left: income - expense };
}

export function categorySpent(categoryId, month) {
  let total = 0;
  for (const t of state.transactions) {
    if (t.type === 'out' && t.categoryId === categoryId && monthOf(t.date) === month) total += t.amount;
  }
  return total;
}

export function spendingByCategory(month) {
  return state.categories
    .map((c) => ({ ...c, spent: categorySpent(c.id, month) }))
    .filter((c) => c.spent > 0)
    .sort((a, b) => b.spent - a.spent);
}

export function monthlyHistory() {
  return MONTHS.map((m) => ({ month: m, ...monthTotals(m) }));
}

export function categoryName(id) {
  const c = state.categories.find((x) => x.id === id);
  return c ? c.name : id;
}

export function categoryColor(id) {
  const c = state.categories.find((x) => x.id === id);
  return c ? c.color : '#6b7280';
}

export function nextId(prefix) {
  return prefix + Date.now().toString(36) + Math.floor(Math.random() * 1000).toString(36);
}

// ---- mutations ----
export function addTransaction(tx) {
  state.transactions.push({ id: nextId('t'), ...tx });
  saveState();
}

export function updateTransaction(id, patch) {
  const t = state.transactions.find((x) => x.id === id);
  if (t) { Object.assign(t, patch); saveState(); }
}

export function deleteTransaction(id) {
  state.transactions = state.transactions.filter((x) => x.id !== id);
  saveState();
}

export function addCategory(name, limit) {
  const cat = { id: nextId('c'), name, limit, color: '#0f766e' };
  state.categories.push(cat);
  saveState();
  return cat;
}

export function updateCategoryLimit(id, limit) {
  const c = state.categories.find((x) => x.id === id);
  if (c && limit > 0) { c.limit = limit; saveState(); }
}

export function addGoal(goal) {
  state.goals.push({ id: nextId('g'), saved: 0, ...goal });
  saveState();
}

export function depositToGoal(goalId, amount) {
  const goal = state.goals.find((x) => x.id === goalId);
  if (!goal || !(amount > 0)) return false;
  goal.saved += amount;
  // A deposit is real money out of the month's budget: record it as a
  // Tabungan transaction on today's date so every figure stays coherent.
  const today = '2026-11-26';
  state.transactions.push({
    id: nextId('t'), date: today, categoryId: 'tabungan',
    type: 'out', desc: 'Setoran: ' + goal.name, amount,
  });
  saveState();
  return true;
}
