import { motion } from "framer-motion";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Cell,
  PieChart as RechartsPieChart,
  Pie,
  CartesianGrid,
} from "recharts";
import {
  ArrowRight,
  Users,
  CreditCard,
  TrendingUp,
  ArrowUpRight,
  Activity,
  GitBranch,
  BarChart3,
  PieChart,
  ShieldCheck,
} from "lucide-react";

const formatCurrency = (val) => {
  const num = Number(val || 0);
  if (num >= 1_000_000) return `$${(num / 1_000_000).toFixed(2)}M`;
  if (num >= 1_000) return `$${(num / 1_000).toFixed(1)}K`;
  return `$${num.toFixed(2)}`;
};

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload || !payload.length) return null;
  const item = payload[0];
  return (
    <div className="px-3.5 py-2.5 rounded-xl bg-[#0b1120]/95 border border-white/15 shadow-xl backdrop-blur-md">
      <p className="text-[11px] font-mono font-bold uppercase tracking-wider text-slate-300 mb-1">
        {label || item.name}
      </p>
      <p
        className="text-sm font-mono font-black"
        style={{ color: item.payload?.color || item.color || "#22d3ee" }}
      >
        {item.payload?.isCurrency !== false
          ? `$${Number(item.value || 0).toLocaleString("en-US", {
              minimumFractionDigits: 2,
              maximumFractionDigits: 2,
            })}`
          : `${Number(item.value || 0).toLocaleString("en-US")} users`}
      </p>
      {item.payload?.count !== undefined && (
        <p className="text-[10px] font-mono text-slate-400 mt-0.5">
          {item.payload.count} transactions
        </p>
      )}
    </div>
  );
};

const DashboardAnalytics = ({ data }) => {
  const totalUsers = data?.userStats?.totalUsers || 0;
  const activeUsers = data?.userStats?.activeUsers || 0;
  const blockedUsers = data?.userStats?.blockedUsers || 0;
  const activeRate = totalUsers ? Math.round((activeUsers / totalUsers) * 100) : 0;

  const deposits = data?.financialStats?.totalDeposits?.total || 0;
  const pendingDeposits = data?.financialStats?.pendingDeposits?.total || 0;
  const withdrawals = data?.financialStats?.totalWithdrawals?.total || 0;
  const pendingWithdrawals = data?.financialStats?.pendingWithdrawals?.total || 0;
  const roiDistributed = data?.financialStats?.totalROIDistributed?.total || 0;

  const netLiquidity = deposits - withdrawals;

  const financialChartData = [
    {
      name: "Deposits",
      value: Number(deposits),
      count: data?.financialStats?.totalDeposits?.count || 0,
      color: "#22d3ee",
      isCurrency: true,
    },
    {
      name: "Pending Dep.",
      value: Number(pendingDeposits),
      count: data?.financialStats?.pendingDeposits?.count || 0,
      color: "#f59e0b",
      isCurrency: true,
    },
    {
      name: "ROI Dist.",
      value: Number(roiDistributed),
      count: data?.financialStats?.totalROIDistributed?.count || 0,
      color: "#818cf8",
      isCurrency: true,
    },
    {
      name: "Withdrawals",
      value: Number(withdrawals),
      count: data?.financialStats?.totalWithdrawals?.count || 0,
      color: "#fb7185",
      isCurrency: true,
    },
    {
      name: "Pending With.",
      value: Number(pendingWithdrawals),
      count: data?.financialStats?.pendingWithdrawals?.count || 0,
      color: "#38bdf8",
      isCurrency: true,
    },
  ];

  const planColors = ["#22d3ee", "#818cf8", "#f59e0b", "#38bdf8", "#fb7185"];
  const planChartData = (data?.planStats || []).map((plan, idx) => ({
    name: plan.name || `Plan ${idx + 1}`,
    value: Number(plan.users || 0),
    color: planColors[idx % planColors.length],
    isCurrency: false,
  }));

  const flowNodes = [
    {
      title: "User Base",
      metric: `${totalUsers.toLocaleString("en-US")}`,
      sub: `${activeRate}% active (${activeUsers})`,
      icon: Users,
      accent: "#22d3ee",
      badge: "Entry",
    },
    {
      title: "Capital Inflow",
      metric: formatCurrency(deposits),
      sub: `${formatCurrency(pendingDeposits)} pending`,
      icon: CreditCard,
      accent: "#f59e0b",
      badge: "Deposits",
    },
    {
      title: "ROI Engine",
      metric: formatCurrency(roiDistributed),
      sub: `${data?.planStats?.length || 0} active plans`,
      icon: TrendingUp,
      accent: "#818cf8",
      badge: "Yield",
    },
    {
      title: "Capital Outflow",
      metric: formatCurrency(withdrawals),
      sub: `${formatCurrency(pendingWithdrawals)} pending`,
      icon: ArrowUpRight,
      accent: "#fb7185",
      badge: "Payouts",
    },
  ];

  return (
    <div className="space-y-5">
      {/* ── ILLUSTRATIVE CAPITAL & PLATFORM FLOW PIPELINE ── */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, delay: 0.16 }}
        className="nw-glass-card rounded-3xl p-5 sm:p-6 relative overflow-hidden"
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-cyan-500/15 border border-cyan-400/30 flex items-center justify-center text-cyan-300">
              <GitBranch className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-extrabold text-xs uppercase tracking-widest text-slate-100">
                Platform Capital Flow
              </h3>
              <p className="text-[11px] font-mono text-slate-400">
                End-to-end telemetry from user onboarding to yield &amp; payouts
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-[#070b16]/80 border border-white/[0.08]">
            <Activity className="w-3.5 h-3.5 text-emerald-400" />
            <span className="text-[11px] font-mono text-slate-400">Net Flow:</span>
            <span
              className={`text-xs font-mono font-black ${
                netLiquidity >= 0 ? "text-emerald-400" : "text-rose-400"
              }`}
            >
              {netLiquidity >= 0 ? "+" : ""}
              {formatCurrency(netLiquidity)}
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 relative">
          {flowNodes.map((node, idx) => {
            const Icon = node.icon;
            return (
              <div key={node.title} className="relative flex items-stretch">
                <div className="w-full p-4 rounded-2xl bg-[#070b16]/85 border border-white/[0.08] hover:border-white/20 transition-colors flex flex-col justify-between gap-3 relative overflow-hidden">
                  <div
                    className="pointer-events-none absolute -top-8 -right-8 w-20 h-20 rounded-full blur-2xl opacity-15"
                    style={{ background: node.accent }}
                  />
                  <div className="flex items-center justify-between">
                    <span
                      className="text-[10px] font-mono font-bold uppercase tracking-wider px-2 py-0.5 rounded-md border"
                      style={{
                        color: node.accent,
                        borderColor: `${node.accent}40`,
                        backgroundColor: `${node.accent}15`,
                      }}
                    >
                      {node.badge}
                    </span>
                    <Icon className="w-4 h-4" style={{ color: node.accent }} />
                  </div>
                  <div>
                    <p className="text-[11px] font-mono text-slate-400">{node.title}</p>
                    <p
                      className="text-xl font-mono font-black mt-0.5"
                      style={{ color: node.accent }}
                    >
                      {node.metric}
                    </p>
                  </div>
                  <p className="text-[11px] font-mono text-slate-400 border-t border-white/[0.06] pt-2">
                    {node.sub}
                  </p>
                </div>

                {idx < flowNodes.length - 1 && (
                  <div className="hidden lg:flex items-center justify-center -mx-2.5 z-10 shrink-0">
                    <div className="w-5 h-5 rounded-full bg-[#0b1120] border border-white/15 flex items-center justify-center text-slate-300 shadow-md">
                      <ArrowRight className="w-3 h-3" />
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </motion.div>

      {/* ── ANALYTICS CHARTS: FINANCIAL VOLUME (7) + PLAN & USER HEALTH (5) ── */}
      <div className="grid grid-cols-12 gap-5 items-stretch">
        {/* Financial Volume Bar Chart */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.18 }}
          className="col-span-12 xl:col-span-7 nw-glass-card rounded-3xl p-5 sm:p-6 flex flex-col justify-between"
        >
          <div className="flex items-center justify-between gap-3 mb-4">
            <div className="flex items-center gap-2.5">
              <BarChart3 className="w-4 h-4 text-cyan-400" />
              <h3 className="font-extrabold text-xs uppercase tracking-widest text-slate-200">
                Financial Volume Analytics
              </h3>
            </div>
            <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wider">
              USD Breakdown
            </span>
          </div>

          <div className="h-[260px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={financialChartData}
                margin={{ top: 10, right: 10, left: 0, bottom: 5 }}
              >
                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="rgba(255,255,255,0.06)"
                  vertical={false}
                />
                <XAxis
                  dataKey="name"
                  tick={{ fill: "#94a3b8", fontSize: 11, fontFamily: "monospace" }}
                  axisLine={{ stroke: "rgba(255,255,255,0.08)" }}
                  tickLine={false}
                />
                <YAxis
                  tickFormatter={(v) =>
                    v >= 1000 ? `$${(v / 1000).toFixed(0)}k` : `$${v}`
                  }
                  tick={{ fill: "#94a3b8", fontSize: 11, fontFamily: "monospace" }}
                  axisLine={false}
                  tickLine={false}
                  width={56}
                />
                <Tooltip
                  content={<CustomTooltip />}
                  cursor={{ fill: "rgba(255,255,255,0.04)" }}
                />
                <Bar dataKey="value" radius={[8, 8, 0, 0]} maxBarSize={48}>
                  {financialChartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Plan Distribution Donut + User Health */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.2 }}
          className="col-span-12 xl:col-span-5 nw-glass-card rounded-3xl p-5 sm:p-6 flex flex-col justify-between gap-4"
        >
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <PieChart className="w-4 h-4 text-amber-400" />
              <h3 className="font-extrabold text-xs uppercase tracking-widest text-slate-200">
                Plan Share &amp; User Health
              </h3>
            </div>
            <span className="inline-flex items-center gap-1 text-[10px] font-mono text-emerald-400 bg-emerald-500/10 border border-emerald-500/25 px-2 py-0.5 rounded-md">
              <ShieldCheck className="w-3 h-3" /> {activeRate}% Active
            </span>
          </div>

          {planChartData.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
              <div className="h-[190px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <RechartsPieChart>
                    <Pie
                      data={planChartData}
                      dataKey="value"
                      nameKey="name"
                      cx="50%"
                      cy="50%"
                      innerRadius={48}
                      outerRadius={76}
                      paddingAngle={3}
                      stroke="none"
                    >
                      {planChartData.map((entry, idx) => (
                        <Cell key={`pie-${idx}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip content={<CustomTooltip />} />
                  </RechartsPieChart>
                </ResponsiveContainer>
              </div>

              <div className="space-y-2.5">
                {planChartData.map((plan) => (
                  <div
                    key={plan.name}
                    className="flex items-center justify-between px-3 py-2 rounded-xl bg-[#070b16]/80 border border-white/[0.06]"
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <span
                        className="w-2.5 h-2.5 rounded-full shrink-0"
                        style={{ backgroundColor: plan.color }}
                      />
                      <span className="text-[11px] font-mono text-slate-300 truncate">
                        {plan.name}
                      </span>
                    </div>
                    <span
                      className="text-xs font-mono font-black shrink-0"
                      style={{ color: plan.color }}
                    >
                      {plan.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="h-[190px] flex items-center justify-center text-xs font-mono text-slate-500">
              No plan distribution data
            </div>
          )}

          {/* User Health Summary Bar */}
          <div className="p-3.5 rounded-2xl bg-[#070b16]/80 border border-white/[0.08] space-y-2">
            <div className="flex items-center justify-between text-[11px] font-mono">
              <span className="text-slate-400">Active vs Blocked Ratio</span>
              <span className="text-slate-200 font-bold">
                {activeUsers} active / {blockedUsers} blocked
              </span>
            </div>
            <div className="w-full h-2 rounded-full bg-white/10 overflow-hidden flex">
              <div
                className="h-full bg-emerald-400 transition-all duration-700"
                style={{ width: `${activeRate}%` }}
              />
              <div
                className="h-full bg-rose-400 transition-all duration-700"
                style={{
                  width: `${
                    totalUsers ? Math.round((blockedUsers / totalUsers) * 100) : 0
                  }%`,
                }}
              />
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default DashboardAnalytics;
