// DompetKeluarga — sample data. One job: the example household's categories,
// transactions (June–November 2026) and savings goals, as plain data.
export const HOUSEHOLD_NAME = 'Keluarga Santoso';
export const HOUSEHOLD_CITY = 'Jakarta';
export const MONTHS = ['2026-06', '2026-07', '2026-08', '2026-09', '2026-10', '2026-11'];
export const DEFAULT_MONTH = '2026-11';

export const CATEGORIES = [
  { id: 'belanja',    name: 'Belanja Harian',      limit: 3500000, color: '#0f766e' },
  { id: 'transport',  name: 'Transport',           limit: 1200000, color: '#0284c7' },
  { id: 'tagihan',    name: 'Tagihan & Utilitas',  limit: 1500000, color: '#7c3aed' },
  { id: 'pendidikan', name: 'Pendidikan',          limit: 2000000, color: '#db2777' },
  { id: 'kesehatan',  name: 'Kesehatan',           limit: 800000,  color: '#dc2626' },
  { id: 'hiburan',    name: 'Hiburan',             limit: 600000,   color: '#ea580c' },
  { id: 'tabungan',   name: 'Tabungan',            limit: 2000000, color: '#65a30d' },
];

export const INCOME_CATEGORIES = [
  { id: 'gaji',  name: 'Gaji' },
  { id: 'usaha', name: 'Usaha Sampingan' },
  { id: 'lain',  name: 'Pemasukan Lain' },
];

// type: 'in' = pemasukan, 'out' = pengeluaran. Amounts in Rupiah.
export const SAMPLE_TRANSACTIONS = [
  // ---- Juni 2026 ----
  { id: 't0601', date: '2026-06-01', categoryId: 'gaji',  type: 'in',  desc: 'Gaji Bulanan', amount: 10000000 },
  { id: 't0602', date: '2026-06-03', categoryId: 'usaha', type: 'in',  desc: 'Jualan online', amount: 1800000 },
  { id: 't0603', date: '2026-06-02', categoryId: 'belanja', type: 'out', desc: 'Belanja pasar', amount: 520000 },
  { id: 't0604', date: '2026-06-05', categoryId: 'tagihan', type: 'out', desc: 'Listrik + air', amount: 560000 },
  { id: 't0605', date: '2026-06-08', categoryId: 'belanja', type: 'out', desc: 'Supermarket mingguan', amount: 640000 },
  { id: 't0606', date: '2026-06-10', categoryId: 'pendidikan', type: 'out', desc: 'SPP anak', amount: 1200000 },
  { id: 't0607', date: '2026-06-12', categoryId: 'transport', type: 'out', desc: 'Bensin & tol', amount: 480000 },
  { id: 't0608', date: '2026-06-15', categoryId: 'belanja', type: 'out', desc: 'Belanja pasar', amount: 430000 },
  { id: 't0609', date: '2026-06-18', categoryId: 'hiburan', type: 'out', desc: 'Makan di luar', amount: 350000 },
  { id: 't0610', date: '2026-06-20', categoryId: 'transport', type: 'out', desc: 'Ojek online', amount: 260000 },
  { id: 't0611', date: '2026-06-22', categoryId: 'belanja', type: 'out', desc: 'Supermarket mingguan', amount: 590000 },
  { id: 't0612', date: '2026-06-25', categoryId: 'kesehatan', type: 'out', desc: 'Apotek & vitamin', amount: 210000 },
  { id: 't0613', date: '2026-06-28', categoryId: 'tabungan', type: 'out', desc: 'Transfer tabungan', amount: 1500000 },
  // ---- Juli 2026 ----
  { id: 't0701', date: '2026-07-01', categoryId: 'gaji',  type: 'in',  desc: 'Gaji Bulanan', amount: 10000000 },
  { id: 't0702', date: '2026-07-06', categoryId: 'usaha', type: 'in',  desc: 'Jualan online', amount: 2100000 },
  { id: 't0703', date: '2026-07-02', categoryId: 'belanja', type: 'out', desc: 'Belanja pasar', amount: 480000 },
  { id: 't0704', date: '2026-07-05', categoryId: 'tagihan', type: 'out', desc: 'Listrik + air + internet', amount: 980000 },
  { id: 't0705', date: '2026-07-07', categoryId: 'belanja', type: 'out', desc: 'Supermarket mingguan', amount: 610000 },
  { id: 't0706', date: '2026-07-10', categoryId: 'pendidikan', type: 'out', desc: 'SPP anak', amount: 1200000 },
  { id: 't0707', date: '2026-07-12', categoryId: 'transport', type: 'out', desc: 'Bensin & tol', amount: 520000 },
  { id: 't0708', date: '2026-07-15', categoryId: 'belanja', type: 'out', desc: 'Belanja pasar', amount: 450000 },
  { id: 't0709', date: '2026-07-19', categoryId: 'hiburan', type: 'out', desc: 'Nonton bioskop keluarga', amount: 240000 },
  { id: 't0710', date: '2026-07-21', categoryId: 'transport', type: 'out', desc: 'Ojek online', amount: 300000 },
  { id: 't0711', date: '2026-07-23', categoryId: 'belanja', type: 'out', desc: 'Supermarket mingguan', amount: 570000 },
  { id: 't0712', date: '2026-07-26', categoryId: 'pendidikan', type: 'out', desc: 'Buku & alat tulis', amount: 420000 },
  { id: 't0713', date: '2026-07-28', categoryId: 'tabungan', type: 'out', desc: 'Transfer tabungan', amount: 1800000 },
  // ---- Agustus 2026 ----
  { id: 't0801', date: '2026-08-01', categoryId: 'gaji',  type: 'in',  desc: 'Gaji Bulanan', amount: 10000000 },
  { id: 't0802', date: '2026-08-04', categoryId: 'usaha', type: 'in',  desc: 'Jualan online', amount: 1500000 },
  { id: 't0803', date: '2026-08-02', categoryId: 'belanja', type: 'out', desc: 'Belanja pasar', amount: 500000 },
  { id: 't0804', date: '2026-08-05', categoryId: 'tagihan', type: 'out', desc: 'Listrik + air', amount: 610000 },
  { id: 't0805', date: '2026-08-08', categoryId: 'belanja', type: 'out', desc: 'Supermarket mingguan', amount: 660000 },
  { id: 't0806', date: '2026-08-10', categoryId: 'pendidikan', type: 'out', desc: 'SPP anak', amount: 1200000 },
  { id: 't0807', date: '2026-08-12', categoryId: 'transport', type: 'out', desc: 'Bensin & tol', amount: 460000 },
  { id: 't0808', date: '2026-08-16', categoryId: 'belanja', type: 'out', desc: 'Belanja pasar', amount: 470000 },
  { id: 't0809', date: '2026-08-20', categoryId: 'hiburan', type: 'out', desc: 'Makan di luar', amount: 380000 },
  { id: 't0810', date: '2026-08-22', categoryId: 'transport', type: 'out', desc: 'Ojek online', amount: 290000 },
  { id: 't0811', date: '2026-08-24', categoryId: 'belanja', type: 'out', desc: 'Supermarket mingguan', amount: 600000 },
  { id: 't0812', date: '2026-08-27', categoryId: 'kesehatan', type: 'out', desc: 'Periksa dokter', amount: 520000 },
  { id: 't0813', date: '2026-08-29', categoryId: 'tabungan', type: 'out', desc: 'Transfer tabungan', amount: 1600000 },
  // ---- September 2026 ----
  { id: 't0901', date: '2026-09-01', categoryId: 'gaji',  type: 'in',  desc: 'Gaji Bulanan', amount: 10000000 },
  { id: 't0902', date: '2026-09-07', categoryId: 'usaha', type: 'in',  desc: 'Jualan online', amount: 2300000 },
  { id: 't0903', date: '2026-09-02', categoryId: 'belanja', type: 'out', desc: 'Belanja pasar', amount: 490000 },
  { id: 't0904', date: '2026-09-05', categoryId: 'tagihan', type: 'out', desc: 'Listrik + air + internet', amount: 1020000 },
  { id: 't0905', date: '2026-09-08', categoryId: 'belanja', type: 'out', desc: 'Supermarket mingguan', amount: 630000 },
  { id: 't0906', date: '2026-09-10', categoryId: 'pendidikan', type: 'out', desc: 'SPP anak + les', amount: 1650000 },
  { id: 't0907', date: '2026-09-12', categoryId: 'transport', type: 'out', desc: 'Bensin & tol', amount: 540000 },
  { id: 't0908', date: '2026-09-15', categoryId: 'belanja', type: 'out', desc: 'Belanja pasar', amount: 460000 },
  { id: 't0909', date: '2026-09-18', categoryId: 'hiburan', type: 'out', desc: 'Makan di luar', amount: 300000 },
  { id: 't0910', date: '2026-09-21', categoryId: 'transport', type: 'out', desc: 'Ojek online', amount: 310000 },
  { id: 't0911', date: '2026-09-23', categoryId: 'belanja', type: 'out', desc: 'Supermarket mingguan', amount: 580000 },
  { id: 't0912', date: '2026-09-26', categoryId: 'kesehatan', type: 'out', desc: 'Apotek & vitamin', amount: 180000 },
  { id: 't0913', date: '2026-09-28', categoryId: 'tabungan', type: 'out', desc: 'Transfer tabungan', amount: 2000000 },
  // ---- Oktober 2026 ----
  { id: 't1001', date: '2026-10-01', categoryId: 'gaji',  type: 'in',  desc: 'Gaji Bulanan', amount: 10000000 },
  { id: 't1002', date: '2026-10-06', categoryId: 'usaha', type: 'in',  desc: 'Jualan online', amount: 1950000 },
  { id: 't1003', date: '2026-10-02', categoryId: 'belanja', type: 'out', desc: 'Belanja pasar', amount: 510000 },
  { id: 't1004', date: '2026-10-05', categoryId: 'tagihan', type: 'out', desc: 'Listrik + air', amount: 640000 },
  { id: 't1005', date: '2026-10-08', categoryId: 'belanja', type: 'out', desc: 'Supermarket mingguan', amount: 650000 },
  { id: 't1006', date: '2026-10-10', categoryId: 'pendidikan', type: 'out', desc: 'SPP anak', amount: 1200000 },
  { id: 't1007', date: '2026-10-12', categoryId: 'transport', type: 'out', desc: 'Bensin & tol', amount: 500000 },
  { id: 't1008', date: '2026-10-15', categoryId: 'belanja', type: 'out', desc: 'Belanja pasar', amount: 480000 },
  { id: 't1009', date: '2026-10-17', categoryId: 'hiburan', type: 'out', desc: 'Nonton bioskop keluarga', amount: 260000 },
  { id: 't1010', date: '2026-10-20', categoryId: 'transport', type: 'out', desc: 'Ojek online', amount: 330000 },
  { id: 't1011', date: '2026-10-22', categoryId: 'belanja', type: 'out', desc: 'Supermarket mingguan', amount: 610000 },
  { id: 't1012', date: '2026-10-25', categoryId: 'pendidikan', type: 'out', desc: 'Buku & alat tulis', amount: 380000 },
  { id: 't1013', date: '2026-10-28', categoryId: 'tabungan', type: 'out', desc: 'Transfer tabungan', amount: 1900000 },
  // ---- November 2026 (bulan berjalan) ----
  { id: 't1101', date: '2026-11-01', categoryId: 'gaji',  type: 'in',  desc: 'Gaji Bulanan', amount: 10000000 },
  { id: 't1102', date: '2026-11-01', categoryId: 'tabungan', type: 'out', desc: 'Transfer tabungan', amount: 2000000 },
  { id: 't1103', date: '2026-11-02', categoryId: 'transport', type: 'out', desc: 'Bensin', amount: 300000 },
  { id: 't1104', date: '2026-11-03', categoryId: 'belanja', type: 'out', desc: 'Belanja pasar', amount: 450000 },
  { id: 't1105', date: '2026-11-03', categoryId: 'pendidikan', type: 'out', desc: 'SPP anak', amount: 1200000 },
  { id: 't1106', date: '2026-11-05', categoryId: 'usaha', type: 'in',  desc: 'Jualan online', amount: 1250000 },
  { id: 't1107', date: '2026-11-05', categoryId: 'tagihan', type: 'out', desc: 'Listrik', amount: 420000 },
  { id: 't1108', date: '2026-11-05', categoryId: 'tagihan', type: 'out', desc: 'Air', amount: 180000 },
  { id: 't1109', date: '2026-11-06', categoryId: 'transport', type: 'out', desc: 'Tol & parkir', amount: 150000 },
  { id: 't1110', date: '2026-11-07', categoryId: 'belanja', type: 'out', desc: 'Supermarket mingguan', amount: 620000 },
  { id: 't1111', date: '2026-11-08', categoryId: 'tagihan', type: 'out', desc: 'Internet', amount: 350000 },
  { id: 't1112', date: '2026-11-08', categoryId: 'pendidikan', type: 'out', desc: 'Buku & alat tulis', amount: 350000 },
  { id: 't1113', date: '2026-11-09', categoryId: 'transport', type: 'out', desc: 'Ojek online', amount: 220000 },
  { id: 't1114', date: '2026-11-10', categoryId: 'belanja', type: 'out', desc: 'Belanja pasar', amount: 380000 },
  { id: 't1115', date: '2026-11-10', categoryId: 'tagihan', type: 'out', desc: 'Iuran RT', amount: 150000 },
  { id: 't1116', date: '2026-11-11', categoryId: 'kesehatan', type: 'out', desc: 'Apotek', amount: 250000 },
  { id: 't1117', date: '2026-11-12', categoryId: 'tagihan', type: 'out', desc: 'Pulsa', amount: 200000 },
  { id: 't1118', date: '2026-11-14', categoryId: 'belanja', type: 'out', desc: 'Supermarket mingguan', amount: 540000 },
  { id: 't1119', date: '2026-11-15', categoryId: 'transport', type: 'out', desc: 'Bensin', amount: 300000 },
  { id: 't1120', date: '2026-11-15', categoryId: 'pendidikan', type: 'out', desc: 'Les tambahan', amount: 450000 },
  { id: 't1121', date: '2026-11-16', categoryId: 'hiburan', type: 'out', desc: 'Nonton bioskop keluarga', amount: 180000 },
  { id: 't1122', date: '2026-11-18', categoryId: 'belanja', type: 'out', desc: 'Belanja pasar', amount: 410000 },
  { id: 't1123', date: '2026-11-18', categoryId: 'usaha', type: 'in',  desc: 'Jualan online', amount: 1250000 },
  { id: 't1124', date: '2026-11-19', categoryId: 'kesehatan', type: 'out', desc: 'Dokter gigi', amount: 400000 },
  { id: 't1125', date: '2026-11-20', categoryId: 'transport', type: 'out', desc: 'Tol', amount: 120000 },
  { id: 't1126', date: '2026-11-22', categoryId: 'belanja', type: 'out', desc: 'Supermarket mingguan', amount: 480000 },
  { id: 't1127', date: '2026-11-23', categoryId: 'hiburan', type: 'out', desc: 'Makan di luar', amount: 320000 },
  { id: 't1128', date: '2026-11-24', categoryId: 'transport', type: 'out', desc: 'Ojek online', amount: 180000 },
  { id: 't1129', date: '2026-11-25', categoryId: 'belanja', type: 'out', desc: 'Belanja pasar', amount: 350000 },
];

export const SAMPLE_GOALS = [
  { id: 'g1', name: 'Dana Darurat', target: 30000000, saved: 12750000, deadline: '2027-06-30', note: 'Cadangan 3 bulan biaya hidup untuk keadaan tak terduga.' },
  { id: 'g2', name: 'Liburan Keluarga', target: 8000000, saved: 3200000, deadline: '2027-01-15', note: 'Liburan akhir tahun ke Yogyakarta bersama anak-anak.' },
  { id: 'g3', name: 'DP Rumah', target: 150000000, saved: 42500000, deadline: '2028-12-31', note: 'Uang muka rumah pertama, disisihkan Rp2.000.000 tiap bulan.' },
];

export function sampleState() {
  return {
    month: DEFAULT_MONTH,
    categories: structuredClone(CATEGORIES),
    transactions: structuredClone(SAMPLE_TRANSACTIONS),
    goals: structuredClone(SAMPLE_GOALS),
  };
}
