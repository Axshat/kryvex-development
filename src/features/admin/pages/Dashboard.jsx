import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Users,
  TrendingUp,
  Activity,
  CreditCard,
  PieChart,
  ArrowUpRight,
  RefreshCw,
  Calendar,
  Clock,
  AlertCircle,
  Shield,
  Database,
  UserPlus,
  Wallet,
  BarChart3,
  ChevronRight,
  LayoutDashboard,
  Gift,
  ArrowDownUp,
  Sparkles,
} from "lucide-react";
import api from "../../../services/api/axiosInstance";
import Loader from "../../../components/common/Loader";
import DashboardAnalytics from "../components/DashboardAnalytics";

const Dashboard = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [refreshKey, setRefreshKey] = useState(0);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        setError(null);
        const response = await api.get("/admin/dashboard");
        if (response.data && response.data.success) {
          setData(response.data.data);
        } else {
          throw new Error(
            response.data?.message || "No data received from API"
          );
        }
      } catch (err) {
        console.error("Fetch Error:", err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [refreshKey]);

  const handleRefresh = () => setRefreshKey((prev) => prev + 1);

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

  const formatCompactNumber = (num) => {
    if (num == null) return "0";
    return Number(num).toFixed(2).toLocaleString("en-US");
  };

  if (loading) {
    return <Loader isLoading={true} />;
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4 bg-transparent font-sans">
        <div className="max-w-md w-full nw-glow-border rounded-3xl p-8 text-center nw-glass">
          <AlertCircle className="w-12 h-12 mx-auto mb-4 text-rose-400" />
          <p className="text-slate-100 font-extrabold text-xl mb-2">
            Connection Error
          </p>
          <p className="text-xs font-mono mb-6 text-slate-400">{error}</p>
          <button
            onClick={handleRefresh}
            className="px-6 py-3 rounded-2xl text-xs font-mono font-extrabold uppercase tracking-wider cursor-pointer"
            style={{
              background:
                "linear-gradient(100deg, var(--nw-accent-primary), var(--nw-accent-secondary))",
              color: "var(--nw-bg-primary)",
            }}
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-transparent text-slate-400 font-mono text-xs">
        <p>No data available</p>
      </div>
    );
  }

  const mainStats = [
    {
      title: "Total Users",
      value: formatCompactNumber(data.userStats?.totalUsers || 0),
      subtitle: `${data.userStats?.activeUsers || 0} active`,
      icon: Users,
      accent: "#22d3ee",
    },
    {
      title: "Total Deposits",
      value: `$${formatCompactNumber(data.financialStats?.totalDeposits?.total || 0)}`,
      subtitle: `${data.financialStats?.totalDeposits?.count || 0} transactions`,
      icon: CreditCard,
      accent: "#f59e0b",
    },
    {
      title: "Total Withdrawals",
      value: `$${formatCompactNumber(data.financialStats?.totalWithdrawals?.total || 0)}`,
      subtitle: `${data.financialStats?.totalWithdrawals?.count || 0} transactions`,
      icon: ArrowUpRight,
      accent: "#fb7185",
    },
    {
      title: "ROI Distributed",
      value: `$${formatCompactNumber(data.financialStats?.totalROIDistributed?.total || 0)}`,
      subtitle: `${data.financialStats?.totalROIDistributed?.count || 0} distributions`,
      icon: TrendingUp,
      accent: "#818cf8",
    },
  ];

  const quickStats = [
    {
      title: "New Today",
      value: data.userStats?.newUsersToday || 0,
      icon: UserPlus,
      accent: "#22d3ee",
    },
    {
      title: "This Month",
      value: data.userStats?.newUsersThisMonth || 0,
      icon: Calendar,
      accent: "#f59e0b",
    },
    {
      title: "Blocked Users",
      value: data.userStats?.blockedUsers || 0,
      icon: Shield,
      accent: "#fb7185",
    },
    {
      title: "Total Tables",
      value: data.systemHealth?.total_tables || 0,
      icon: Database,
      accent: "#818cf8",
    },
  ];

  const financialCards = [
    {
      label: "Deposits",
      value: data.financialStats?.totalDeposits?.total || 0,
      count: data.financialStats?.totalDeposits?.count || 0,
      icon: CreditCard,
      accent: "#22d3ee",
    },
    {
      label: "Pending Dep.",
      value: data.financialStats?.pendingDeposits?.total || 0,
      count: data.financialStats?.pendingDeposits?.count || 0,
      icon: Clock,
      accent: "#f59e0b",
    },
    {
      label: "Withdrawals",
      value: data.financialStats?.totalWithdrawals?.total || 0,
      count: data.financialStats?.totalWithdrawals?.count || 0,
      icon: ArrowDownUp,
      accent: "#fb7185",
    },
    {
      label: "Pending With.",
      value: data.financialStats?.pendingWithdrawals?.total || 0,
      count: data.financialStats?.pendingWithdrawals?.count || 0,
      icon: Clock,
      accent: "#38bdf8",
    },
    {
      label: "ROI Dist.",
      value: data.financialStats?.totalROIDistributed?.total || 0,
      count: data.financialStats?.totalROIDistributed?.count || 0,
      icon: Gift,
      accent: "#818cf8",
    },
  ];

  const planColors = ["#22d3ee", "#818cf8", "#f59e0b", "#38bdf8", "#fb7185"];
  const activityColors = ["#22d3ee", "#f59e0b", "#818cf8"];

  return (
    <div className="min-h-screen bg-transparent font-sans pb-16">
      <div className="max-w-[1600px] mx-auto p-4 sm:p-6 space-y-5">
        {/* ── 1. SLIM COMMAND STRIP ── */}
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
              <LayoutDashboard className="w-5 h-5" />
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
                  Admin <span className="nw-text-gradient">Dashboard</span>
                </h1>
                <span className="hidden sm:inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[9px] font-mono font-bold uppercase bg-cyan-500/10 text-cyan-300 border border-cyan-400/25">
                  <Sparkles size={10} /> Command Center
                </span>
              </div>
              <p className="text-[11px] font-mono text-slate-400">
                Real-time platform overview &amp; financial telemetry
              </p>
            </div>
          </div>

          <button
            onClick={handleRefresh}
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

        {/* ── 2. ASYMMETRIC HERO BENTO: 2x2 TELEMETRY VAULT (7) + QUICK INSIGHTS & PLANS (5) ── */}
        <div className="grid grid-cols-12 gap-5 items-stretch">
          {/* Left 7: 4 Individual Telemetry Cards */}
          <div className="col-span-12 xl:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {mainStats.map((stat, i) => {
              const Icon = stat.icon;
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: 0.05 * (i + 1) }}
                  className="group relative rounded-3xl p-5 sm:p-6 bg-[#070b16]/85 border border-white/[0.08] hover:border-white/20 transition-all duration-300 hover:-translate-y-0.5 overflow-hidden flex flex-col justify-between gap-5 nw-glass-card"
                >
                  {/* Top Accent Line */}
                  <div
                    className="absolute top-0 left-6 right-6 h-[2px] rounded-full opacity-70 group-hover:opacity-100 transition-opacity"
                    style={{
                      background: `linear-gradient(90deg, transparent, ${stat.accent}, transparent)`,
                    }}
                  />
                  {/* Ambient Corner Glow */}
                  <div
                    className="pointer-events-none absolute -top-12 -right-12 w-32 h-32 rounded-full blur-3xl opacity-15 group-hover:opacity-25 transition-opacity"
                    style={{ background: stat.accent }}
                  />

                  <div className="flex items-center justify-between gap-3 relative z-10">
                    <div className="flex items-center gap-2.5">
                      <span
                        className="w-2 h-2 rounded-full"
                        style={{
                          backgroundColor: stat.accent,
                          boxShadow: `0 0 8px ${stat.accent}`,
                        }}
                      />
                      <span className="text-[11px] font-mono font-bold uppercase tracking-widest text-slate-300">
                        {stat.title}
                      </span>
                    </div>
                    <div
                      className="w-10 h-10 rounded-2xl flex items-center justify-center border shrink-0 transition-transform duration-300 group-hover:scale-105"
                      style={{
                        backgroundColor: `${stat.accent}15`,
                        borderColor: `${stat.accent}35`,
                        color: stat.accent,
                      }}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                  </div>

                  <div className="relative z-10 flex items-end justify-between gap-3">
                    <div>
                      <p className="text-2xl sm:text-3xl font-black font-mono tracking-tight text-slate-100 break-words">
                        {stat.value}
                      </p>
                      <span
                        className="inline-flex items-center mt-2 px-2.5 py-0.5 rounded-lg text-[10px] font-mono font-bold border"
                        style={{
                          color: stat.accent,
                          backgroundColor: `${stat.accent}12`,
                          borderColor: `${stat.accent}30`,
                        }}
                      >
                        {stat.subtitle}
                      </span>
                    </div>

                    {/* Decorative Mini Sparkline */}
                    <svg
                      width="64"
                      height="28"
                      viewBox="0 0 64 28"
                      fill="none"
                      className="opacity-40 group-hover:opacity-75 transition-opacity shrink-0"
                    >
                      <path
                        d="M2 22 C 12 20, 16 10, 26 14 C 36 18, 42 6, 52 9 C 57 10, 60 4, 62 3"
                        stroke={stat.accent}
                        strokeWidth="2"
                        strokeLinecap="round"
                      />
                    </svg>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Right 5: Quick Insights (2x2) + Plan Distribution */}
          <div className="col-span-12 xl:col-span-5 flex flex-col gap-5">
            {/* Quick Insights 2x2 */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.1 }}
              className="nw-glass-card rounded-3xl p-5 space-y-3.5"
            >
              <div className="flex items-center gap-2.5">
                <BarChart3 className="w-4 h-4 text-cyan-400" />
                <h3 className="font-extrabold text-xs uppercase tracking-widest text-slate-200">
                  Quick Insights
                </h3>
              </div>
              <div className="grid grid-cols-2 gap-3">
                {quickStats.map((stat, i) => {
                  const Icon = stat.icon;
                  return (
                    <div
                      key={i}
                      className="flex items-center justify-between px-3.5 py-3 rounded-2xl bg-[#070b16]/80 border border-white/[0.08]"
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <Icon
                          className="w-4 h-4 shrink-0"
                          style={{ color: stat.accent }}
                        />
                        <span className="text-[11px] font-mono text-slate-400 truncate">
                          {stat.title}
                        </span>
                      </div>
                      <span
                        className="font-mono font-black text-base shrink-0"
                        style={{ color: stat.accent }}
                      >
                        {stat.value}
                      </span>
                    </div>
                  );
                })}
              </div>
            </motion.div>

            {/* Plan Distribution */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.15 }}
              className="nw-glass-card rounded-3xl p-5 flex-1 flex flex-col justify-between gap-3.5"
            >
              <div className="flex items-center gap-2.5">
                <PieChart className="w-4 h-4 text-amber-400" />
                <h3 className="font-extrabold text-xs uppercase tracking-widest text-slate-200">
                  Plan Distribution
                </h3>
              </div>
              <div className="space-y-3">
                {data.planStats?.map((plan, i) => {
                  const accent = planColors[i % planColors.length];
                  const pct = data.userStats?.totalUsers
                    ? (
                      ((plan.users || 0) / data.userStats.totalUsers) *
                      100
                    ).toFixed(0)
                    : 0;
                  return (
                    <div
                      key={i}
                      className="p-3.5 rounded-2xl bg-[#070b16]/80 border border-white/[0.08] space-y-2"
                    >
                      <div className="flex items-center justify-between text-xs font-mono">
                        <span className="font-bold text-slate-100 truncate">
                          {plan.name || "Unknown"}
                        </span>
                        <div className="flex items-center gap-2 shrink-0">
                          <span className="text-slate-300 font-bold">
                            {plan.users || 0} users
                          </span>
                          <span
                            className="font-black"
                            style={{ color: accent }}
                          >
                            {pct}%
                          </span>
                        </div>
                      </div>
                      <div className="w-full h-1.5 rounded-full bg-white/10 overflow-hidden">
                        <div
                          className="h-full rounded-full transition-all duration-1000"
                          style={{ width: `${pct}%`, background: accent }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          </div>
        </div>

        {/* ── 2.5. ILLUSTRATIVE FLOW & ANALYTICS CHARTS ── */}
        <DashboardAnalytics data={data} />

        {/* ── 3. MIDDLE ROW: FINANCIAL OVERVIEW STRIP (8) + TODAY'S ACTIVITY FEED (4) ── */}
        <div className="grid grid-cols-12 gap-5 items-stretch">
          {/* Financial Overview Unified Strip */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.2 }}
            className="col-span-12 lg:col-span-8 nw-glass-card rounded-3xl p-5 flex flex-col justify-between gap-4"
          >
            <div className="flex items-center gap-2.5">
              <Wallet className="w-4 h-4 text-indigo-400" />
              <h3 className="font-extrabold text-xs uppercase tracking-widest text-slate-200">
                Financial Overview
              </h3>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 divide-y sm:divide-y-0 sm:divide-x divide-white/[0.08] rounded-2xl bg-[#070b16]/80 border border-white/[0.08] overflow-hidden">
              {financialCards.map((card, i) => {
                const Icon = card.icon;
                return (
                  <div
                    key={i}
                    className="p-4 flex flex-col justify-between gap-3 hover:bg-white/[0.02] transition-colors"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-400">
                        {card.label}
                      </span>
                      <Icon
                        className="w-4 h-4"
                        style={{ color: card.accent }}
                      />
                    </div>
                    <div>
                      <p className="font-mono font-black text-lg sm:text-xl text-slate-100 leading-tight break-words">
                        ${formatCompactNumber(card.value)}
                      </p>
                      <p className="text-[10px] font-mono text-slate-400 mt-1.5">
                        {card.count} txns
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>

          {/* Today's Activity Compact Pulse Feed */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.25 }}
            className="col-span-12 lg:col-span-4 nw-glass-card rounded-3xl p-5 flex flex-col justify-between gap-3.5"
          >
            <div className="flex items-center gap-2.5">
              <Activity className="w-4 h-4 text-cyan-400" />
              <h3 className="font-extrabold text-xs uppercase tracking-widest text-slate-200">
                Today&apos;s Activity
              </h3>
            </div>

            <div className="space-y-2.5">
              {data.transactionStats?.todayTransactions?.map((tx, i) => {
                const accent = activityColors[i % activityColors.length];
                return (
                  <div
                    key={i}
                    className="flex items-center justify-between px-4 py-3 rounded-2xl bg-[#070b16]/80 border border-white/[0.08]"
                  >
                    <div className="flex items-center gap-2.5">
                      <span
                        className="w-2 h-2 rounded-full animate-pulse"
                        style={{ background: accent }}
                      />
                      <span
                        className="text-xs font-mono font-bold uppercase tracking-wider"
                        style={{ color: accent }}
                      >
                        {tx.type || "N/A"}
                      </span>
                    </div>
                    <div className="flex items-center gap-4 font-mono">
                      <span className="text-xs text-slate-400">
                        {tx.count || 0} txns
                      </span>
                      <span
                        className="text-sm font-black"
                        style={{ color: accent }}
                      >
                        ${formatCompactNumber(tx.amount || 0)}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </div>

        {/* ── 4. BOTTOM ASYMMETRIC SPLIT: RECENT REGISTRATIONS (5) + TOP TRANSACTIONS (7) ── */}
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-stretch">
          {/* Recent Registrations */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.3 }}
            className="xl:col-span-5 nw-glass-card rounded-3xl overflow-hidden border border-white/10 flex flex-col justify-between"
          >
            <div className="flex items-center justify-between px-6 py-4 border-b border-white/10 bg-white/[0.02]">
              <div className="flex items-center gap-2.5">
                <UserPlus className="w-4 h-4 text-indigo-400" />
                <h3 className="font-extrabold text-xs uppercase tracking-widest text-slate-100">
                  Recent Registrations
                </h3>
              </div>
              <Link
                to="/admin/users"
                className="inline-flex items-center gap-1 text-xs font-mono font-bold text-cyan-300 hover:underline"
              >
                View All <ChevronRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="max-h-[290px] overflow-y-auto hide-scrollbar font-mono divide-y divide-white/[0.06] flex-1">
              {data.recentActivity?.map((activity, i) => (
                <div
                  key={i}
                  className="flex items-center gap-3.5 px-6 py-3.5 hover:bg-white/[0.03] transition-colors"
                >
                  <div className="w-9 h-9 rounded-xl flex items-center justify-center text-xs font-bold shrink-0 bg-cyan-500/10 border border-cyan-400/25 text-cyan-300">
                    {activity.username?.substring(0, 2).toUpperCase() || "U"}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-bold truncate text-slate-100">
                      {activity.username || "Unknown"}
                    </p>
                    <p className="text-[10px] truncate text-slate-400 mt-0.5">
                      {activity.email || "N/A"}
                    </p>
                  </div>
                  <p className="text-[10px] shrink-0 text-slate-400 font-medium">
                    {formatDate(activity.created_at)}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Top Transactions */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.35 }}
            className="xl:col-span-7 nw-glass-card rounded-3xl overflow-hidden border border-white/10 flex flex-col justify-between"
          >
            <div className="flex items-center justify-between px-6 py-4 border-b border-white/10 bg-white/[0.02]">
              <div className="flex items-center gap-2.5">
                <Activity className="w-4 h-4 text-cyan-400" />
                <h3 className="font-extrabold text-xs uppercase tracking-widest text-slate-100">
                  Top Transactions
                </h3>
              </div>
              <Link
                to="/admin/deposits"
                className="inline-flex items-center gap-1 text-xs font-mono font-bold text-cyan-300 hover:underline"
              >
                View All <ChevronRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="overflow-x-auto max-h-[290px] overflow-y-auto hide-scrollbar font-mono text-xs flex-1">
              <table className="w-full">
                <thead className="sticky top-0 z-10 bg-[#0b1120]">
                  <tr className="border-b border-white/10">
                    {["Type", "Username", "Amount", "Status"].map((h) => (
                      <th
                        key={h}
                        className="text-left py-3 px-6 text-[10px] font-bold uppercase tracking-widest text-slate-400"
                      >
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/[0.06]">
                  {data.transactionStats?.topTransactions?.map((tx, i) => (
                    <tr
                      key={i}
                      className="hover:bg-white/[0.03] transition-colors"
                    >
                      <td className="py-3.5 px-6">
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl text-[10px] font-extrabold uppercase tracking-wider bg-cyan-500/10 text-cyan-300 border border-cyan-400/25">
                          {tx.type || "N/A"}
                        </span>
                      </td>
                      <td className="py-3.5 px-6">
                        <div className="flex items-center gap-2.5">
                          <div className="w-7 h-7 rounded-xl flex items-center justify-center text-xs font-bold shrink-0 bg-indigo-500/15 border border-indigo-400/30 text-indigo-300">
                            {tx.username?.substring(0, 1).toUpperCase() || "U"}
                          </div>
                          <span className="text-xs font-bold text-slate-100">
                            {tx.username || "Unknown"}
                          </span>
                        </div>
                      </td>
                      <td className="py-3.5 px-6">
                        <span className="font-black text-sm nw-text-gradient">
                          ${formatCompactNumber(tx.amount || 0)}
                        </span>
                      </td>
                      <td className="py-3.5 px-6">
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-wider bg-cyan-500/10 text-cyan-300 border border-cyan-400/25">
                          <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-ping" />
                          {tx.status || "N/A"}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
