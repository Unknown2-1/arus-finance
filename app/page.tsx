"use client";

import { FormEvent, useEffect, useMemo, useState } from "react";

type Transaction = {
  id: number;
  name: string;
  category: string;
  date: string;
  amount: number;
  kind: "income" | "expense";
  icon: string;
};

const seedTransactions: Transaction[] = [
  { id: 1, name: "Gaji Bulanan", category: "Pendapatan", date: "23 Jul 2026", amount: 18500000, kind: "income", icon: "↗" },
  { id: 2, name: "The People’s Cafe", category: "Makanan", date: "22 Jul 2026", amount: 186000, kind: "expense", icon: "⌁" },
  { id: 3, name: "GrabCar", category: "Transportasi", date: "22 Jul 2026", amount: 78000, kind: "expense", icon: "→" },
  { id: 4, name: "Netflix", category: "Langganan", date: "21 Jul 2026", amount: 186000, kind: "expense", icon: "◫" },
  { id: 5, name: "Freelance Project", category: "Pendapatan", date: "20 Jul 2026", amount: 4250000, kind: "income", icon: "↗" },
  { id: 6, name: "Ranch Market", category: "Belanja", date: "19 Jul 2026", amount: 642500, kind: "expense", icon: "⌂" },
];

const chartData = [
  { month: "Feb", income: 62, expense: 38 },
  { month: "Mar", income: 76, expense: 52 },
  { month: "Apr", income: 69, expense: 43 },
  { month: "Mei", income: 88, expense: 58 },
  { month: "Jun", income: 81, expense: 49 },
  { month: "Jul", income: 96, expense: 55 },
];

const budgets = [
  { name: "Makanan", spent: 2350000, limit: 3000000, color: "#ff785a" },
  { name: "Transportasi", spent: 1280000, limit: 2000000, color: "#4a77ff" },
  { name: "Hiburan", spent: 780000, limit: 1200000, color: "#9775fa" },
];

const navItems = [
  { id: "overview", label: "Ringkasan", icon: "⌂" },
  { id: "transactions", label: "Transaksi", icon: "⇄" },
  { id: "budgets", label: "Anggaran", icon: "◔" },
  { id: "goals", label: "Target", icon: "◇" },
];

function formatCurrency(value: number) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(value);
}

function shortCurrency(value: number) {
  if (value >= 1000000) return `Rp${(value / 1000000).toFixed(value % 1000000 ? 1 : 0)}jt`;
  return `Rp${Math.round(value / 1000)}rb`;
}

export default function Home() {
  const [activeView, setActiveView] = useState("overview");
  const [darkMode, setDarkMode] = useState(false);
  const [transactions, setTransactions] = useState<Transaction[]>(seedTransactions);
  const [search, setSearch] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [toast, setToast] = useState("");
  const [mobileNav, setMobileNav] = useState(false);

  useEffect(() => {
    const saved = window.localStorage.getItem("arus-theme");
    const savedTransactions = window.localStorage.getItem("arus-transactions");
    const restoreTimer = window.setTimeout(() => {
      if (saved === "dark") setDarkMode(true);
      if (savedTransactions) {
        try {
          setTransactions(JSON.parse(savedTransactions));
        } catch {
          window.localStorage.removeItem("arus-transactions");
        }
      }
    }, 0);
    return () => window.clearTimeout(restoreTimer);
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = darkMode ? "dark" : "light";
    window.localStorage.setItem("arus-theme", darkMode ? "dark" : "light");
  }, [darkMode]);

  const totals = useMemo(() => {
    const income = transactions
      .filter((item) => item.kind === "income")
      .reduce((sum, item) => sum + item.amount, 0);
    const expense = transactions
      .filter((item) => item.kind === "expense")
      .reduce((sum, item) => sum + item.amount, 0);
    return { income, expense, balance: 28450000 + income - expense };
  }, [transactions]);

  const filteredTransactions = useMemo(
    () =>
      transactions.filter((item) =>
        `${item.name} ${item.category}`.toLowerCase().includes(search.toLowerCase()),
      ),
    [search, transactions],
  );

  function showMessage(message: string) {
    setToast(message);
    window.setTimeout(() => setToast(""), 2600);
  }

  function addTransaction(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const kind = data.get("kind") as "income" | "expense";
    const newTransaction: Transaction = {
      id: Date.now(),
      name: String(data.get("name")),
      category: String(data.get("category")),
      amount: Number(data.get("amount")),
      kind,
      date: "23 Jul 2026",
      icon: kind === "income" ? "↗" : "→",
    };
    const updated = [newTransaction, ...transactions];
    setTransactions(updated);
    window.localStorage.setItem("arus-transactions", JSON.stringify(updated));
    setShowModal(false);
    showMessage("Transaksi berhasil ditambahkan");
  }

  function exportCsv() {
    const rows = [
      ["Nama", "Kategori", "Tanggal", "Tipe", "Jumlah"],
      ...transactions.map((item) => [
        item.name,
        item.category,
        item.date,
        item.kind,
        String(item.amount),
      ]),
    ];
    const csv = rows.map((row) => row.map((cell) => `"${cell}"`).join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "arus-transaksi-juli-2026.csv";
    link.click();
    URL.revokeObjectURL(link.href);
    showMessage("Laporan CSV berhasil diunduh");
  }

  return (
    <main className="app-shell">
      <aside className={`sidebar ${mobileNav ? "sidebar-open" : ""}`}>
        <div className="brand">
          <span className="brand-mark" aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
          <span>arus</span>
          <b>{"// MONEY OS"}</b>
        </div>

        <nav className="main-nav" aria-label="Navigasi utama">
          <p className="nav-label">YOUR MONEY</p>
          {navItems.map((item) => (
            <button
              key={item.id}
              className={activeView === item.id ? "nav-item active" : "nav-item"}
              onClick={() => {
                setActiveView(item.id);
                setMobileNav(false);
              }}
            >
              <span className="nav-icon">{item.icon}</span>
              {item.label}
              {item.id === "goals" && <span className="nav-dot" />}
            </button>
          ))}
          <p className="nav-label nav-label-second">WORKBENCH</p>
          <button className="nav-item" onClick={() => showMessage("Notifikasi kamu sudah bersih")}>
            <span className="nav-icon">♢</span>
            Notifikasi
            <span className="badge">3</span>
          </button>
          <button className="nav-item" onClick={() => showMessage("Pengaturan tersimpan otomatis")}>
            <span className="nav-icon">⚙</span>
            Pengaturan
          </button>
        </nav>

        <div className="upgrade-card">
          <div className="upgrade-icon">✦</div>
          <strong>Arus Notes / soon</strong>
          <p>Catatan kecil untuk keputusan finansial yang lebih besar.</p>
          <button onClick={() => showMessage("Arus Notes segera hadir")}>Masuk daftar</button>
        </div>

        <div className="profile">
          <div className="avatar">D</div>
          <div>
            <strong>Danish</strong>
            <span>Personal account</span>
          </div>
          <button aria-label="Buka menu profil">•••</button>
        </div>
      </aside>

      {mobileNav && <button className="nav-backdrop" aria-label="Tutup navigasi" onClick={() => setMobileNav(false)} />}

      <section className="workspace">
        <header className="topbar">
          <button className="menu-button" aria-label="Buka navigasi" onClick={() => setMobileNav(true)}>
            ☰
          </button>
          <div className="search-box">
            <span aria-hidden="true">⌕</span>
            <input
              aria-label="Cari transaksi"
              placeholder="Cari transaksi..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              onFocus={() => setActiveView("transactions")}
            />
            <kbd>⌘ K</kbd>
          </div>
          <div className="top-actions">
            <button className="icon-button" onClick={() => setDarkMode(!darkMode)} aria-label="Ganti tema">
              {darkMode ? "☀" : "☾"}
            </button>
            <button className="icon-button notification-button" onClick={() => showMessage("Tidak ada notifikasi baru")} aria-label="Notifikasi">
              ♢
              <i />
            </button>
            <button className="primary-button" onClick={() => setShowModal(true)}>
              <span>＋</span> Tambah transaksi
            </button>
          </div>
        </header>

        <div className="content">
          <div className="page-heading">
            <div>
              <p className="eyebrow">JOURNAL / KAMIS, 23 JULI 2026</p>
              <h1>
                Money, but clearer. <span>✳</span>
              </h1>
              <p className="subtitle">Satu ruang tenang untuk melihat apa yang masuk, keluar, dan sedang kamu bangun.</p>
            </div>
            <button className="month-picker" onClick={() => showMessage("Periode: Juli 2026")}>
              <span>▣</span> JUL 2026 <b>⌄</b>
            </button>
          </div>

          {activeView === "overview" && (
            <>
              <section className="metric-grid" aria-label="Ringkasan keuangan">
                <article className="metric-card balance-card">
                  <div className="metric-top">
                    <span className="metric-icon wallet">▰</span>
                    <span className="trend positive">↗ 8,4%</span>
                  </div>
                  <p>Total Saldo</p>
                  <h2>{formatCurrency(totals.balance)}</h2>
                  <small>Dibanding bulan lalu</small>
                  <div className="sparkline">
                    {[22, 28, 25, 34, 31, 42, 40, 53, 48, 62, 71, 68].map((height, index) => (
                      <i key={index} style={{ height: `${height}%` }} />
                    ))}
                  </div>
                </article>

                <article className="metric-card">
                  <div className="metric-top">
                    <span className="metric-icon income">↙</span>
                    <span className="trend positive">↗ 12,2%</span>
                  </div>
                  <p>Pemasukan</p>
                  <h2>{formatCurrency(totals.income)}</h2>
                  <small>+{formatCurrency(4250000)} bulan ini</small>
                </article>

                <article className="metric-card">
                  <div className="metric-top">
                    <span className="metric-icon expense">↗</span>
                    <span className="trend negative">↗ 3,1%</span>
                  </div>
                  <p>Pengeluaran</p>
                  <h2>{formatCurrency(totals.expense)}</h2>
                  <small>32% dari pemasukan</small>
                </article>

                <article className="metric-card">
                  <div className="metric-top">
                    <span className="metric-icon saving">◇</span>
                    <span className="trend positive">68%</span>
                  </div>
                  <p>Tabungan Bulan Ini</p>
                  <h2>{formatCurrency(Math.max(totals.income - totals.expense, 0))}</h2>
                  <div className="mini-progress"><i style={{ width: "68%" }} /></div>
                  <small>Target {formatCurrency(25000000)}</small>
                </article>
              </section>

              <section className="dashboard-grid">
                <article className="panel cashflow-panel">
                  <div className="panel-heading">
                    <div>
                      <h3>Arus Kas / 06 bulan</h3>
                      <p>Ritme uang masuk dan keluar</p>
                    </div>
                    <button aria-label="Pilihan arus kas">•••</button>
                  </div>
                  <div className="chart-legend">
                    <span><i className="legend-income" /> Pemasukan</span>
                    <span><i className="legend-expense" /> Pengeluaran</span>
                  </div>
                  <div className="bar-chart">
                    <div className="axis-labels">
                      <span>25jt</span><span>20jt</span><span>15jt</span><span>10jt</span><span>5jt</span><span>0</span>
                    </div>
                    <div className="chart-bars">
                      {chartData.map((item) => (
                        <div className="bar-group" key={item.month}>
                          <div className="bars">
                            <i className="income-bar" style={{ height: `${item.income}%` }} />
                            <i className="expense-bar" style={{ height: `${item.expense}%` }} />
                          </div>
                          <span>{item.month}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </article>

                <article className="panel budget-panel">
                  <div className="panel-heading">
                    <div>
                      <h3>Guardrails</h3>
                      <p>Penggunaan bulan ini</p>
                    </div>
                    <button className="text-button" onClick={() => setActiveView("budgets")}>Lihat semua</button>
                  </div>
                  <div className="budget-total">
                    <div>
                      <strong>Rp4,4jt</strong>
                      <span>dari Rp6,2jt</span>
                    </div>
                    <b>71%</b>
                  </div>
                  <div className="budget-list">
                    {budgets.map((budget) => {
                      const percent = Math.round((budget.spent / budget.limit) * 100);
                      return (
                        <div className="budget-row" key={budget.name}>
                          <div className="budget-meta">
                            <span><i style={{ background: budget.color }} />{budget.name}</span>
                            <b>{percent}%</b>
                          </div>
                          <div className="budget-track">
                            <i style={{ width: `${percent}%`, background: budget.color }} />
                          </div>
                          <small>{shortCurrency(budget.spent)} dari {shortCurrency(budget.limit)}</small>
                        </div>
                      );
                    })}
                  </div>
                </article>
              </section>

              <section className="lower-grid">
                <article className="panel transactions-panel">
                  <div className="panel-heading">
                    <div>
                      <h3>Recent moves</h3>
                      <p>Aktivitas terbaru dari semua akun</p>
                    </div>
                    <button className="text-button" onClick={() => setActiveView("transactions")}>Lihat semua</button>
                  </div>
                  <TransactionList transactions={filteredTransactions.slice(0, 4)} />
                </article>

                <article className="panel goal-panel">
                  <div className="panel-heading">
                    <div>
                      <h3>One thing at a time</h3>
                      <p>Dana liburan Jepang</p>
                    </div>
                    <span className="goal-icon">✈</span>
                  </div>
                  <div className="goal-ring" style={{ "--progress": "74%" } as React.CSSProperties}>
                    <div>
                      <strong>74%</strong>
                      <span>tercapai</span>
                    </div>
                  </div>
                  <div className="goal-values">
                    <div><span>Terkumpul</span><strong>Rp37.000.000</strong></div>
                    <div><span>Target</span><strong>Rp50.000.000</strong></div>
                  </div>
                  <button className="secondary-button" onClick={() => showMessage("Rp500.000 ditambahkan ke target")}>
                    ＋ Tambah dana
                  </button>
                </article>
              </section>
            </>
          )}

          {activeView === "transactions" && (
            <section className="detail-view">
              <div className="detail-header">
                <div>
                  <span className="section-kicker">SEMUA AKTIVITAS</span>
                  <h2>Transaksi</h2>
                  <p>Kelola dan telusuri seluruh pemasukan serta pengeluaran.</p>
                </div>
                <button className="secondary-button export-button" onClick={exportCsv}>↓ Ekspor CSV</button>
              </div>
              <div className="panel transaction-detail-panel">
                <div className="transaction-summary">
                  <span>{filteredTransactions.length} transaksi ditemukan</span>
                  <div className="filter-chips">
                    <button className="active">Semua</button><button>Masuk</button><button>Keluar</button>
                  </div>
                </div>
                <TransactionList transactions={filteredTransactions} />
              </div>
            </section>
          )}

          {activeView === "budgets" && (
            <section className="detail-view">
              <div className="detail-header">
                <div>
                  <span className="section-kicker">RENCANA BULANAN</span>
                  <h2>Anggaran</h2>
                  <p>Jaga pengeluaran tetap terkendali tanpa kehilangan fleksibilitas.</p>
                </div>
                <button className="primary-button" onClick={() => showMessage("Anggaran baru siap dibuat")}>＋ Buat anggaran</button>
              </div>
              <div className="budget-cards">
                {budgets.map((budget) => {
                  const percent = Math.round((budget.spent / budget.limit) * 100);
                  return (
                    <article className="panel budget-detail-card" key={budget.name}>
                      <div className="budget-detail-icon" style={{ color: budget.color, background: `${budget.color}18` }}>◉</div>
                      <p>{budget.name}</p>
                      <h3>{shortCurrency(budget.spent)} <span>/ {shortCurrency(budget.limit)}</span></h3>
                      <div className="budget-track large"><i style={{ width: `${percent}%`, background: budget.color }} /></div>
                      <div className="budget-card-foot"><span>{percent}% terpakai</span><b>{shortCurrency(budget.limit - budget.spent)} tersisa</b></div>
                    </article>
                  );
                })}
              </div>
              <article className="panel insight-card">
                <div className="insight-art"><span>✦</span></div>
                <div><span className="section-kicker">INSIGHT ARUS</span><h3>Kamu masih di jalur yang tepat.</h3><p>Pengeluaran bulan ini 9% lebih rendah dibanding rata-rata tiga bulan terakhir.</p></div>
                <button onClick={() => showMessage("Insight lengkap segera tersedia")}>Lihat insight →</button>
              </article>
            </section>
          )}

          {activeView === "goals" && (
            <section className="detail-view">
              <div className="detail-header">
                <div>
                  <span className="section-kicker">MASA DEPANMU</span>
                  <h2>Target Keuangan</h2>
                  <p>Ubah rencana besar menjadi progres kecil yang konsisten.</p>
                </div>
                <button className="primary-button" onClick={() => showMessage("Target baru siap dibuat")}>＋ Target baru</button>
              </div>
              <div className="goal-cards">
                <article className="panel large-goal-card">
                  <div className="goal-cover japan"><span>✈</span><b>Jepang · Musim Semi 2027</b></div>
                  <div className="goal-content">
                    <div><span>Liburan Jepang</span><strong>Rp37jt <small>dari Rp50jt</small></strong></div>
                    <b>74%</b>
                  </div>
                  <div className="budget-track large"><i style={{ width: "74%", background: "#16a177" }} /></div>
                </article>
                <article className="panel large-goal-card">
                  <div className="goal-cover emergency"><span>⌂</span><b>Fondasi Finansial</b></div>
                  <div className="goal-content">
                    <div><span>Dana Darurat</span><strong>Rp18jt <small>dari Rp30jt</small></strong></div>
                    <b>60%</b>
                  </div>
                  <div className="budget-track large"><i style={{ width: "60%", background: "#4a77ff" }} /></div>
                </article>
              </div>
            </section>
          )}
        </div>
      </section>

      {showModal && (
        <div className="modal-backdrop" onMouseDown={() => setShowModal(false)}>
          <div className="modal" role="dialog" aria-modal="true" aria-labelledby="modal-title" onMouseDown={(event) => event.stopPropagation()}>
            <div className="modal-head">
              <div><span className="section-kicker">CATAT AKTIVITAS</span><h2 id="modal-title">Tambah transaksi</h2></div>
              <button onClick={() => setShowModal(false)} aria-label="Tutup">×</button>
            </div>
            <form onSubmit={addTransaction}>
              <label>
                Nama transaksi
                <input name="name" placeholder="Contoh: Belanja mingguan" required autoFocus />
              </label>
              <div className="form-grid">
                <label>
                  Kategori
                  <select name="category" defaultValue="Makanan">
                    <option>Makanan</option><option>Transportasi</option><option>Belanja</option><option>Langganan</option><option>Pendapatan</option>
                  </select>
                </label>
                <label>
                  Jenis
                  <select name="kind" defaultValue="expense">
                    <option value="expense">Pengeluaran</option><option value="income">Pemasukan</option>
                  </select>
                </label>
              </div>
              <label>
                Nominal
                <div className="currency-input"><span>Rp</span><input name="amount" type="number" min="1000" step="1000" placeholder="250.000" required /></div>
              </label>
              <div className="modal-actions">
                <button type="button" className="secondary-button" onClick={() => setShowModal(false)}>Batal</button>
                <button type="submit" className="primary-button">Simpan transaksi</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {toast && <div className="toast"><span>✓</span>{toast}</div>}
    </main>
  );
}

function TransactionList({ transactions }: { transactions: Transaction[] }) {
  if (!transactions.length) {
    return <div className="empty-state"><span>⌕</span><strong>Tidak ada transaksi</strong><p>Coba gunakan kata kunci lain.</p></div>;
  }

  return (
    <div className="transaction-list">
      {transactions.map((item) => (
        <div className="transaction-row" key={item.id}>
          <div className={`transaction-icon ${item.kind}`}>{item.icon}</div>
          <div className="transaction-name"><strong>{item.name}</strong><span>{item.category} · {item.date}</span></div>
          <strong className={item.kind === "income" ? "amount income-amount" : "amount"}>
            {item.kind === "income" ? "+" : "−"}{formatCurrency(item.amount).replace("Rp", "Rp ")}
          </strong>
          <button aria-label={`Opsi ${item.name}`}>•••</button>
        </div>
      ))}
    </div>
  );
}
