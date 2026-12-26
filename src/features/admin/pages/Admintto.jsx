import { useEffect, useState, useCallback } from "react";
import { motion } from "framer-motion";
import api from "../../../services/api/axiosInstance";
import { Award, Users, History, RefreshCw, Play, Calendar, Sparkles } from "lucide-react";

const Badge = ({ children, color = "blue" }) => {
  const map = {
    green: "bg-cyan-500/10 text-cyan-300 border border-cyan-400/30",
    amber: "bg-amber-500/10 text-amber-300 border border-amber-400/30",
    blue: "bg-indigo-500/15 text-indigo-300 border border-indigo-400/30",
    red: "bg-rose-500/10 text-rose-300 border border-rose-400/30",
  };
  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-bold font-mono uppercase tracking-wider ${map[color]}`}>
      {children}
    </span>
  );
};

const StatCard = ({ label, value, icon, hex = "#22d3ee", idx = 0 }) => (
  <motion.div
    initial={{ opacity: 0, y: 14 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.35, delay: idx * 0.06 }}
    whileHover={{ y: -3 }}
    className="nw-glass-card rounded-2xl p-5 flex flex-col justify-between gap-3 font-mono"
  >
    <div className="flex items-center justify-between">
      <p className="text-[10px] text-slate-400 uppercase tracking-widest font-bold">{label}</p>
      <div
        className="w-9 h-9 rounded-xl flex items-center justify-center border border-white/10 bg-white/[0.04]"
        style={{ color: hex }}
      >
        {icon}
      </div>
    </div>
    <p className="text-2xl font-black text-slate-100">{value}</p>
  </motion.div>
);

const getDefaultMonth = () => {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}`;
};

export default function Admintto() {
  const [view, setView] = useState("achievers");
  const [month, setMonth] = useState(getDefaultMonth);
  const [loading, setLoading] = useState(false);
  const [running, setRunning] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [overview, setOverview] = useState({
    closingMonth: getDefaultMonth(),
    plans: [],
    summary: { totalDistributed: 0, totalAchievers: 0, totalEstimated: 0, levelCounts: {} },
    achievers: [],
    history: [],
  });

  const fetchOverview = useCallback(async (selectedMonth = month) => {
    setLoading(true);
    setError("");
    try {
      const { data } = await api.get(`/rewards/tto-overview?month=${selectedMonth}`);
      setOverview(data);
    } catch (err) {
      setError(err.response?.data?.message || err.message || "Failed to load TTO data");
    } finally {
      setLoading(false);
    }
  }, [month]);

  useEffect(() => {
    fetchOverview(month);
  }, [fetchOverview, month]);

  const handleRunMonthlyClosing = async () => {
    setRunning(true);
    setError("");
    setMessage("");
    try {
      const { data } = await api.get(`/rewards/monthly-tto?month=${month}`);
      setMessage(
        `${data.message || "Closing completed"} (${data.closingMonth}): ${data.processed ?? 0} processed, ${data.skipped ?? 0} skipped.`
      );
      await fetchOverview(month);
    } catch (err) {
      setError(err.response?.data?.message || err.message || "Failed to process Monthly TTO");
    } finally {
      setRunning(false);
    }
  };

  const { plans = [], summary = {}, achievers = [], history = [] } = overview;
  const levelCounts = summary?.levelCounts || {};
  const planSubtitle = plans.length
    ? plans.map((p) => `Lv ${p.id} (${p.tto_percent}%)`).join(" · ")
    : "Configured TTO %";
  const levelBreakdownLabel = plans.length
    ? plans.map((p) => `Lv ${p.id}`).join(" / ")
    : "Levels";
  const levelBreakdownValue = plans.length
    ? plans.map((p) => levelCounts[p.id] ?? levelCounts[String(p.id)] ?? 0).join(" / ")
    : "0";

  return (
    <div className="min-h-screen bg-transparent p-4 sm:p-6 font-mono pb-16">
      <div className="max-w-[1600px] mx-auto space-y-6">
        {/* ── 1. BENTO HERO HEADER ── */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="nw-glow-border rounded-3xl p-6 nw-glass flex flex-wrap items-center justify-between gap-4"
        >
          <div className="flex items-center gap-4">
            <div
              className="w-13 h-13 rounded-2xl flex items-center justify-center shrink-0"
              style={{
                background: "linear-gradient(100deg, var(--nw-accent-primary), var(--nw-accent-secondary))",
                color: "var(--nw-bg-primary)",
              }}
            >
              <Award className="w-6 h-6" />
            </div>
            <div>
              <p className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.25em] text-amber-300 font-bold">
                <Sparkles size={12} /> Admin Panel · Toknix
              </p>
              <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight mt-0.5 text-slate-100 uppercase">
                TTO Distribution <span className="nw-text-gradient">(Monthly Closing)</span>
              </h1>
              <p className="text-xs text-slate-400 mt-1">
                {planSubtitle} on monthly downline team business
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-2 bg-black/40 border border-white/10 rounded-xl px-3 py-2">
              <Calendar className="w-4 h-4 text-cyan-300" />
              <input
                type="month"
                value={month}
                onChange={(e) => setMonth(e.target.value)}
                className="text-xs font-bold text-slate-100 outline-none bg-transparent"
              />
            </div>

            <button
              onClick={() => fetchOverview(month)}
              disabled={loading || running}
              className="flex items-center gap-2 text-xs font-bold px-4 py-2.5 rounded-xl border border-white/10 bg-white/[0.04] text-slate-200 hover:border-cyan-400/40 cursor-pointer disabled:opacity-50"
            >
              <RefreshCw className={`w-4 h-4 ${loading ? "animate-spin" : ""}`} />
              Refresh
            </button>

            <button
              onClick={handleRunMonthlyClosing}
              disabled={running || loading}
              className="flex items-center gap-2 text-xs font-extrabold uppercase px-5 py-2.5 rounded-xl cursor-pointer disabled:opacity-50 hover:opacity-90"
              style={{
                background: "linear-gradient(100deg, var(--nw-accent-primary), var(--nw-accent-secondary))",
                color: "var(--nw-bg-primary)",
              }}
            >
              <Play className="w-4 h-4" />
              {running ? "Processing..." : `Run Closing (${month})`}
            </button>
          </div>
        </motion.div>

        {error && (
          <div className="rounded-2xl border border-rose-400/30 bg-rose-500/10 px-4 py-3 text-xs font-bold text-rose-200">
            {error}
          </div>
        )}
        {message && (
          <div className="rounded-2xl border border-cyan-400/30 bg-cyan-500/10 px-4 py-3 text-xs font-bold text-cyan-200">
            {message}
          </div>
        )}

        {/* ── 2. ASYMMETRIC SPLIT COCKPIT: LEFT TELEMETRY & TABS (4) + RIGHT LEDGER (8) ── */}
        <div className="grid grid-cols-12 gap-5 items-start">
          {/* Left Rail */}
          <div className="col-span-12 xl:col-span-4 space-y-4">
            <div className="nw-glow-border nw-glass rounded-3xl overflow-hidden divide-y divide-white/[0.06]">
              {[
                { label: "Total Distributed", value: `$${Number(summary?.totalDistributed || 0).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`, icon: <Award className="w-4 h-4" />, hex: "#22d3ee" },
                { label: "TTO Achievers", value: summary?.totalAchievers ?? 0, icon: <Users className="w-4 h-4" />, hex: "#818cf8" },
                { label: `Est. Payout (${month})`, value: `$${Number(summary?.totalEstimated || 0).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`, icon: <Award className="w-4 h-4" />, hex: "#f59e0b" },
                { label: levelBreakdownLabel, value: levelBreakdownValue, icon: <Users className="w-4 h-4" />, hex: "#fb7185" },
              ].map((s, idx) => (
                <div key={idx} className="p-4 flex items-center justify-between gap-3 hover:bg-white/[0.02] transition-colors">
                  <div className="flex items-center gap-3 min-w-0">
                    <div
                      className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0 border"
                      style={{ backgroundColor: `${s.hex}18`, borderColor: `${s.hex}40`, color: s.hex }}
                    >
                      {s.icon}
                    </div>
                    <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-slate-400 truncate">
                      {s.label}
                    </span>
                  </div>
                  <span className="text-base font-mono font-black text-slate-100 shrink-0">
                    {s.value}
                  </span>
                </div>
              ))}
            </div>

            {/* View Switcher */}
            <div className="grid grid-cols-2 gap-2 nw-glass-card border border-white/10 rounded-2xl p-1.5">
              <button
                onClick={() => setView("achievers")}
                className={`flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${view === "achievers" ? "" : "text-slate-400 hover:text-slate-100"
                  }`}
                style={
                  view === "achievers"
                    ? {
                      background: "linear-gradient(100deg, var(--nw-accent-primary), var(--nw-accent-secondary))",
                      color: "var(--nw-bg-primary)",
                    }
                    : undefined
                }
              >
                <Users className="w-4 h-4" />
                Achievers ({achievers.length})
              </button>
              <button
                onClick={() => setView("history")}
                className={`flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${view === "history" ? "" : "text-slate-400 hover:text-slate-100"
                  }`}
                style={
                  view === "history"
                    ? {
                      background: "linear-gradient(100deg, var(--nw-accent-primary), var(--nw-accent-secondary))",
                      color: "var(--nw-bg-primary)",
                    }
                    : undefined
                }
              >
                <History className="w-4 h-4" />
                Payout History ({history.length})
              </button>
            </div>
          </div>

          {/* Right Ledger */}
          <div className="col-span-12 xl:col-span-8 nw-glass-card rounded-3xl border border-white/10 overflow-hidden">
            {view === "achievers" ? (
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-white/[0.03] border-b border-white/10 text-[10px] uppercase tracking-widest text-slate-400">
                      <th className="py-3.5 px-5">User</th>
                      <th className="py-3.5 px-5">Level</th>
                      <th className="py-3.5 px-5">TTO %</th>
                      <th className="py-3.5 px-5">Monthly Team Business ({month})</th>
                      <th className="py-3.5 px-5">Est. TTO</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/[0.06] text-xs">
                    {achievers.length === 0 ? (
                      <tr>
                        <td colSpan={5} className="py-10 text-center text-slate-400">
                          {loading ? "Loading..." : "No TTO achievers found yet."}
                        </td>
                      </tr>
                    ) : (
                      achievers.map((item) => (
                        <tr key={item.user_id} className="hover:bg-white/[0.03]">
                          <td className="py-3.5 px-5">
                            <div className="font-bold text-slate-100">{item.username || `User #${item.user_id}`}</div>
                            <div className="text-[11px] text-slate-400">{item.email}</div>
                          </td>
                          <td className="py-3.5 px-5">
                            <Badge color="blue">Level {item.level}</Badge>
                          </td>
                          <td className="py-3.5 px-5 font-bold text-cyan-300">{item.tto_percent}%</td>
                          <td className="py-3.5 px-5 font-bold text-slate-200">
                            ${Number(item.team_business || 0).toLocaleString("en-US", { minimumFractionDigits: 2 })}
                          </td>
                          <td className="py-3.5 px-5 font-black nw-text-gradient">
                            ${Number(item.estimated_tto || 0).toLocaleString("en-US", { minimumFractionDigits: 2 })}
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-white/[0.03] border-b border-white/10 text-[10px] uppercase tracking-widest text-slate-400">
                      <th className="py-3.5 px-5">User</th>
                      <th className="py-3.5 px-5">Month</th>
                      <th className="py-3.5 px-5">Level</th>
                      <th className="py-3.5 px-5">Team Business</th>
                      <th className="py-3.5 px-5">Rate</th>
                      <th className="py-3.5 px-5">Paid Amount</th>
                      <th className="py-3.5 px-5">Date</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/[0.06] text-xs">
                    {history.length === 0 ? (
                      <tr>
                        <td colSpan={7} className="py-10 text-center text-slate-400">
                          {loading ? "Loading..." : "No TTO payouts recorded yet."}
                        </td>
                      </tr>
                    ) : (
                      history.map((row) => (
                        <tr key={row.id} className="hover:bg-white/[0.03]">
                          <td className="py-3.5 px-5">
                            <div className="font-bold text-slate-100">{row.username || `User #${row.user_id}`}</div>
                            <div className="text-[11px] text-slate-400">{row.email}</div>
                          </td>
                          <td className="py-3.5 px-5 font-bold text-slate-200">{row.closing_month}</td>
                          <td className="py-3.5 px-5">
                            <Badge color="blue">Level {row.level}</Badge>
                          </td>
                          <td className="py-3.5 px-5 text-slate-200">
                            ${Number(row.team_business || 0).toLocaleString("en-US", { minimumFractionDigits: 2 })}
                          </td>
                          <td className="py-3.5 px-5 font-bold text-cyan-300">{Number(row.tto_percent || 0).toFixed(2)}%</td>
                          <td className="py-3.5 px-5 font-black nw-text-gradient">
                            ${Number(row.amount || 0).toLocaleString("en-US", { minimumFractionDigits: 2 })}
                          </td>
                          <td className="py-3.5 px-5 text-slate-400">
                            {row.createdAt ? new Date(row.createdAt).toLocaleDateString() : "-"}
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
