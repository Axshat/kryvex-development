import React, { useState, useEffect, useMemo } from "react";
import { motion } from "framer-motion";
import { useDispatch, useSelector } from "react-redux";
import {
  ArrowRightLeft,
  History,
  RefreshCw,
  Search,
  Users,
  CreditCard,
  Calendar,
  Sparkles,
  AlertCircle,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { getTransfer, clearErrors } from "../../../redux/transferSlice";
import Loader from "../../../components/common/Loader";

const PAGE_SIZE = 10;

const FILTERS = [
  { value: "all", label: "All" },
  { value: "working", label: "Working" },
  { value: "non_working", label: "Non-Working" },
];

const formatDate = (dateString) => {
  if (!dateString) return "N/A";
  return new Date(dateString).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
};

const formatAmount = (num) => {
  if (num == null || isNaN(Number(num))) return "0.00";
  return Number(num).toFixed(2);
};

const isToday = (dateString) => {
  if (!dateString) return false;
  const d = new Date(dateString);
  const now = new Date();
  return (
    d.getDate() === now.getDate() &&
    d.getMonth() === now.getMonth() &&
    d.getFullYear() === now.getFullYear()
  );
};

const AdminTransfer = () => {
  const dispatch = useDispatch();

  // NOTE: store key (state.transfer) apne project ke hisaab se check kar lena
  const { alltransfer, loading, error } = useSelector((state) => state.transfer);

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const [page, setPage] = useState(1);

  useEffect(() => {
    dispatch(getTransfer());
  }, [dispatch]);

  useEffect(() => {
    if (error) {
      const t = setTimeout(() => dispatch(clearErrors()), 6000);
      return () => clearTimeout(t);
    }
  }, [error, dispatch]);

  // Search / filter badalne par page 1 par wapas
  useEffect(() => {
    setPage(1);
  }, [search, filter]);

  const list = alltransfer || [];

  // ── Stats ──
  const stats = useMemo(() => {
    const totalAmount = list.reduce((sum, t) => sum + Number(t.amount || 0), 0);
    const todayList = list.filter((t) => isToday(t.created_at || t.createdAt));
    const todayAmount = todayList.reduce(
      (sum, t) => sum + Number(t.amount || 0),
      0
    );
    const uniqueUsers = new Set(list.map((t) => t.userby_id)).size;

    return {
      totalCount: list.length,
      totalAmount,
      todayCount: todayList.length,
      todayAmount,
      uniqueUsers,
    };
  }, [list]);

  // ── Search + filter ──
  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return list.filter((t) => {
      const desc = (t.description || "").toLowerCase();

      if (filter === "working" && !desc.startsWith("working")) return false;
      if (filter === "non_working" && !desc.startsWith("non_working"))
        return false;

      if (!q) return true;
      return (
        (t.email || "").toLowerCase().includes(q) ||
        String(t.userby_id).includes(q) ||
        desc.includes(q)
      );
    });
  }, [list, search, filter]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const pageItems = filtered.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE
  );

  const statCards = [
    {
      title: "Total Transfers",
      value: stats.totalCount,
      subtitle: "all time",
      icon: ArrowRightLeft,
      accent: "#22d3ee",
    },
    {
      title: "Total Amount",
      value: `$${formatAmount(stats.totalAmount)}`,
      subtitle: "moved to business",
      icon: CreditCard,
      accent: "#f59e0b",
    },
    {
      title: "Today",
      value: stats.todayCount,
      subtitle: `$${formatAmount(stats.todayAmount)}`,
      icon: Calendar,
      accent: "#818cf8",
    },
    {
      title: "Active Users",
      value: stats.uniqueUsers,
      subtitle: "made transfers",
      icon: Users,
      accent: "#fb7185",
    },
  ];

  if (loading && !alltransfer) {
    return <Loader isLoading={true} />;
  }

  return (
    <div className="min-h-screen bg-transparent font-sans pb-16">
      <div className="max-w-[1600px] mx-auto p-4 sm:p-6 space-y-5">
        {/* ── 1. HEADER STRIP ── */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 px-5 py-4 rounded-2xl nw-glass border border-white/10 relative overflow-hidden"
        >
          <div
            className="absolute left-0 top-0 bottom-0 w-1"
            style={{
              background:
                "linear-gradient(180deg, var(--nw-accent-primary), var(--nw-accent-secondary))",
            }}
          />
          <div className="flex items-center gap-3.5 pl-2">
            <div
              className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0"
              style={{
                background:
                  "linear-gradient(135deg, var(--nw-accent-primary), var(--nw-accent-secondary))",
                color: "var(--nw-bg-primary)",
              }}
            >
              <ArrowRightLeft className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1
                  className="text-xl sm:text-2xl font-extrabold tracking-tight uppercase"
                  style={{
                    fontFamily: "var(--font-display)",
                    color: "var(--nw-text-primary)",
                  }}
                >
                  Transfer <span className="nw-text-gradient">Records</span>
                </h1>
                <span className="hidden sm:inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[9px] font-mono font-bold uppercase bg-cyan-500/10 text-cyan-300 border border-cyan-400/25">
                  <Sparkles size={10} /> Admin
                </span>
              </div>
              <p className="text-[11px] font-mono text-slate-400">
                All wallet to business transfers made by users
              </p>
            </div>
          </div>

          <button
            onClick={() => dispatch(getTransfer())}
            className="group self-start sm:self-auto flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-mono font-extrabold uppercase tracking-wider transition-all cursor-pointer hover:opacity-90 active:scale-95"
            style={{
              background:
                "linear-gradient(100deg, var(--nw-accent-primary), var(--nw-accent-secondary))",
              color: "var(--nw-bg-primary)",
            }}
          >
            <RefreshCw className="w-3.5 h-3.5 group-hover:rotate-180 transition-transform duration-700" />
            Refresh
          </button>
        </motion.div>

        {/* ── 2. STATS VAULT ── */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.05 }}
          className="nw-glow-border rounded-3xl nw-glass p-1 overflow-hidden"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 w-full divide-y sm:divide-y-0 xl:divide-x divide-white/[0.06] bg-[#070b16]/80 rounded-[22px]">
            {statCards.map((stat, i) => {
              const Icon = stat.icon;
              return (
                <div
                  key={i}
                  className="p-6 flex flex-col justify-between gap-5 relative overflow-hidden hover:bg-white/[0.02] transition-colors"
                >
                  <div
                    className="pointer-events-none absolute -top-10 -right-10 w-28 h-28 rounded-full blur-2xl opacity-15"
                    style={{ background: stat.accent }}
                  />
                  <div className="flex items-center justify-between gap-3 relative z-10">
                    <span className="text-[11px] font-mono font-bold uppercase tracking-widest text-slate-400">
                      {stat.title}
                    </span>
                    <div
                      className="w-10 h-10 rounded-xl flex items-center justify-center border shrink-0"
                      style={{
                        backgroundColor: `${stat.accent}15`,
                        borderColor: `${stat.accent}40`,
                        color: stat.accent,
                      }}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                  </div>
                  <div className="relative z-10 flex flex-wrap items-baseline justify-between gap-2">
                    <p className="text-2xl sm:text-3xl font-black font-mono tracking-tight text-slate-100 break-words">
                      {stat.value}
                    </p>
                    <span
                      className="px-2.5 py-1 rounded-lg text-[10px] font-mono font-bold shrink-0 border"
                      style={{
                        color: stat.accent,
                        backgroundColor: `${stat.accent}12`,
                        borderColor: `${stat.accent}30`,
                      }}
                    >
                      {stat.subtitle}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </motion.div>

        {/* ── 3. TRANSFERS TABLE ── */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.1 }}
          className="nw-glass-card rounded-3xl overflow-hidden border border-white/10 flex flex-col"
        >
          {/* Toolbar */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 px-6 py-4 border-b border-white/10 bg-white/[0.02]">
            <div className="flex items-center gap-2.5">
              <History className="w-4 h-4 text-indigo-400" />
              <h3 className="font-extrabold text-xs uppercase tracking-widest text-slate-100">
                All Transfers
              </h3>
              <span className="px-2 py-0.5 rounded-md text-[10px] font-mono font-bold bg-white/5 text-slate-400 border border-white/10">
                {filtered.length}
              </span>
            </div>

            <div className="flex flex-col sm:flex-row gap-2.5">
              {/* Filter chips */}
              <div className="flex items-center gap-1.5">
                {FILTERS.map((f) => {
                  const active = filter === f.value;
                  return (
                    <button
                      key={f.value}
                      onClick={() => setFilter(f.value)}
                      className="px-3 py-1.5 rounded-lg text-[10px] font-mono font-extrabold uppercase tracking-wider border transition-all cursor-pointer"
                      style={{
                        backgroundColor: active
                          ? "rgba(34,211,238,0.12)"
                          : "rgba(255,255,255,0.02)",
                        borderColor: active
                          ? "rgba(34,211,238,0.45)"
                          : "rgba(255,255,255,0.08)",
                        color: active ? "#67e8f9" : "#94a3b8",
                      }}
                    >
                      {f.label}
                    </button>
                  );
                })}
              </div>

              {/* Search */}
              <div className="relative">
                <Search className="w-3.5 h-3.5 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search email / user id"
                  className="w-full sm:w-60 pl-9 pr-3 py-2 rounded-xl bg-white/[0.03] border border-white/10 text-xs font-mono text-slate-100 outline-none focus:border-cyan-400/60 transition-colors placeholder:text-slate-600"
                />
              </div>
            </div>
          </div>

          {error && (
            <div className="mx-6 mt-4 flex items-start gap-2.5 px-4 py-3 rounded-2xl bg-rose-500/10 border border-rose-400/30">
              <AlertCircle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
              <p className="text-xs font-mono text-rose-300">{error}</p>
            </div>
          )}

          {/* Table */}
          <div className="overflow-x-auto font-mono text-xs">
            {pageItems.length > 0 ? (
              <table className="w-full">
                <thead className="bg-[#0b1120]">
                  <tr className="border-b border-white/10">
                    {["ID", "User", "Description", "Amount", "Date"].map((h) => (
                      <th
                        key={h}
                        className="text-left py-3 px-6 text-[10px] font-bold uppercase tracking-widest text-slate-400 whitespace-nowrap"
                      >
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/[0.06]">
                  {pageItems.map((tx, i) => (
                    <tr
                      key={tx.id || i}
                      className="hover:bg-white/[0.03] transition-colors"
                    >
                      <td className="py-3.5 px-6 text-slate-400">#{tx.id}</td>
                      <td className="py-3.5 px-6">
                        <div className="flex items-center gap-2.5">
                          <div className="w-8 h-8 rounded-xl flex items-center justify-center text-xs font-bold shrink-0 bg-indigo-500/15 border border-indigo-400/30 text-indigo-300">
                            {tx.email?.substring(0, 1).toUpperCase() || "U"}
                          </div>
                          <div className="min-w-0">
                            <p className="text-xs font-bold text-slate-100 truncate">
                              {tx.email || "Unknown"}
                            </p>
                            <p className="text-[10px] text-slate-500">
                              ID: {tx.userby_id}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="py-3.5 px-6">
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl text-[10px] font-extrabold uppercase tracking-wider bg-cyan-500/10 text-cyan-300 border border-cyan-400/25 whitespace-nowrap">
                          {tx.description || "Transfer"}
                        </span>
                      </td>
                      <td className="py-3.5 px-6">
                        <span className="font-black text-sm nw-text-gradient">
                          ${formatAmount(tx.amount)}
                        </span>
                      </td>
                      <td className="py-3.5 px-6 text-slate-400 whitespace-nowrap">
                        {formatDate(tx.created_at || tx.createdAt)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            ) : (
              <div className="flex flex-col items-center justify-center gap-2 py-16 text-slate-400">
                <History className="w-8 h-8 opacity-40" />
                <p>No transfers found</p>
              </div>
            )}
          </div>

          {/* Pagination */}
          {filtered.length > PAGE_SIZE && (
            <div className="flex items-center justify-between px-6 py-3.5 border-t border-white/10 bg-white/[0.02]">
              <p className="text-[11px] font-mono text-slate-400">
                Page {currentPage} of {totalPages}
              </p>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  disabled={currentPage === 1}
                  className="w-8 h-8 rounded-lg flex items-center justify-center border border-white/10 bg-white/[0.03] text-slate-300 cursor-pointer disabled:opacity-30 disabled:cursor-not-allowed hover:bg-white/[0.06] transition-colors"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                  disabled={currentPage === totalPages}
                  className="w-8 h-8 rounded-lg flex items-center justify-center border border-white/10 bg-white/[0.03] text-slate-300 cursor-pointer disabled:opacity-30 disabled:cursor-not-allowed hover:bg-white/[0.06] transition-colors"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
};

export default AdminTransfer;