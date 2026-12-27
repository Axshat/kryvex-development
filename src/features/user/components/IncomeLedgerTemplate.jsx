import { useState, useMemo } from "react";
import {
  Search,
  Receipt,
  ChevronLeft,
  ChevronRight,
  SlidersHorizontal,
} from "lucide-react";
// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";
import Loader from "../../../components/common/Loader";

/**
 * Shared modern ledger layout with horizontal KPI strip and spaced row-card table.
 */
export default function IncomeLedgerTemplate({
  hero,
  kpis = [],
  filters = null,
  columns = [],
  rows = [],
  renderRow,
  loading = false,
  error = null,
  emptyMessage = "No records found.",
  pagination = null,
}) {
  const HeroIcon = hero?.icon;
  const [sortOrder, setSortOrder] = useState("default");

  const displayedRows = useMemo(() => {
    if (sortOrder === "default" || !rows?.length) return rows;
    const getAmount = (r) => Number(r?.amount ?? r?.paid_amount ?? 0);
    return [...rows].sort((a, b) =>
      sortOrder === "amount_desc"
        ? getAmount(b) - getAmount(a)
        : getAmount(a) - getAmount(b)
    );
  }, [rows, sortOrder]);

  const pageBtnClass =
    "w-9 h-9 rounded-xl border border-white/10 bg-white/[0.04] text-slate-300 flex items-center justify-center hover:border-cyan-400/50 hover:text-cyan-300 transition-colors disabled:opacity-40";

  return (
    <div className="min-h-screen bg-transparent p-4 md:p-6 font-sans relative overflow-x-hidden pb-16">
      <div className="max-w-[1600px] mx-auto relative z-10 space-y-6">
        {/* ── 1. UNIFIED COMMAND HEADER ── */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="nw-glow-border nw-glass rounded-3xl p-5 sm:p-6 relative overflow-hidden"
        >
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 relative z-10">
            <div className="flex items-center gap-4">
              <div
                className="w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 font-mono font-black text-lg"
                style={{
                  background:
                    "linear-gradient(135deg, var(--nw-accent-primary), var(--nw-accent-secondary))",
                  color: "var(--nw-bg-primary)",
                  boxShadow: "0 0 24px rgba(34,211,238,0.25)",
                }}
              >
                {HeroIcon ? <HeroIcon size={24} /> : hero?.initials}
              </div>
              <div>
                <div className="flex items-center gap-2">
                  {hero?.subtitle && (
                    <span
                      className="inline-flex items-center gap-1.5 text-[10px] font-mono font-bold uppercase tracking-widest"
                      style={{ color: "var(--nw-accent-tertiary)" }}
                    >
                      {hero.subtitleIcon && <hero.subtitleIcon size={12} />}
                      {hero.subtitle}
                    </span>
                  )}
                  {hero?.badge && (
                    <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[10px] font-mono font-bold uppercase border border-cyan-400/25 bg-cyan-500/10 text-cyan-300">
                      <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-ping" />
                      {hero.badge}
                    </span>
                  )}
                </div>
                <h1
                  className="text-2xl sm:text-3xl font-extrabold tracking-tight mt-0.5"
                  style={{
                    fontFamily: "var(--font-display)",
                    color: "var(--nw-text-primary)",
                  }}
                >
                  {hero?.title}{" "}
                  {hero?.accent && (
                    <span className="nw-text-gradient">{hero.accent}</span>
                  )}
                </h1>
              </div>
            </div>

            {hero?.onSearchChange ? (
              <div className="relative w-full lg:w-80 shrink-0">
                <Search
                  size={15}
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                />
                <input
                  value={hero.searchValue || ""}
                  onChange={(e) => hero.onSearchChange(e.target.value)}
                  className="w-full h-11 pl-10 pr-4 rounded-full border border-white/10 bg-white/[0.03] text-xs text-slate-100 outline-none focus:border-cyan-400/60 transition-all placeholder:text-slate-500 font-mono font-semibold"
                  placeholder={hero.searchPlaceholder || "Search records..."}
                />
              </div>
            ) : hero?.description ? (
              <p
                className="text-xs font-mono max-w-md lg:text-right"
                style={{ color: "var(--nw-text-secondary)" }}
              >
                {hero.description}
              </p>
            ) : null}
          </div>
        </motion.div>

        {/* ── 2. SEGMENTED HORIZONTAL KPI BAR ── */}
        {kpis.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            className="nw-glass-card rounded-2xl border border-white/10 grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-white/10 overflow-hidden"
          >
            {kpis.map((card) => {
              const Icon = card.icon;
              return (
                <div
                  key={card.label}
                  className="p-4 sm:p-5 flex items-center gap-3.5 hover:bg-white/[0.02] transition-colors"
                >
                  {Icon && (
                    <div
                      className="w-11 h-11 rounded-full flex items-center justify-center shrink-0"
                      style={{
                        background: `${card.hex || "#22d3ee"}18`,
                        color: card.hex || "#22d3ee",
                        border: `1px solid ${card.hex || "#22d3ee"}35`,
                      }}
                    >
                      <Icon size={18} />
                    </div>
                  )}
                  <div className="min-w-0">
                    <span className="text-[11px] font-mono font-semibold text-slate-400 block truncate">
                      {card.label}
                    </span>
                    <p
                      className="text-xl sm:text-2xl font-black tracking-tight text-slate-100 truncate mt-0.5"
                      style={{ fontFamily: "var(--font-display)" }}
                    >
                      {card.value}
                    </p>
                    <span className="text-[10px] font-mono text-slate-500 block truncate">
                      {card.sub}
                    </span>
                  </div>
                </div>
              );
            })}
          </motion.div>
        )}

        {/* ── 2.5 TABLE FILTER TOOLBAR ── */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            {filters &&
              filters.options?.length > 1 &&
              filters.options.map((opt) => {
                const active = filters.value === opt.value;
                return (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => filters.onChange(opt.value)}
                    className={`px-4 py-1.5 rounded-full text-[11px] font-mono font-bold uppercase tracking-wider transition-all cursor-pointer ${
                      active
                        ? "text-slate-950 shadow-[0_0_18px_rgba(34,211,238,0.28)]"
                        : "bg-white/[0.04] text-slate-300 border border-white/10 hover:border-cyan-400/40 hover:text-cyan-200"
                    }`}
                    style={
                      active
                        ? {
                            background:
                              "linear-gradient(135deg, var(--nw-accent-primary), var(--nw-accent-secondary))",
                          }
                        : undefined
                    }
                  >
                    {opt.label}
                  </button>
                );
              })}
          </div>

          <div className="flex flex-wrap items-center gap-2.5 ml-auto">
            <span className="text-[11px] font-mono text-slate-400">
              {displayedRows.length}{" "}
              {displayedRows.length === 1 ? "record" : "records"}
            </span>
            <div className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-white/[0.03] p-1">
              <SlidersHorizontal
                size={13}
                className="text-cyan-400 ml-2 mr-1 shrink-0"
              />
              {[
                { label: "Default", value: "default" },
                { label: "High → Low", value: "amount_desc" },
                { label: "Low → High", value: "amount_asc" },
              ].map((opt) => {
                const active = sortOrder === opt.value;
                return (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => setSortOrder(opt.value)}
                    className={`px-3 py-1 rounded-full text-[11px] font-mono font-semibold transition-all cursor-pointer ${
                      active
                        ? "bg-cyan-500/20 text-cyan-300 border border-cyan-400/30"
                        : "text-slate-400 hover:text-slate-200 border border-transparent"
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* ── 3. SPACED ROW-CARD TABLE (IMAGE 2 LAYOUT) ── */}
        <div>
          {loading ? (
            <div className="nw-glass-card rounded-3xl border border-white/10 flex justify-center items-center h-64">
              <Loader />
            </div>
          ) : error ? (
            <div className="nw-glass-card rounded-3xl border border-white/10 py-16 text-center text-sm text-red-400 font-mono">
              {error}
            </div>
          ) : rows.length === 0 ? (
            <div className="nw-glass-card rounded-3xl border border-white/10 py-16 px-4 text-center text-slate-400 flex flex-col items-center">
              <svg
                aria-hidden="true"
                className="w-20 h-20 mb-3 opacity-85"
                viewBox="0 0 80 80"
                fill="none"
              >
                <rect x="14" y="18" width="52" height="44" rx="12" stroke="#22d3ee" strokeOpacity="0.35" strokeWidth="1.5" fill="#22d3ee" fillOpacity="0.05" />
                <path d="M26 36 H54 M26 46 H44" stroke="#818cf8" strokeWidth="2" strokeLinecap="round" />
                <circle cx="56" cy="52" r="10" fill="#0f172a" stroke="#22d3ee" strokeWidth="1.5" />
                <path d="M56 48 V56 M52 52 H60" stroke="#22d3ee" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
              <p className="text-sm font-mono">{emptyMessage}</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-separate border-spacing-y-2.5">
                <thead>
                  <tr className="text-[11px] font-mono uppercase tracking-wider text-slate-400 bg-white/[0.02] [&>th]:py-3.5 [&>th]:px-5 [&>th]:font-semibold [&>th]:whitespace-nowrap [&>th]:border-y [&>th]:border-white/[0.08] [&>th:first-child]:rounded-l-2xl [&>th:first-child]:border-l [&>th:last-child]:rounded-r-2xl [&>th:last-child]:border-r">
                    {columns.map((col) => (
                      <th
                        key={col.key || col.label}
                        className={col.align === "right" ? "text-right" : ""}
                      >
                        {col.label}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="font-mono text-xs [&>tr]:bg-white/[0.03] [&>tr]:hover:bg-white/[0.06] [&>tr]:transition-colors [&>tr>td:first-child]:rounded-l-2xl [&>tr>td:last-child]:rounded-r-2xl [&>tr>td]:border-y [&>tr>td]:border-white/[0.07] [&>tr>td:first-child]:border-l [&>tr>td:last-child]:border-r">
                  {displayedRows.map((row, idx) => renderRow(row, idx))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* ── 4. PAGINATION ── */}
        {!loading && pagination && pagination.lastPage > 1 && (
          <div className="flex items-center justify-between font-mono text-xs text-slate-400 px-1">
            <span>
              Page <strong className="text-slate-200">{pagination.page}</strong>{" "}
              of <strong className="text-slate-200">{pagination.lastPage}</strong>
            </span>
            <div className="flex gap-2">
              <button
                aria-label="Previous page"
                className={pageBtnClass}
                disabled={pagination.page === 1}
                onClick={() => pagination.onPageChange(pagination.page - 1)}
              >
                <ChevronLeft size={16} />
              </button>
              <button
                aria-label="Next page"
                className={pageBtnClass}
                disabled={pagination.page >= pagination.lastPage}
                onClick={() => pagination.onPageChange(pagination.page + 1)}
              >
                <ChevronRight size={16} />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
