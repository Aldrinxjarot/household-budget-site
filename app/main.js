// DompetKeluarga — main. One job: bootstrap the app, own the hash router,
// keep the month selector in sync, and re-render the active view on demand.
import { getState, setMonth, resetToSample, monthLabel } from './store.js';
import { MONTHS } from './data.js';
import {
  renderDashboard, bindDashboard,
  renderBudget, bindBudget,
  renderTransactions, bindTransactions,
  renderGoals, bindGoals,
  renderReport, bindReport,
} from './views.js';

const ROUTES = {
  '': { render: renderDashboard, bind: bindDashboard },
  'anggaran': { render: renderBudget, bind: bindBudget },
  'transaksi': { render: renderTransactions, bind: bindTransactions },
  'tujuan': { render: renderGoals, bind: bindGoals },
  'laporan': { render: renderReport, bind: bindReport },
};

const app = document.getElementById('app');
const monthSelect = document.getElementById('monthSelect');

function currentRoute() {
  const hash = window.location.hash || '#/';
  return hash.replace(/^#\/?/, '').split('/')[0];
}

function render() {
  const route = ROUTES[currentRoute()] ? currentRoute() : '';
  const view = ROUTES[route];
  app.innerHTML = view.render();
  document.querySelectorAll('.nav-inner a').forEach((a) => {
    a.classList.toggle('active', a.dataset.route === route);
  });
  view.bind(render);
  window.scrollTo(0, 0);
}

function initMonthSelect() {
  monthSelect.innerHTML = MONTHS.map((m) =>
    `<option value="${m}">${monthLabel(m)}</option>`).join('');
  monthSelect.value = getState().month;
  monthSelect.addEventListener('change', () => {
    setMonth(monthSelect.value);
    render();
  });
}

function initResetButton() {
  const btn = document.getElementById('resetSample');
  if (!btn) return;
  btn.addEventListener('click', () => {
    if (window.confirm('Kembalikan semua data ke data contoh? Perubahan Anda akan hilang.')) {
      resetToSample();
      monthSelect.value = getState().month;
      render();
    }
  });
}

window.addEventListener('hashchange', render);
initMonthSelect();
initResetButton();
render();
