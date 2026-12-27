import { useEffect, useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getMyProfile, clearErrors, clearMessage } from "../../../../redux/userSlice";
import { getTreeData } from "../../../../redux/referralSlice";
import {
  motion,
  animate,
  useMotionValue,
  useReducedMotion,
  MotionConfig,
} from "framer-motion";
import {
  TrendingUp,
  DollarSign,
  Users,
  BarChart3,
  Banknote,
  UserCheck,
  Gift,
  Sparkles,
  Activity,
  Zap,
  Wallet,
  Award,
  Trophy,
  ShieldCheck,
  PieChart,
} from "lucide-react";
import Loader from "../../../../components/common/Loader";

// ── Limits (keep same as backend topupController) ──
//   ROI (non-working) : limit_plan x 2  -> only ROI income
//   Working           : limit_plan x 10 -> direct, level, salary, cto, tto
const NON_WORKING_LIMIT_MULTIPLIER = 2;
const WORKING_LIMIT_MULTIPLIER = 10;

const toNum = (v) => {
  const n = Number(v);
  return Number.isFinite(n) ? n : 0;
};

// Profile API may name the TTO field either way
const getTto = (u) => toNum(u?.tto_income ?? u?.royalty_income);

const toPercent = (earned, limit) =>
  limit > 0 ? Math.min(Number(((earned / limit) * 100).toFixed(1)), 100) : 0;

const formatCurrency = (val, maxDecimals = 3) =>
  `$${toNum(val).toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: maxDecimals,
  })}`;

const formatCurrency2 = (val) => formatCurrency(val, 2);
const formatPercent = (v) => `${Number(toNum(v).toFixed(1))}%`;
const formatInt = (v) => String(Math.round(toNum(v)));

function analyzeTeamData(treeData) {
  let totalMembers = 0;
  let activeMembers = 0;
  let totalActivePlanAmount = 0;
  let totalInvestmentPlanAmount = 0;
  const queue = Array.isArray(treeData) ? [...treeData] : treeData ? [treeData] : [];

  while (queue.length > 0) {
    const node = queue.shift();
    if (!node) continue;
    totalMembers++;
    if (node.is_active === "active") {
      activeMembers++;
      totalActivePlanAmount += toNum(node.active_plan);
      totalInvestmentPlanAmount += toNum(node.investment_plan);
    }
    if (node.referrals && node.referrals.length > 0) {
      queue.push(...node.referrals);
    }
  }
  return {
    totalMembers,
    activeMembers,
    totalActivePlanAmount,
    totalInvestmentPlanAmount,
  };
}

// ── Animation presets ──
const gridContainer = {
  hidden: {},
  show: { transition: { staggerChildren: 0.07, delayChildren: 0.2 } },
};

const gridItem = {
  hidden: { opacity: 0, y: 28, scale: 0.95 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { type: "spring", stiffness: 120, damping: 15 },
  },
};

// ── Count-up number (defined OUTSIDE so it never remounts) ──
const CountUp = ({ value, formatter = formatCurrency, duration = 1.5, delay = 0 }) => {
  const reduce = useReducedMotion();
  const mv = useMotionValue(0);
  const [display, setDisplay] = useState(() => formatter(reduce ? value : 0));

  useEffect(() => {
    if (reduce) {
      setDisplay(formatter(value));
      return undefined;
    }
    const controls = animate(mv, value, { duration, delay, ease: "easeOut" });
    const unsub = mv.on("change", (v) => setDisplay(formatter(v)));
    return () => {
      controls.stop();
      unsub();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value]);

  return <>{display}</>;
};

// ── Illustrative SVG Decorations ──
const HeroEngineIllustration = () => (
  <svg
    viewBox="0 0 320 220"
    fill="none"
    aria-hidden="true"
    className="pointer-events-none absolute right-0 top-0 h-full w-auto opacity-25 select-none"
  >
    <defs>
      <linearGradient id="heroOrbGrad" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#22d3ee" stopOpacity="0.6" />
        <stop offset="100%" stopColor="#818cf8" stopOpacity="0.1" />
      </linearGradient>
    </defs>
    {/* Concentric orbital rings */}
    <circle cx="230" cy="110" r="88" stroke="url(#heroOrbGrad)" strokeWidth="1" strokeDasharray="4 6" />
    <circle cx="230" cy="110" r="62" stroke="#22d3ee" strokeOpacity="0.28" strokeWidth="1" />
    <circle cx="230" cy="110" r="36" stroke="#818cf8" strokeOpacity="0.35" strokeWidth="1.2" strokeDasharray="2 4" />
    {/* Rising signal bars */}
    <rect x="130" y="148" width="8" height="28" rx="4" fill="#22d3ee" fillOpacity="0.25" />
    <rect x="146" y="132" width="8" height="44" rx="4" fill="#22d3ee" fillOpacity="0.35" />
    <rect x="162" y="114" width="8" height="62" rx="4" fill="#818cf8" fillOpacity="0.35" />
    <rect x="178" y="96" width="8" height="80" rx="4" fill="#22d3ee" fillOpacity="0.45" />
    {/* Nodes */}
    <circle cx="230" cy="22" r="3.5" fill="#22d3ee" fillOpacity="0.8" />
    <circle cx="292" cy="110" r="3" fill="#f59e0b" fillOpacity="0.8" />
    <circle cx="176" cy="142" r="2.5" fill="#818cf8" fillOpacity="0.8" />
  </svg>
);

const TeamConstellationIllustration = () => (
  <svg
    viewBox="0 0 180 70"
    fill="none"
    aria-hidden="true"
    className="pointer-events-none absolute right-3 top-3 w-36 h-14 opacity-30 select-none"
  >
    <path
      d="M20 48 L62 22 L108 38 L156 14"
      stroke="#22d3ee"
      strokeWidth="1.2"
      strokeDasharray="3 3"
    />
    <path d="M62 22 L88 56 L132 48" stroke="#818cf8" strokeWidth="1" strokeOpacity="0.7" />
    <circle cx="20" cy="48" r="4" fill="#22d3ee" />
    <circle cx="62" cy="22" r="5" fill="#818cf8" />
    <circle cx="108" cy="38" r="4" fill="#22d3ee" />
    <circle cx="156" cy="14" r="4.5" fill="#f59e0b" />
    <circle cx="88" cy="56" r="3.5" fill="#818cf8" />
    <circle cx="132" cy="48" r="3" fill="#22d3ee" />
  </svg>
);

const CardWaveIllustration = ({ hex }) => (
  <svg
    viewBox="0 0 160 50"
    fill="none"
    aria-hidden="true"
    className="pointer-events-none absolute bottom-0 right-0 w-36 h-12 opacity-15 group-hover:opacity-30 transition-opacity duration-500 select-none"
  >
    <path
      d="M0 42 Q 35 16, 70 30 T 160 12 L 160 50 L 0 50 Z"
      fill={hex}
      fillOpacity="0.35"
    />
    <path
      d="M0 42 Q 35 16, 70 30 T 160 12"
      stroke={hex}
      strokeWidth="1.5"
      fill="none"
    />
  </svg>
);

// ── Animated SVG Donut Chart for Income Share ──
const IncomeDonutChart = ({ cards, total, shareOf }) => {
  const radius = 50;
  const circumference = 2 * Math.PI * radius;
  let cumulativePercent = 0;

  const activeSegments = cards
    .map((c) => ({ ...c, share: shareOf(c.value) }))
    .filter((c) => c.share > 0);

  return (
    <div className="relative flex items-center justify-center py-2 shrink-0">
      <div className="relative w-36 h-36 flex items-center justify-center">
        <svg viewBox="0 0 130 130" className="w-full h-full -rotate-90">
          {/* Background track */}
          <circle
            cx="65"
            cy="65"
            r={radius}
            fill="none"
            stroke="rgba(255,255,255,0.08)"
            strokeWidth="12"
          />
          {activeSegments.map((seg, idx) => {
            const dashLength = (seg.share / 100) * circumference;
            const dashOffset = -(cumulativePercent / 100) * circumference;
            cumulativePercent += seg.share;

            return (
              <motion.circle
                key={seg.name}
                cx="65"
                cy="65"
                r={radius}
                fill="none"
                stroke={seg.hex}
                strokeWidth="12"
                strokeLinecap="butt"
                strokeDasharray={`${dashLength} ${circumference}`}
                strokeDashoffset={dashOffset}
                initial={{ opacity: 0, pathLength: 0 }}
                animate={{ opacity: 0.95, pathLength: 1 }}
                transition={{ duration: 0.9, delay: 0.4 + idx * 0.1, ease: "easeOut" }}
              />
            );
          })}
        </svg>

        {/* Center Label */}
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-2">
          <span className="text-[9px] font-mono uppercase tracking-widest text-slate-400 font-bold">
            Total
          </span>
          <span className="text-xs font-black font-mono text-slate-100 mt-0.5 truncate max-w-[90px]">
            <CountUp value={total} formatter={formatCurrency2} duration={1.4} />
          </span>
        </div>
      </div>
    </div>
  );
};

// ── Circular Radial Ring for LimitGauge ──
const RadialProgressRing = ({ percent, delay = 0 }) => {
  const radius = 26;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (percent / 100) * circumference;

  return (
    <div className="relative w-16 h-16 flex items-center justify-center shrink-0">
      <svg viewBox="0 0 64 64" className="w-full h-full -rotate-90">
        <circle
          cx="32"
          cy="32"
          r={radius}
          fill="none"
          stroke="rgba(255,255,255,0.08)"
          strokeWidth="5"
        />
        <motion.circle
          cx="32"
          cy="32"
          r={radius}
          fill="none"
          stroke="url(#limitRingGrad)"
          strokeWidth="5"
          strokeLinecap="round"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          whileInView={{ strokeDashoffset }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, ease: "easeOut", delay: delay + 0.2 }}
        />
        <defs>
          <linearGradient id="limitRingGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#22d3ee" />
            <stop offset="50%" stopColor="#818cf8" />
            <stop offset="100%" stopColor="#f59e0b" />
          </linearGradient>
        </defs>
      </svg>
      <span className="absolute text-[11px] font-black font-mono text-slate-100">
        {Math.round(percent)}%
      </span>
    </div>
  );
};

// ── Reusable pieces ──
const GradientIcon = ({ children, className = "w-10 h-10" }) => (
  <motion.div
    whileHover={{ rotate: [0, -8, 8, 0], scale: 1.08 }}
    transition={{ duration: 0.5 }}
    className={`${className} rounded-2xl flex items-center justify-center shrink-0 shadow-lg shadow-cyan-500/10`}
    style={{
      background:
        "linear-gradient(100deg, var(--nw-accent-primary), var(--nw-accent-secondary))",
      color: "var(--nw-bg-primary)",
    }}
  >
    {children}
  </motion.div>
);

const StatBox = ({ label, value, formatter, accent, delay = 0 }) => (
  <motion.div
    whileHover={{ y: -3, scale: 1.03 }}
    transition={{ type: "spring", stiffness: 300, damping: 18 }}
    className="bg-white/[0.02] border border-white/10 hover:border-cyan-400/40 rounded-xl px-3 py-3 text-center min-w-0 transition-colors"
  >
    <p className="text-[10px] font-mono uppercase tracking-widest text-slate-400 font-bold mb-1.5">
      {label}
    </p>
    <p
      className={`text-xs xl:text-sm font-black font-mono whitespace-nowrap ${
        accent ? "text-cyan-300" : "text-slate-100"
      }`}
    >
      <CountUp value={value} formatter={formatter} delay={delay} />
    </p>
  </motion.div>
);

// Horizontal limit strip: [ring + title] [progress] [earned | limit | left]
const LimitGauge = ({ title, caption, percent, earned, limit, left, delay = 0 }) => (
  <motion.div
    initial={{ opacity: 0, x: -40 }}
    whileInView={{ opacity: 1, x: 0 }}
    viewport={{ once: true, amount: 0.3 }}
    transition={{ type: "spring", stiffness: 90, damping: 16, delay }}
    className="bg-white/[0.02] border border-white/10 hover:border-white/20 transition-colors rounded-2xl p-5 grid grid-cols-1 lg:grid-cols-12 gap-5 items-center"
  >
    {/* Ring + Title */}
    <div className="lg:col-span-4 min-w-0 flex items-center gap-4">
      <RadialProgressRing percent={percent} delay={delay} />
      <div className="min-w-0">
        <h4 className="text-sm font-black text-slate-100 uppercase tracking-wide">
          {title}
        </h4>
        <p className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-400 mt-1 leading-relaxed">
          {caption}
        </p>
      </div>
    </div>

    {/* Progress */}
    <div className="lg:col-span-3 min-w-0">
      <div className="flex items-end justify-between mb-2">
        <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wider font-bold">
          Capacity Used
        </span>
        <span className="text-xl font-black font-mono nw-text-gradient leading-none">
          <CountUp value={percent} formatter={formatPercent} delay={delay + 0.2} />
        </span>
      </div>
      <div className="relative w-full h-3 bg-white/10 border border-white/10 rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: percent > 0 ? `max(${percent}%, 6px)` : 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.3, ease: "easeOut", delay: delay + 0.2 }}
          className="h-full rounded-full relative overflow-hidden"
          style={{
            background:
              "linear-gradient(90deg, var(--nw-accent-primary), var(--nw-accent-secondary), var(--nw-accent-tertiary))",
          }}
        >
          <motion.div
            animate={{ x: ["-100%", "200%"] }}
            transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
            className="absolute inset-0 w-1/2 bg-gradient-to-r from-transparent via-white/40 to-transparent"
          />
        </motion.div>
      </div>
    </div>

    {/* Stats */}
    <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-3 gap-2.5">
      <StatBox label="Earned" value={earned} delay={delay + 0.3} />
      <StatBox label="Limit" value={limit} formatter={formatCurrency2} delay={delay + 0.4} />
      <StatBox label="Left" value={left} accent delay={delay + 0.5} />
    </div>
  </motion.div>
);

export default function UserIncome() {
  const dispatch = useDispatch();
  const {
    myprofile: singleuser,
    loading,
    error,
    message,
  } = useSelector((state) => state.users);
  const { auth } = useSelector((state) => state.auth);
  const { treeData } = useSelector((state) => state.referralTree);

  useEffect(() => {
    dispatch(getMyProfile());
    if (auth?.refferal_code) {
      dispatch(getTreeData(auth.refferal_code));
    }
  }, [dispatch, auth?.refferal_code]);

  useEffect(() => {
    if (!error) return;
    const t = setTimeout(() => dispatch(clearErrors()), 3000);
    return () => clearTimeout(t);
  }, [dispatch, error]);

  useEffect(() => {
    if (!message) return;
    const t = setTimeout(() => dispatch(clearMessage()), 3000);
    return () => clearTimeout(t);
  }, [dispatch, message]);

  const {
    totalMembers,
    activeMembers,
    totalActivePlanAmount,
    totalInvestmentPlanAmount,
  } = useMemo(() => analyzeTeamData(treeData), [treeData]);

  // ── Two separate limits ──
  const limitPlan = toNum(singleuser?.limit_plan);

  const roiEarned = toNum(singleuser?.roi_income);
  const roiLimit = limitPlan * NON_WORKING_LIMIT_MULTIPLIER;
  const roiLeft =
    singleuser?.non_working_limit !== undefined && singleuser?.non_working_limit !== null
      ? toNum(singleuser.non_working_limit)
      : Math.max(0, roiLimit - roiEarned);

  const workingEarned =
    toNum(singleuser?.direct_income) +
    toNum(singleuser?.level_month) +
    toNum(singleuser?.salary) +
    toNum(singleuser?.cto_income) +
    getTto(singleuser);
  const workingLimit = limitPlan * WORKING_LIMIT_MULTIPLIER;
  const workingLeft =
    singleuser?.working_limit !== undefined && singleuser?.working_limit !== null
      ? toNum(singleuser.working_limit)
      : Math.max(0, workingLimit - workingEarned);

  const roiUsed = toPercent(roiEarned, roiLimit);
  const workingUsed = toPercent(workingEarned, workingLimit);

  const incomeCards = [
    { name: "ROI Earned", value: toNum(singleuser?.roi_income), icon: BarChart3, hex: "#22d3ee" },
    { name: "Salary Income", value: toNum(singleuser?.salary), icon: Wallet, hex: "#818cf8" },
    { name: "Referral Income", value: toNum(singleuser?.direct_income), icon: TrendingUp, hex: "#f59e0b" },
    { name: "Level Income", value: toNum(singleuser?.level_month), icon: Banknote, hex: "#22d3ee" },
    { name: "CTO Income", value: toNum(singleuser?.cto_income), icon: Gift, hex: "#818cf8" },
    { name: "TTO Income", value: getTto(singleuser), icon: Award, hex: "#f59e0b" },
    { name: "Activity Reward", value: toNum(singleuser?.reward), icon: Trophy, hex: "#22d3ee" },
  ];

  const streamsTotal = incomeCards.reduce((sum, c) => sum + c.value, 0);
  const activeStreams = incomeCards.filter((c) => c.value > 0).length;

  // Total = sum of every card (ROI + salary + referral + level + CTO + TTO + reward)
  const mainCard = {
    name: "Total Revenue",
    value: streamsTotal,
    sub: "All earnings streams combined",
  };
  const shareOf = (v) =>
    streamsTotal > 0 ? Number(((v / streamsTotal) * 100).toFixed(1)) : 0;

  const teamStats = [
    { name: "Total Members", value: totalMembers, isCurrency: false, icon: Users },
    { name: "Active Members", value: activeMembers, isCurrency: false, icon: UserCheck },
    {
      name: "Team Business",
      value: totalActivePlanAmount + totalInvestmentPlanAmount,
      isCurrency: true,
      icon: Sparkles,
    },
  ];

  const activeMemberRatio =
    totalMembers > 0 ? Math.min(Math.round((activeMembers / totalMembers) * 100), 100) : 0;

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-transparent p-4 md:p-6 font-sans relative overflow-x-hidden pb-16">
        <div className="max-w-[1600px] mx-auto relative z-10 space-y-6">
          {/* ── HEADER ── */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="nw-glow-border rounded-3xl p-5 sm:p-6 nw-glass flex flex-col md:flex-row md:items-center justify-between gap-4 relative overflow-hidden"
          >
            {/* subtle decorative grid pattern */}
            <div
              className="pointer-events-none absolute inset-0 opacity-[0.04]"
              style={{
                backgroundImage:
                  "radial-gradient(circle at 1px 1px, #ffffff 1px, transparent 0)",
                backgroundSize: "20px 20px",
              }}
            />

            <div className="flex items-center gap-4 relative z-10">
              <div
                className="w-12 h-12 rounded-2xl flex items-center justify-center shrink-0"
                style={{
                  background:
                    "linear-gradient(135deg, var(--nw-accent-primary), var(--nw-accent-secondary))",
                  color: "var(--nw-bg-primary)",
                  boxShadow: "0 0 24px rgba(34,211,238,0.25)",
                }}
              >
                <Activity size={24} />
              </div>

              <div className="min-w-0">
                <p
                  className="text-[10px] font-mono font-bold uppercase tracking-widest"
                  style={{ color: "var(--nw-accent-tertiary)" }}
                >
                  Real-Time Revenue Engine Overview
                </p>
                <h1
                  className="text-2xl sm:text-3xl font-extrabold tracking-tight uppercase mt-0.5"
                  style={{
                    fontFamily: "var(--font-display)",
                    color: "var(--nw-text-primary)",
                  }}
                >
                  Income <span className="nw-text-gradient">Analytics</span>
                </h1>
              </div>
            </div>

            <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-cyan-500/10 border border-cyan-400/25 text-cyan-300 text-[11px] font-mono font-bold uppercase tracking-wider self-start md:self-auto relative z-10 shadow-inner shadow-cyan-500/10">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-400" />
              </span>
              Live Sync Operational
            </div>
          </motion.div>

          {loading ? (
            <div className="h-[40vh] flex flex-col items-center justify-center nw-glass-card border border-white/10 rounded-3xl">
              <Loader />
              <motion.p
                animate={{ opacity: [0.4, 1, 0.4] }}
                transition={{ duration: 1.6, repeat: Infinity }}
                className="text-slate-400 font-mono font-bold text-xs uppercase tracking-widest mt-4"
              >
                Syncing Financial Ledger...
              </motion.p>
            </div>
          ) : (
            <>
              {/* items-stretch: right column is as tall as the left one */}
              <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-stretch">
                {/* ── Left Section (this decides the row height) ── */}
                <div className="xl:col-span-8 space-y-6 min-w-0">
                  {/* Hero Total Earnings */}
                  <motion.div
                    initial={{ opacity: 0, y: 30, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ type: "spring", stiffness: 90, damping: 15, delay: 0.1 }}
                    className="nw-glow-border rounded-3xl p-6 sm:p-8 nw-glass relative overflow-hidden"
                  >
                    {/* Illustrative orbital/bar-graph vector */}
                    <HeroEngineIllustration />

                    {/* breathing orb (top right) */}
                    <motion.div
                      animate={{ scale: [1, 1.2, 1], opacity: [0.14, 0.28, 0.14] }}
                      transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                      className="pointer-events-none absolute -top-12 -right-12 w-56 h-56 rounded-full blur-3xl"
                      style={{ background: "var(--nw-accent-primary)" }}
                    />
                    {/* floating orb (bottom left) */}
                    <motion.div
                      animate={{ x: [0, 30, 0], y: [0, -20, 0], opacity: [0.08, 0.18, 0.08] }}
                      transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
                      className="pointer-events-none absolute -bottom-16 left-1/4 w-48 h-48 rounded-full blur-3xl"
                      style={{ background: "var(--nw-accent-secondary)" }}
                    />
                    {/* light sweep every few seconds */}
                    <motion.div
                      animate={{ x: ["-150%", "450%"] }}
                      transition={{
                        duration: 2.4,
                        repeat: Infinity,
                        repeatDelay: 5,
                        ease: "easeInOut",
                      }}
                      className="pointer-events-none absolute inset-y-0 left-0 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-white/10 to-transparent"
                    />

                    <div className="relative z-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-3 mb-4">
                          <GradientIcon className="w-11 h-11">
                            <DollarSign size={22} />
                          </GradientIcon>
                          <div>
                            <p className="text-xs font-mono font-extrabold uppercase tracking-[2px] text-slate-200">
                              {mainCard.name}
                            </p>
                            <p className="text-xs text-slate-400 font-mono">
                              {mainCard.sub}
                            </p>
                          </div>
                        </div>

                        <p className="text-4xl sm:text-5xl lg:text-6xl font-black font-mono tracking-tight nw-text-gradient leading-none break-words">
                          <CountUp value={mainCard.value} duration={2} delay={0.3} />
                        </p>

                        <div className="mt-5 flex flex-wrap items-center gap-3">
                          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.04] border border-white/10">
                            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
                            <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-slate-300">
                              {activeStreams > 0 ? "Streams generating income" : "No income yet"}
                            </span>
                          </div>
                          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.03] border border-white/10 text-[11px] font-mono text-slate-400">
                            <span>ROI:</span>
                            <span className="text-cyan-300 font-bold">{formatCurrency2(roiEarned)}</span>
                            <span className="text-white/20">|</span>
                            <span>Working:</span>
                            <span className="text-indigo-300 font-bold">{formatCurrency2(workingEarned)}</span>
                          </div>
                        </div>
                      </div>

                      <motion.div
                        initial={{ opacity: 0, scale: 0.7, rotate: -6 }}
                        animate={{ opacity: 1, scale: 1, rotate: 0 }}
                        transition={{ type: "spring", stiffness: 150, damping: 12, delay: 0.5 }}
                        whileHover={{ scale: 1.06, y: -4 }}
                        className="rounded-2xl bg-black/30 backdrop-blur-md border border-white/15 p-5 text-center w-full sm:w-auto sm:min-w-[155px] shadow-xl"
                      >
                        <motion.div
                          animate={{ scale: [1, 1.25, 1], rotate: [0, -10, 10, 0] }}
                          transition={{ duration: 1.2, repeat: Infinity, repeatDelay: 2.5 }}
                          className="w-fit mx-auto mb-2"
                        >
                          <Zap size={18} className="text-amber-400" />
                        </motion.div>
                        <span className="text-4xl font-black font-mono text-slate-100 block leading-none">
                          <CountUp value={activeStreams} formatter={formatInt} duration={1} delay={0.6} />
                          <span className="text-xl text-slate-500">/{incomeCards.length}</span>
                        </span>
                        <p className="text-[10px] font-mono uppercase tracking-widest text-slate-400 font-bold mt-2 leading-relaxed">
                          Active Revenue
                          <br />
                          Streams
                        </p>
                      </motion.div>
                    </div>
                  </motion.div>

                  {/* Income Cards Grid (staggered spring entrance) */}
                  <motion.div
                    variants={gridContainer}
                    initial="hidden"
                    animate="show"
                    className="grid grid-cols-1 sm:grid-cols-2 gap-4"
                  >
                    {incomeCards.map((card, i) => {
                      const Icon = card.icon;
                      const share = shareOf(card.value);
                      const isActive = card.value > 0;
                      return (
                        <motion.div
                          key={card.name}
                          variants={gridItem}
                          whileHover={{ y: -6, scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                          className="nw-glass-card rounded-2xl p-5 flex flex-col gap-4 relative overflow-hidden group border border-white/10 hover:border-white/25 transition-colors sm:[&:last-child:nth-child(odd)]:col-span-2"
                        >
                          {/* Illustrative wave */}
                          <CardWaveIllustration hex={card.hex} />

                          {/* soft glow */}
                          <div
                            className="pointer-events-none absolute -bottom-8 -right-8 w-24 h-24 rounded-full blur-2xl opacity-15 group-hover:opacity-50 group-hover:scale-150 transition-all duration-500"
                            style={{ background: card.hex }}
                          />
                          {/* shine sweep on hover */}
                          <div className="pointer-events-none absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/10 to-transparent skew-x-12" />

                          <div className="flex items-center justify-between gap-3 relative z-10">
                            <div className="flex items-center gap-3 min-w-0">
                              <div
                                className="w-10 h-10 rounded-xl flex items-center justify-center border border-white/10 bg-white/[0.04] shrink-0 transition-transform duration-300 group-hover:rotate-12 group-hover:scale-110"
                                style={{ color: card.hex }}
                              >
                                <Icon size={17} />
                              </div>
                              <span className="text-xs font-mono font-extrabold uppercase tracking-wider text-slate-300 leading-snug truncate">
                                {card.name}
                              </span>
                            </div>

                            <span
                              className={`text-[9px] font-mono font-bold uppercase tracking-widest px-2 py-0.5 rounded-full border shrink-0 ${
                                isActive
                                  ? "bg-white/[0.05] border-white/15 text-slate-200"
                                  : "bg-white/[0.02] border-white/5 text-slate-500"
                              }`}
                            >
                              {isActive ? "Active" : "Standby"}
                            </span>
                          </div>

                          <p className="text-2xl font-black font-mono tracking-tight text-slate-100 relative z-10 break-words">
                            <CountUp value={card.value} delay={0.3 + i * 0.08} />
                          </p>

                          <div className="relative z-10 space-y-2">
                            <div className="w-full h-1.5 rounded-full bg-white/10 overflow-hidden">
                              <motion.div
                                initial={{ width: 0 }}
                                animate={{ width: share > 0 ? `max(${share}%, 4px)` : 0 }}
                                transition={{ duration: 1.2, ease: "easeOut", delay: 0.4 + i * 0.08 }}
                                className="h-full rounded-full"
                                style={{
                                  background: card.hex,
                                  boxShadow: `0 0 10px ${card.hex}`,
                                }}
                              />
                            </div>
                            <div className="flex items-center justify-between">
                              <span className="text-[10px] font-mono uppercase tracking-widest text-slate-400 font-bold">
                                Lifetime total
                              </span>
                              <span
                                className="text-[10px] font-mono font-black"
                                style={{ color: card.hex }}
                              >
                                <CountUp
                                  value={share}
                                  formatter={formatPercent}
                                  duration={1.2}
                                  delay={0.4 + i * 0.08}
                                />
                              </span>
                            </div>
                          </div>
                        </motion.div>
                      );
                    })}
                  </motion.div>
                </div>

                {/* ── Right Column ── */}
                <div className="xl:col-span-4 min-w-0 flex flex-col gap-6">
                  {/* Team Summary (natural height) */}
                  <motion.div
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ type: "spring", stiffness: 90, damping: 16, delay: 0.2 }}
                    className="nw-glass-card rounded-3xl p-6 border border-white/10 shrink-0 relative overflow-hidden"
                  >
                    <TeamConstellationIllustration />

                    <div className="flex items-center gap-3 mb-5 relative z-10">
                      <GradientIcon>
                        <Activity size={18} />
                      </GradientIcon>
                      <div>
                        <h3 className="text-sm font-black text-slate-100 uppercase tracking-wide">
                          Team Summary
                        </h3>
                        <p className="text-[10px] font-mono uppercase tracking-widest text-slate-400 font-bold mt-0.5">
                          Network Overview
                        </p>
                      </div>
                    </div>

                    <div className="space-y-3 relative z-10">
                      {teamStats.map((item, idx) => (
                        <motion.div
                          key={item.name}
                          initial={{ opacity: 0, x: 30 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.4 + idx * 0.1, type: "spring", stiffness: 120, damping: 16 }}
                          whileHover={{ x: -5, scale: 1.02 }}
                          className="flex items-center justify-between gap-3 p-4 rounded-2xl bg-white/[0.02] border border-white/10 hover:border-cyan-400/40 transition-colors"
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <div className="w-8 h-8 rounded-xl bg-white/[0.04] border border-white/10 flex items-center justify-center text-cyan-400 shrink-0">
                              <item.icon size={14} />
                            </div>
                            <span className="text-xs font-bold text-slate-300">
                              {item.name}
                            </span>
                          </div>
                          <span className="text-sm font-black font-mono text-slate-100 text-right">
                            <CountUp
                              value={item.value}
                              formatter={item.isCurrency ? formatCurrency2 : formatInt}
                              delay={0.5 + idx * 0.1}
                              duration={1.3}
                            />
                          </span>
                        </motion.div>
                      ))}
                    </div>

                    {/* Visual Active Member Ratio Bar */}
                    <div className="mt-4 pt-4 border-t border-white/10 relative z-10">
                      <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-wider mb-1.5">
                        <span className="text-slate-400 font-bold">Active Network Ratio</span>
                        <span className="text-cyan-300 font-black">{activeMemberRatio}%</span>
                      </div>
                      <div className="w-full h-1.5 rounded-full bg-white/10 overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${activeMemberRatio}%` }}
                          transition={{ duration: 1.1, ease: "easeOut", delay: 0.6 }}
                          className="h-full rounded-full bg-gradient-to-r from-cyan-400 to-indigo-400"
                        />
                      </div>
                    </div>
                  </motion.div>

                  {/* Income Share wrapper:
                      - mobile/tablet: normal card with a min height
                      - xl: wrapper takes the leftover height, card is absolutely
                        filled inside it, so the LEFT column decides the height */}
                  <div className="relative flex-1 min-h-[540px] xl:min-h-0">
                    <motion.div
                      initial={{ opacity: 0, x: 50 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ type: "spring", stiffness: 90, damping: 16, delay: 0.3 }}
                      className="nw-glass-card rounded-3xl p-5 border border-white/10 flex flex-col overflow-hidden h-full xl:absolute xl:inset-0"
                    >
                      {/* header */}
                      <div className="flex items-center gap-3 mb-2 shrink-0">
                        <GradientIcon>
                          <PieChart size={18} />
                        </GradientIcon>
                        <div>
                          <h3 className="text-sm font-black text-slate-100 uppercase tracking-wide">
                            Income Share
                          </h3>
                          <p className="text-[10px] font-mono uppercase tracking-widest text-slate-400 font-bold mt-0.5">
                            Contribution per stream
                          </p>
                        </div>
                      </div>

                      {/* Illustrative Donut Chart */}
                      <IncomeDonutChart
                        cards={incomeCards}
                        total={streamsTotal}
                        shareOf={shareOf}
                      />

                      {/* stacked bar: segments grow one after another */}
                      <div className="flex w-full h-2.5 rounded-full overflow-hidden bg-white/10 mb-3 shrink-0">
                        {incomeCards.map((c, i) => {
                          const s = shareOf(c.value);
                          return s > 0 ? (
                            <motion.div
                              key={c.name}
                              title={`${c.name} ${s}%`}
                              initial={{ width: 0 }}
                              animate={{ width: `${s}%` }}
                              transition={{ duration: 0.9, ease: "easeOut", delay: 0.6 + i * 0.12 }}
                              style={{ background: c.hex, opacity: 0.9 }}
                              className="h-full border-r border-black/30 last:border-r-0"
                            />
                          ) : null;
                        })}
                      </div>

                      {/* rows: share the available height equally, never overflow */}
                      <div className="flex-1 min-h-0 flex flex-col gap-1.5">
                        {incomeCards.map((c, i) => {
                          const s = shareOf(c.value);
                          return (
                            <motion.div
                              key={c.name}
                              initial={{ opacity: 0, x: 30 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{
                                delay: 0.5 + i * 0.07,
                                type: "spring",
                                stiffness: 120,
                                damping: 16,
                              }}
                              whileHover={{ x: -4 }}
                              className="flex-1 min-h-0 flex flex-col justify-center gap-1 px-3 py-1.5 rounded-xl bg-white/[0.02] hover:bg-white/[0.06] border border-white/10 transition-colors"
                            >
                              <div className="flex items-center justify-between gap-3">
                                <div className="flex items-center gap-2 min-w-0">
                                  <motion.span
                                    animate={s > 0 ? { scale: [1, 1.35, 1] } : {}}
                                    transition={{
                                      duration: 2,
                                      repeat: Infinity,
                                      delay: i * 0.3,
                                      ease: "easeInOut",
                                    }}
                                    className="w-2 h-2 rounded-full shrink-0"
                                    style={{ background: c.hex }}
                                  />
                                  <span className="text-xs font-bold text-slate-200 truncate">
                                    {c.name}
                                  </span>
                                </div>
                                <span
                                  className="text-xs font-black font-mono"
                                  style={{ color: c.hex }}
                                >
                                  <CountUp
                                    value={s}
                                    formatter={formatPercent}
                                    duration={1.2}
                                    delay={0.6 + i * 0.07}
                                  />
                                </span>
                              </div>
                              <div className="flex items-center gap-3">
                                <div className="flex-1 h-1.5 rounded-full bg-white/10 overflow-hidden">
                                  <motion.div
                                    initial={{ width: 0 }}
                                    animate={{ width: s > 0 ? `max(${s}%, 4px)` : 0 }}
                                    transition={{ duration: 1.1, ease: "easeOut", delay: 0.7 + i * 0.07 }}
                                    className="h-full rounded-full"
                                    style={{ background: c.hex }}
                                  />
                                </div>
                                <span className="text-[11px] font-mono font-bold text-slate-400 shrink-0">
                                  <CountUp value={c.value} delay={0.6 + i * 0.07} duration={1.2} />
                                </span>
                              </div>
                            </motion.div>
                          );
                        })}
                      </div>
                    </motion.div>
                  </div>
                </div>
              </div>

              {/* ── Limit Capacity: full width, horizontal ── */}
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ type: "spring", stiffness: 80, damping: 16 }}
                className="nw-glow-border rounded-3xl p-5 sm:p-6 nw-glass space-y-5"
              >
                <div className="flex items-center gap-3">
                  <GradientIcon>
                    <ShieldCheck size={18} />
                  </GradientIcon>
                  <div>
                    <h3 className="text-sm font-black text-slate-100 uppercase tracking-wide">
                      Limit Capacity
                    </h3>
                    <p className="text-[10px] font-mono font-extrabold uppercase tracking-wider text-slate-400 mt-0.5">
                      Two separate earning caps
                    </p>
                  </div>
                </div>

                <div className="space-y-4">
                  <LimitGauge
                    title="ROI Limit"
                    caption={`${NON_WORKING_LIMIT_MULTIPLIER}× cap • ROI income`}
                    percent={roiUsed}
                    earned={roiEarned}
                    limit={roiLimit}
                    left={roiLeft}
                  />
                  <LimitGauge
                    title="Working Limit"
                    caption={`${WORKING_LIMIT_MULTIPLIER}× cap • direct, level, salary, CTO, TTO`}
                    percent={workingUsed}
                    earned={workingEarned}
                    limit={workingLimit}
                    left={workingLeft}
                    delay={0.15}
                  />
                </div>

                <p className="text-xs text-slate-400 font-mono leading-relaxed">
                  ROI and working income have separate limits. When one limit is
                  reached, only that income stops. When both are reached, the plan
                  is closed.
                </p>
              </motion.div>
            </>
          )}
        </div>
      </div>
    </MotionConfig>
  );
}
