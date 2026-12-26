// import React, { useEffect, useMemo } from "react";
// import { useSelector, useDispatch } from "react-redux";
// import { Link, useNavigate } from "react-router-dom";
// import { getMyProfile, selectMyProfile } from "../../../../redux/userSlice";
// import { getTreeData } from "../../../../redux/referralSlice";
// import { getAllDepositeByid } from "../../../../redux/depositeSlice";
// import { getAllWithdrawalByid } from "../../../../redux/withdrawalSlice";
// import ReferralCard from "./components/ReferralCard";
// import { CryptoAdvancedChart } from "../../../../public/components/TradingViewWidgets";
// import UserTransactions from "./components/UserTransactions";
// import Loader from "../../../../components/common/Loader";
// import {
//   calculateTotalEarnings,
//   countTotalTeamWithActiveInactive,
// } from "../../../../utils/dashboardUtils";
// import {
//   Wallet,
//   TrendingUp,
//   Crown,
//   Gift,
//   Zap,
//   Download,
//   Users,
//   ArrowUpRight,
//   Award,
//   Sparkles,
//   ShieldCheck,
//   DollarSign,
//   CreditCard,
//   Activity,
//   Gauge,
// } from "lucide-react";

// // ROI / cap amounts DB me 3 decimal tak save hote hain (0.258), isliye 3 tak dikhao
// const AMOUNT_DECIMALS = 3;

// // Sab income rows ek hi format me: kam se kam 2, zyada se zyada 3 decimal ($0.00, $9.568, $12.50)
// const fmtUsd = (n) =>
//   `$${(Number(n) || 0).toLocaleString("en-US", {
//     minimumFractionDigits: 2,
//     maximumFractionDigits: AMOUNT_DECIMALS,
//   })}`;

// // Income page jaisa hi team business: active members ke active_plan + investment_plan
// function calcTeamBusiness(treeData) {
//   const num = (v) => (Number.isFinite(Number(v)) ? Number(v) : 0);
//   const queue = Array.isArray(treeData) ? [...treeData] : treeData ? [treeData] : [];
//   let total = 0;
//   while (queue.length > 0) {
//     const node = queue.shift();
//     if (!node) continue;
//     if (node.is_active === "active") {
//       total += num(node.active_plan) + num(node.investment_plan);
//     }
//     if (node.referrals && node.referrals.length > 0) {
//       queue.push(...node.referrals);
//     }
//   }
//   return total;
// }

// /* ── Mini Glowing Sparkline SVG for Top 4 KPI Cards ── */
// function MiniSparkline({ color, points = "0,28 22,22 44,26 66,14 88,18 110,8 130,12" }) {
//   const safeId = color.replace(/[^a-zA-Z0-9]/g, "");
//   return (
//     <svg viewBox="0 0 130 34" className="w-full h-9 overflow-visible" preserveAspectRatio="none">
//       <defs>
//         <linearGradient id={`spark-${safeId}`} x1="0" y1="0" x2="0" y2="1">
//           <stop offset="0%" stopColor={color} stopOpacity="0.35" />
//           <stop offset="100%" stopColor={color} stopOpacity="0" />
//         </linearGradient>
//       </defs>
//       <polyline
//         fill="none"
//         stroke={color}
//         strokeWidth="2.2"
//         strokeLinecap="round"
//         strokeLinejoin="round"
//         points={points}
//       />
//       <polygon fill={`url(#spark-${safeId})`} points={`0,34 ${points} 130,34`} />
//     </svg>
//   );
// }

// /* ── Non-Working (ROI) Cap Donut Ring ── */
// function PerformanceDonut({ percentage, limitRemaining, items, totalLimit = 0, totalEarned = 0 }) {
//   const radius = 54;
//   const circumference = 2 * Math.PI * radius;
//   const offset = circumference - (Math.min(100, Math.max(0, percentage)) / 100) * circumference;
//   const max2x = totalLimit;

//   return (
//     <div className="flex flex-col justify-between h-full gap-4 relative overflow-hidden">
//       <div
//         className="pointer-events-none absolute -top-12 -right-12 w-36 h-36 rounded-full blur-3xl opacity-15"
//         style={{ background: "var(--nw-accent-primary)" }}
//       />

//       <div className="flex items-center justify-between relative z-10">
//         <div>
//           <h3 className="text-sm sm:text-base font-extrabold" style={{ color: "var(--nw-text-primary)" }}>
//             Non-Working Cap (2X)
//           </h3>
//           <p className="text-[11px] font-mono" style={{ color: "var(--nw-text-muted)" }}>
//             ROI earning limit
//           </p>
//         </div>
//         <span
//           className="inline-flex items-center gap-1.5 text-[10px] font-mono font-bold px-2.5 py-0.5 rounded-full border"
//           style={{
//             borderColor: "rgba(var(--nw-accent-primary-rgb), 0.3)",
//             color: "var(--nw-accent-primary)",
//             backgroundColor: "rgba(var(--nw-accent-primary-rgb), 0.08)",
//           }}
//         >
//           <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-ping" />
//           {percentage.toFixed(1)}%
//         </span>
//       </div>

//       {/* 2-Column Cap Summary Pods */}
//       <div className="grid grid-cols-2 gap-2.5 relative z-10">
//         <div className="rounded-xl p-2.5 bg-black/30 border border-white/10">
//           <p className="text-[9px] font-mono uppercase tracking-wider" style={{ color: "var(--nw-text-muted)" }}>
//             Cap Used
//           </p>
//           <p className="text-sm font-black font-mono mt-0.5" style={{ color: "var(--nw-accent-primary)" }}>
//             ${Number(totalEarned || 0).toFixed(AMOUNT_DECIMALS)}
//           </p>
//         </div>
//         <div className="rounded-xl p-2.5 bg-black/30 border border-white/10">
//           <p className="text-[9px] font-mono uppercase tracking-wider" style={{ color: "var(--nw-text-muted)" }}>
//             Max 2X Cap
//           </p>
//           <p className="text-sm font-black font-mono mt-0.5" style={{ color: "var(--nw-text-primary)" }}>
//             ${Number(max2x || 0).toLocaleString()}
//           </p>
//         </div>
//       </div>

//       <div className="flex flex-col 2xl:flex-row items-center gap-4 relative z-10 py-1">
//         <div className="relative w-28 h-28 2xl:w-32 2xl:h-32 shrink-0 flex items-center justify-center">
//           <div
//             className="absolute inset-2 rounded-full blur-xl opacity-20 animate-pulse"
//             style={{ background: "var(--nw-accent-primary)" }}
//           />
//           <svg className="w-full h-full -rotate-90 relative z-10" viewBox="0 0 128 128">
//             <defs>
//               <linearGradient id="nwDonutGrad" x1="0%" y1="0%" x2="100%" y2="100%">
//                 <stop offset="0%" stopColor="var(--nw-accent-primary)" />
//                 <stop offset="50%" stopColor="var(--nw-accent-secondary)" />
//                 <stop offset="100%" stopColor="var(--nw-accent-tertiary)" />
//               </linearGradient>
//             </defs>
//             <circle cx="64" cy="64" r={radius} fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="10" />
//             <circle
//               cx="64"
//               cy="64"
//               r={radius}
//               fill="none"
//               stroke="url(#nwDonutGrad)"
//               strokeWidth="10"
//               strokeLinecap="round"
//               strokeDasharray={circumference}
//               strokeDashoffset={offset}
//               className="transition-all duration-1000"
//             />
//           </svg>
//           <div className="absolute inset-0 flex flex-col items-center justify-center text-center z-10">
//             <span className="text-2xl font-black font-mono" style={{ color: "var(--nw-text-primary)" }}>
//               {percentage.toFixed(1)}%
//             </span>
//             <span className="text-[9px] font-mono uppercase tracking-wider" style={{ color: "var(--nw-text-muted)" }}>
//               Cap Used
//             </span>
//           </div>
//         </div>

//         <div className="w-full min-w-0 space-y-2">
//           {items.map((it) => (
//             <div key={it.label} className="flex items-center justify-between gap-2 text-xs px-3 py-1.5 rounded-lg bg-white/[0.02] border border-white/5">
//               <div className="flex items-center gap-2 min-w-0">
//                 <span className="w-2 h-2 rounded-full shrink-0" style={{ backgroundColor: it.color }} />
//                 <span className="font-medium" style={{ color: "var(--nw-text-secondary)" }}>
//                   {it.label}
//                 </span>
//               </div>
//               <span className="font-mono font-bold shrink-0" style={{ color: "var(--nw-text-primary)" }}>
//                 {it.value}
//               </span>
//             </div>
//           ))}
//         </div>
//       </div>

//       <div className="space-y-3 relative z-10">
//         <div className="space-y-1.5">
//           <div className="flex items-center justify-between text-[10px] font-mono">
//             <span style={{ color: "var(--nw-text-muted)" }}>2X Cap Progress</span>
//             <span style={{ color: "var(--nw-accent-primary)" }} className="font-bold">
//               {percentage.toFixed(1)}% / 100%
//             </span>
//           </div>
//           <div className="h-2.5 rounded-full bg-white/10 overflow-hidden relative">
//             <div
//               className="h-full rounded-full transition-all duration-700 animate-pulse"
//               style={{
//                 width: `${Math.max(4, Math.min(100, percentage))}%`,
//                 background:
//                   "linear-gradient(90deg, var(--nw-accent-primary), var(--nw-accent-secondary), var(--nw-accent-tertiary))",
//               }}
//             />
//           </div>
//         </div>

//         <div className="pt-3 border-t border-white/10 flex items-center justify-between text-xs font-mono">
//           <span style={{ color: "var(--nw-text-muted)" }}>Remaining Capacity</span>
//           <span className="font-bold" style={{ color: "var(--nw-accent-tertiary)" }}>
//             ${limitRemaining.toFixed(AMOUNT_DECIMALS)} USDT
//           </span>
//         </div>
//       </div>
//     </div>
//   );
// }

// /* ── Working Cap (10X) Progress Bar ── */
// function WorkingLimitBar({ percentage, totalLimit = 0, used = 0, remaining = 0 }) {
//   const pct = Math.min(100, Math.max(0, percentage));
//   return (
//     <div className="flex flex-col gap-4 relative overflow-hidden">
//       <div className="flex flex-wrap items-center justify-between gap-2">
//         <div>
//           <h3 className="text-sm sm:text-base font-extrabold" style={{ color: "var(--nw-text-primary)" }}>
//             Working Cap (10X)
//           </h3>
//           <p className="text-[11px] font-mono" style={{ color: "var(--nw-text-muted)" }}>
//             Direct, level, TTO, CTO &amp; salary earning limit
//           </p>
//         </div>
//         <span
//           className="inline-flex items-center gap-1.5 text-[10px] font-mono font-bold px-2.5 py-0.5 rounded-full border"
//           style={{
//             borderColor: "rgba(var(--nw-accent-secondary-rgb), 0.3)",
//             color: "var(--nw-accent-secondary)",
//             backgroundColor: "rgba(var(--nw-accent-secondary-rgb), 0.08)",
//           }}
//         >
//           {pct.toFixed(1)}% used
//         </span>
//       </div>

//       <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
//         <div className="rounded-xl p-2.5 bg-black/30 border border-white/10">
//           <p className="text-[9px] font-mono uppercase tracking-wider" style={{ color: "var(--nw-text-muted)" }}>
//             Cap Used
//           </p>
//           <p className="text-sm font-black font-mono mt-0.5" style={{ color: "var(--nw-accent-secondary)" }}>
//             {fmtUsd(used)}
//           </p>
//         </div>
//         <div className="rounded-xl p-2.5 bg-black/30 border border-white/10">
//           <p className="text-[9px] font-mono uppercase tracking-wider" style={{ color: "var(--nw-text-muted)" }}>
//             Max 10X Cap
//           </p>
//           <p className="text-sm font-black font-mono mt-0.5" style={{ color: "var(--nw-text-primary)" }}>
//             {fmtUsd(totalLimit)}
//           </p>
//         </div>
//         <div className="rounded-xl p-2.5 bg-black/30 border border-white/10">
//           <p className="text-[9px] font-mono uppercase tracking-wider" style={{ color: "var(--nw-text-muted)" }}>
//             Remaining
//           </p>
//           <p className="text-sm font-black font-mono mt-0.5" style={{ color: "var(--nw-accent-tertiary)" }}>
//             {fmtUsd(remaining)}
//           </p>
//         </div>
//       </div>

//       <div className="space-y-1.5">
//         <div className="flex items-center justify-between text-[10px] font-mono">
//           <span style={{ color: "var(--nw-text-muted)" }}>10X Cap Progress</span>
//           <span style={{ color: "var(--nw-accent-secondary)" }} className="font-bold">
//             {pct.toFixed(1)}% / 100%
//           </span>
//         </div>
//         <div className="h-2.5 rounded-full bg-white/10 overflow-hidden relative">
//           <div
//             className="h-full rounded-full transition-all duration-700"
//             style={{
//               width: `${pct > 0 ? Math.max(2, pct) : 0}%`,
//               background:
//                 "linear-gradient(90deg, var(--nw-accent-secondary), var(--nw-accent-tertiary), var(--nw-accent-primary))",
//             }}
//           />
//         </div>
//       </div>
//     </div>
//   );
// }

// export default function Dashboard() {
//   const dispatch = useDispatch();
//   const navigate = useNavigate();

//   const { singleDeposite, loading } = useSelector((state) => state.alldeposite);
//   const { singleWithdrawal } = useSelector((state) => state.allwithdrawal);
//   const { treeData } = useSelector((state) => state.referralTree);
//   const singleuser = useSelector(selectMyProfile);

//   const totalEarning = Number(calculateTotalEarnings(singleuser)) || 0;
//   const activePlan = Number(singleuser?.limit_plan || 0);
//   const totalLimit = activePlan * 2; // non-working (ROI) cap = 2x
//   const tradeIncome = Number(singleuser?.non_working || 0); // ROI jo ab tak mila

//   // ROI cap me se kitna bacha hai:
//   // sirf ROI income minus hoti hai (direct/level/salary/cto/tto working_limit se kat'ti hain).
//   // Backend bacha hua cap seedha user_plans.non_working_limit me rakhta hai, wahi use karo.
//   const hasNonWorkingLimit =
//     singleuser?.non_working_limit !== undefined && singleuser?.non_working_limit !== null;
//   const limitRemaining = Math.max(
//     0,
//     hasNonWorkingLimit
//       ? Number(singleuser.non_working_limit) || 0
//       : totalLimit - tradeIncome
//   );

//   // Cap kitna use hua (total cap - bacha hua). Donut, % aur remaining sab isi se match karte hain.
//   const capUsed = Math.max(0, totalLimit - limitRemaining);
//   const limitPercentage =
//     totalLimit > 0 ? Math.min(100, Math.max(0, (capUsed / totalLimit) * 100)) : 0;

//   // Working cap (direct/level/TTO/CTO/salary 10x) me se bacha hua, backend user_plans.working_limit me rakhta hai
//   const workingLimitLeft = Math.max(0, Number(singleuser?.working_limit) || 0);
//   const totalWorkingLimit = activePlan * 10; // working cap = 10x
//   const workingUsed = Math.max(0, totalWorkingLimit - workingLimitLeft);
//   const workingPercentage =
//     totalWorkingLimit > 0 ? Math.min(100, (workingUsed / totalWorkingLimit) * 100) : 0;

//   const totalDirectInactiveMembers =
//     treeData?.filter((u) => u?.is_active === "inactive").length || 0;

//   let totalTeamCount = 0;
//   let totalActiveMembers = 0;
//   treeData?.forEach((u) => {
//     const { totalTeam, activeCount } = countTotalTeamWithActiveInactive(u);
//     totalTeamCount += totalTeam;
//     totalActiveMembers += activeCount;
//   });

//   const totalDeposits =
//     singleDeposite?.reduce((total, deposit) => total + (Number(deposit.amount) || 0), 0) || 0;
//   const totalWithdrawals =
//     singleWithdrawal?.reduce(
//       (total, withdrawal) =>
//         total + (Number(withdrawal.amount) || 0) + (Number(withdrawal.deduction) || 0),
//       0
//     ) || 0;

//   useEffect(() => {
//     dispatch(getMyProfile());
//   }, [dispatch]);

//   useEffect(() => {
//     if (singleuser?.id) {
//       dispatch(getAllDepositeByid(singleuser.id));
//       dispatch(getAllWithdrawalByid(singleuser.id));
//       dispatch(getTreeData(singleuser.refferal_code));
//     }
//   }, [singleuser?.id, dispatch]);

//   // Team business = Income page wala same calculation
//   const combinedBusiness = useMemo(() => calcTeamBusiness(treeData), [treeData]);

//   const ttoValue = singleuser?.tto_income ?? singleuser?.royalty_income;
//   const retopupValue = singleuser?.retopup ?? singleuser?.retopup_amount;

//   /* Top 4 KPI Cards */
//   const topKpis = [
//     {
//       label: "Subscription Plan",
//       value: `$${activePlan.toLocaleString("en-US")}`,
//       delta: "Active Tier",
//       icon: Wallet,
//       color: "#22d3ee",
//       link: "/user/subscription",
//       points: "0,26 24,20 48,22 72,12 96,15 130,6",
//     },
//     {
//       label: "Total Income",
//       value: fmtUsd(totalEarning),
//       delta: "Cumulative",
//       icon: TrendingUp,
//       color: "#6366f1",
//       link: "/user/income",
//       points: "0,28 24,25 48,18 72,20 96,10 130,5",
//     },
//     {
//       label: "Non-Working Cap Left",
//       value: fmtUsd(limitRemaining),
//       delta: "2X ROI cap",
//       icon: Gauge,
//       color: "#f59e0b",
//       link: "/user/subscription",
//       points: "0,10 24,14 48,12 72,20 96,22 130,28",
//     },
//     {
//       label: "Working Cap Left",
//       value: fmtUsd(workingLimitLeft),
//       delta: "10X earning cap",
//       icon: Gauge,
//       color: "#38bdf8",
//       link: "/user/subscription",
//       points: "0,8 24,12 48,10 72,18 96,22 130,27",
//     },
//   ];

//   /* Income Streams */
//   const ledgerRows = [
//     {
//       title: "Direct Income",
//       sub: "From referral network",
//       val: fmtUsd(singleuser?.direct_income),
//       status: "Active",
//       icon: Users,
//       accent: "var(--nw-accent-primary)",
//       link: "/user/transaction/direct_transaction",
//     },
//     {
//       title: "Level Income",
//       sub: "Multi-tier level bonus",
//       val: fmtUsd(singleuser?.level_month),
//       status: "Synced",
//       icon: Award,
//       accent: "var(--nw-accent-secondary)",
//       link: "/user/transaction/invest_level_transaction/invest",
//     },
//     {
//       title: "ROI Income",
//       sub: "Daily automated yield",
//       val: fmtUsd(tradeIncome),
//       status: "Daily",
//       icon: TrendingUp,
//       accent: "var(--nw-accent-tertiary)",
//       link: "/user/transaction/roi_transaction/invest",
//     },
//     {
//       title: "TTO Income",
//       sub: "Team turnover bonus",
//       val: fmtUsd(ttoValue),
//       status: "Monthly",
//       icon: Crown,
//       accent: "var(--nw-accent-primary)",
//       link: "/user/transaction/team_royalty_transaction",
//     },
//     {
//       title: "CTO Income",
//       sub: "Company turnover bonus",
//       val: fmtUsd(singleuser?.cto_income),
//       status: "Bonus",
//       icon: Crown,
//       accent: "var(--nw-accent-tertiary)",
//       link: "/user/transaction/cto_transaction",
//     },
//     {
//       title: "Salary Income",
//       sub: "Monthly fixed reward",
//       val: fmtUsd(singleuser?.salary),
//       status: "Monthly",
//       icon: DollarSign,
//       accent: "var(--nw-accent-secondary)",
//       link: "/user/salary/transaction",
//     },
//     {
//       title: "Activity Reward",
//       sub: "Milestone rewards",
//       val: fmtUsd(singleuser?.reward),
//       status: "Reward",
//       icon: Gift,
//       accent: "var(--nw-accent-secondary)",
//       link: "/user/transaction/reward_transaction",
//     },
//   ];

//   /* Financial & System Overview Strip */
//   const systemStrip = [
//     { label: "Total Business", val: fmtUsd(combinedBusiness), link: "/user/income", icon: CreditCard, accent: "var(--nw-accent-primary)" },
//     { label: "Total Deposit", val: fmtUsd(totalDeposits), link: "/user/deposit-history", icon: Download, accent: "var(--nw-accent-primary)" },
//     { label: "Total Withdrawal", val: fmtUsd(totalWithdrawals), link: "/user/withdrawal", icon: Zap, accent: "var(--nw-accent-tertiary)" },
//     { label: "Retopup", val: fmtUsd(retopupValue), link: "/user/retopup", icon: Gift, accent: "var(--nw-accent-secondary)" },
//     { label: "Total Team", val: totalTeamCount.toLocaleString(), link: "/user/referral-tree", icon: Users, accent: "var(--nw-accent-secondary)" },
//     { label: "Active Members", val: totalActiveMembers.toLocaleString(), link: "/user/referral-tree", icon: ShieldCheck, accent: "var(--nw-accent-primary)" },
//     { label: "Inactive Members", val: totalDirectInactiveMembers.toLocaleString(), link: "/user/direct-members", icon: Activity, accent: "var(--nw-accent-tertiary)" },
//     { label: "TTO Income", val: fmtUsd(ttoValue), link: "/user/transaction/team_royalty_transaction", icon: Crown, accent: "var(--nw-accent-tertiary)" },
//     { label: "CTO Income", val: fmtUsd(singleuser?.cto_income), link: "/user/transaction/cto_transaction", icon: Award, accent: "var(--nw-accent-secondary)" },
//   ];

//   return (
//     <div className="min-h-screen relative bg-transparent overflow-x-hidden font-sans">
//       <div className="relative z-10 max-w-[1600px] mx-auto p-4 md:p-6 space-y-5">
//         {/* ── 1. WELCOME HERO BANNER ── */}
//         <div
//           className="nw-glow-border rounded-3xl px-5 py-4 sm:px-7 sm:py-5 relative overflow-hidden"
//           style={{
//             background:
//               "linear-gradient(125deg, rgba(15,21,38,0.96) 0%, rgba(9,13,26,0.98) 48%, rgba(99,102,241,0.28) 100%)",
//           }}
//         >
//           <div className="absolute inset-0 nw-cyber-grid opacity-30 pointer-events-none" />
//           <div
//             className="absolute -top-24 left-1/3 w-80 h-80 rounded-full blur-[110px] opacity-25 pointer-events-none"
//             style={{ background: "var(--nw-accent-primary)" }}
//           />
//           <div
//             className="absolute -bottom-24 right-1/4 w-96 h-96 rounded-full blur-[120px] opacity-25 pointer-events-none"
//             style={{ background: "var(--nw-accent-secondary)" }}
//           />
//           <svg
//             viewBox="0 0 1200 220"
//             className="absolute inset-x-0 bottom-0 w-full h-36 opacity-35 pointer-events-none"
//             preserveAspectRatio="none"
//           >
//             <defs>
//               <linearGradient id="nwBannerWave" x1="0%" y1="0%" x2="100%" y2="0%">
//                 <stop offset="0%" stopColor="#22d3ee" stopOpacity="0" />
//                 <stop offset="35%" stopColor="#22d3ee" stopOpacity="0.45" />
//                 <stop offset="68%" stopColor="#6366f1" stopOpacity="0.55" />
//                 <stop offset="100%" stopColor="#f59e0b" stopOpacity="0.2" />
//               </linearGradient>
//             </defs>
//             <path
//               d="M0,160 C240,90 420,210 680,120 C900,45 1040,145 1200,80 L1200,220 L0,220 Z"
//               fill="url(#nwBannerWave)"
//             />
//           </svg>

//           <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center relative z-10">
//             {/* Left Greeting */}
//             <div className="lg:col-span-5 space-y-2">
//               <div
//                 className="inline-flex items-center gap-2 px-3 py-1 rounded-full border text-[10px] font-mono font-bold uppercase tracking-widest"
//                 style={{
//                   backgroundColor: "rgba(var(--nw-accent-primary-rgb), 0.1)",
//                   borderColor: "rgba(var(--nw-accent-primary-rgb), 0.3)",
//                   color: "var(--nw-accent-primary)",
//                 }}
//               >
//                 <span
//                   className="w-1.5 h-1.5 rounded-full animate-pulse"
//                   style={{ backgroundColor: "var(--nw-accent-primary)" }}
//                 />
//                 LIVE NODE TERMINAL
//               </div>

//               <div>
//                 <p className="text-xs sm:text-sm font-mono" style={{ color: "var(--nw-text-secondary)" }}>
//                   Welcome back,
//                 </p>
//                 <h1
//                   className="text-3xl sm:text-4xl lg:text-[2.7rem] font-extrabold tracking-tight flex items-center gap-2.5 flex-wrap leading-tight"
//                   style={{ fontFamily: "var(--font-display)", color: "var(--nw-text-primary)" }}
//                 >
//                   <span className="nw-text-gradient">{singleuser?.fullname || "Valued Trader"}</span>
//                   <Sparkles className="w-6 h-6" style={{ color: "var(--nw-accent-tertiary)" }} />
//                 </h1>
//               </div>

//               <p className="text-xs sm:text-sm max-w-md leading-relaxed" style={{ color: "var(--nw-text-secondary)" }}>
//                 Keep growing! Track your live crypto yields, network velocity, and instant settlements in real time.
//               </p>
//             </div>

//             {/* Center: Orbital Pulse + Waveform */}
//             <div className="lg:col-span-3 flex items-center justify-center gap-4">
//               <div className="relative w-24 h-24 flex items-center justify-center shrink-0">
//                 <span className="absolute inset-0 rounded-full border border-cyan-400/25 animate-ping" style={{ animationDuration: "3s" }} />
//                 <span className="absolute inset-2 rounded-full border border-indigo-400/35 animate-spin" style={{ animationDuration: "8s" }} />
//                 <span className="absolute inset-4 rounded-full border border-dashed border-amber-400/40 animate-spin" style={{ animationDuration: "12s", animationDirection: "reverse" }} />
//                 <div className="w-10 h-10 rounded-xl bg-cyan-500/15 border border-cyan-400/40 flex flex-col items-center justify-center shadow-[0_0_20px_rgba(34,211,238,0.25)]">
//                   <Activity className="w-4 h-4 text-cyan-300 animate-pulse" />
//                   <span className="text-[7px] font-mono font-bold text-cyan-200 mt-0.5">SYNC</span>
//                 </div>
//               </div>

//               <div className="flex items-end gap-1 h-16 px-1">
//                 {[35, 70, 50, 95, 60, 85, 45].map((h, i) => (
//                   <span
//                     key={i}
//                     className="w-1.5 rounded-full animate-pulse"
//                     style={{
//                       height: `${h}%`,
//                       background:
//                         i % 3 === 0
//                           ? "linear-gradient(180deg, #22d3ee, rgba(34,211,238,0.15))"
//                           : i % 3 === 1
//                           ? "linear-gradient(180deg, #818cf8, rgba(129,140,248,0.15))"
//                           : "linear-gradient(180deg, #f59e0b, rgba(245,158,11,0.15))",
//                       animationDelay: `${i * 150}ms`,
//                       animationDuration: "1.8s",
//                     }}
//                   />
//                 ))}
//               </div>
//             </div>

//             {/* Right Character Visual + Floating Crypto Badges */}
//             <div className="lg:col-span-4 flex items-center justify-center lg:justify-end relative">
//               <div
//                 className="absolute w-52 h-52 rounded-full blur-2xl opacity-35 pointer-events-none"
//                 style={{
//                   background: "linear-gradient(135deg, var(--nw-accent-primary), var(--nw-accent-secondary))",
//                 }}
//               />
//               <div className="relative flex items-center justify-center">
//                 <span
//                   className="hidden sm:inline-flex absolute -top-1 -left-3 px-2 py-0.5 rounded-lg text-[10px] font-mono font-bold border backdrop-blur-md animate-bounce z-20"
//                   style={{
//                     animationDuration: "3.2s",
//                     backgroundColor: "rgba(5,7,14,0.85)",
//                     borderColor: "rgba(var(--nw-accent-primary-rgb), 0.45)",
//                     color: "var(--nw-accent-primary)",
//                   }}
//                 >
//                   BTC
//                 </span>
//                 <span
//                   className="hidden sm:inline-flex absolute bottom-1 -left-5 px-2 py-0.5 rounded-lg text-[10px] font-mono font-bold border backdrop-blur-md animate-bounce z-20"
//                   style={{
//                     animationDuration: "4s",
//                     backgroundColor: "rgba(5,7,14,0.85)",
//                     borderColor: "rgba(var(--nw-accent-secondary-rgb), 0.45)",
//                     color: "var(--nw-accent-secondary)",
//                   }}
//                 >
//                   USDT
//                 </span>
//                 <img
//                   src="/logincarton.png"
//                   alt="Trader Avatar"
//                   className="relative z-10 h-44 sm:h-48 lg:h-52 w-auto object-contain drop-shadow-2xl scale-110"
//                 />
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* ── 1.5 SPLIT ROW: INVITE & EARN (8) + RETOPUP (4) ── */}
//         <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
//           <div className="lg:col-span-8 nw-glass-card rounded-3xl p-5 flex flex-col justify-center">
//             <ReferralCard user={singleuser} />
//           </div>

//           <div className="lg:col-span-4 flex">
//             <Link
//               to="/user/retopup"
//               className="w-full group nw-glass-card nw-beam-card rounded-3xl p-5 flex flex-col justify-between gap-3 hover:border-amber-400/50 transition-all relative overflow-hidden"
//             >
//               <div className="flex items-center justify-between relative z-10">
//                 <div className="w-11 h-11 rounded-2xl flex items-center justify-center border border-amber-400/35 bg-amber-500/15 text-amber-300">
//                   <Zap className="w-5 h-5 animate-pulse" />
//                 </div>
//                 <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[10px] font-mono font-bold uppercase bg-amber-500/10 text-amber-300 border border-amber-400/25">
//                   <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-ping" />
//                   Re-invest
//                 </span>
//               </div>

//               <div className="space-y-2 relative z-10">
//                 <div className="flex items-end gap-1.5 h-8 opacity-75 group-hover:opacity-100 transition-opacity">
//                   {[55, 45, 88, 60, 95, 50, 80, 65, 90].map((h, i) => (
//                     <span
//                       key={i}
//                       className="flex-1 rounded-full animate-pulse"
//                       style={{
//                         height: `${h}%`,
//                         background: "linear-gradient(180deg, #f59e0b, rgba(245,158,11,0.15))",
//                         animationDelay: `${i * 130}ms`,
//                       }}
//                     />
//                   ))}
//                 </div>
//                 <MiniSparkline color="#f59e0b" points="0,28 24,22 48,18 72,20 96,10 130,4" />
//               </div>

//               <div className="relative z-10">
//                 <p className="text-xs font-mono font-semibold text-slate-400">Retopup</p>
//                 <div className="flex items-baseline justify-between gap-2 mt-1">
//                   <p className="text-2xl sm:text-3xl font-black font-mono text-slate-100">
//                     {fmtUsd(retopupValue)}
//                   </p>
//                   <ArrowUpRight className="w-4 h-4 text-amber-300 opacity-70 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
//                 </div>
//               </div>
//             </Link>
//           </div>
//         </div>

//         {/* ── 2. 4 KPI CARDS ── */}
//         <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
//           {topKpis.map((kpi) => {
//             const Icon = kpi.icon;
//             return (
//               <Link
//                 key={kpi.label}
//                 to={kpi.link}
//                 className="group nw-glass-card nw-beam-card rounded-2xl p-4 sm:p-5 flex flex-col justify-between gap-3"
//               >
//                 <div className="flex items-center justify-between gap-2">
//                   <div
//                     className="w-11 h-11 rounded-2xl flex items-center justify-center shrink-0 border"
//                     style={{
//                       backgroundColor: `${kpi.color}18`,
//                       borderColor: `${kpi.color}45`,
//                       color: kpi.color,
//                     }}
//                   >
//                     <Icon className="w-5 h-5" />
//                   </div>
//                   <span className="text-[11px] font-mono font-bold text-right" style={{ color: kpi.color }}>
//                     {kpi.delta}
//                   </span>
//                 </div>
//                 <div>
//                   <p className="text-xs sm:text-sm font-medium leading-snug" style={{ color: "var(--nw-text-secondary)" }}>
//                     {kpi.label}
//                   </p>
//                   <p className="text-xl sm:text-2xl font-black font-mono mt-0.5" style={{ color: "var(--nw-text-primary)" }}>
//                     {kpi.value}
//                   </p>
//                 </div>
//                 <MiniSparkline color={kpi.color} points={kpi.points} />
//               </Link>
//             );
//           })}
//         </div>

//         {/* ── 3. INCOME STREAMS + NON-WORKING CAP ── */}
//         <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
//           <div className="lg:col-span-6 nw-glass-card rounded-3xl p-5 flex flex-col justify-between gap-3">
//             <div className="flex items-center justify-between">
//               <div>
//                 <h3 className="text-sm sm:text-base font-extrabold" style={{ color: "var(--nw-text-primary)" }}>
//                   Income Streams
//                 </h3>
//                 <p className="text-[11px] font-mono" style={{ color: "var(--nw-text-muted)" }}>
//                   All active earning channels
//                 </p>
//               </div>
//               <Link
//                 to="/user/income"
//                 className="text-xs font-mono font-bold inline-flex items-center gap-1 hover:underline"
//                 style={{ color: "var(--nw-accent-primary)" }}
//               >
//                 View All <ArrowUpRight className="w-3.5 h-3.5" />
//               </Link>
//             </div>

//             <div className="space-y-2">
//               {ledgerRows.map((row) => {
//                 const Icon = row.icon;
//                 return (
//                   <div
//                     key={row.title}
//                     onClick={() => navigate(row.link)}
//                     className="flex items-center justify-between px-3 py-2.5 rounded-xl border border-white/5 bg-black/25 hover:bg-white/[0.04] transition-colors cursor-pointer"
//                   >
//                     <div className="flex items-center gap-3 min-w-0">
//                       <div
//                         className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0 border"
//                         style={{
//                           borderColor: "var(--nw-border)",
//                           color: row.accent,
//                           backgroundColor: "rgba(255,255,255,0.03)",
//                         }}
//                       >
//                         <Icon className="w-4 h-4" />
//                       </div>
//                       <div className="min-w-0">
//                         <p className="text-xs sm:text-sm font-bold" style={{ color: "var(--nw-text-primary)" }}>
//                           {row.title}
//                         </p>
//                         <p className="text-[10px] font-mono" style={{ color: "var(--nw-text-muted)" }}>
//                           {row.sub}
//                         </p>
//                       </div>
//                     </div>

//                     <div className="flex items-center gap-2 shrink-0">
//                       <span className="text-sm font-black font-mono" style={{ color: "var(--nw-text-primary)" }}>
//                         {row.val}
//                       </span>
//                       <span
//                         className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full"
//                         style={{
//                           backgroundColor: "rgba(var(--nw-accent-primary-rgb), 0.14)",
//                           color: "var(--nw-accent-primary)",
//                         }}
//                       >
//                         {row.status}
//                       </span>
//                     </div>
//                   </div>
//                 );
//               })}
//             </div>
//           </div>

//           <div className="lg:col-span-6 nw-glass-card rounded-3xl p-5">
//             <PerformanceDonut
//               percentage={limitPercentage}
//               limitRemaining={limitRemaining}
//               totalLimit={totalLimit}
//               totalEarned={capUsed}
//               items={[
//                 { label: "Plan (limit base)", value: `$${activePlan.toLocaleString()}`, color: "var(--nw-accent-primary)" },
//                 { label: "ROI Credited", value: `$${tradeIncome.toFixed(AMOUNT_DECIMALS)}`, color: "var(--nw-accent-secondary)" },
//                 { label: "Cap Left", value: `$${limitRemaining.toFixed(AMOUNT_DECIMALS)}`, color: "var(--nw-accent-tertiary)" },
//               ]}
//             />
//           </div>
//         </div>

//         {/* ── 3.5 WORKING CAP PROGRESS ── */}
//         <div className="nw-glass-card rounded-3xl p-5">
//           <WorkingLimitBar
//             percentage={workingPercentage}
//             totalLimit={totalWorkingLimit}
//             used={workingUsed}
//             remaining={workingLimitLeft}
//           />
//         </div>

//         {/* ── 4. FINANCIAL & SYSTEM STRIP ── */}
//         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
//           {systemStrip.map((item, idx) => {
//             const Icon = item.icon;
//             const heights = [38, 64, 48, 86, 58];
//             return (
//               <Link
//                 key={item.label}
//                 to={item.link}
//                 className="group nw-glass-card nw-beam-card rounded-2xl p-4 flex items-center justify-between gap-3 hover:border-[var(--nw-accent-primary)] transition-all relative overflow-hidden"
//               >
//                 <div className="flex items-center gap-3 flex-1 relative z-10">
//                   <div
//                     className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0 border border-white/10 bg-white/[0.04]"
//                     style={{ color: item.accent }}
//                   >
//                     <Icon className="w-5 h-5" />
//                   </div>
//                   <div className="min-w-0">
//                     <p className="text-xs font-mono font-semibold leading-snug" style={{ color: "var(--nw-text-muted)" }}>
//                       {item.label}
//                     </p>
//                     <p
//                       className="text-lg font-black font-mono mt-0.5 whitespace-nowrap"
//                       style={{ color: "var(--nw-text-primary)" }}
//                     >
//                       {item.val}
//                     </p>
//                   </div>
//                 </div>

//                 <div className="flex flex-col items-end justify-between self-stretch gap-2 shrink-0 relative z-10">
//                   <ArrowUpRight className="w-4 h-4 opacity-50 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" style={{ color: item.accent }} />
//                   <div className="hidden 2xl:flex items-end gap-1 h-5 opacity-45 group-hover:opacity-90 transition-opacity">
//                     {heights.map((h, bIdx) => (
//                       <span
//                         key={bIdx}
//                         className="w-1 rounded-full animate-pulse"
//                         style={{
//                           height: `${Math.max(30, (h + idx * 13) % 100)}%`,
//                           backgroundColor: item.accent,
//                           animationDelay: `${bIdx * 140}ms`,
//                         }}
//                       />
//                     ))}
//                   </div>
//                 </div>
//               </Link>
//             );
//           })}
//         </div>

//         {/* ── 5. LIVE MARKET CHART ── */}
//         <div className="nw-glow-border rounded-3xl p-5 nw-glass flex flex-col justify-between gap-3 w-full">
//           <div className="flex items-center justify-between gap-3">
//             <div className="flex items-center gap-2.5">
//               <div
//                 className="w-9 h-9 rounded-xl flex items-center justify-center border"
//                 style={{
//                   backgroundColor: "rgba(var(--nw-accent-primary-rgb), 0.12)",
//                   borderColor: "rgba(var(--nw-accent-primary-rgb), 0.3)",
//                   color: "var(--nw-accent-primary)",
//                 }}
//               >
//                 <Activity className="w-4 h-4" />
//               </div>
//               <div>
//                 <h3 className="text-sm sm:text-base font-extrabold" style={{ color: "var(--nw-text-primary)" }}>
//                   Live Market Chart
//                 </h3>
//                 <p className="text-[11px] font-mono" style={{ color: "var(--nw-text-muted)" }}>
//                   Real-time BTC / USDT market feed
//                 </p>
//               </div>
//             </div>
//             <span
//               className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-mono font-bold uppercase border"
//               style={{
//                 backgroundColor: "rgba(var(--nw-accent-primary-rgb), 0.12)",
//                 borderColor: "rgba(var(--nw-accent-primary-rgb), 0.3)",
//                 color: "var(--nw-accent-primary)",
//               }}
//             >
//               <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-ping" />
//               LIVE FEED
//             </span>
//           </div>
//           <CryptoAdvancedChart symbol="BINANCE:BTCUSDT" height={420} />
//         </div>

//         {/* ── 6. TRANSACTIONS LEDGER ── */}
//         <div className="w-full">
//           <UserTransactions />
//         </div>
//       </div>
//       <Loader isLoading={loading} />
//     </div>
//   );
// }






// import React, { useEffect, useMemo } from "react";
// import { useSelector, useDispatch } from "react-redux";
// import { Link, useNavigate } from "react-router-dom";
// import { getMyProfile, selectMyProfile } from "../../../../redux/userSlice";
// import { getTreeData } from "../../../../redux/referralSlice";
// import { getAllDepositeByid } from "../../../../redux/depositeSlice";
// import { getAllWithdrawalByid } from "../../../../redux/withdrawalSlice";
// import ReferralCard from "./components/ReferralCard";
// import { CryptoAdvancedChart } from "../../../../public/components/TradingViewWidgets";
// import UserTransactions from "./components/UserTransactions";
// import Loader from "../../../../components/common/Loader";
// import {
//   calculateTotalEarnings,
//   countTotalTeamWithActiveInactive,
// } from "../../../../utils/dashboardUtils";
// import {
//   Wallet,
//   TrendingUp,
//   Crown,
//   Gift,
//   Zap,
//   Download,
//   Users,
//   ArrowUpRight,
//   Award,
//   Sparkles,
//   ShieldCheck,
//   DollarSign,
//   CreditCard,
//   Activity,
//   Gauge,
//   Ban,
//   AlertTriangle,
// } from "lucide-react";

// // ROI / cap amounts DB me 3 decimal tak save hote hain (0.258), isliye 3 tak dikhao
// const AMOUNT_DECIMALS = 3;

// // Sab income rows ek hi format me: kam se kam 2, zyada se zyada 3 decimal ($0.00, $9.568, $12.50)
// const fmtUsd = (n) =>
//   `$${(Number(n) || 0).toLocaleString("en-US", {
//     minimumFractionDigits: 2,
//     maximumFractionDigits: AMOUNT_DECIMALS,
//   })}`;

// // Income page jaisa hi team business: active members ke active_plan + investment_plan
// function calcTeamBusiness(treeData) {
//   const num = (v) => (Number.isFinite(Number(v)) ? Number(v) : 0);
//   const queue = Array.isArray(treeData) ? [...treeData] : treeData ? [treeData] : [];
//   let total = 0;
//   while (queue.length > 0) {
//     const node = queue.shift();
//     if (!node) continue;
//     if (node.is_active === "active") {
//       total += num(node.active_plan) + num(node.investment_plan);
//     }
//     if (node.referrals && node.referrals.length > 0) {
//       queue.push(...node.referrals);
//     }
//   }
//   return total;
// }

// /* ── Mini Glowing Sparkline SVG for Top 4 KPI Cards ── */
// function MiniSparkline({ color, points = "0,28 22,22 44,26 66,14 88,18 110,8 130,12" }) {
//   const safeId = color.replace(/[^a-zA-Z0-9]/g, "");
//   return (
//     <svg viewBox="0 0 130 34" className="w-full h-9 overflow-visible" preserveAspectRatio="none">
//       <defs>
//         <linearGradient id={`spark-${safeId}`} x1="0" y1="0" x2="0" y2="1">
//           <stop offset="0%" stopColor={color} stopOpacity="0.35" />
//           <stop offset="100%" stopColor={color} stopOpacity="0" />
//         </linearGradient>
//       </defs>
//       <polyline
//         fill="none"
//         stroke={color}
//         strokeWidth="2.2"
//         strokeLinecap="round"
//         strokeLinejoin="round"
//         points={points}
//       />
//       <polygon fill={`url(#spark-${safeId})`} points={`0,34 ${points} 130,34`} />
//     </svg>
//   );
// }

// /* ── Non-Working (ROI) Cap Donut Ring ── */
// function PerformanceDonut({ percentage, limitRemaining, items, totalLimit = 0, totalEarned = 0 }) {
//   const radius = 54;
//   const circumference = 2 * Math.PI * radius;
//   const offset = circumference - (Math.min(100, Math.max(0, percentage)) / 100) * circumference;
//   const max2x = totalLimit;

//   return (
//     <div className="flex flex-col justify-between h-full gap-4 relative overflow-hidden">
//       <div
//         className="pointer-events-none absolute -top-12 -right-12 w-36 h-36 rounded-full blur-3xl opacity-15"
//         style={{ background: "var(--nw-accent-primary)" }}
//       />

//       <div className="flex items-center justify-between relative z-10">
//         <div>
//           <h3 className="text-sm sm:text-base font-extrabold" style={{ color: "var(--nw-text-primary)" }}>
//             Non-Working Cap (2X)
//           </h3>
//           <p className="text-[11px] font-mono" style={{ color: "var(--nw-text-muted)" }}>
//             ROI earning limit
//           </p>
//         </div>
//         <span
//           className="inline-flex items-center gap-1.5 text-[10px] font-mono font-bold px-2.5 py-0.5 rounded-full border"
//           style={{
//             borderColor: "rgba(var(--nw-accent-primary-rgb), 0.3)",
//             color: "var(--nw-accent-primary)",
//             backgroundColor: "rgba(var(--nw-accent-primary-rgb), 0.08)",
//           }}
//         >
//           <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-ping" />
//           {percentage.toFixed(1)}%
//         </span>
//       </div>

//       {/* 2-Column Cap Summary Pods */}
//       <div className="grid grid-cols-2 gap-2.5 relative z-10">
//         <div className="rounded-xl p-2.5 bg-black/30 border border-white/10">
//           <p className="text-[9px] font-mono uppercase tracking-wider" style={{ color: "var(--nw-text-muted)" }}>
//             Cap Used
//           </p>
//           <p className="text-sm font-black font-mono mt-0.5" style={{ color: "var(--nw-accent-primary)" }}>
//             ${Number(totalEarned || 0).toFixed(AMOUNT_DECIMALS)}
//           </p>
//         </div>
//         <div className="rounded-xl p-2.5 bg-black/30 border border-white/10">
//           <p className="text-[9px] font-mono uppercase tracking-wider" style={{ color: "var(--nw-text-muted)" }}>
//             Max 2X Cap
//           </p>
//           <p className="text-sm font-black font-mono mt-0.5" style={{ color: "var(--nw-text-primary)" }}>
//             ${Number(max2x || 0).toLocaleString()}
//           </p>
//         </div>
//       </div>

//       <div className="flex flex-col 2xl:flex-row items-center gap-4 relative z-10 py-1">
//         <div className="relative w-28 h-28 2xl:w-32 2xl:h-32 shrink-0 flex items-center justify-center">
//           <div
//             className="absolute inset-2 rounded-full blur-xl opacity-20 animate-pulse"
//             style={{ background: "var(--nw-accent-primary)" }}
//           />
//           <svg className="w-full h-full -rotate-90 relative z-10" viewBox="0 0 128 128">
//             <defs>
//               <linearGradient id="nwDonutGrad" x1="0%" y1="0%" x2="100%" y2="100%">
//                 <stop offset="0%" stopColor="var(--nw-accent-primary)" />
//                 <stop offset="50%" stopColor="var(--nw-accent-secondary)" />
//                 <stop offset="100%" stopColor="var(--nw-accent-tertiary)" />
//               </linearGradient>
//             </defs>
//             <circle cx="64" cy="64" r={radius} fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="10" />
//             <circle
//               cx="64"
//               cy="64"
//               r={radius}
//               fill="none"
//               stroke="url(#nwDonutGrad)"
//               strokeWidth="10"
//               strokeLinecap="round"
//               strokeDasharray={circumference}
//               strokeDashoffset={offset}
//               className="transition-all duration-1000"
//             />
//           </svg>
//           <div className="absolute inset-0 flex flex-col items-center justify-center text-center z-10">
//             <span className="text-2xl font-black font-mono" style={{ color: "var(--nw-text-primary)" }}>
//               {percentage.toFixed(1)}%
//             </span>
//             <span className="text-[9px] font-mono uppercase tracking-wider" style={{ color: "var(--nw-text-muted)" }}>
//               Cap Used
//             </span>
//           </div>
//         </div>

//         <div className="w-full min-w-0 space-y-2">
//           {items.map((it) => (
//             <div key={it.label} className="flex items-center justify-between gap-2 text-xs px-3 py-1.5 rounded-lg bg-white/[0.02] border border-white/5">
//               <div className="flex items-center gap-2 min-w-0">
//                 <span className="w-2 h-2 rounded-full shrink-0" style={{ backgroundColor: it.color }} />
//                 <span className="font-medium" style={{ color: "var(--nw-text-secondary)" }}>
//                   {it.label}
//                 </span>
//               </div>
//               <span className="font-mono font-bold shrink-0" style={{ color: "var(--nw-text-primary)" }}>
//                 {it.value}
//               </span>
//             </div>
//           ))}
//         </div>
//       </div>

//       <div className="space-y-3 relative z-10">
//         <div className="space-y-1.5">
//           <div className="flex items-center justify-between text-[10px] font-mono">
//             <span style={{ color: "var(--nw-text-muted)" }}>2X Cap Progress</span>
//             <span style={{ color: "var(--nw-accent-primary)" }} className="font-bold">
//               {percentage.toFixed(1)}% / 100%
//             </span>
//           </div>
//           <div className="h-2.5 rounded-full bg-white/10 overflow-hidden relative">
//             <div
//               className="h-full rounded-full transition-all duration-700 animate-pulse"
//               style={{
//                 width: `${Math.max(4, Math.min(100, percentage))}%`,
//                 background:
//                   "linear-gradient(90deg, var(--nw-accent-primary), var(--nw-accent-secondary), var(--nw-accent-tertiary))",
//               }}
//             />
//           </div>
//         </div>

//         <div className="pt-3 border-t border-white/10 flex items-center justify-between text-xs font-mono">
//           <span style={{ color: "var(--nw-text-muted)" }}>Remaining Capacity</span>
//           <span className="font-bold" style={{ color: "var(--nw-accent-tertiary)" }}>
//             ${limitRemaining.toFixed(AMOUNT_DECIMALS)} USDT
//           </span>
//         </div>
//       </div>
//     </div>
//   );
// }

// /* ── Working Cap (10X) Progress Bar ── */
// function WorkingLimitBar({ percentage, totalLimit = 0, used = 0, remaining = 0 }) {
//   const pct = Math.min(100, Math.max(0, percentage));
//   return (
//     <div className="flex flex-col gap-4 relative overflow-hidden">
//       <div className="flex flex-wrap items-center justify-between gap-2">
//         <div>
//           <h3 className="text-sm sm:text-base font-extrabold" style={{ color: "var(--nw-text-primary)" }}>
//             Working Cap (10X)
//           </h3>
//           <p className="text-[11px] font-mono" style={{ color: "var(--nw-text-muted)" }}>
//             Direct, level, TTO, CTO &amp; salary earning limit
//           </p>
//         </div>
//         <span
//           className="inline-flex items-center gap-1.5 text-[10px] font-mono font-bold px-2.5 py-0.5 rounded-full border"
//           style={{
//             borderColor: "rgba(var(--nw-accent-secondary-rgb), 0.3)",
//             color: "var(--nw-accent-secondary)",
//             backgroundColor: "rgba(var(--nw-accent-secondary-rgb), 0.08)",
//           }}
//         >
//           {pct.toFixed(1)}% used
//         </span>
//       </div>

//       <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
//         <div className="rounded-xl p-2.5 bg-black/30 border border-white/10">
//           <p className="text-[9px] font-mono uppercase tracking-wider" style={{ color: "var(--nw-text-muted)" }}>
//             Cap Used
//           </p>
//           <p className="text-sm font-black font-mono mt-0.5" style={{ color: "var(--nw-accent-secondary)" }}>
//             {fmtUsd(used)}
//           </p>
//         </div>
//         <div className="rounded-xl p-2.5 bg-black/30 border border-white/10">
//           <p className="text-[9px] font-mono uppercase tracking-wider" style={{ color: "var(--nw-text-muted)" }}>
//             Max 10X Cap
//           </p>
//           <p className="text-sm font-black font-mono mt-0.5" style={{ color: "var(--nw-text-primary)" }}>
//             {fmtUsd(totalLimit)}
//           </p>
//         </div>
//         <div className="rounded-xl p-2.5 bg-black/30 border border-white/10">
//           <p className="text-[9px] font-mono uppercase tracking-wider" style={{ color: "var(--nw-text-muted)" }}>
//             Remaining
//           </p>
//           <p className="text-sm font-black font-mono mt-0.5" style={{ color: "var(--nw-accent-tertiary)" }}>
//             {fmtUsd(remaining)}
//           </p>
//         </div>
//       </div>

//       <div className="space-y-1.5">
//         <div className="flex items-center justify-between text-[10px] font-mono">
//           <span style={{ color: "var(--nw-text-muted)" }}>10X Cap Progress</span>
//           <span style={{ color: "var(--nw-accent-secondary)" }} className="font-bold">
//             {pct.toFixed(1)}% / 100%
//           </span>
//         </div>
//         <div className="h-2.5 rounded-full bg-white/10 overflow-hidden relative">
//           <div
//             className="h-full rounded-full transition-all duration-700"
//             style={{
//               width: `${pct > 0 ? Math.max(2, pct) : 0}%`,
//               background:
//                 "linear-gradient(90deg, var(--nw-accent-secondary), var(--nw-accent-tertiary), var(--nw-accent-primary))",
//             }}
//           />
//         </div>
//       </div>
//     </div>
//   );
// }

// export default function Dashboard() {
//   const dispatch = useDispatch();
//   const navigate = useNavigate();

//   const { singleDeposite, loading } = useSelector((state) => state.alldeposite);
//   const { singleWithdrawal } = useSelector((state) => state.allwithdrawal);
//   const { treeData } = useSelector((state) => state.referralTree);
//   const singleuser = useSelector(selectMyProfile);

//   const totalEarning = Number(calculateTotalEarnings(singleuser)) || 0;
//   const activePlan = Number(singleuser?.limit_plan || 0);
//   const totalLimit = activePlan * 2; // non-working (ROI) cap = 2x
//   const tradeIncome = Number(singleuser?.non_working || 0); // ROI jo ab tak mila

//   // ROI cap me se kitna bacha hai:
//   // sirf ROI income minus hoti hai (direct/level/salary/cto/tto working_limit se kat'ti hain).
//   // Backend bacha hua cap seedha user_plans.non_working_limit me rakhta hai, wahi use karo.
//   const hasNonWorkingLimit =
//     singleuser?.non_working_limit !== undefined && singleuser?.non_working_limit !== null;
//   const limitRemaining = Math.max(
//     0,
//     hasNonWorkingLimit
//       ? Number(singleuser.non_working_limit) || 0
//       : totalLimit - tradeIncome
//   );

//   // Cap kitna use hua (total cap - bacha hua). Donut, % aur remaining sab isi se match karte hain.
//   const capUsed = Math.max(0, totalLimit - limitRemaining);
//   const limitPercentage =
//     totalLimit > 0 ? Math.min(100, Math.max(0, (capUsed / totalLimit) * 100)) : 0;

//   // Working cap (direct/level/TTO/CTO/salary 10x) me se bacha hua, backend user_plans.working_limit me rakhta hai
//   const workingLimitLeft = Math.max(0, Number(singleuser?.working_limit) || 0);
//   const totalWorkingLimit = activePlan * 10; // working cap = 10x
//   const workingUsed = Math.max(0, totalWorkingLimit - workingLimitLeft);
//   const workingPercentage =
//     totalWorkingLimit > 0 ? Math.min(100, (workingUsed / totalWorkingLimit) * 100) : 0;

//   const totalDirectInactiveMembers =
//     treeData?.filter((u) => u?.is_active === "inactive").length || 0;

//   let totalTeamCount = 0;
//   let totalActiveMembers = 0;
//   treeData?.forEach((u) => {
//     const { totalTeam, activeCount } = countTotalTeamWithActiveInactive(u);
//     totalTeamCount += totalTeam;
//     totalActiveMembers += activeCount;
//   });

//   const totalDeposits =
//     singleDeposite?.reduce((total, deposit) => total + (Number(deposit.amount) || 0), 0) || 0;
//   const totalWithdrawals =
//     singleWithdrawal?.reduce(
//       (total, withdrawal) =>
//         total + (Number(withdrawal.amount) || 0) + (Number(withdrawal.deduction) || 0),
//       0
//     ) || 0;

//   useEffect(() => {
//     dispatch(getMyProfile());
//   }, [dispatch]);

//   useEffect(() => {
//     if (singleuser?.id) {
//       dispatch(getAllDepositeByid(singleuser.id));
//       dispatch(getAllWithdrawalByid(singleuser.id));
//       dispatch(getTreeData(singleuser.refferal_code));
//     }
//   }, [singleuser?.id, dispatch]);

//   // Team business = Income page wala same calculation
//   const combinedBusiness = useMemo(() => calcTeamBusiness(treeData), [treeData]);

//   const ttoValue = singleuser?.tto_income ?? singleuser?.royalty_income;
//   const retopupValue = singleuser?.retopup ?? singleuser?.retopup_amount;

//   /* Top 4 KPI Cards */
//   const topKpis = [
//     {
//       label: "Subscription Plan",
//       value: `$${activePlan.toLocaleString("en-US")}`,
//       delta: "Active Tier",
//       icon: Wallet,
//       color: "#22d3ee",
//       link: "/user/subscription",
//       points: "0,26 24,20 48,22 72,12 96,15 130,6",
//     },
//     {
//       label: "Total Income",
//       value: fmtUsd(totalEarning),
//       delta: "Cumulative",
//       icon: TrendingUp,
//       color: "#6366f1",
//       link: "/user/income",
//       points: "0,28 24,25 48,18 72,20 96,10 130,5",
//     },
//     {
//       label: "Non-Working Cap Left",
//       value: fmtUsd(limitRemaining),
//       delta: "2X ROI cap",
//       icon: Gauge,
//       color: "#f59e0b",
//       link: "/user/subscription",
//       points: "0,10 24,14 48,12 72,20 96,22 130,28",
//     },
//     {
//       label: "Working Cap Left",
//       value: fmtUsd(workingLimitLeft),
//       delta: "10X earning cap",
//       icon: Gauge,
//       color: "#38bdf8",
//       link: "/user/subscription",
//       points: "0,8 24,12 48,10 72,18 96,22 130,27",
//     },
//   ];

//   /* Income Streams */
//   const ledgerRows = [
//     {
//       title: "Direct Income",
//       sub: "From referral network",
//       val: fmtUsd(singleuser?.direct_income),
//       status: "Active",
//       icon: Users,
//       accent: "var(--nw-accent-primary)",
//       link: "/user/transaction/direct_transaction",
//     },
//     {
//       title: "Level Income",
//       sub: "Multi-tier level bonus",
//       val: fmtUsd(singleuser?.level_month),
//       status: "Synced",
//       icon: Award,
//       accent: "var(--nw-accent-secondary)",
//       link: "/user/transaction/invest_level_transaction/invest",
//     },
//     {
//       title: "ROI Income",
//       sub: "Daily automated yield",
//       val: fmtUsd(tradeIncome),
//       status: "Daily",
//       icon: TrendingUp,
//       accent: "var(--nw-accent-tertiary)",
//       link: "/user/transaction/roi_transaction/invest",
//     },
//     {
//       title: "TTO Income",
//       sub: "Team turnover bonus",
//       val: fmtUsd(ttoValue),
//       status: "Monthly",
//       icon: Crown,
//       accent: "var(--nw-accent-primary)",
//       link: "/user/transaction/team_royalty_transaction",
//     },
//     {
//       title: "CTO Income",
//       sub: "Company turnover bonus",
//       val: fmtUsd(singleuser?.cto_income),
//       status: "Bonus",
//       icon: Crown,
//       accent: "var(--nw-accent-tertiary)",
//       link: "/user/transaction/cto_transaction",
//     },
//     {
//       title: "Salary Income",
//       sub: "Monthly fixed reward",
//       val: fmtUsd(singleuser?.salary),
//       status: "Monthly",
//       icon: DollarSign,
//       accent: "var(--nw-accent-secondary)",
//       link: "/user/salary/transaction",
//     },
//     {
//       title: "Activity Reward",
//       sub: "Milestone rewards",
//       val: fmtUsd(singleuser?.reward),
//       status: "Reward",
//       icon: Gift,
//       accent: "var(--nw-accent-secondary)",
//       link: "/user/transaction/reward_transaction",
//     },
//   ];

//   /* Financial & System Overview Strip */
//   const systemStrip = [
//     { label: "Total Business", val: fmtUsd(combinedBusiness), link: "/user/income", icon: CreditCard, accent: "var(--nw-accent-primary)" },
//     { label: "Total Deposit", val: fmtUsd(totalDeposits), link: "/user/deposit-history", icon: Download, accent: "var(--nw-accent-primary)" },
//     { label: "Total Withdrawal", val: fmtUsd(totalWithdrawals), link: "/user/withdrawal", icon: Zap, accent: "var(--nw-accent-tertiary)" },
//     { label: "Retopup", val: fmtUsd(retopupValue), link: "/user/retopup", icon: Gift, accent: "var(--nw-accent-secondary)" },
//     { label: "Total Team", val: totalTeamCount.toLocaleString(), link: "/user/referral-tree", icon: Users, accent: "var(--nw-accent-secondary)" },
//     { label: "Active Members", val: totalActiveMembers.toLocaleString(), link: "/user/referral-tree", icon: ShieldCheck, accent: "var(--nw-accent-primary)" },
//     { label: "Inactive Members", val: totalDirectInactiveMembers.toLocaleString(), link: "/user/direct-members", icon: Activity, accent: "var(--nw-accent-tertiary)" },
//     { label: "TTO Income", val: fmtUsd(ttoValue), link: "/user/transaction/team_royalty_transaction", icon: Crown, accent: "var(--nw-accent-tertiary)" },
//     { label: "CTO Income", val: fmtUsd(singleuser?.cto_income), link: "/user/transaction/cto_transaction", icon: Award, accent: "var(--nw-accent-secondary)" },
//   ];

//   /* Lapsed Income (cap ki wajah se jo nahi mili) */
//   const lapsedCards = [
//     {
//       label: "Lapsed ROI",
//       sub: "2X cap ke upar ki ROI",
//       val: fmtUsd(singleuser?.lapsed_roi),
//       icon: Ban,
//       accent: "var(--nw-accent-tertiary)",
//     },
//     {
//       label: "Lapsed Working",
//       sub: "10X cap ke upar ki income",
//       val: fmtUsd(singleuser?.lapsed_working),
//       icon: AlertTriangle,
//       accent: "var(--nw-accent-secondary)",
//     },
//   ];

//   return (
//     <div className="min-h-screen relative bg-transparent overflow-x-hidden font-sans">
//       <div className="relative z-10 max-w-[1600px] mx-auto p-4 md:p-6 space-y-5">
//         {/* ── 1. WELCOME HERO BANNER ── */}
//         <div
//           className="nw-glow-border rounded-3xl px-5 py-4 sm:px-7 sm:py-5 relative overflow-hidden"
//           style={{
//             background:
//               "linear-gradient(125deg, rgba(15,21,38,0.96) 0%, rgba(9,13,26,0.98) 48%, rgba(99,102,241,0.28) 100%)",
//           }}
//         >
//           <div className="absolute inset-0 nw-cyber-grid opacity-30 pointer-events-none" />
//           <div
//             className="absolute -top-24 left-1/3 w-80 h-80 rounded-full blur-[110px] opacity-25 pointer-events-none"
//             style={{ background: "var(--nw-accent-primary)" }}
//           />
//           <div
//             className="absolute -bottom-24 right-1/4 w-96 h-96 rounded-full blur-[120px] opacity-25 pointer-events-none"
//             style={{ background: "var(--nw-accent-secondary)" }}
//           />
//           <svg
//             viewBox="0 0 1200 220"
//             className="absolute inset-x-0 bottom-0 w-full h-36 opacity-35 pointer-events-none"
//             preserveAspectRatio="none"
//           >
//             <defs>
//               <linearGradient id="nwBannerWave" x1="0%" y1="0%" x2="100%" y2="0%">
//                 <stop offset="0%" stopColor="#22d3ee" stopOpacity="0" />
//                 <stop offset="35%" stopColor="#22d3ee" stopOpacity="0.45" />
//                 <stop offset="68%" stopColor="#6366f1" stopOpacity="0.55" />
//                 <stop offset="100%" stopColor="#f59e0b" stopOpacity="0.2" />
//               </linearGradient>
//             </defs>
//             <path
//               d="M0,160 C240,90 420,210 680,120 C900,45 1040,145 1200,80 L1200,220 L0,220 Z"
//               fill="url(#nwBannerWave)"
//             />
//           </svg>

//           <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center relative z-10">
//             {/* Left Greeting */}
//             <div className="lg:col-span-5 space-y-2">
//               <div
//                 className="inline-flex items-center gap-2 px-3 py-1 rounded-full border text-[10px] font-mono font-bold uppercase tracking-widest"
//                 style={{
//                   backgroundColor: "rgba(var(--nw-accent-primary-rgb), 0.1)",
//                   borderColor: "rgba(var(--nw-accent-primary-rgb), 0.3)",
//                   color: "var(--nw-accent-primary)",
//                 }}
//               >
//                 <span
//                   className="w-1.5 h-1.5 rounded-full animate-pulse"
//                   style={{ backgroundColor: "var(--nw-accent-primary)" }}
//                 />
//                 LIVE NODE TERMINAL
//               </div>

//               <div>
//                 <p className="text-xs sm:text-sm font-mono" style={{ color: "var(--nw-text-secondary)" }}>
//                   Welcome back,
//                 </p>
//                 <h1
//                   className="text-3xl sm:text-4xl lg:text-[2.7rem] font-extrabold tracking-tight flex items-center gap-2.5 flex-wrap leading-tight"
//                   style={{ fontFamily: "var(--font-display)", color: "var(--nw-text-primary)" }}
//                 >
//                   <span className="nw-text-gradient">{singleuser?.fullname || "Valued Trader"}</span>
//                   <Sparkles className="w-6 h-6" style={{ color: "var(--nw-accent-tertiary)" }} />
//                 </h1>
//               </div>

//               <p className="text-xs sm:text-sm max-w-md leading-relaxed" style={{ color: "var(--nw-text-secondary)" }}>
//                 Keep growing! Track your live crypto yields, network velocity, and instant settlements in real time.
//               </p>
//             </div>

//             {/* Center: Orbital Pulse + Waveform */}
//             <div className="lg:col-span-3 flex items-center justify-center gap-4">
//               <div className="relative w-24 h-24 flex items-center justify-center shrink-0">
//                 <span className="absolute inset-0 rounded-full border border-cyan-400/25 animate-ping" style={{ animationDuration: "3s" }} />
//                 <span className="absolute inset-2 rounded-full border border-indigo-400/35 animate-spin" style={{ animationDuration: "8s" }} />
//                 <span className="absolute inset-4 rounded-full border border-dashed border-amber-400/40 animate-spin" style={{ animationDuration: "12s", animationDirection: "reverse" }} />
//                 <div className="w-10 h-10 rounded-xl bg-cyan-500/15 border border-cyan-400/40 flex flex-col items-center justify-center shadow-[0_0_20px_rgba(34,211,238,0.25)]">
//                   <Activity className="w-4 h-4 text-cyan-300 animate-pulse" />
//                   <span className="text-[7px] font-mono font-bold text-cyan-200 mt-0.5">SYNC</span>
//                 </div>
//               </div>

//               <div className="flex items-end gap-1 h-16 px-1">
//                 {[35, 70, 50, 95, 60, 85, 45].map((h, i) => (
//                   <span
//                     key={i}
//                     className="w-1.5 rounded-full animate-pulse"
//                     style={{
//                       height: `${h}%`,
//                       background:
//                         i % 3 === 0
//                           ? "linear-gradient(180deg, #22d3ee, rgba(34,211,238,0.15))"
//                           : i % 3 === 1
//                           ? "linear-gradient(180deg, #818cf8, rgba(129,140,248,0.15))"
//                           : "linear-gradient(180deg, #f59e0b, rgba(245,158,11,0.15))",
//                       animationDelay: `${i * 150}ms`,
//                       animationDuration: "1.8s",
//                     }}
//                   />
//                 ))}
//               </div>
//             </div>

//             {/* Right Character Visual + Floating Crypto Badges */}
//             <div className="lg:col-span-4 flex items-center justify-center lg:justify-end relative">
//               <div
//                 className="absolute w-52 h-52 rounded-full blur-2xl opacity-35 pointer-events-none"
//                 style={{
//                   background: "linear-gradient(135deg, var(--nw-accent-primary), var(--nw-accent-secondary))",
//                 }}
//               />
//               <div className="relative flex items-center justify-center">
//                 <span
//                   className="hidden sm:inline-flex absolute -top-1 -left-3 px-2 py-0.5 rounded-lg text-[10px] font-mono font-bold border backdrop-blur-md animate-bounce z-20"
//                   style={{
//                     animationDuration: "3.2s",
//                     backgroundColor: "rgba(5,7,14,0.85)",
//                     borderColor: "rgba(var(--nw-accent-primary-rgb), 0.45)",
//                     color: "var(--nw-accent-primary)",
//                   }}
//                 >
//                   BTC
//                 </span>
//                 <span
//                   className="hidden sm:inline-flex absolute bottom-1 -left-5 px-2 py-0.5 rounded-lg text-[10px] font-mono font-bold border backdrop-blur-md animate-bounce z-20"
//                   style={{
//                     animationDuration: "4s",
//                     backgroundColor: "rgba(5,7,14,0.85)",
//                     borderColor: "rgba(var(--nw-accent-secondary-rgb), 0.45)",
//                     color: "var(--nw-accent-secondary)",
//                   }}
//                 >
//                   USDT
//                 </span>
//                 <img
//                   src="/logincarton.png"
//                   alt="Trader Avatar"
//                   className="relative z-10 h-44 sm:h-48 lg:h-52 w-auto object-contain drop-shadow-2xl scale-110"
//                 />
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* ── 1.5 SPLIT ROW: INVITE & EARN (8) + RETOPUP (4) ── */}
//         <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
//           <div className="lg:col-span-8 nw-glass-card rounded-3xl p-5 flex flex-col justify-center">
//             <ReferralCard user={singleuser} />
//           </div>

//           <div className="lg:col-span-4 flex">
//             <Link
//               to="/user/retopup"
//               className="w-full group nw-glass-card nw-beam-card rounded-3xl p-5 flex flex-col justify-between gap-3 hover:border-amber-400/50 transition-all relative overflow-hidden"
//             >
//               <div className="flex items-center justify-between relative z-10">
//                 <div className="w-11 h-11 rounded-2xl flex items-center justify-center border border-amber-400/35 bg-amber-500/15 text-amber-300">
//                   <Zap className="w-5 h-5 animate-pulse" />
//                 </div>
//                 <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[10px] font-mono font-bold uppercase bg-amber-500/10 text-amber-300 border border-amber-400/25">
//                   <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-ping" />
//                   Re-invest
//                 </span>
//               </div>

//               <div className="space-y-2 relative z-10">
//                 <div className="flex items-end gap-1.5 h-8 opacity-75 group-hover:opacity-100 transition-opacity">
//                   {[55, 45, 88, 60, 95, 50, 80, 65, 90].map((h, i) => (
//                     <span
//                       key={i}
//                       className="flex-1 rounded-full animate-pulse"
//                       style={{
//                         height: `${h}%`,
//                         background: "linear-gradient(180deg, #f59e0b, rgba(245,158,11,0.15))",
//                         animationDelay: `${i * 130}ms`,
//                       }}
//                     />
//                   ))}
//                 </div>
//                 <MiniSparkline color="#f59e0b" points="0,28 24,22 48,18 72,20 96,10 130,4" />
//               </div>

//               <div className="relative z-10">
//                 <p className="text-xs font-mono font-semibold text-slate-400">Retopup</p>
//                 <div className="flex items-baseline justify-between gap-2 mt-1">
//                   <p className="text-2xl sm:text-3xl font-black font-mono text-slate-100">
//                     {fmtUsd(retopupValue)}
//                   </p>
//                   <ArrowUpRight className="w-4 h-4 text-amber-300 opacity-70 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
//                 </div>
//               </div>
//             </Link>
//           </div>
//         </div>

//         {/* ── 2. 4 KPI CARDS ── */}
//         <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
//           {topKpis.map((kpi) => {
//             const Icon = kpi.icon;
//             return (
//               <Link
//                 key={kpi.label}
//                 to={kpi.link}
//                 className="group nw-glass-card nw-beam-card rounded-2xl p-4 sm:p-5 flex flex-col justify-between gap-3"
//               >
//                 <div className="flex items-center justify-between gap-2">
//                   <div
//                     className="w-11 h-11 rounded-2xl flex items-center justify-center shrink-0 border"
//                     style={{
//                       backgroundColor: `${kpi.color}18`,
//                       borderColor: `${kpi.color}45`,
//                       color: kpi.color,
//                     }}
//                   >
//                     <Icon className="w-5 h-5" />
//                   </div>
//                   <span className="text-[11px] font-mono font-bold text-right" style={{ color: kpi.color }}>
//                     {kpi.delta}
//                   </span>
//                 </div>
//                 <div>
//                   <p className="text-xs sm:text-sm font-medium leading-snug" style={{ color: "var(--nw-text-secondary)" }}>
//                     {kpi.label}
//                   </p>
//                   <p className="text-xl sm:text-2xl font-black font-mono mt-0.5" style={{ color: "var(--nw-text-primary)" }}>
//                     {kpi.value}
//                   </p>
//                 </div>
//                 <MiniSparkline color={kpi.color} points={kpi.points} />
//               </Link>
//             );
//           })}
//         </div>

//         {/* ── 3. INCOME STREAMS + NON-WORKING CAP ── */}
//         <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
//           <div className="lg:col-span-6 nw-glass-card rounded-3xl p-5 flex flex-col justify-between gap-3">
//             <div className="flex items-center justify-between">
//               <div>
//                 <h3 className="text-sm sm:text-base font-extrabold" style={{ color: "var(--nw-text-primary)" }}>
//                   Income Streams
//                 </h3>
//                 <p className="text-[11px] font-mono" style={{ color: "var(--nw-text-muted)" }}>
//                   All active earning channels
//                 </p>
//               </div>
//               <Link
//                 to="/user/income"
//                 className="text-xs font-mono font-bold inline-flex items-center gap-1 hover:underline"
//                 style={{ color: "var(--nw-accent-primary)" }}
//               >
//                 View All <ArrowUpRight className="w-3.5 h-3.5" />
//               </Link>
//             </div>

//             <div className="space-y-2">
//               {ledgerRows.map((row) => {
//                 const Icon = row.icon;
//                 return (
//                   <div
//                     key={row.title}
//                     onClick={() => navigate(row.link)}
//                     className="flex items-center justify-between px-3 py-2.5 rounded-xl border border-white/5 bg-black/25 hover:bg-white/[0.04] transition-colors cursor-pointer"
//                   >
//                     <div className="flex items-center gap-3 min-w-0">
//                       <div
//                         className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0 border"
//                         style={{
//                           borderColor: "var(--nw-border)",
//                           color: row.accent,
//                           backgroundColor: "rgba(255,255,255,0.03)",
//                         }}
//                       >
//                         <Icon className="w-4 h-4" />
//                       </div>
//                       <div className="min-w-0">
//                         <p className="text-xs sm:text-sm font-bold" style={{ color: "var(--nw-text-primary)" }}>
//                           {row.title}
//                         </p>
//                         <p className="text-[10px] font-mono" style={{ color: "var(--nw-text-muted)" }}>
//                           {row.sub}
//                         </p>
//                       </div>
//                     </div>

//                     <div className="flex items-center gap-2 shrink-0">
//                       <span className="text-sm font-black font-mono" style={{ color: "var(--nw-text-primary)" }}>
//                         {row.val}
//                       </span>
//                       <span
//                         className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full"
//                         style={{
//                           backgroundColor: "rgba(var(--nw-accent-primary-rgb), 0.14)",
//                           color: "var(--nw-accent-primary)",
//                         }}
//                       >
//                         {row.status}
//                       </span>
//                     </div>
//                   </div>
//                 );
//               })}
//             </div>
//           </div>

//           <div className="lg:col-span-6 nw-glass-card rounded-3xl p-5">
//             <PerformanceDonut
//               percentage={limitPercentage}
//               limitRemaining={limitRemaining}
//               totalLimit={totalLimit}
//               totalEarned={capUsed}
//               items={[
//                 { label: "Plan (limit base)", value: `$${activePlan.toLocaleString()}`, color: "var(--nw-accent-primary)" },
//                 { label: "ROI Credited", value: `$${tradeIncome.toFixed(AMOUNT_DECIMALS)}`, color: "var(--nw-accent-secondary)" },
//                 { label: "Cap Left", value: `$${limitRemaining.toFixed(AMOUNT_DECIMALS)}`, color: "var(--nw-accent-tertiary)" },
//               ]}
//             />
//           </div>
//         </div>

//         {/* ── 3.5 WORKING CAP PROGRESS ── */}
//         <div className="nw-glass-card rounded-3xl p-5">
//           <WorkingLimitBar
//             percentage={workingPercentage}
//             totalLimit={totalWorkingLimit}
//             used={workingUsed}
//             remaining={workingLimitLeft}
//           />
//         </div>

//         {/* ── 4. FINANCIAL & SYSTEM STRIP ── */}
//         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
//           {systemStrip.map((item, idx) => {
//             const Icon = item.icon;
//             const heights = [38, 64, 48, 86, 58];
//             return (
//               <Link
//                 key={item.label}
//                 to={item.link}
//                 className="group nw-glass-card nw-beam-card rounded-2xl p-4 flex items-center justify-between gap-3 hover:border-[var(--nw-accent-primary)] transition-all relative overflow-hidden"
//               >
//                 <div className="flex items-center gap-3 flex-1 relative z-10">
//                   <div
//                     className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0 border border-white/10 bg-white/[0.04]"
//                     style={{ color: item.accent }}
//                   >
//                     <Icon className="w-5 h-5" />
//                   </div>
//                   <div className="min-w-0">
//                     <p className="text-xs font-mono font-semibold leading-snug" style={{ color: "var(--nw-text-muted)" }}>
//                       {item.label}
//                     </p>
//                     <p
//                       className="text-lg font-black font-mono mt-0.5 whitespace-nowrap"
//                       style={{ color: "var(--nw-text-primary)" }}
//                     >
//                       {item.val}
//                     </p>
//                   </div>
//                 </div>

//                 <div className="flex flex-col items-end justify-between self-stretch gap-2 shrink-0 relative z-10">
//                   <ArrowUpRight className="w-4 h-4 opacity-50 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" style={{ color: item.accent }} />
//                   <div className="hidden 2xl:flex items-end gap-1 h-5 opacity-45 group-hover:opacity-90 transition-opacity">
//                     {heights.map((h, bIdx) => (
//                       <span
//                         key={bIdx}
//                         className="w-1 rounded-full animate-pulse"
//                         style={{
//                           height: `${Math.max(30, (h + idx * 13) % 100)}%`,
//                           backgroundColor: item.accent,
//                           animationDelay: `${bIdx * 140}ms`,
//                         }}
//                       />
//                     ))}
//                   </div>
//                 </div>
//               </Link>
//             );
//           })}
//         </div>

//         {/* ── 4.5 LAPSED INCOME (6 + 6) ── */}
//         <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
//           {lapsedCards.map((item) => {
//             const Icon = item.icon;
//             return (
//               <div key={item.label} className="md:col-span-6 nw-glass-card rounded-2xl p-4 flex items-center gap-3">
//                 <div
//                   className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0 border border-white/10 bg-white/[0.04]"
//                   style={{ color: item.accent }}
//                 >
//                   <Icon className="w-5 h-5" />
//                 </div>
//                 <div className="min-w-0">
//                   <p className="text-xs font-mono font-semibold leading-snug" style={{ color: "var(--nw-text-muted)" }}>
//                     {item.label}
//                   </p>
//                   <p className="text-lg font-black font-mono mt-0.5" style={{ color: "var(--nw-text-primary)" }}>
//                     {item.val}
//                   </p>
//                   <p className="text-[10px] font-mono" style={{ color: "var(--nw-text-muted)" }}>
//                     {item.sub}
//                   </p>
//                 </div>
//               </div>
//             );
//           })}
//         </div>

//         {/* ── 5. LIVE MARKET CHART ── */}
//         <div className="nw-glow-border rounded-3xl p-5 nw-glass flex flex-col justify-between gap-3 w-full">
//           <div className="flex items-center justify-between gap-3">
//             <div className="flex items-center gap-2.5">
//               <div
//                 className="w-9 h-9 rounded-xl flex items-center justify-center border"
//                 style={{
//                   backgroundColor: "rgba(var(--nw-accent-primary-rgb), 0.12)",
//                   borderColor: "rgba(var(--nw-accent-primary-rgb), 0.3)",
//                   color: "var(--nw-accent-primary)",
//                 }}
//               >
//                 <Activity className="w-4 h-4" />
//               </div>
//               <div>
//                 <h3 className="text-sm sm:text-base font-extrabold" style={{ color: "var(--nw-text-primary)" }}>
//                   Live Market Chart
//                 </h3>
//                 <p className="text-[11px] font-mono" style={{ color: "var(--nw-text-muted)" }}>
//                   Real-time BTC / USDT market feed
//                 </p>
//               </div>
//             </div>
//             <span
//               className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-mono font-bold uppercase border"
//               style={{
//                 backgroundColor: "rgba(var(--nw-accent-primary-rgb), 0.12)",
//                 borderColor: "rgba(var(--nw-accent-primary-rgb), 0.3)",
//                 color: "var(--nw-accent-primary)",
//               }}
//             >
//               <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-ping" />
//               LIVE FEED
//             </span>
//           </div>
//           <CryptoAdvancedChart symbol="BINANCE:BTCUSDT" height={420} />
//         </div>

//         {/* ── 6. TRANSACTIONS LEDGER ── */}
//         <div className="w-full">
//           <UserTransactions />
//         </div>
//       </div>
//       <Loader isLoading={loading} />
//     </div>
//   );
// }





import React, { useEffect, useMemo } from "react";
import { useSelector, useDispatch } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { getMyProfile, selectMyProfile } from "../../../../redux/userSlice";
import { getTreeData } from "../../../../redux/referralSlice";
import { getAllDepositeByid } from "../../../../redux/depositeSlice";
import { getAllWithdrawalByid, getUplineTransactions } from "../../../../redux/withdrawalSlice";
import ReferralCard from "./components/ReferralCard";
import { CryptoAdvancedChart } from "../../../../public/components/TradingViewWidgets";
import UserTransactions from "./components/UserTransactions";
import Loader from "../../../../components/common/Loader";
import {
  calculateTotalEarnings,
  countTotalTeamWithActiveInactive,
} from "../../../../utils/dashboardUtils";
import {
  Wallet,
  TrendingUp,
  Crown,
  Gift,
  Zap,
  Download,
  Users,
  ArrowUpRight,
  Award,
  Sparkles,
  ShieldCheck,
  DollarSign,
  CreditCard,
  Activity,
  Gauge,
  Ban,
  AlertTriangle,
} from "lucide-react";

// ROI / cap amounts DB me 3 decimal tak save hote hain (0.258), isliye 3 tak dikhao
const AMOUNT_DECIMALS = 3;

// Sab income rows ek hi format me: kam se kam 2, zyada se zyada 3 decimal ($0.00, $9.568, $12.50)
const fmtUsd = (n) =>
  `$${(Number(n) || 0).toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: AMOUNT_DECIMALS,
  })}`;

// Income page jaisa hi team business: active members ke active_plan + investment_plan
function calcTeamBusiness(treeData) {
  const num = (v) => (Number.isFinite(Number(v)) ? Number(v) : 0);
  const queue = Array.isArray(treeData) ? [...treeData] : treeData ? [treeData] : [];
  let total = 0;
  while (queue.length > 0) {
    const node = queue.shift();
    if (!node) continue;
    if (node.is_active === "active") {
      total += num(node.active_plan) + num(node.investment_plan);
    }
    if (node.referrals && node.referrals.length > 0) {
      queue.push(...node.referrals);
    }
  }
  return total;
}

/* ── Mini Glowing Sparkline SVG for Top 4 KPI Cards ── */
function MiniSparkline({ color, points = "0,28 22,22 44,26 66,14 88,18 110,8 130,12" }) {
  const safeId = color.replace(/[^a-zA-Z0-9]/g, "");
  return (
    <svg viewBox="0 0 130 34" className="w-full h-9 overflow-visible" preserveAspectRatio="none">
      <defs>
        <linearGradient id={`spark-${safeId}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.35" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      <polyline
        fill="none"
        stroke={color}
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        points={points}
      />
      <polygon fill={`url(#spark-${safeId})`} points={`0,34 ${points} 130,34`} />
    </svg>
  );
}

/* ── Non-Working (ROI) Cap Donut Ring ── */
function PerformanceDonut({ percentage, limitRemaining, items, totalLimit = 0, totalEarned = 0 }) {
  const radius = 54;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (Math.min(100, Math.max(0, percentage)) / 100) * circumference;
  const max2x = totalLimit;

  return (
    <div className="flex flex-col justify-between h-full gap-4 relative overflow-hidden">
      <div
        className="pointer-events-none absolute -top-12 -right-12 w-36 h-36 rounded-full blur-3xl opacity-15"
        style={{ background: "var(--nw-accent-primary)" }}
      />

      <div className="flex items-center justify-between relative z-10">
        <div>
          <h3 className="text-sm sm:text-base font-extrabold" style={{ color: "var(--nw-text-primary)" }}>
            Non-Working Cap (2X)
          </h3>
          <p className="text-[11px] font-mono" style={{ color: "var(--nw-text-muted)" }}>
            ROI earning limit
          </p>
        </div>
        <span
          className="inline-flex items-center gap-1.5 text-[10px] font-mono font-bold px-2.5 py-0.5 rounded-full border"
          style={{
            borderColor: "rgba(var(--nw-accent-primary-rgb), 0.3)",
            color: "var(--nw-accent-primary)",
            backgroundColor: "rgba(var(--nw-accent-primary-rgb), 0.08)",
          }}
        >
          <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-ping" />
          {percentage.toFixed(1)}%
        </span>
      </div>

      {/* 2-Column Cap Summary Pods */}
      <div className="grid grid-cols-2 gap-2.5 relative z-10">
        <div className="rounded-xl p-2.5 bg-black/30 border border-white/10">
          <p className="text-[9px] font-mono uppercase tracking-wider" style={{ color: "var(--nw-text-muted)" }}>
            Cap Used
          </p>
          <p className="text-sm font-black font-mono mt-0.5" style={{ color: "var(--nw-accent-primary)" }}>
            ${Number(totalEarned || 0).toFixed(AMOUNT_DECIMALS)}
          </p>
        </div>
        <div className="rounded-xl p-2.5 bg-black/30 border border-white/10">
          <p className="text-[9px] font-mono uppercase tracking-wider" style={{ color: "var(--nw-text-muted)" }}>
            Max 2X Cap
          </p>
          <p className="text-sm font-black font-mono mt-0.5" style={{ color: "var(--nw-text-primary)" }}>
            ${Number(max2x || 0).toLocaleString()}
          </p>
        </div>
      </div>

      <div className="flex flex-col 2xl:flex-row items-center gap-4 relative z-10 py-1">
        <div className="relative w-28 h-28 2xl:w-32 2xl:h-32 shrink-0 flex items-center justify-center">
          <div
            className="absolute inset-2 rounded-full blur-xl opacity-20 animate-pulse"
            style={{ background: "var(--nw-accent-primary)" }}
          />
          <svg className="w-full h-full -rotate-90 relative z-10" viewBox="0 0 128 128">
            <defs>
              <linearGradient id="nwDonutGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="var(--nw-accent-primary)" />
                <stop offset="50%" stopColor="var(--nw-accent-secondary)" />
                <stop offset="100%" stopColor="var(--nw-accent-tertiary)" />
              </linearGradient>
            </defs>
            <circle cx="64" cy="64" r={radius} fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="10" />
            <circle
              cx="64"
              cy="64"
              r={radius}
              fill="none"
              stroke="url(#nwDonutGrad)"
              strokeWidth="10"
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={offset}
              className="transition-all duration-1000"
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center z-10">
            <span className="text-2xl font-black font-mono" style={{ color: "var(--nw-text-primary)" }}>
              {percentage.toFixed(1)}%
            </span>
            <span className="text-[9px] font-mono uppercase tracking-wider" style={{ color: "var(--nw-text-muted)" }}>
              Cap Used
            </span>
          </div>
        </div>

        <div className="w-full min-w-0 space-y-2">
          {items.map((it) => (
            <div key={it.label} className="flex items-center justify-between gap-2 text-xs px-3 py-1.5 rounded-lg bg-white/[0.02] border border-white/5">
              <div className="flex items-center gap-2 min-w-0">
                <span className="w-2 h-2 rounded-full shrink-0" style={{ backgroundColor: it.color }} />
                <span className="font-medium" style={{ color: "var(--nw-text-secondary)" }}>
                  {it.label}
                </span>
              </div>
              <span className="font-mono font-bold shrink-0" style={{ color: "var(--nw-text-primary)" }}>
                {it.value}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="space-y-3 relative z-10">
        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-[10px] font-mono">
            <span style={{ color: "var(--nw-text-muted)" }}>2X Cap Progress</span>
            <span style={{ color: "var(--nw-accent-primary)" }} className="font-bold">
              {percentage.toFixed(1)}% / 100%
            </span>
          </div>
          <div className="h-2.5 rounded-full bg-white/10 overflow-hidden relative">
            <div
              className="h-full rounded-full transition-all duration-700 animate-pulse"
              style={{
                width: `${Math.max(4, Math.min(100, percentage))}%`,
                background:
                  "linear-gradient(90deg, var(--nw-accent-primary), var(--nw-accent-secondary), var(--nw-accent-tertiary))",
              }}
            />
          </div>
        </div>

        <div className="pt-3 border-t border-white/10 flex items-center justify-between text-xs font-mono">
          <span style={{ color: "var(--nw-text-muted)" }}>Remaining Capacity</span>
          <span className="font-bold" style={{ color: "var(--nw-accent-tertiary)" }}>
            ${limitRemaining.toFixed(AMOUNT_DECIMALS)} USDT
          </span>
        </div>
      </div>
    </div>
  );
}

/* ── Working Cap (10X) Progress Bar ── */
function WorkingLimitBar({ percentage, totalLimit = 0, used = 0, remaining = 0 }) {
  const pct = Math.min(100, Math.max(0, percentage));
  return (
    <div className="flex flex-col gap-4 relative overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h3 className="text-sm sm:text-base font-extrabold" style={{ color: "var(--nw-text-primary)" }}>
            Working Cap (10X)
          </h3>
          <p className="text-[11px] font-mono" style={{ color: "var(--nw-text-muted)" }}>
            Direct, level, TTO, CTO, upline &amp; salary earning limit
          </p>
        </div>
        <span
          className="inline-flex items-center gap-1.5 text-[10px] font-mono font-bold px-2.5 py-0.5 rounded-full border"
          style={{
            borderColor: "rgba(var(--nw-accent-secondary-rgb), 0.3)",
            color: "var(--nw-accent-secondary)",
            backgroundColor: "rgba(var(--nw-accent-secondary-rgb), 0.08)",
          }}
        >
          {pct.toFixed(1)}% used
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
        <div className="rounded-xl p-2.5 bg-black/30 border border-white/10">
          <p className="text-[9px] font-mono uppercase tracking-wider" style={{ color: "var(--nw-text-muted)" }}>
            Cap Used
          </p>
          <p className="text-sm font-black font-mono mt-0.5" style={{ color: "var(--nw-accent-secondary)" }}>
            {fmtUsd(used)}
          </p>
        </div>
        <div className="rounded-xl p-2.5 bg-black/30 border border-white/10">
          <p className="text-[9px] font-mono uppercase tracking-wider" style={{ color: "var(--nw-text-muted)" }}>
            Max 10X Cap
          </p>
          <p className="text-sm font-black font-mono mt-0.5" style={{ color: "var(--nw-text-primary)" }}>
            {fmtUsd(totalLimit)}
          </p>
        </div>
        <div className="rounded-xl p-2.5 bg-black/30 border border-white/10">
          <p className="text-[9px] font-mono uppercase tracking-wider" style={{ color: "var(--nw-text-muted)" }}>
            Remaining
          </p>
          <p className="text-sm font-black font-mono mt-0.5" style={{ color: "var(--nw-accent-tertiary)" }}>
            {fmtUsd(remaining)}
          </p>
        </div>
      </div>

      <div className="space-y-1.5">
        <div className="flex items-center justify-between text-[10px] font-mono">
          <span style={{ color: "var(--nw-text-muted)" }}>10X Cap Progress</span>
          <span style={{ color: "var(--nw-accent-secondary)" }} className="font-bold">
            {pct.toFixed(1)}% / 100%
          </span>
        </div>
        <div className="h-2.5 rounded-full bg-white/10 overflow-hidden relative">
          <div
            className="h-full rounded-full transition-all duration-700"
            style={{
              width: `${pct > 0 ? Math.max(2, pct) : 0}%`,
              background:
                "linear-gradient(90deg, var(--nw-accent-secondary), var(--nw-accent-tertiary), var(--nw-accent-primary))",
            }}
          />
        </div>
      </div>
    </div>
  );
}

export default function Dashboard() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { singleDeposite, loading } = useSelector((state) => state.alldeposite);
  const { singleWithdrawal, uplineMeta } = useSelector((state) => state.allwithdrawal);
  const { treeData } = useSelector((state) => state.referralTree);
  const singleuser = useSelector(selectMyProfile);

  const totalEarning = Number(calculateTotalEarnings(singleuser)) || 0;
  const activePlan = Number(singleuser?.limit_plan || 0);
  const totalLimit = activePlan * 2; // non-working (ROI) cap = 2x
  const tradeIncome = Number(singleuser?.non_working || 0); // ROI jo ab tak mila

  // ROI cap me se kitna bacha hai:
  // sirf ROI income minus hoti hai (direct/level/salary/cto/tto working_limit se kat'ti hain).
  // Backend bacha hua cap seedha user_plans.non_working_limit me rakhta hai, wahi use karo.
  const hasNonWorkingLimit =
    singleuser?.non_working_limit !== undefined && singleuser?.non_working_limit !== null;
  const limitRemaining = Math.max(
    0,
    hasNonWorkingLimit
      ? Number(singleuser.non_working_limit) || 0
      : totalLimit - tradeIncome
  );

  // Cap kitna use hua (total cap - bacha hua). Donut, % aur remaining sab isi se match karte hain.
  const capUsed = Math.max(0, totalLimit - limitRemaining);
  const limitPercentage =
    totalLimit > 0 ? Math.min(100, Math.max(0, (capUsed / totalLimit) * 100)) : 0;

  // Working cap (direct/level/TTO/CTO/salary 10x) me se bacha hua, backend user_plans.working_limit me rakhta hai
  const workingLimitLeft = Math.max(0, Number(singleuser?.working_limit) || 0);
  const totalWorkingLimit = activePlan * 10; // working cap = 10x
  const workingUsed = Math.max(0, totalWorkingLimit - workingLimitLeft);
  const workingPercentage =
    totalWorkingLimit > 0 ? Math.min(100, (workingUsed / totalWorkingLimit) * 100) : 0;

  const totalDirectInactiveMembers =
    treeData?.filter((u) => u?.is_active === "inactive").length || 0;

  let totalTeamCount = 0;
  let totalActiveMembers = 0;
  treeData?.forEach((u) => {
    const { totalTeam, activeCount } = countTotalTeamWithActiveInactive(u);
    totalTeamCount += totalTeam;
    totalActiveMembers += activeCount;
  });

  const totalDeposits =
    singleDeposite?.reduce((total, deposit) => total + (Number(deposit.amount) || 0), 0) || 0;
  const totalWithdrawals =
    singleWithdrawal?.reduce(
      (total, withdrawal) =>
        total + (Number(withdrawal.amount) || 0) + (Number(withdrawal.deduction) || 0),
      0
    ) || 0;

  useEffect(() => {
    dispatch(getMyProfile());
  }, [dispatch]);

  useEffect(() => {
    if (singleuser?.id) {
      dispatch(getAllDepositeByid(singleuser.id));
      dispatch(getAllWithdrawalByid(singleuser.id));
      dispatch(getTreeData(singleuser.refferal_code));
      // Dashboard ko sirf total chahiye, isliye limit 1
      dispatch(getUplineTransactions({ page: 1, limit: 1 }));
    }
  }, [singleuser?.id, dispatch]);

  // Team business = Income page wala same calculation
  const combinedBusiness = useMemo(() => calcTeamBusiness(treeData), [treeData]);

  const ttoValue = singleuser?.tto_income ?? singleuser?.royalty_income;
  const retopupValue = singleuser?.retopup ?? singleuser?.retopup_amount;

  /* Top 4 KPI Cards */
  const topKpis = [
    {
      label: "Subscription Plan",
      value: `$${activePlan.toLocaleString("en-US")}`,
      delta: "Active Tier",
      icon: Wallet,
      color: "#22d3ee",
      link: "/user/subscription",
      points: "0,26 24,20 48,22 72,12 96,15 130,6",
    },
    {
      label: "Total Income",
      value: fmtUsd(totalEarning),
      delta: "Cumulative",
      icon: TrendingUp,
      color: "#6366f1",
      link: "/user/income",
      points: "0,28 24,25 48,18 72,20 96,10 130,5",
    },
    {
      label: "Non-Working Cap Left",
      value: fmtUsd(limitRemaining),
      delta: "2X ROI cap",
      icon: Gauge,
      color: "#f59e0b",
      link: "/user/subscription",
      points: "0,10 24,14 48,12 72,20 96,22 130,28",
    },
    {
      label: "Working Cap Left",
      value: fmtUsd(workingLimitLeft),
      delta: "10X earning cap",
      icon: Gauge,
      color: "#38bdf8",
      link: "/user/subscription",
      points: "0,8 24,12 48,10 72,18 96,22 130,27",
    },
  ];

  /* Income Streams */
  const ledgerRows = [
    {
      title: "Direct Income",
      sub: "From referral network",
      val: fmtUsd(singleuser?.direct_income),
      status: "Active",
      icon: Users,
      accent: "var(--nw-accent-primary)",
      link: "/user/transaction/direct_transaction",
    },
    {
      title: "Level Income",
      sub: "Multi-tier level bonus",
      val: fmtUsd(singleuser?.level_month),
      status: "Synced",
      icon: Award,
      accent: "var(--nw-accent-secondary)",
      link: "/user/transaction/invest_level_transaction/invest",
    },
    {
      title: "Upline Income",
      sub: "From direct member withdrawals",
      val: fmtUsd(singleuser?.upline_income),
      status: "Instant",
      icon: ArrowUpRight,
      accent: "var(--nw-accent-tertiary)",
      link: "/user/upline_transaction",
    },
    {
      title: "ROI Income",
      sub: "Daily automated yield",
      val: fmtUsd(tradeIncome),
      status: "Daily",
      icon: TrendingUp,
      accent: "var(--nw-accent-tertiary)",
      link: "/user/transaction/roi_transaction/invest",
    },
    {
      title: "TTO Income",
      sub: "Team turnover bonus",
      val: fmtUsd(ttoValue),
      status: "Monthly",
      icon: Crown,
      accent: "var(--nw-accent-primary)",
      link: "/user/transaction/team_royalty_transaction",
    },
    {
      title: "CTO Income",
      sub: "Company turnover bonus",
      val: fmtUsd(singleuser?.cto_income),
      status: "Bonus",
      icon: Crown,
      accent: "var(--nw-accent-tertiary)",
      link: "/user/transaction/cto_transaction",
    },
    {
      title: "Salary Income",
      sub: "Monthly fixed reward",
      val: fmtUsd(singleuser?.salary),
      status: "Monthly",
      icon: DollarSign,
      accent: "var(--nw-accent-secondary)",
      link: "/user/salary/transaction",
    },
    {
      title: "Activity Reward",
      sub: "Milestone rewards",
      val: fmtUsd(singleuser?.reward),
      status: "Reward",
      icon: Gift,
      accent: "var(--nw-accent-secondary)",
      link: "/user/transaction/reward_transaction",
    },
  ];

  /* Financial & System Overview Strip */
  const systemStrip = [
    { label: "Total Business", val: fmtUsd(combinedBusiness), link: "/user/income", icon: CreditCard, accent: "var(--nw-accent-primary)" },
    { label: "Total Deposit", val: fmtUsd(totalDeposits), link: "/user/deposit-history", icon: Download, accent: "var(--nw-accent-primary)" },
    { label: "Total Withdrawal", val: fmtUsd(totalWithdrawals), link: "/user/withdrawal", icon: Zap, accent: "var(--nw-accent-tertiary)" },
    { label: "Retopup", val: fmtUsd(retopupValue), link: "/user/retopup", icon: Gift, accent: "var(--nw-accent-secondary)" },
    { label: "Total Team", val: totalTeamCount.toLocaleString(), link: "/user/referral-tree", icon: Users, accent: "var(--nw-accent-secondary)" },
    { label: "Active Members", val: totalActiveMembers.toLocaleString(), link: "/user/referral-tree", icon: ShieldCheck, accent: "var(--nw-accent-primary)" },
    { label: "Inactive Members", val: totalDirectInactiveMembers.toLocaleString(), link: "/user/direct-members", icon: Activity, accent: "var(--nw-accent-tertiary)" },
    { label: "TTO Income", val: fmtUsd(ttoValue), link: "/user/transaction/team_royalty_transaction", icon: Crown, accent: "var(--nw-accent-tertiary)" },
    { label: "CTO Income", val: fmtUsd(singleuser?.cto_income), link: "/user/transaction/cto_transaction", icon: Award, accent: "var(--nw-accent-secondary)" },
  ];

  /* Lapsed Income (cap ki wajah se jo nahi mili) */
  const lapsedCards = [
    {
      label: "Lapsed ROI",
      sub: "2X cap ke upar ki ROI",
      val: fmtUsd(singleuser?.lapsed_roi),
      icon: Ban,
      accent: "var(--nw-accent-tertiary)",
    },
    {
      label: "Lapsed Working",
      sub: "10X cap ke upar ki income",
      val: fmtUsd(singleuser?.lapsed_working),
      icon: AlertTriangle,
      accent: "var(--nw-accent-secondary)",
    },
  ];

  return (
    <div className="min-h-screen relative bg-transparent overflow-x-hidden font-sans">
      <div className="relative z-10 max-w-[1600px] mx-auto p-4 md:p-6 space-y-5">
        {/* ── 1. WELCOME HERO BANNER ── */}
        <div
          className="nw-glow-border rounded-3xl px-5 py-4 sm:px-7 sm:py-5 relative overflow-hidden"
          style={{
            background:
              "linear-gradient(125deg, rgba(15,21,38,0.96) 0%, rgba(9,13,26,0.98) 48%, rgba(99,102,241,0.28) 100%)",
          }}
        >
          <div className="absolute inset-0 nw-cyber-grid opacity-30 pointer-events-none" />
          <div
            className="absolute -top-24 left-1/3 w-80 h-80 rounded-full blur-[110px] opacity-25 pointer-events-none"
            style={{ background: "var(--nw-accent-primary)" }}
          />
          <div
            className="absolute -bottom-24 right-1/4 w-96 h-96 rounded-full blur-[120px] opacity-25 pointer-events-none"
            style={{ background: "var(--nw-accent-secondary)" }}
          />
          <svg
            viewBox="0 0 1200 220"
            className="absolute inset-x-0 bottom-0 w-full h-36 opacity-35 pointer-events-none"
            preserveAspectRatio="none"
          >
            <defs>
              <linearGradient id="nwBannerWave" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#22d3ee" stopOpacity="0" />
                <stop offset="35%" stopColor="#22d3ee" stopOpacity="0.45" />
                <stop offset="68%" stopColor="#6366f1" stopOpacity="0.55" />
                <stop offset="100%" stopColor="#f59e0b" stopOpacity="0.2" />
              </linearGradient>
            </defs>
            <path
              d="M0,160 C240,90 420,210 680,120 C900,45 1040,145 1200,80 L1200,220 L0,220 Z"
              fill="url(#nwBannerWave)"
            />
          </svg>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center relative z-10">
            {/* Left Greeting */}
            <div className="lg:col-span-5 space-y-2">
              <div
                className="inline-flex items-center gap-2 px-3 py-1 rounded-full border text-[10px] font-mono font-bold uppercase tracking-widest"
                style={{
                  backgroundColor: "rgba(var(--nw-accent-primary-rgb), 0.1)",
                  borderColor: "rgba(var(--nw-accent-primary-rgb), 0.3)",
                  color: "var(--nw-accent-primary)",
                }}
              >
                <span
                  className="w-1.5 h-1.5 rounded-full animate-pulse"
                  style={{ backgroundColor: "var(--nw-accent-primary)" }}
                />
                LIVE NODE TERMINAL
              </div>

              <div>
                <p className="text-xs sm:text-sm font-mono" style={{ color: "var(--nw-text-secondary)" }}>
                  Welcome back,
                </p>
                <h1
                  className="text-3xl sm:text-4xl lg:text-[2.7rem] font-extrabold tracking-tight flex items-center gap-2.5 flex-wrap leading-tight"
                  style={{ fontFamily: "var(--font-display)", color: "var(--nw-text-primary)" }}
                >
                  <span className="nw-text-gradient">{singleuser?.fullname || "Valued Trader"}</span>
                  <Sparkles className="w-6 h-6" style={{ color: "var(--nw-accent-tertiary)" }} />
                </h1>
              </div>

              <p className="text-xs sm:text-sm max-w-md leading-relaxed" style={{ color: "var(--nw-text-secondary)" }}>
                Keep growing! Track your live crypto yields, network velocity, and instant settlements in real time.
              </p>
            </div>

            {/* Center: Orbital Pulse + Waveform */}
            <div className="lg:col-span-3 flex items-center justify-center gap-4">
              <div className="relative w-24 h-24 flex items-center justify-center shrink-0">
                <span className="absolute inset-0 rounded-full border border-cyan-400/25 animate-ping" style={{ animationDuration: "3s" }} />
                <span className="absolute inset-2 rounded-full border border-indigo-400/35 animate-spin" style={{ animationDuration: "8s" }} />
                <span className="absolute inset-4 rounded-full border border-dashed border-amber-400/40 animate-spin" style={{ animationDuration: "12s", animationDirection: "reverse" }} />
                <div className="w-10 h-10 rounded-xl bg-cyan-500/15 border border-cyan-400/40 flex flex-col items-center justify-center shadow-[0_0_20px_rgba(34,211,238,0.25)]">
                  <Activity className="w-4 h-4 text-cyan-300 animate-pulse" />
                  <span className="text-[7px] font-mono font-bold text-cyan-200 mt-0.5">SYNC</span>
                </div>
              </div>

              <div className="flex items-end gap-1 h-16 px-1">
                {[35, 70, 50, 95, 60, 85, 45].map((h, i) => (
                  <span
                    key={i}
                    className="w-1.5 rounded-full animate-pulse"
                    style={{
                      height: `${h}%`,
                      background:
                        i % 3 === 0
                          ? "linear-gradient(180deg, #22d3ee, rgba(34,211,238,0.15))"
                          : i % 3 === 1
                          ? "linear-gradient(180deg, #818cf8, rgba(129,140,248,0.15))"
                          : "linear-gradient(180deg, #f59e0b, rgba(245,158,11,0.15))",
                      animationDelay: `${i * 150}ms`,
                      animationDuration: "1.8s",
                    }}
                  />
                ))}
              </div>
            </div>

            {/* Right Character Visual + Floating Crypto Badges */}
            <div className="lg:col-span-4 flex items-center justify-center lg:justify-end relative">
              <div
                className="absolute w-52 h-52 rounded-full blur-2xl opacity-35 pointer-events-none"
                style={{
                  background: "linear-gradient(135deg, var(--nw-accent-primary), var(--nw-accent-secondary))",
                }}
              />
              <div className="relative flex items-center justify-center">
                <span
                  className="hidden sm:inline-flex absolute -top-1 -left-3 px-2 py-0.5 rounded-lg text-[10px] font-mono font-bold border backdrop-blur-md animate-bounce z-20"
                  style={{
                    animationDuration: "3.2s",
                    backgroundColor: "rgba(5,7,14,0.85)",
                    borderColor: "rgba(var(--nw-accent-primary-rgb), 0.45)",
                    color: "var(--nw-accent-primary)",
                  }}
                >
                  BTC
                </span>
                <span
                  className="hidden sm:inline-flex absolute bottom-1 -left-5 px-2 py-0.5 rounded-lg text-[10px] font-mono font-bold border backdrop-blur-md animate-bounce z-20"
                  style={{
                    animationDuration: "4s",
                    backgroundColor: "rgba(5,7,14,0.85)",
                    borderColor: "rgba(var(--nw-accent-secondary-rgb), 0.45)",
                    color: "var(--nw-accent-secondary)",
                  }}
                >
                  USDT
                </span>
                <img
                  src="/logincarton.png"
                  alt="Trader Avatar"
                  className="relative z-10 h-44 sm:h-48 lg:h-52 w-auto object-contain drop-shadow-2xl scale-110"
                />
              </div>
            </div>
          </div>
        </div>

        {/* ── 1.5 SPLIT ROW: INVITE & EARN (8) + RETOPUP (4) ── */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          <div className="lg:col-span-8 nw-glass-card rounded-3xl p-5 flex flex-col justify-center">
            <ReferralCard user={singleuser} />
          </div>

          <div className="lg:col-span-4 flex">
            <Link
              to="/user/retopup"
              className="w-full group nw-glass-card nw-beam-card rounded-3xl p-5 flex flex-col justify-between gap-3 hover:border-amber-400/50 transition-all relative overflow-hidden"
            >
              <div className="flex items-center justify-between relative z-10">
                <div className="w-11 h-11 rounded-2xl flex items-center justify-center border border-amber-400/35 bg-amber-500/15 text-amber-300">
                  <Zap className="w-5 h-5 animate-pulse" />
                </div>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[10px] font-mono font-bold uppercase bg-amber-500/10 text-amber-300 border border-amber-400/25">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-ping" />
                  Re-invest
                </span>
              </div>

              <div className="space-y-2 relative z-10">
                <div className="flex items-end gap-1.5 h-8 opacity-75 group-hover:opacity-100 transition-opacity">
                  {[55, 45, 88, 60, 95, 50, 80, 65, 90].map((h, i) => (
                    <span
                      key={i}
                      className="flex-1 rounded-full animate-pulse"
                      style={{
                        height: `${h}%`,
                        background: "linear-gradient(180deg, #f59e0b, rgba(245,158,11,0.15))",
                        animationDelay: `${i * 130}ms`,
                      }}
                    />
                  ))}
                </div>
                <MiniSparkline color="#f59e0b" points="0,28 24,22 48,18 72,20 96,10 130,4" />
              </div>

              <div className="relative z-10">
                <p className="text-xs font-mono font-semibold text-slate-400">Retopup</p>
                <div className="flex items-baseline justify-between gap-2 mt-1">
                  <p className="text-2xl sm:text-3xl font-black font-mono text-slate-100">
                    {fmtUsd(retopupValue)}
                  </p>
                  <ArrowUpRight className="w-4 h-4 text-amber-300 opacity-70 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                </div>
              </div>
            </Link>
          </div>
        </div>

        {/* ── 2. 4 KPI CARDS ── */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          {topKpis.map((kpi) => {
            const Icon = kpi.icon;
            return (
              <Link
                key={kpi.label}
                to={kpi.link}
                className="group nw-glass-card nw-beam-card rounded-2xl p-4 sm:p-5 flex flex-col justify-between gap-3"
              >
                <div className="flex items-center justify-between gap-2">
                  <div
                    className="w-11 h-11 rounded-2xl flex items-center justify-center shrink-0 border"
                    style={{
                      backgroundColor: `${kpi.color}18`,
                      borderColor: `${kpi.color}45`,
                      color: kpi.color,
                    }}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="text-[11px] font-mono font-bold text-right" style={{ color: kpi.color }}>
                    {kpi.delta}
                  </span>
                </div>
                <div>
                  <p className="text-xs sm:text-sm font-medium leading-snug" style={{ color: "var(--nw-text-secondary)" }}>
                    {kpi.label}
                  </p>
                  <p className="text-xl sm:text-2xl font-black font-mono mt-0.5" style={{ color: "var(--nw-text-primary)" }}>
                    {kpi.value}
                  </p>
                </div>
                <MiniSparkline color={kpi.color} points={kpi.points} />
              </Link>
            );
          })}
        </div>

        {/* ── 3. INCOME STREAMS + NON-WORKING CAP ── */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          <div className="lg:col-span-6 nw-glass-card rounded-3xl p-5 flex flex-col justify-between gap-3">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-sm sm:text-base font-extrabold" style={{ color: "var(--nw-text-primary)" }}>
                  Income Streams
                </h3>
                <p className="text-[11px] font-mono" style={{ color: "var(--nw-text-muted)" }}>
                  All active earning channels
                </p>
              </div>
              <Link
                to="/user/income"
                className="text-xs font-mono font-bold inline-flex items-center gap-1 hover:underline"
                style={{ color: "var(--nw-accent-primary)" }}
              >
                View All <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="space-y-2">
              {ledgerRows.map((row) => {
                const Icon = row.icon;
                return (
                  <div
                    key={row.title}
                    onClick={() => navigate(row.link)}
                    className="flex items-center justify-between px-3 py-2.5 rounded-xl border border-white/5 bg-black/25 hover:bg-white/[0.04] transition-colors cursor-pointer"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div
                        className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0 border"
                        style={{
                          borderColor: "var(--nw-border)",
                          color: row.accent,
                          backgroundColor: "rgba(255,255,255,0.03)",
                        }}
                      >
                        <Icon className="w-4 h-4" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-xs sm:text-sm font-bold" style={{ color: "var(--nw-text-primary)" }}>
                          {row.title}
                        </p>
                        <p className="text-[10px] font-mono" style={{ color: "var(--nw-text-muted)" }}>
                          {row.sub}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <span className="text-sm font-black font-mono" style={{ color: "var(--nw-text-primary)" }}>
                        {row.val}
                      </span>
                      <span
                        className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full"
                        style={{
                          backgroundColor: "rgba(var(--nw-accent-primary-rgb), 0.14)",
                          color: "var(--nw-accent-primary)",
                        }}
                      >
                        {row.status}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-6 nw-glass-card rounded-3xl p-5">
            <PerformanceDonut
              percentage={limitPercentage}
              limitRemaining={limitRemaining}
              totalLimit={totalLimit}
              totalEarned={capUsed}
              items={[
                { label: "Plan (limit base)", value: `$${activePlan.toLocaleString()}`, color: "var(--nw-accent-primary)" },
                { label: "ROI Credited", value: `$${tradeIncome.toFixed(AMOUNT_DECIMALS)}`, color: "var(--nw-accent-secondary)" },
                { label: "Cap Left", value: `$${limitRemaining.toFixed(AMOUNT_DECIMALS)}`, color: "var(--nw-accent-tertiary)" },
              ]}
            />
          </div>
        </div>

        {/* ── 3.5 WORKING CAP PROGRESS ── */}
        <div className="nw-glass-card rounded-3xl p-5">
          <WorkingLimitBar
            percentage={workingPercentage}
            totalLimit={totalWorkingLimit}
            used={workingUsed}
            remaining={workingLimitLeft}
          />
        </div>

        {/* ── 4. FINANCIAL & SYSTEM STRIP ── */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {systemStrip.map((item, idx) => {
            const Icon = item.icon;
            const heights = [38, 64, 48, 86, 58];
            return (
              <Link
                key={item.label}
                to={item.link}
                className="group nw-glass-card nw-beam-card rounded-2xl p-4 flex items-center justify-between gap-3 hover:border-[var(--nw-accent-primary)] transition-all relative overflow-hidden"
              >
                <div className="flex items-center gap-3 flex-1 relative z-10">
                  <div
                    className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0 border border-white/10 bg-white/[0.04]"
                    style={{ color: item.accent }}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-mono font-semibold leading-snug" style={{ color: "var(--nw-text-muted)" }}>
                      {item.label}
                    </p>
                    <p
                      className="text-lg font-black font-mono mt-0.5 whitespace-nowrap"
                      style={{ color: "var(--nw-text-primary)" }}
                    >
                      {item.val}
                    </p>
                  </div>
                </div>

                <div className="flex flex-col items-end justify-between self-stretch gap-2 shrink-0 relative z-10">
                  <ArrowUpRight className="w-4 h-4 opacity-50 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" style={{ color: item.accent }} />
                  <div className="hidden 2xl:flex items-end gap-1 h-5 opacity-45 group-hover:opacity-90 transition-opacity">
                    {heights.map((h, bIdx) => (
                      <span
                        key={bIdx}
                        className="w-1 rounded-full animate-pulse"
                        style={{
                          height: `${Math.max(30, (h + idx * 13) % 100)}%`,
                          backgroundColor: item.accent,
                          animationDelay: `${bIdx * 140}ms`,
                        }}
                      />
                    ))}
                  </div>
                </div>
              </Link>
            );
          })}
        </div>

        {/* ── 4.5 LAPSED INCOME (6 + 6) ── */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
          {lapsedCards.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.label} className="md:col-span-6 nw-glass-card rounded-2xl p-4 flex items-center gap-3">
                <div
                  className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0 border border-white/10 bg-white/[0.04]"
                  style={{ color: item.accent }}
                >
                  <Icon className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-mono font-semibold leading-snug" style={{ color: "var(--nw-text-muted)" }}>
                    {item.label}
                  </p>
                  <p className="text-lg font-black font-mono mt-0.5" style={{ color: "var(--nw-text-primary)" }}>
                    {item.val}
                  </p>
                  <p className="text-[10px] font-mono" style={{ color: "var(--nw-text-muted)" }}>
                    {item.sub}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* ── 5. LIVE MARKET CHART ── */}
        <div className="nw-glow-border rounded-3xl p-5 nw-glass flex flex-col justify-between gap-3 w-full">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <div
                className="w-9 h-9 rounded-xl flex items-center justify-center border"
                style={{
                  backgroundColor: "rgba(var(--nw-accent-primary-rgb), 0.12)",
                  borderColor: "rgba(var(--nw-accent-primary-rgb), 0.3)",
                  color: "var(--nw-accent-primary)",
                }}
              >
                <Activity className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-sm sm:text-base font-extrabold" style={{ color: "var(--nw-text-primary)" }}>
                  Live Market Chart
                </h3>
                <p className="text-[11px] font-mono" style={{ color: "var(--nw-text-muted)" }}>
                  Real-time BTC / USDT market feed
                </p>
              </div>
            </div>
            <span
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-mono font-bold uppercase border"
              style={{
                backgroundColor: "rgba(var(--nw-accent-primary-rgb), 0.12)",
                borderColor: "rgba(var(--nw-accent-primary-rgb), 0.3)",
                color: "var(--nw-accent-primary)",
              }}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-ping" />
              LIVE FEED
            </span>
          </div>
          <CryptoAdvancedChart symbol="BINANCE:BTCUSDT" height={420} />
        </div>

        {/* ── 6. TRANSACTIONS LEDGER ── */}
        <div className="w-full">
          <UserTransactions />
        </div>
      </div>
      <Loader isLoading={loading} />
    </div>
  );
}