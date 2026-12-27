import { useDispatch, useSelector } from "react-redux";
import { useEffect, useState } from "react";
import Loader from "../../../components/common/Loader";
import {
  getSalaryTransactions,
  clearErrors,
  clearMessage,
} from "../../../redux/transactionSlice";
import {
  Search,
  Filter,
  X,
  ChevronLeft,
  ChevronRight,
  TrendingUp,
  Sparkles,
  DollarSign,
  Layers,
  Clock,
} from "lucide-react";

function MiniSparkline({ color, points = "0,28 24,20 48,24 72,12 96,16 130,6" }) {
  const safeId = color.replace(/[^a-zA-Z0-9]/g, "");
  return (
    <svg viewBox="0 0 130 32" className="w-full h-8 overflow-visible" preserveAspectRatio="none">
      <defs>
        <linearGradient id={`sal-spark-${safeId}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.35" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      <polygon points={`0,32 ${points} 130,32`} fill={`url(#sal-spark-${safeId})`} />
      <polyline fill="none" stroke={color} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" points={points} />
    </svg>
  );
}

function StatCard({ label, value, icon: Icon, accent = "#22d3ee", points }) {
  return (
    <div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      className="nw-glass-card rounded-3xl border border-white/10 p-5 font-mono text-xs hover:-translate-y-1 transition-all duration-300"
    >
      <div className="flex items-start justify-between gap-3 mb-3">
        <div>
          <p className="text-slate-400 text-[11px] font-bold uppercase tracking-wider mb-1">{label}</p>
          <h3 className="text-2xl font-black text-slate-100">{value}</h3>
        </div>
        {Icon && (
          <div
            className="w-10 h-10 rounded-2xl flex items-center justify-center shrink-0 border border-white/10"
            style={{ background: `${accent}18`, color: accent }}
          >
            <Icon size={18} />
          </div>
        )}
      </div>
      <MiniSparkline color={accent} points={points} />
    </div>
  );
}

export default function AdminSalaryTransactions() {
  const dispatch = useDispatch();

  const {
    salaryTransactions,
    salaryPagination,
    loading,
    error,
    message,
  } = useSelector((state) => state.transaction);

  const [currentPage, setCurrentPage] = useState(1);
  const [showFilters, setShowFilters] = useState(false);
  const [filters, setFilters] = useState({
    username: "",
    email: "",
    salary_id: "",
    amount_min: "",
    amount_max: "",
    date_from: "",
    date_to: "",
  });
  const entriesPerPage = 20;

  const fetchData = (page = 1, appliedFilters = filters) => {
    dispatch(
      getSalaryTransactions({
        page,
        limit: entriesPerPage,
        ...appliedFilters,
      })
    );
  };

  // Filters are fetched explicitly through Apply Filters and Reset All.
  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(() => {
    fetchData(currentPage);
  }, [dispatch, currentPage]);

  useEffect(() => {
    let errorInterval, messageInterval;
    if (error) errorInterval = setInterval(() => dispatch(clearErrors()), 3000);
    if (message) messageInterval = setInterval(() => dispatch(clearMessage()), 3000);
    return () => {
      if (errorInterval) clearInterval(errorInterval);
      if (messageInterval) clearInterval(messageInterval);
    };
  }, [error, message, dispatch]);

  const handleFilterChange = (key, value) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  const applyFilters = () => {
    setCurrentPage(1);
    fetchData(1, filters);
    setShowFilters(false);
  };

  const resetFilters = () => {
    const cleared = {
      username: "",
      email: "",
      salary_id: "",
      amount_min: "",
      amount_max: "",
      date_from: "",
      date_to: "",
    };
    setFilters(cleared);
    setCurrentPage(1);
    fetchData(1, cleared);
  };

  const totalPages = salaryPagination?.last_page || 1;

  const goToNextPage = () => {
    if (currentPage < totalPages) setCurrentPage((p) => p + 1);
  };
  const goToPreviousPage = () => {
    if (currentPage > 1) setCurrentPage((p) => p - 1);
  };

  const formatCurrency = (v) =>
    v
      ? new Intl.NumberFormat("en-US", {
          style: "currency",
          currency: "USD",
          maximumFractionDigits: 2,
        }).format(v)
      : "$0.00";

  const formatDate = (ds) =>
    ds
      ? new Intl.DateTimeFormat("en-US", {
          year: "numeric",
          month: "short",
          day: "numeric",
        }).format(new Date(ds))
      : "";

  const totalRevenue = salaryTransactions?.reduce(
    (a, b) => a + (parseFloat(b.paid_amount) || 0),
    0
  );

  const recentPayout =
    salaryTransactions?.length > 0
      ? formatCurrency(salaryTransactions[0]?.paid_amount)
      : "$0.00";

  const TABLE_HEADERS = [
    "Ref",
    "User",
    "Salary ID",
    "Amount",
    "Notes",
    "Transaction Date",
    "Created At",
  ];

  return (
    <div className="min-h-screen bg-transparent text-slate-200 p-4 sm:p-6 lg:p-8 font-sans antialiased">
      <div className="relative max-w-[1600px] mx-auto space-y-6">

        {/* Slim Command Strip */}
        <div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="nw-glass flex flex-col sm:flex-row justify-between items-start sm:items-center px-5 py-4 rounded-2xl border border-white/10 gap-4 relative overflow-hidden"
        >
          <div
            className="absolute left-0 top-0 bottom-0 w-1"
            style={{ background: "linear-gradient(180deg, var(--nw-accent-primary), var(--nw-accent-secondary))" }}
          />
          <div className="flex items-center gap-3.5 pl-2 relative z-10">
            <div
              className="w-11 h-11 rounded-xl flex items-center justify-center text-slate-950 shrink-0"
              style={{ background: "linear-gradient(135deg, var(--nw-accent-primary), var(--nw-accent-secondary))" }}
            >
              <TrendingUp className="w-5 h-5" />
            </div>
            <div>
              <h1 className="text-xl sm:text-2xl font-black uppercase tracking-tight nw-text-gradient">
                Salary Ledger
              </h1>
              <p className="text-slate-400 text-[11px] font-mono uppercase tracking-widest">
                All Users — Admin View
              </p>
            </div>
          </div>

          <button
            onClick={() => setShowFilters(!showFilters)}
            className="relative z-10 flex items-center gap-2 px-4 py-2.5 bg-gradient-to-r from-cyan-400 via-indigo-400 to-amber-400 text-slate-950 font-black uppercase tracking-wider text-xs rounded-xl hover:opacity-95 transition-all border-none cursor-pointer"
          >
            <Filter className="w-3.5 h-3.5" />
            Filters
          </button>
        </div>

        {/* Unified 4-Column Hairline Telemetry Strip (No extra sparklines) */}
        <div className="nw-glow-border nw-glass rounded-3xl overflow-hidden grid grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-white/[0.08] font-mono text-xs">
          {[
            { label: "Total (This Page)", value: salaryTransactions?.length || 0, icon: Layers, accent: "#22d3ee" },
            { label: "Revenue (This Page)", value: formatCurrency(totalRevenue), icon: DollarSign, accent: "#34d399" },
            { label: "Recent Payout", value: recentPayout, icon: Clock, accent: "#818cf8" },
            { label: "Grand Total", value: salaryPagination?.total || 0, icon: TrendingUp, accent: "#f59e0b" },
          ].map((item, idx) => {
            const Icon = item.icon;
            return (
              <div key={idx} className="p-5 flex items-center justify-between gap-3">
                <div>
                  <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider mb-1">{item.label}</p>
                  <p className="text-xl font-black text-slate-100">{item.value}</p>
                </div>
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0 border"
                  style={{ backgroundColor: `${item.accent}15`, borderColor: `${item.accent}35`, color: item.accent }}
                >
                  <Icon className="w-4 h-4" />
                </div>
              </div>
            );
          })}
        </div>

        {/* Filters Panel */}
        {showFilters && (
          <div className="nw-glass-card border border-white/10 rounded-3xl overflow-hidden font-mono text-xs">
            <div className="flex items-center justify-between px-6 py-4 border-b border-white/10 bg-white/[0.03]">
              <h3 className="text-sm font-black text-slate-100 uppercase tracking-tight">Advanced Filters</h3>
              <button
                onClick={() => setShowFilters(false)}
                className="p-1 hover:bg-white/10 rounded-xl transition-colors bg-transparent border-none cursor-pointer text-slate-400 hover:text-slate-100"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 p-6">
              <div>
                <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1.5">Username</label>
                <input
                  type="text"
                  value={filters.username}
                  onChange={(e) => handleFilterChange("username", e.target.value)}
                  placeholder="Search by username"
                  className="w-full px-4 py-3 bg-[#070b16] border border-white/10 rounded-2xl text-slate-100 placeholder:text-slate-500 outline-none focus:border-cyan-400/50 transition-all font-bold"
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1.5">Email</label>
                <input
                  type="email"
                  value={filters.email}
                  onChange={(e) => handleFilterChange("email", e.target.value)}
                  placeholder="Search by email"
                  className="w-full px-4 py-3 bg-[#070b16] border border-white/10 rounded-2xl text-slate-100 placeholder:text-slate-500 outline-none focus:border-cyan-400/50 transition-all font-bold"
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1.5">Salary ID</label>
                <input
                  type="text"
                  value={filters.salary_id}
                  onChange={(e) => handleFilterChange("salary_id", e.target.value)}
                  placeholder="Salary ID"
                  className="w-full px-4 py-3 bg-[#070b16] border border-white/10 rounded-2xl text-slate-100 placeholder:text-slate-500 outline-none focus:border-cyan-400/50 transition-all font-bold"
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1.5">Date From</label>
                <input
                  type="date"
                  value={filters.date_from}
                  onChange={(e) => handleFilterChange("date_from", e.target.value)}
                  className="w-full px-4 py-3 bg-[#070b16] border border-white/10 rounded-2xl text-slate-100 outline-none focus:border-cyan-400/50 cursor-pointer transition-all font-bold"
                />
              </div>
            </div>

            <div className="flex justify-end gap-3 px-6 py-4 border-t border-white/10 bg-white/[0.02]">
              <button
                onClick={resetFilters}
                className="px-6 py-3 bg-white/[0.04] border border-white/10 rounded-2xl text-slate-300 hover:text-white hover:bg-white/10 font-bold transition-all cursor-pointer"
              >
                Reset All
              </button>
              <button
                onClick={applyFilters}
                className="px-6 py-3 bg-gradient-to-r from-cyan-400 via-indigo-400 to-amber-400 text-slate-950 font-black uppercase tracking-wider rounded-2xl hover:opacity-95 shadow-[0_0_20px_rgba(34,211,238,0.22)] transition-all border-none cursor-pointer"
              >
                Apply Filters
              </button>
            </div>
          </div>
        )}

        {/* Floating Salary Payout Feed */}
        <div className="font-mono text-xs">
          {loading ? (
            <div className="nw-glass-card border border-white/10 rounded-3xl flex justify-center items-center py-16">
              <div className="w-12 h-12 border-4 border-white/10 border-t-cyan-400 rounded-full animate-spin"></div>
            </div>
          ) : salaryTransactions?.length > 0 ? (
            <div className="space-y-3">
              {salaryTransactions.map((item, index) => (
                <div
                  key={item?.id || index}
                  className="nw-glass-card rounded-2xl border border-white/10 hover:border-cyan-400/35 p-4 sm:p-5 transition-all flex flex-col lg:flex-row lg:items-center justify-between gap-4"
                >
                  {/* Left: Ref + User */}
                  <div className="flex items-center gap-3.5 lg:w-4/12 min-w-0">
                    <span className="px-2.5 py-1 rounded-lg bg-white/[0.04] border border-white/10 text-slate-400 font-bold shrink-0">
                      #{(salaryPagination?.from || 0) + index}
                    </span>
                    <div className="min-w-0">
                      <div className="text-sm font-bold text-slate-100 truncate">{item?.username || "N/A"}</div>
                      <div className="text-[11px] text-slate-400 truncate">{item?.email || "N/A"}</div>
                    </div>
                  </div>

                  {/* Middle: Salary ID + Notes + Amount */}
                  <div className="flex flex-wrap items-center gap-3 lg:w-5/12">
                    <span className="px-2.5 py-1 rounded-lg bg-cyan-500/10 border border-cyan-400/25 text-cyan-300 font-bold">
                      ID: {item?.salary_id ?? "-"}
                    </span>
                    <span className="px-3 py-1 rounded-lg bg-emerald-500/10 border border-emerald-400/30 text-emerald-400 font-black text-sm">
                      +{formatCurrency(item?.paid_amount)}
                    </span>
                    <span className="text-slate-300 truncate max-w-xs font-medium">
                      {item?.notes || "-"}
                    </span>
                  </div>

                  {/* Right: Dates */}
                  <div className="flex items-center justify-between lg:justify-end gap-4 lg:w-3/12 pt-2 lg:pt-0 border-t lg:border-t-0 border-white/[0.06] text-[11px] text-slate-400">
                    <div>
                      <span className="text-[9px] uppercase text-slate-500 block">Tx Date</span>
                      <span className="font-bold text-slate-300">{formatDate(item?.transaction_date)}</span>
                    </div>
                    <div>
                      <span className="text-[9px] uppercase text-slate-500 block">Created</span>
                      <span className="font-bold text-slate-300">{formatDate(item?.created_at)}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="nw-glass-card border border-white/10 rounded-3xl px-6 py-16 text-center text-slate-400 font-bold">
              No Salary Transactions Found
            </div>
          )}
        </div>

        {/* Pagination */}
        {!loading && (
          <div className="nw-glass-card flex flex-col sm:flex-row justify-between items-center border border-white/10 rounded-3xl p-5 gap-4 font-mono text-xs">
            <p className="text-slate-400 font-bold tracking-wider">
              Viewing <span className="text-cyan-300 font-black">Page {currentPage}</span> / {totalPages}
            </p>

            <div className="flex gap-2">
              <button
                onClick={goToPreviousPage}
                disabled={currentPage === 1}
                className="p-2.5 rounded-2xl bg-[#0b101d] border border-white/10 disabled:opacity-40 hover:border-cyan-400/40 hover:text-cyan-300 transition-all text-slate-300 cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>

              <button
                onClick={goToNextPage}
                disabled={currentPage === totalPages}
                className="p-2.5 rounded-2xl bg-[#0b101d] border border-white/10 disabled:opacity-40 hover:border-cyan-400/40 hover:text-cyan-300 transition-all text-slate-300 cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}