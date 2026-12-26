// /* eslint-disable no-unused-vars */
// import React, { useState, useEffect, useMemo } from "react";
// import { useDispatch, useSelector } from "react-redux";
// import { motion, AnimatePresence } from "framer-motion";
// import {
//   Trophy,
//   Lock,
//   CheckCircle,
//   Gift,
//   TrendingUp,
//   Zap,
//   Star,
//   ShieldCheck,
//   Check,
//   AlertCircle,
//   Flame,
//   Wallet,
// } from "lucide-react";
// import { fetchUserRewards, fetchUserBusiness } from "../../../redux/rewardSlice";

// const isOn = (v) => Number(v) === 1;
// const money = (v) => Number(v || 0).toLocaleString("en-US");

// const LevelCompleteModal = ({ count, onClose }) => {
//   if (!count) return null;
//   return (
//     <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
//       <motion.div
//         initial={{ opacity: 0, scale: 0.9, y: 20 }}
//         animate={{ opacity: 1, scale: 1, y: 0 }}
//         className="nw-glow-border rounded-3xl p-8 w-full max-w-sm nw-glass relative overflow-hidden text-center"
//       >
//         <div className="flex flex-col items-center">
//           <div
//             className="w-16 h-16 rounded-2xl flex items-center justify-center mb-5 shadow-lg"
//             style={{
//               background:
//                 "linear-gradient(100deg, var(--nw-accent-primary), var(--nw-accent-secondary))",
//               color: "var(--nw-bg-primary)",
//             }}
//           >
//             <Trophy size={30} />
//           </div>
//           <h3
//             className="text-2xl font-extrabold uppercase mb-2"
//             style={{ color: "var(--nw-text-primary)" }}
//           >
//             Level Complete!
//           </h3>
//           <p className="text-sm mb-6" style={{ color: "var(--nw-text-secondary)" }}>
//             You completed {count} new reward {count === 1 ? "level" : "levels"}.
//             Your monthly salary has been updated.
//           </p>
//           <button
//             onClick={onClose}
//             className="w-full py-3 rounded-xl font-mono font-bold text-xs uppercase tracking-wider cursor-pointer"
//             style={{
//               background:
//                 "linear-gradient(100deg, var(--nw-accent-primary), var(--nw-accent-secondary))",
//               color: "var(--nw-bg-primary)",
//             }}
//           >
//             Continue
//           </button>
//         </div>
//       </motion.div>
//     </div>
//   );
// };

// export default function Rewards() {
//   const dispatch = useDispatch();
//   const { auth } = useSelector((s) => s.auth);
//   const { rewards: rawRewards, loading, totalBusiness } = useSelector(
//     (s) => s.rewards
//   );

//   const [selectedReward, setSelectedReward] = useState(null);
//   const [newLevels, setNewLevels] = useState(0);

//   useEffect(() => {
//     if (auth?.id) {
//       dispatch(fetchUserRewards(auth.id));
//       dispatch(fetchUserBusiness(auth.id));
//     }
//   }, [dispatch, auth?.id]);

//   const rewards = useMemo(
//     () => (rawRewards ? [...rawRewards].sort((a, b) => a.level - b.level) : null),
//     [rawRewards]
//   );

//   useEffect(() => {
//     if (!auth?.id || !rewards) return;
//     const done = rewards.filter((r) => isOn(r.is_completed)).length;
//     const key = `rewards_completed_${auth.id}`;
//     let saved = null;
//     try {
//       saved = localStorage.getItem(key);
//     } catch {
//       /* ignore */
//     }
//     if (saved !== null && done > Number(saved))
//       setNewLevels(done - Number(saved));
//     try {
//       localStorage.setItem(key, String(done));
//     } catch {
//       /* ignore */
//     }
//   }, [rewards, auth?.id]);

//   if (loading && !rewards) {
//     return (
//       <div className="min-h-screen bg-transparent flex justify-center items-center">
//         <div
//           className="w-12 h-12 border-4 border-white/10 rounded-full animate-spin"
//           style={{ borderTopColor: "var(--nw-accent-primary)" }}
//         />
//       </div>
//     );
//   }

//   const activeRewards =
//     rewards?.filter((r) => isOn(r.is_active) && !isOn(r.is_completed)) || [];
//   const completedRewards =
//     rewards?.filter((r) => isOn(r.is_completed)) || [];
//   const totalRewardsCount = rewards?.length || 0;
//   const completedCount = completedRewards.length;
//   const allDone = totalRewardsCount > 0 && completedCount === totalRewardsCount;

//   const latestCompleted = completedRewards.length
//     ? completedRewards[completedRewards.length - 1]
//     : null;

//   const legs = totalBusiness?.legs || [];
//   const legsAchieved = legs.filter((l) => l.achieved).length;
//   const legName = (leg, idx) =>
//     idx === 0 || leg.label === "leg1"
//       ? "Leg 1 (Strongest)"
//       : "Leg 2 (All Others)";

//   return (
//     <div className="min-h-screen bg-transparent p-4 md:p-6 font-sans relative overflow-x-hidden pb-16">
//       <div className="max-w-[1600px] mx-auto relative z-10 space-y-6">
//         {/* ── 1. TOP BENTO SPLIT: REWARDS HERO + 4 STATS ── */}
//         <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-stretch">
//           <motion.div
//             initial={{ opacity: 0, y: 16 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.45 }}
//             className="xl:col-span-5 nw-glow-border rounded-3xl p-6 sm:p-7 nw-glass flex flex-col justify-between gap-5 relative overflow-hidden"
//           >
//             {/* Ambient animated orb */}
//             <motion.div
//               animate={{ scale: [1, 1.18, 1], opacity: [0.16, 0.28, 0.16] }}
//               transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
//               className="pointer-events-none absolute -top-12 -right-12 w-48 h-48 rounded-full blur-3xl"
//               style={{ background: "var(--nw-accent-primary)" }}
//             />

//             <div className="flex items-start justify-between gap-4 relative z-10">
//               <div className="flex items-center gap-4">
//                 <motion.div
//                   animate={{ y: [0, -4, 0] }}
//                   transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
//                   className="w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 relative"
//                   style={{
//                     background:
//                       "linear-gradient(100deg, var(--nw-accent-primary), var(--nw-accent-secondary))",
//                     color: "var(--nw-bg-primary)",
//                     boxShadow: "0 0 24px rgba(34,211,238,0.3)",
//                   }}
//                 >
//                   <Trophy size={28} />
//                 </motion.div>
//                 <div>
//                   <span
//                     className="inline-flex items-center gap-1.5 text-[10px] font-mono font-bold uppercase tracking-widest"
//                     style={{ color: "var(--nw-accent-tertiary)" }}
//                   >
//                     <Star size={12} /> Starter Plan
//                   </span>
//                   <h1
//                     className="text-2xl sm:text-3xl font-extrabold tracking-tight"
//                     style={{
//                       fontFamily: "var(--font-display)",
//                       color: "var(--nw-text-primary)",
//                     }}
//                   >
//                     Rewards <span className="nw-text-gradient">Portal</span>
//                   </h1>
//                 </div>
//               </div>

//               <span
//                 className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-mono font-bold uppercase border border-white/10 bg-white/[0.04]"
//                 style={{ color: "var(--nw-accent-primary)" }}
//               >
//                 <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-ping" />
//                 Live Sync
//               </span>
//             </div>

//             {totalBusiness && (
//               <div className="p-4 rounded-2xl border border-white/10 bg-black/35 flex items-center justify-between gap-4 relative z-10 overflow-hidden">
//                 <div>
//                   <p
//                     className="text-[10px] font-mono uppercase tracking-widest"
//                     style={{ color: "var(--nw-text-muted)" }}
//                   >
//                     Lifetime Business
//                   </p>
//                   <p className="text-2xl sm:text-3xl font-black font-mono nw-text-gradient mt-0.5">
//                     ${money(totalBusiness?.totalLifetimeBusiness)}
//                   </p>
//                 </div>
//                 <div className="flex items-center gap-3">
//                   <svg width="76" height="30" viewBox="0 0 76 30" className="opacity-85">
//                     <defs>
//                       <linearGradient id="rwHeroGrad" x1="0" y1="0" x2="1" y2="0">
//                         <stop offset="0%" stopColor="#22d3ee" />
//                         <stop offset="100%" stopColor="#6366f1" />
//                       </linearGradient>
//                     </defs>
//                     <motion.path
//                       d="M2 24 Q 16 20, 26 14 T 48 12 T 74 4"
//                       fill="none"
//                       stroke="url(#rwHeroGrad)"
//                       strokeWidth="2.5"
//                       strokeLinecap="round"
//                       initial={{ pathLength: 0 }}
//                       animate={{ pathLength: 1 }}
//                       transition={{ duration: 1.2, ease: "easeOut" }}
//                     />
//                   </svg>
//                   <TrendingUp
//                     className="w-6 h-6 shrink-0"
//                     style={{ color: "var(--nw-accent-primary)" }}
//                   />
//                 </div>
//               </div>
//             )}
//           </motion.div>

//           {/* Right: 4 KPI Cards */}
//           {totalBusiness && (
//             <div className="xl:col-span-7 grid grid-cols-2 sm:grid-cols-4 gap-4">
//               {[
//                 {
//                   label: "Levels Done",
//                   value: `${completedCount}/${totalRewardsCount}`,
//                   sub: `${Math.round((completedCount / (totalRewardsCount || 1)) * 100)}% Cleared`,
//                   icon: CheckCircle,
//                   accent: "var(--nw-accent-primary)",
//                   hex: "#22d3ee",
//                   bars: [35, 55, 45, 70, 60, 85, 95],
//                 },
//                 {
//                   label: "Current Level",
//                   value: activeRewards[0]?.level ?? (allDone ? "Max" : "-"),
//                   sub: allDone ? "All Unlocked" : "Active Tier",
//                   icon: Zap,
//                   accent: "var(--nw-accent-secondary)",
//                   hex: "#818cf8",
//                   bars: [40, 60, 80, 55, 90, 75, 100],
//                 },
//                 {
//                   label: "Legs Met",
//                   value: `${legsAchieved}/${legs.length || 2}`,
//                   sub: legsAchieved === (legs.length || 2) ? "Qualified" : "In Progress",
//                   icon: Flame,
//                   accent: "var(--nw-accent-tertiary)",
//                   hex: "#f59e0b",
//                   bars: [85, 65, 50, 75, 40, 60, 70],
//                 },
//                 {
//                   label: "Monthly Salary",
//                   value: latestCompleted
//                     ? `$${money(
//                         latestCompleted.month_salary ||
//                           latestCompleted.salary ||
//                           latestCompleted.day_salary
//                       )}`
//                     : "$0",
//                   sub: "Recurring Payout",
//                   icon: Wallet,
//                   accent: "var(--nw-accent-primary)",
//                   hex: "#22d3ee",
//                   bars: [25, 40, 52, 68, 60, 82, 92],
//                 },
//               ].map((s, idx) => (
//                 <motion.div
//                   key={s.label}
//                   initial={{ opacity: 0, y: 16 }}
//                   animate={{ opacity: 1, y: 0 }}
//                   transition={{ duration: 0.4, delay: idx * 0.07 }}
//                   whileHover={{ y: -3 }}
//                   className="nw-glass-card rounded-2xl p-4 sm:p-5 flex flex-col justify-between gap-3 relative overflow-hidden group"
//                 >
//                   <div
//                     className="pointer-events-none absolute -bottom-8 -right-8 w-24 h-24 rounded-full blur-2xl opacity-20 group-hover:opacity-40 transition-opacity"
//                     style={{ background: s.hex }}
//                   />

//                   <div className="flex items-center justify-between relative z-10">
//                     <span
//                       className="text-[10px] font-mono uppercase tracking-wider"
//                       style={{ color: "var(--nw-text-muted)" }}
//                     >
//                       {s.label}
//                     </span>
//                     <div
//                       className="w-8 h-8 rounded-xl flex items-center justify-center border border-white/10 bg-white/[0.04]"
//                       style={{ color: s.accent }}
//                     >
//                       <s.icon size={16} />
//                     </div>
//                   </div>

//                   {/* Animated Mini Visualizer Bars */}
//                   <div className="flex items-end gap-1.5 h-10 my-1 relative z-10">
//                     {s.bars.map((h, bIdx) => (
//                       <motion.div
//                         key={bIdx}
//                         initial={{ height: 4 }}
//                         animate={{ height: [`${Math.max(18, h - 18)}%`, `${h}%`, `${Math.max(22, h - 10)}%`] }}
//                         transition={{
//                           duration: 2.4 + bIdx * 0.2,
//                           repeat: Infinity,
//                           repeatType: "reverse",
//                           ease: "easeInOut",
//                           delay: bIdx * 0.08,
//                         }}
//                         className="flex-1 rounded-full opacity-75"
//                         style={{
//                           background: `linear-gradient(180deg, ${s.hex}, rgba(255,255,255,0.06))`,
//                         }}
//                       />
//                     ))}
//                   </div>

//                   <div className="relative z-10">
//                     <p
//                       className="text-2xl sm:text-3xl font-black font-mono leading-none"
//                       style={{ color: "var(--nw-text-primary)" }}
//                     >
//                       {s.value}
//                     </p>
//                     <p
//                       className="text-[10px] font-mono mt-1.5"
//                       style={{ color: s.hex }}
//                     >
//                       {s.sub}
//                     </p>
//                   </div>
//                 </motion.div>
//               ))}
//             </div>
//           )}
//         </div>

//         {/* ── 2. LEG PERFORMANCE (2-COLUMN BENTO) ── */}
//         {legs.length > 0 && (
//           <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
//             {legs.map((leg, idx) => {
//               const rawPct = (leg.totalBusiness / (leg.required || 1)) * 100;
//               const cappedPct = Math.min(rawPct, 100);
//               const isMet = leg.achieved;
//               const isExceeded = rawPct >= 150;
//               const strokeColor = isExceeded ? "#f59e0b" : "#22d3ee";
//               const radius = 24;
//               const circ = 2 * Math.PI * radius;
//               const dashOffset = circ - (cappedPct / 100) * circ;

//               return (
//                 <motion.div
//                   key={leg.label || idx}
//                   initial={{ opacity: 0, y: 16 }}
//                   animate={{ opacity: 1, y: 0 }}
//                   transition={{ duration: 0.45, delay: 0.1 + idx * 0.1 }}
//                   whileHover={{ y: -2 }}
//                   className="nw-glass-card rounded-3xl p-6 space-y-4 relative overflow-hidden"
//                 >
//                   <div
//                     className="pointer-events-none absolute -top-12 -right-12 w-36 h-36 rounded-full blur-3xl opacity-15"
//                     style={{ background: strokeColor }}
//                   />

//                   <div className="flex items-center justify-between gap-3 relative z-10">
//                     <span
//                       className="text-xs font-mono font-bold uppercase tracking-widest"
//                       style={{ color: "var(--nw-text-secondary)" }}
//                     >
//                       {legName(leg, idx)}
//                     </span>
//                     <span
//                       className="px-3 py-1 rounded-full text-[10px] font-mono font-bold uppercase border"
//                       style={{
//                         borderColor: isExceeded
//                           ? "rgba(var(--nw-accent-tertiary-rgb), 0.35)"
//                           : "rgba(var(--nw-accent-primary-rgb), 0.35)",
//                         backgroundColor: isExceeded
//                           ? "rgba(var(--nw-accent-tertiary-rgb), 0.12)"
//                           : "rgba(var(--nw-accent-primary-rgb), 0.12)",
//                         color: isExceeded
//                           ? "var(--nw-accent-tertiary)"
//                           : "var(--nw-accent-primary)",
//                       }}
//                     >
//                       {isExceeded
//                         ? "✦ Exceeded"
//                         : isMet
//                         ? "✓ Goal Met"
//                         : `${Math.round(cappedPct)}% Progress`}
//                     </span>
//                   </div>

//                   <div className="flex items-center justify-between gap-4 relative z-10">
//                     <div>
//                       <p
//                         className="text-[10px] font-mono uppercase"
//                         style={{ color: "var(--nw-text-muted)" }}
//                       >
//                         Available Business
//                       </p>
//                       <p
//                         className="text-2xl sm:text-3xl font-black font-mono mt-0.5"
//                         style={{ color: "var(--nw-text-primary)" }}
//                       >
//                         ${money(leg.totalBusiness)}
//                       </p>
//                     </div>

//                     {/* Animated Circular Radial Gauge */}
//                     <div className="relative w-16 h-16 shrink-0 flex items-center justify-center">
//                       <svg className="w-16 h-16 -rotate-90" viewBox="0 0 60 60">
//                         <circle
//                           cx="30"
//                           cy="30"
//                           r={radius}
//                           fill="none"
//                           stroke="rgba(255,255,255,0.08)"
//                           strokeWidth="5"
//                         />
//                         <motion.circle
//                           cx="30"
//                           cy="30"
//                           r={radius}
//                           fill="none"
//                           stroke={strokeColor}
//                           strokeWidth="5"
//                           strokeLinecap="round"
//                           strokeDasharray={circ}
//                           initial={{ strokeDashoffset: circ }}
//                           animate={{ strokeDashoffset: dashOffset }}
//                           transition={{ duration: 1, ease: "easeOut" }}
//                         />
//                       </svg>
//                       <span
//                         className="absolute text-[11px] font-mono font-bold"
//                         style={{ color: strokeColor }}
//                       >
//                         {Math.round(cappedPct)}%
//                       </span>
//                     </div>
//                   </div>

//                   <div className="space-y-2 relative z-10">
//                     <div className="h-2.5 rounded-full bg-white/10 overflow-hidden relative">
//                       <motion.div
//                         initial={{ width: 0 }}
//                         animate={{ width: `${cappedPct}%` }}
//                         transition={{ duration: 0.9, ease: "easeOut" }}
//                         className="h-full rounded-full relative overflow-hidden"
//                         style={{
//                           background:
//                             "linear-gradient(90deg, var(--nw-accent-primary), var(--nw-accent-secondary), var(--nw-accent-tertiary))",
//                         }}
//                       >
//                         <motion.div
//                           animate={{ x: ["-100%", "200%"] }}
//                           transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
//                           className="absolute inset-0 w-1/2 bg-gradient-to-r from-transparent via-white/40 to-transparent"
//                         />
//                       </motion.div>
//                     </div>
//                     <div className="flex justify-between text-[11px] font-mono">
//                       <span style={{ color: "var(--nw-text-muted)" }}>
//                         Req: ${money(leg.required)}
//                       </span>
//                       {isExceeded ? (
//                         <span style={{ color: "var(--nw-accent-tertiary)" }}>
//                           +{money(leg.totalBusiness - leg.required)} Overflow
//                         </span>
//                       ) : (
//                         <span style={{ color: "var(--nw-text-muted)" }}>
//                           Remaining: ${money(Math.max(0, (leg.required || 0) - (leg.totalBusiness || 0)))}
//                         </span>
//                       )}
//                     </div>
//                   </div>
//                 </motion.div>
//               );
//             })}
//           </div>
//         )}

//         {/* ── 3. VERTICAL STACKED FULL-WIDTH: REWARD JOURNEY MAP + ACTIVE LEVEL POD ── */}
//         <div className="flex flex-col gap-5">
//           {rewards?.length > 0 && (() => {
//             const previewReward = selectedReward || activeRewards[0] || rewards[0];
//             return (
//               <motion.div
//                 initial={{ opacity: 0, y: 16 }}
//                 animate={{ opacity: 1, y: 0 }}
//                 transition={{ duration: 0.45, delay: 0.15 }}
//                 className="w-full nw-glass-card rounded-3xl p-6 flex flex-col justify-between gap-5 relative overflow-hidden"
//               >
//                 <div className="flex flex-wrap items-center justify-between gap-3">
//                   <div className="flex items-center gap-2.5">
//                     <h2
//                       className="text-base sm:text-lg font-extrabold flex items-center gap-2"
//                       style={{ color: "var(--nw-text-primary)" }}
//                     >
//                       <Star
//                         className="w-5 h-5"
//                         style={{ color: "var(--nw-accent-tertiary)" }}
//                       />
//                       Reward Journey
//                     </h2>
//                     <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono bg-white/[0.05] border border-white/10 text-cyan-300">
//                       {rewards.length} Milestones
//                     </span>
//                   </div>
//                   <span
//                     className="text-[11px] font-mono"
//                     style={{ color: "var(--nw-text-muted)" }}
//                   >
//                     Click any level to inspect
//                   </span>
//                 </div>

//                 <div className="overflow-x-auto py-3 scrollbar-hide">
//                   <div className="flex items-center min-w-max px-1">
//                     {rewards.map((reward, i) => {
//                       const isCompleted = isOn(reward.is_completed);
//                       const isActive = isOn(reward.is_active) && !isCompleted;
//                       const isLast = i === rewards.length - 1;
//                       const isSelected = previewReward?.id === reward.id;

//                       return (
//                         <div key={reward.id} className="flex items-center">
//                           <motion.button
//                             whileHover={{ scale: 1.07, y: -2 }}
//                             whileTap={{ scale: 0.96 }}
//                             onClick={() => setSelectedReward(reward)}
//                             className="flex flex-col items-center gap-2.5 px-3 cursor-pointer relative"
//                           >
//                             {isActive && (
//                               <motion.span
//                                 animate={{ scale: [1, 1.35, 1], opacity: [0.55, 0, 0.55] }}
//                                 transition={{ duration: 2, repeat: Infinity }}
//                                 className="absolute top-0 w-12 h-12 rounded-2xl pointer-events-none"
//                                 style={{
//                                   background: "var(--nw-accent-primary)",
//                                   filter: "blur(8px)",
//                                 }}
//                               />
//                             )}
//                             <div
//                               className={`w-12 h-12 rounded-2xl flex items-center justify-center border transition-all relative z-10 ${
//                                 isSelected ? "ring-2 ring-[#22d3ee]" : ""
//                               }`}
//                               style={{
//                                 background:
//                                   isActive || isCompleted
//                                     ? "linear-gradient(100deg, var(--nw-accent-primary), var(--nw-accent-secondary))"
//                                     : "rgba(5,7,14,0.65)",
//                                 borderColor: isSelected
//                                   ? "var(--nw-accent-primary)"
//                                   : "var(--nw-border-strong)",
//                                 color:
//                                   isActive || isCompleted
//                                     ? "var(--nw-bg-primary)"
//                                     : "var(--nw-text-muted)",
//                               }}
//                             >
//                               {isCompleted ? (
//                                 <CheckCircle size={20} />
//                               ) : isActive ? (
//                                 <Zap size={20} />
//                               ) : (
//                                 <Lock size={18} />
//                               )}
//                             </div>

//                             <div className="text-center">
//                               <p
//                                 className="text-[11px] font-bold truncate w-20 uppercase"
//                                 style={{ color: "var(--nw-text-primary)" }}
//                               >
//                                 {reward.title?.split(" ").slice(0, 2).join(" ")}
//                               </p>
//                               <p
//                                 className="text-[10px] font-mono"
//                                 style={{ color: "var(--nw-accent-primary)" }}
//                               >
//                                 $
//                                 {money(
//                                   reward.day_salary ??
//                                     reward.salary ??
//                                     reward.month_salary
//                                 )}
//                                 /day
//                               </p>
//                             </div>
//                           </motion.button>

//                           {!isLast && (
//                             <div className="w-10 h-1 rounded-full bg-white/10 overflow-hidden relative">
//                               {isCompleted ? (
//                                 <motion.div
//                                   initial={{ width: 0 }}
//                                   animate={{ width: "100%" }}
//                                   transition={{ duration: 0.6, delay: i * 0.05 }}
//                                   className="h-full"
//                                   style={{
//                                     backgroundColor: "var(--nw-accent-primary)",
//                                   }}
//                                 />
//                               ) : isActive ? (
//                                 <motion.div
//                                   animate={{ x: ["-100%", "200%"] }}
//                                   transition={{ duration: 1.8, repeat: Infinity, ease: "linear" }}
//                                   className="h-full w-1/2 rounded-full"
//                                   style={{ backgroundColor: "var(--nw-accent-primary)" }}
//                                 />
//                               ) : null}
//                             </div>
//                           )}
//                         </div>
//                       );
//                     })}
//                   </div>
//                 </div>

//                 <AnimatePresence mode="wait">
//                   {previewReward && (
//                     <motion.div
//                       key={previewReward.id}
//                       initial={{ opacity: 0, y: 8 }}
//                       animate={{ opacity: 1, y: 0 }}
//                       exit={{ opacity: 0 }}
//                       className="p-4 rounded-2xl border border-white/10 bg-black/35 flex flex-wrap items-center justify-between gap-4"
//                     >
//                       <div className="flex items-center gap-3">
//                         <div className="w-10 h-10 rounded-xl flex items-center justify-center bg-cyan-500/10 border border-cyan-400/20">
//                           <Gift
//                             className="w-5 h-5"
//                             style={{ color: "var(--nw-accent-primary)" }}
//                           />
//                         </div>
//                         <div>
//                           <h4
//                             className="text-sm font-bold uppercase"
//                             style={{ color: "var(--nw-text-primary)" }}
//                           >
//                             {previewReward.title}
//                           </h4>
//                           <p
//                             className="text-xs font-mono"
//                             style={{ color: "var(--nw-text-secondary)" }}
//                           >
//                             Salary: $
//                             {money(
//                               previewReward.month_salary ||
//                                 previewReward.salary ||
//                                 previewReward.day_salary
//                             )}{" "}
//                             {previewReward.milestone_reward
//                               ? `• Bonus: ${previewReward.milestone_reward}`
//                               : ""}
//                           </p>
//                         </div>
//                       </div>
//                       {previewReward.threshold && (
//                         <div className="text-right font-mono">
//                           <p
//                             className="text-[10px] uppercase"
//                             style={{ color: "var(--nw-text-muted)" }}
//                           >
//                             Target
//                           </p>
//                           <p
//                             className="text-sm font-black"
//                             style={{ color: "var(--nw-accent-tertiary)" }}
//                           >
//                             ${money(previewReward.threshold)} / leg
//                           </p>
//                         </div>
//                       )}
//                     </motion.div>
//                   )}
//                 </AnimatePresence>
//               </motion.div>
//             );
//           })()}

//           {/* Full-Width Current Level + Status Pod */}
//           <div className="w-full flex flex-col gap-5">
//             {activeRewards.map((reward) => {
//               const qualifies = !!totalBusiness?.qualifies;
//               return (
//                 <motion.div
//                   key={reward.id}
//                   initial={{ opacity: 0, y: 16 }}
//                   animate={{ opacity: 1, y: 0 }}
//                   transition={{ duration: 0.45, delay: 0.2 }}
//                   className="nw-glow-border rounded-3xl p-6 nw-glass flex-1 flex flex-col justify-between gap-4 relative overflow-hidden"
//                 >
//                   <motion.div
//                     animate={{ opacity: [0.1, 0.22, 0.1] }}
//                     transition={{ duration: 4, repeat: Infinity }}
//                     className="pointer-events-none absolute -top-10 -right-10 w-36 h-36 rounded-full blur-3xl"
//                     style={{ background: "var(--nw-accent-secondary)" }}
//                   />

//                   <div className="flex items-center justify-between gap-4 relative z-10">
//                     <div className="flex items-center gap-4">
//                       <motion.div
//                         animate={{ rotate: [0, 4, -4, 0] }}
//                         transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
//                         className="w-12 h-12 rounded-2xl flex items-center justify-center shrink-0"
//                         style={{
//                           background:
//                             "linear-gradient(100deg, var(--nw-accent-primary), var(--nw-accent-secondary))",
//                           color: "var(--nw-bg-primary)",
//                         }}
//                       >
//                         <Trophy size={24} />
//                       </motion.div>
//                       <div>
//                         <span
//                           className="text-[10px] font-mono uppercase tracking-widest"
//                           style={{ color: "var(--nw-accent-primary)" }}
//                         >
//                           Current Challenge
//                         </span>
//                         <h3
//                           className="text-xl font-extrabold uppercase"
//                           style={{ color: "var(--nw-text-primary)" }}
//                         >
//                           {reward.title}
//                         </h3>
//                       </div>
//                     </div>
//                   </div>

//                   <div className="flex flex-wrap items-center gap-3 text-xs font-mono relative z-10">
//                     <span
//                       className="px-3 py-1 rounded-full border"
//                       style={{
//                         borderColor: "rgba(var(--nw-accent-tertiary-rgb), 0.35)",
//                         color: "var(--nw-accent-tertiary)",
//                       }}
//                     >
//                       ${money(reward.day_salary)} / day
//                     </span>
//                     {reward.milestone_reward && (
//                       <span
//                         className="px-3 py-1 rounded-full border"
//                         style={{
//                           borderColor: "var(--nw-border-strong)",
//                           color: "var(--nw-text-secondary)",
//                         }}
//                       >
//                         Bonus: {reward.milestone_reward}
//                       </span>
//                     )}
//                   </div>

//                   <div className="p-3.5 rounded-xl border border-white/10 bg-black/30 flex items-center gap-3 relative z-10">
//                     {qualifies ? (
//                       <Check
//                         className="w-5 h-5 shrink-0"
//                         style={{ color: "var(--nw-accent-primary)" }}
//                       />
//                     ) : (
//                       <AlertCircle
//                         className="w-5 h-5 shrink-0 animate-pulse"
//                         style={{ color: "var(--nw-accent-tertiary)" }}
//                       />
//                     )}
//                     <p
//                       className="text-xs font-medium"
//                       style={{ color: "var(--nw-text-secondary)" }}
//                     >
//                       {qualifies
//                         ? "Target met. Your level completes in the next daily update."
//                         : "Both legs need to reach their target."}
//                     </p>
//                   </div>
//                 </motion.div>
//               );
//             })}

//             <motion.div
//               initial={{ opacity: 0, y: 14 }}
//               animate={{ opacity: 1, y: 0 }}
//               transition={{ duration: 0.45, delay: 0.25 }}
//               className="nw-glass-card rounded-2xl p-5 flex items-center gap-4"
//             >
//               <ShieldCheck
//                 className="w-7 h-7 shrink-0"
//                 style={{ color: "var(--nw-accent-primary)" }}
//               />
//               <div>
//                 <p
//                   className="text-sm font-bold uppercase"
//                   style={{ color: "var(--nw-text-primary)" }}
//                 >
//                   {allDone ? "All Levels Completed" : "Complete Your Journey"}
//                 </p>
//                 <p
//                   className="text-xs mt-0.5"
//                   style={{ color: "var(--nw-text-secondary)" }}
//                 >
//                   Levels complete automatically once both legs reach their target.
//                 </p>
//               </div>
//             </motion.div>
//           </div>
//         </div>

//         {/* ── 4. ALL REWARDS MILESTONES GRID (UNLOCKED / IN PROGRESS vs LOCKED) ── */}
//         {rewards?.length > 0 && (
//           <div className="space-y-4">
//             <div className="flex flex-wrap items-center justify-between gap-3">
//               <div className="flex items-center gap-2.5">
//                 <Trophy className="w-5 h-5 text-amber-400" />
//                 <h2 className="text-lg sm:text-xl font-extrabold uppercase tracking-tight" style={{ color: "var(--nw-text-primary)" }}>
//                   All Reward Milestones ({rewards.slice(0, 12).length})
//                 </h2>
//               </div>
//               <span className="text-xs font-mono" style={{ color: "var(--nw-text-muted)" }}>
//                 Active &amp; Completed tiers are unlocked
//               </span>
//             </div>

//             <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
//               {rewards.slice(0, 12).map((reward, idx) => {
//                 const isCompleted = isOn(reward.is_completed);
//                 const isInProgress = isOn(reward.is_active) && !isCompleted;
//                 const isUnlocked = isCompleted || isInProgress;
//                 const salaryVal = reward.day_salary ?? reward.salary ?? reward.month_salary ?? 0;

//                 return (
//                   <div
//                     key={reward.id || idx}
//                     onClick={() => setSelectedReward(reward)}
//                     className={`rounded-2xl p-5 border transition-all cursor-pointer flex flex-col justify-between gap-4 ${
//                       isUnlocked
//                         ? "nw-glow-border nw-glass bg-[#0b1224]/90"
//                         : "nw-glass-card border-white/10 opacity-75 hover:opacity-100"
//                     }`}
//                   >
//                     <div className="flex items-start justify-between gap-2">
//                       <div>
//                         <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-slate-400">
//                           Level {reward.level || idx + 1}
//                         </span>
//                         <h3 className="text-base font-extrabold uppercase text-slate-100 mt-0.5">
//                           {reward.title}
//                         </h3>
//                       </div>
//                       <span
//                         className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[10px] font-mono font-bold uppercase border shrink-0 ${
//                           isCompleted
//                             ? "bg-emerald-500/15 border-emerald-400/35 text-emerald-300"
//                             : isInProgress
//                             ? "bg-cyan-500/15 border-cyan-400/40 text-cyan-300"
//                             : "bg-white/[0.04] border-white/10 text-slate-400"
//                         }`}
//                       >
//                         {isUnlocked ? (
//                           <>
//                             <Zap className="w-3 h-3" />
//                             {isCompleted ? "Unlocked" : "Unlocked • Active"}
//                           </>
//                         ) : (
//                           <>
//                             <Lock className="w-3 h-3" />
//                             Locked
//                           </>
//                         )}
//                       </span>
//                     </div>

//                     <div className="grid grid-cols-2 gap-2.5 font-mono text-xs pt-2 border-t border-white/[0.08]">
//                       <div className="p-2.5 rounded-xl bg-black/35 border border-white/[0.06]">
//                         <span className="text-[9px] uppercase text-slate-400 block">Salary</span>
//                         <span className="text-sm font-black text-cyan-300">${money(salaryVal)}/day</span>
//                       </div>
//                       <div className="p-2.5 rounded-xl bg-black/35 border border-white/[0.06]">
//                         <span className="text-[9px] uppercase text-slate-400 block">Target / Leg</span>
//                         <span className="text-sm font-black text-amber-300">${money(reward.threshold)}</span>
//                       </div>
//                       <div className="col-span-2 p-2.5 rounded-xl bg-black/35 border border-emerald-500/20 flex items-center justify-between gap-2">
//                         <span className="text-[9px] uppercase text-slate-400">Reward Amount</span>
//                         <span className="text-sm font-black text-emerald-300">
//                           ${money(reward.reward_amount ?? 0)}
//                         </span>
//                       </div>
//                     </div>

//                     {reward.milestone_reward && (
//                       <div className="text-[11px] font-mono text-indigo-300 font-bold">
//                         Bonus: {reward.milestone_reward}
//                       </div>
//                     )}
//                   </div>
//                 );
//               })}
//             </div>
//           </div>
//         )}
//       </div>

//       <LevelCompleteModal count={newLevels} onClose={() => setNewLevels(0)} />
//     </div>
//   );
// }





/* eslint-disable no-unused-vars */
import React, { useState, useEffect, useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";
import { motion, AnimatePresence } from "framer-motion";
import {
  Trophy,
  Lock,
  CheckCircle,
  Gift,
  TrendingUp,
  Zap,
  Star,
  ShieldCheck,
  Check,
  AlertCircle,
  Flame,
  Wallet,
} from "lucide-react";
import { fetchUserRewards, fetchUserBusiness } from "../../../redux/rewardSlice";

const isOn = (v) => Number(v) === 1;
const money = (v) => Number(v || 0).toLocaleString("en-US");
// Level 1: business target, Level 2+: rank wale users ka target
const targetText = (r) =>
  Number(r.level) > 1
    ? `${r.required_count || 0} x R${r.required_rank || 0}`
    : `$${money(r.threshold)}`;

const LevelCompleteModal = ({ count, onClose }) => {
  if (!count) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        className="nw-glow-border rounded-3xl p-8 w-full max-w-sm nw-glass relative overflow-hidden text-center"
      >
        <div className="flex flex-col items-center">
          <div
            className="w-16 h-16 rounded-2xl flex items-center justify-center mb-5 shadow-lg"
            style={{
              background:
                "linear-gradient(100deg, var(--nw-accent-primary), var(--nw-accent-secondary))",
              color: "var(--nw-bg-primary)",
            }}
          >
            <Trophy size={30} />
          </div>
          <h3
            className="text-2xl font-extrabold uppercase mb-2"
            style={{ color: "var(--nw-text-primary)" }}
          >
            Level Complete!
          </h3>
          <p className="text-sm mb-6" style={{ color: "var(--nw-text-secondary)" }}>
            You completed {count} new reward {count === 1 ? "level" : "levels"}.
            Your daily salary has been updated.
          </p>
          <button
            onClick={onClose}
            className="w-full py-3 rounded-xl font-mono font-bold text-xs uppercase tracking-wider cursor-pointer"
            style={{
              background:
                "linear-gradient(100deg, var(--nw-accent-primary), var(--nw-accent-secondary))",
              color: "var(--nw-bg-primary)",
            }}
          >
            Continue
          </button>
        </div>
      </motion.div>
    </div>
  );
};

export default function Rewards() {
  const dispatch = useDispatch();
  const { auth } = useSelector((s) => s.auth);
  const { rewards: rawRewards, loading, totalBusiness } = useSelector(
    (s) => s.rewards
  );

  const [selectedReward, setSelectedReward] = useState(null);
  const [newLevels, setNewLevels] = useState(0);

  useEffect(() => {
    if (auth?.id) {
      // Pehle business (yahin level claim hota hai), phir rewards ki fresh list
      (async () => {
        await dispatch(fetchUserBusiness(auth.id));
        dispatch(fetchUserRewards(auth.id));
      })();
    }
  }, [dispatch, auth?.id]);

  const rewards = useMemo(
    () => (rawRewards ? [...rawRewards].sort((a, b) => a.level - b.level) : null),
    [rawRewards]
  );

  useEffect(() => {
    if (!auth?.id || !rewards) return;
    const done = rewards.filter((r) => isOn(r.is_completed)).length;
    const key = `rewards_completed_${auth.id}`;
    let saved = null;
    try {
      saved = localStorage.getItem(key);
    } catch {
      /* ignore */
    }
    if (saved !== null && done > Number(saved))
      setNewLevels(done - Number(saved));
    try {
      localStorage.setItem(key, String(done));
    } catch {
      /* ignore */
    }
  }, [rewards, auth?.id]);

  if (loading && !rewards) {
    return (
      <div className="min-h-screen bg-transparent flex justify-center items-center">
        <div
          className="w-12 h-12 border-4 border-white/10 rounded-full animate-spin"
          style={{ borderTopColor: "var(--nw-accent-primary)" }}
        />
      </div>
    );
  }

  const activeRewards =
    rewards?.filter((r) => isOn(r.is_active) && !isOn(r.is_completed)) || [];
  const completedRewards =
    rewards?.filter((r) => isOn(r.is_completed)) || [];
  const totalRewardsCount = rewards?.length || 0;
  const completedCount = completedRewards.length;
  const allDone = totalRewardsCount > 0 && completedCount === totalRewardsCount;

  // Sirf wo level jiski salary abhi chal rahi hai
  const salaryReward = completedRewards.find((r) => isOn(r.salary_active));

  const isRank = totalBusiness?.qualificationType === "rank";
  const legs = totalBusiness?.legs || [];
  const legsAchieved = legs.filter((l) => l.achieved).length;
  const legName = (leg, idx) =>
    idx === 0 || leg.label === "leg1"
      ? "Leg 1 (Strongest)"
      : "Leg 2 (All Others)";

  return (
    <div className="min-h-screen bg-transparent p-4 md:p-6 font-sans relative overflow-x-hidden pb-16">
      <div className="max-w-[1600px] mx-auto relative z-10 space-y-6">
        {/* ── 1. TOP BENTO SPLIT: REWARDS HERO + 4 STATS ── */}
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-stretch">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="xl:col-span-5 nw-glow-border rounded-3xl p-6 sm:p-7 nw-glass flex flex-col justify-between gap-5 relative overflow-hidden"
          >
            {/* Ambient animated orb */}
            <motion.div
              animate={{ scale: [1, 1.18, 1], opacity: [0.16, 0.28, 0.16] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="pointer-events-none absolute -top-12 -right-12 w-48 h-48 rounded-full blur-3xl"
              style={{ background: "var(--nw-accent-primary)" }}
            />

            <div className="flex items-start justify-between gap-4 relative z-10">
              <div className="flex items-center gap-4">
                <motion.div
                  animate={{ y: [0, -4, 0] }}
                  transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                  className="w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 relative"
                  style={{
                    background:
                      "linear-gradient(100deg, var(--nw-accent-primary), var(--nw-accent-secondary))",
                    color: "var(--nw-bg-primary)",
                    boxShadow: "0 0 24px rgba(34,211,238,0.3)",
                  }}
                >
                  <Trophy size={28} />
                </motion.div>
                <div>
                  <span
                    className="inline-flex items-center gap-1.5 text-[10px] font-mono font-bold uppercase tracking-widest"
                    style={{ color: "var(--nw-accent-tertiary)" }}
                  >
                    <Star size={12} /> Starter Plan
                  </span>
                  <h1
                    className="text-2xl sm:text-3xl font-extrabold tracking-tight"
                    style={{
                      fontFamily: "var(--font-display)",
                      color: "var(--nw-text-primary)",
                    }}
                  >
                    Rewards <span className="nw-text-gradient">Portal</span>
                  </h1>
                </div>
              </div>

              <span
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-mono font-bold uppercase border border-white/10 bg-white/[0.04]"
                style={{ color: "var(--nw-accent-primary)" }}
              >
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-ping" />
                Live Sync
              </span>
            </div>

            {totalBusiness && (
              <div className="p-4 rounded-2xl border border-white/10 bg-black/35 flex items-center justify-between gap-4 relative z-10 overflow-hidden">
                <div>
                  <p
                    className="text-[10px] font-mono uppercase tracking-widest"
                    style={{ color: "var(--nw-text-muted)" }}
                  >
                    Lifetime Business
                  </p>
                  <p className="text-2xl sm:text-3xl font-black font-mono nw-text-gradient mt-0.5">
                    ${money(totalBusiness?.totalLifetimeBusiness)}
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <svg width="76" height="30" viewBox="0 0 76 30" className="opacity-85">
                    <defs>
                      <linearGradient id="rwHeroGrad" x1="0" y1="0" x2="1" y2="0">
                        <stop offset="0%" stopColor="#22d3ee" />
                        <stop offset="100%" stopColor="#6366f1" />
                      </linearGradient>
                    </defs>
                    <motion.path
                      d="M2 24 Q 16 20, 26 14 T 48 12 T 74 4"
                      fill="none"
                      stroke="url(#rwHeroGrad)"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ duration: 1.2, ease: "easeOut" }}
                    />
                  </svg>
                  <TrendingUp
                    className="w-6 h-6 shrink-0"
                    style={{ color: "var(--nw-accent-primary)" }}
                  />
                </div>
              </div>
            )}
          </motion.div>

          {/* Right: 4 KPI Cards */}
          {totalBusiness && (
            <div className="xl:col-span-7 grid grid-cols-2 sm:grid-cols-4 gap-4">
              {[
                {
                  label: "Levels Done",
                  value: `${completedCount}/${totalRewardsCount}`,
                  sub: `${Math.round((completedCount / (totalRewardsCount || 1)) * 100)}% Cleared`,
                  icon: CheckCircle,
                  accent: "var(--nw-accent-primary)",
                  hex: "#22d3ee",
                  bars: [35, 55, 45, 70, 60, 85, 95],
                },
                {
                  label: "Current Level",
                  value: activeRewards[0]?.level ?? (allDone ? "Max" : "-"),
                  sub: allDone ? "All Unlocked" : "Active Tier",
                  icon: Zap,
                  accent: "var(--nw-accent-secondary)",
                  hex: "#818cf8",
                  bars: [40, 60, 80, 55, 90, 75, 100],
                },
                {
                  label: "Legs Met",
                  value: `${legsAchieved}/${legs.length || 2}`,
                  sub: legsAchieved === (legs.length || 2) ? "Qualified" : "In Progress",
                  icon: Flame,
                  accent: "var(--nw-accent-tertiary)",
                  hex: "#f59e0b",
                  bars: [85, 65, 50, 75, 40, 60, 70],
                },
                {
                  label: "Daily Salary",
                  value: `$${money(salaryReward?.day_salary)}`,
                  sub: salaryReward ? "Per Day" : "Not Active",
                  icon: Wallet,
                  accent: "var(--nw-accent-primary)",
                  hex: "#22d3ee",
                  bars: [25, 40, 52, 68, 60, 82, 92],
                },
              ].map((s, idx) => (
                <motion.div
                  key={s.label}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: idx * 0.07 }}
                  whileHover={{ y: -3 }}
                  className="nw-glass-card rounded-2xl p-4 sm:p-5 flex flex-col justify-between gap-3 relative overflow-hidden group"
                >
                  <div
                    className="pointer-events-none absolute -bottom-8 -right-8 w-24 h-24 rounded-full blur-2xl opacity-20 group-hover:opacity-40 transition-opacity"
                    style={{ background: s.hex }}
                  />

                  <div className="flex items-center justify-between relative z-10">
                    <span
                      className="text-[10px] font-mono uppercase tracking-wider"
                      style={{ color: "var(--nw-text-muted)" }}
                    >
                      {s.label}
                    </span>
                    <div
                      className="w-8 h-8 rounded-xl flex items-center justify-center border border-white/10 bg-white/[0.04]"
                      style={{ color: s.accent }}
                    >
                      <s.icon size={16} />
                    </div>
                  </div>

                  {/* Animated Mini Visualizer Bars */}
                  <div className="flex items-end gap-1.5 h-10 my-1 relative z-10">
                    {s.bars.map((h, bIdx) => (
                      <motion.div
                        key={bIdx}
                        initial={{ height: 4 }}
                        animate={{ height: [`${Math.max(18, h - 18)}%`, `${h}%`, `${Math.max(22, h - 10)}%`] }}
                        transition={{
                          duration: 2.4 + bIdx * 0.2,
                          repeat: Infinity,
                          repeatType: "reverse",
                          ease: "easeInOut",
                          delay: bIdx * 0.08,
                        }}
                        className="flex-1 rounded-full opacity-75"
                        style={{
                          background: `linear-gradient(180deg, ${s.hex}, rgba(255,255,255,0.06))`,
                        }}
                      />
                    ))}
                  </div>

                  <div className="relative z-10">
                    <p
                      className="text-2xl sm:text-3xl font-black font-mono leading-none"
                      style={{ color: "var(--nw-text-primary)" }}
                    >
                      {s.value}
                    </p>
                    <p
                      className="text-[10px] font-mono mt-1.5"
                      style={{ color: s.hex }}
                    >
                      {s.sub}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>

        {/* ── 2. LEG PERFORMANCE (2-COLUMN BENTO) ── */}
        {legs.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {legs.map((leg, idx) => {
              const current = Number((isRank ? leg.rankCount : leg.totalBusiness) || 0);
              const unit = isRank ? "" : "$";
              const rawPct = (current / (leg.required || 1)) * 100;
              const cappedPct = Math.min(rawPct, 100);
              const isMet = leg.achieved;
              const isExceeded = rawPct >= 150;
              const strokeColor = isExceeded ? "#f59e0b" : "#22d3ee";
              const radius = 24;
              const circ = 2 * Math.PI * radius;
              const dashOffset = circ - (cappedPct / 100) * circ;

              return (
                <motion.div
                  key={leg.label || idx}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, delay: 0.1 + idx * 0.1 }}
                  whileHover={{ y: -2 }}
                  className="nw-glass-card rounded-3xl p-6 space-y-4 relative overflow-hidden"
                >
                  <div
                    className="pointer-events-none absolute -top-12 -right-12 w-36 h-36 rounded-full blur-3xl opacity-15"
                    style={{ background: strokeColor }}
                  />

                  <div className="flex items-center justify-between gap-3 relative z-10">
                    <span
                      className="text-xs font-mono font-bold uppercase tracking-widest"
                      style={{ color: "var(--nw-text-secondary)" }}
                    >
                      {legName(leg, idx)}
                    </span>
                    <span
                      className="px-3 py-1 rounded-full text-[10px] font-mono font-bold uppercase border"
                      style={{
                        borderColor: isExceeded
                          ? "rgba(var(--nw-accent-tertiary-rgb), 0.35)"
                          : "rgba(var(--nw-accent-primary-rgb), 0.35)",
                        backgroundColor: isExceeded
                          ? "rgba(var(--nw-accent-tertiary-rgb), 0.12)"
                          : "rgba(var(--nw-accent-primary-rgb), 0.12)",
                        color: isExceeded
                          ? "var(--nw-accent-tertiary)"
                          : "var(--nw-accent-primary)",
                      }}
                    >
                      {isExceeded
                        ? "✦ Exceeded"
                        : isMet
                        ? "✓ Goal Met"
                        : `${Math.round(cappedPct)}% Progress`}
                    </span>
                  </div>

                  <div className="flex items-center justify-between gap-4 relative z-10">
                    <div>
                      <p
                        className="text-[10px] font-mono uppercase"
                        style={{ color: "var(--nw-text-muted)" }}
                      >
                        {isRank ? `R${totalBusiness.requiredRank} Members` : "Available Business"}
                      </p>
                      <p
                        className="text-2xl sm:text-3xl font-black font-mono mt-0.5"
                        style={{ color: "var(--nw-text-primary)" }}
                      >
                        {unit}{money(current)}
                      </p>
                    </div>

                    {/* Animated Circular Radial Gauge */}
                    <div className="relative w-16 h-16 shrink-0 flex items-center justify-center">
                      <svg className="w-16 h-16 -rotate-90" viewBox="0 0 60 60">
                        <circle
                          cx="30"
                          cy="30"
                          r={radius}
                          fill="none"
                          stroke="rgba(255,255,255,0.08)"
                          strokeWidth="5"
                        />
                        <motion.circle
                          cx="30"
                          cy="30"
                          r={radius}
                          fill="none"
                          stroke={strokeColor}
                          strokeWidth="5"
                          strokeLinecap="round"
                          strokeDasharray={circ}
                          initial={{ strokeDashoffset: circ }}
                          animate={{ strokeDashoffset: dashOffset }}
                          transition={{ duration: 1, ease: "easeOut" }}
                        />
                      </svg>
                      <span
                        className="absolute text-[11px] font-mono font-bold"
                        style={{ color: strokeColor }}
                      >
                        {Math.round(cappedPct)}%
                      </span>
                    </div>
                  </div>

                  <div className="space-y-2 relative z-10">
                    <div className="h-2.5 rounded-full bg-white/10 overflow-hidden relative">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${cappedPct}%` }}
                        transition={{ duration: 0.9, ease: "easeOut" }}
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
                    <div className="flex justify-between text-[11px] font-mono">
                      <span style={{ color: "var(--nw-text-muted)" }}>
                        Req: {unit}{money(leg.required)}
                      </span>
                      {isExceeded ? (
                        <span style={{ color: "var(--nw-accent-tertiary)" }}>
                          +{money(current - leg.required)} Overflow
                        </span>
                      ) : (
                        <span style={{ color: "var(--nw-text-muted)" }}>
                          Remaining: {unit}{money(Math.max(0, (leg.required || 0) - current))}
                        </span>
                      )}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}

        {/* ── 3. VERTICAL STACKED FULL-WIDTH: REWARD JOURNEY MAP + ACTIVE LEVEL POD ── */}
        <div className="flex flex-col gap-5">
          {rewards?.length > 0 && (() => {
            const previewReward = selectedReward || activeRewards[0] || rewards[0];
            return (
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.15 }}
                className="w-full nw-glass-card rounded-3xl p-6 flex flex-col justify-between gap-5 relative overflow-hidden"
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <h2
                      className="text-base sm:text-lg font-extrabold flex items-center gap-2"
                      style={{ color: "var(--nw-text-primary)" }}
                    >
                      <Star
                        className="w-5 h-5"
                        style={{ color: "var(--nw-accent-tertiary)" }}
                      />
                      Reward Journey
                    </h2>
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono bg-white/[0.05] border border-white/10 text-cyan-300">
                      {rewards.length} Milestones
                    </span>
                  </div>
                  <span
                    className="text-[11px] font-mono"
                    style={{ color: "var(--nw-text-muted)" }}
                  >
                    Click any level to inspect
                  </span>
                </div>

                <div className="overflow-x-auto py-3 scrollbar-hide">
                  <div className="flex items-center min-w-max px-1">
                    {rewards.map((reward, i) => {
                      const isCompleted = isOn(reward.is_completed);
                      const isActive = isOn(reward.is_active) && !isCompleted;
                      const isLast = i === rewards.length - 1;
                      const isSelected = previewReward?.id === reward.id;

                      return (
                        <div key={reward.id} className="flex items-center">
                          <motion.button
                            whileHover={{ scale: 1.07, y: -2 }}
                            whileTap={{ scale: 0.96 }}
                            onClick={() => setSelectedReward(reward)}
                            className="flex flex-col items-center gap-2.5 px-3 cursor-pointer relative"
                          >
                            {isActive && (
                              <motion.span
                                animate={{ scale: [1, 1.35, 1], opacity: [0.55, 0, 0.55] }}
                                transition={{ duration: 2, repeat: Infinity }}
                                className="absolute top-0 w-12 h-12 rounded-2xl pointer-events-none"
                                style={{
                                  background: "var(--nw-accent-primary)",
                                  filter: "blur(8px)",
                                }}
                              />
                            )}
                            <div
                              className={`w-12 h-12 rounded-2xl flex items-center justify-center border transition-all relative z-10 ${
                                isSelected ? "ring-2 ring-[#22d3ee]" : ""
                              }`}
                              style={{
                                background:
                                  isActive || isCompleted
                                    ? "linear-gradient(100deg, var(--nw-accent-primary), var(--nw-accent-secondary))"
                                    : "rgba(5,7,14,0.65)",
                                borderColor: isSelected
                                  ? "var(--nw-accent-primary)"
                                  : "var(--nw-border-strong)",
                                color:
                                  isActive || isCompleted
                                    ? "var(--nw-bg-primary)"
                                    : "var(--nw-text-muted)",
                              }}
                            >
                              {isCompleted ? (
                                <CheckCircle size={20} />
                              ) : isActive ? (
                                <Zap size={20} />
                              ) : (
                                <Lock size={18} />
                              )}
                            </div>

                            <div className="text-center">
                              <p
                                className="text-[11px] font-bold truncate w-20 uppercase"
                                style={{ color: "var(--nw-text-primary)" }}
                              >
                                {reward.title?.split(" ").slice(0, 2).join(" ")}
                              </p>
                              <p
                                className="text-[10px] font-mono"
                                style={{ color: "var(--nw-accent-primary)" }}
                              >
                                $
                                {money(
                                  reward.day_salary ??
                                    reward.salary ??
                                    reward.month_salary
                                )}
                                /day
                              </p>
                            </div>
                          </motion.button>

                          {!isLast && (
                            <div className="w-10 h-1 rounded-full bg-white/10 overflow-hidden relative">
                              {isCompleted ? (
                                <motion.div
                                  initial={{ width: 0 }}
                                  animate={{ width: "100%" }}
                                  transition={{ duration: 0.6, delay: i * 0.05 }}
                                  className="h-full"
                                  style={{
                                    backgroundColor: "var(--nw-accent-primary)",
                                  }}
                                />
                              ) : isActive ? (
                                <motion.div
                                  animate={{ x: ["-100%", "200%"] }}
                                  transition={{ duration: 1.8, repeat: Infinity, ease: "linear" }}
                                  className="h-full w-1/2 rounded-full"
                                  style={{ backgroundColor: "var(--nw-accent-primary)" }}
                                />
                              ) : null}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>

                <AnimatePresence mode="wait">
                  {previewReward && (
                    <motion.div
                      key={previewReward.id}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className="p-4 rounded-2xl border border-white/10 bg-black/35 flex flex-wrap items-center justify-between gap-4"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl flex items-center justify-center bg-cyan-500/10 border border-cyan-400/20">
                          <Gift
                            className="w-5 h-5"
                            style={{ color: "var(--nw-accent-primary)" }}
                          />
                        </div>
                        <div>
                          <h4
                            className="text-sm font-bold uppercase"
                            style={{ color: "var(--nw-text-primary)" }}
                          >
                            {previewReward.title}
                          </h4>
                          <p
                            className="text-xs font-mono"
                            style={{ color: "var(--nw-text-secondary)" }}
                          >
                            Salary: ${money(previewReward.day_salary)}/day{" "}
                            {previewReward.milestone_reward
                              ? `• Bonus: ${previewReward.milestone_reward}`
                              : ""}
                          </p>
                        </div>
                      </div>
                      {targetText(previewReward) && (
                        <div className="text-right font-mono">
                          <p
                            className="text-[10px] uppercase"
                            style={{ color: "var(--nw-text-muted)" }}
                          >
                            Target
                          </p>
                          <p
                            className="text-sm font-black"
                            style={{ color: "var(--nw-accent-tertiary)" }}
                          >
                            {targetText(previewReward)} / leg
                          </p>
                        </div>
                      )}
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })()}

          {/* Full-Width Current Level + Status Pod */}
          <div className="w-full flex flex-col gap-5">
            {activeRewards.map((reward) => {
              const qualifies = !!totalBusiness?.qualifies;
              return (
                <motion.div
                  key={reward.id}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, delay: 0.2 }}
                  className="nw-glow-border rounded-3xl p-6 nw-glass flex-1 flex flex-col justify-between gap-4 relative overflow-hidden"
                >
                  <motion.div
                    animate={{ opacity: [0.1, 0.22, 0.1] }}
                    transition={{ duration: 4, repeat: Infinity }}
                    className="pointer-events-none absolute -top-10 -right-10 w-36 h-36 rounded-full blur-3xl"
                    style={{ background: "var(--nw-accent-secondary)" }}
                  />

                  <div className="flex items-center justify-between gap-4 relative z-10">
                    <div className="flex items-center gap-4">
                      <motion.div
                        animate={{ rotate: [0, 4, -4, 0] }}
                        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                        className="w-12 h-12 rounded-2xl flex items-center justify-center shrink-0"
                        style={{
                          background:
                            "linear-gradient(100deg, var(--nw-accent-primary), var(--nw-accent-secondary))",
                          color: "var(--nw-bg-primary)",
                        }}
                      >
                        <Trophy size={24} />
                      </motion.div>
                      <div>
                        <span
                          className="text-[10px] font-mono uppercase tracking-widest"
                          style={{ color: "var(--nw-accent-primary)" }}
                        >
                          Current Challenge
                        </span>
                        <h3
                          className="text-xl font-extrabold uppercase"
                          style={{ color: "var(--nw-text-primary)" }}
                        >
                          {reward.title}
                        </h3>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 text-xs font-mono relative z-10">
                    <span
                      className="px-3 py-1 rounded-full border"
                      style={{
                        borderColor: "rgba(var(--nw-accent-tertiary-rgb), 0.35)",
                        color: "var(--nw-accent-tertiary)",
                      }}
                    >
                      ${money(reward.day_salary)} / day
                    </span>
                    {reward.milestone_reward && (
                      <span
                        className="px-3 py-1 rounded-full border"
                        style={{
                          borderColor: "var(--nw-border-strong)",
                          color: "var(--nw-text-secondary)",
                        }}
                      >
                        Bonus: {reward.milestone_reward}
                      </span>
                    )}
                  </div>

                  <div className="p-3.5 rounded-xl border border-white/10 bg-black/30 flex items-center gap-3 relative z-10">
                    {qualifies ? (
                      <Check
                        className="w-5 h-5 shrink-0"
                        style={{ color: "var(--nw-accent-primary)" }}
                      />
                    ) : (
                      <AlertCircle
                        className="w-5 h-5 shrink-0 animate-pulse"
                        style={{ color: "var(--nw-accent-tertiary)" }}
                      />
                    )}
                    <p
                      className="text-xs font-medium"
                      style={{ color: "var(--nw-text-secondary)" }}
                    >
                      {qualifies
                        ? "Target met. Refresh the page to complete your level."
                        : "Both legs need to reach their target."}
                    </p>
                  </div>
                </motion.div>
              );
            })}

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.25 }}
              className="nw-glass-card rounded-2xl p-5 flex items-center gap-4"
            >
              <ShieldCheck
                className="w-7 h-7 shrink-0"
                style={{ color: "var(--nw-accent-primary)" }}
              />
              <div>
                <p
                  className="text-sm font-bold uppercase"
                  style={{ color: "var(--nw-text-primary)" }}
                >
                  {allDone ? "All Levels Completed" : "Complete Your Journey"}
                </p>
                <p
                  className="text-xs mt-0.5"
                  style={{ color: "var(--nw-text-secondary)" }}
                >
                  Levels complete automatically once both legs reach their target.
                </p>
              </div>
            </motion.div>
          </div>
        </div>

        {/* ── 4. ALL REWARDS MILESTONES GRID (UNLOCKED / IN PROGRESS vs LOCKED) ── */}
        {rewards?.length > 0 && (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <Trophy className="w-5 h-5 text-amber-400" />
                <h2 className="text-lg sm:text-xl font-extrabold uppercase tracking-tight" style={{ color: "var(--nw-text-primary)" }}>
                  All Reward Milestones ({rewards.slice(0, 12).length})
                </h2>
              </div>
              <span className="text-xs font-mono" style={{ color: "var(--nw-text-muted)" }}>
                Active &amp; Completed tiers are unlocked
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {rewards.slice(0, 12).map((reward, idx) => {
                const isCompleted = isOn(reward.is_completed);
                const isInProgress = isOn(reward.is_active) && !isCompleted;
                const isUnlocked = isCompleted || isInProgress;
                const salaryVal = reward.day_salary ?? reward.salary ?? reward.month_salary ?? 0;

                return (
                  <div
                    key={reward.id || idx}
                    onClick={() => setSelectedReward(reward)}
                    className={`rounded-2xl p-5 border transition-all cursor-pointer flex flex-col justify-between gap-4 ${
                      isUnlocked
                        ? "nw-glow-border nw-glass bg-[#0b1224]/90"
                        : "nw-glass-card border-white/10 opacity-75 hover:opacity-100"
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-slate-400">
                          Level {reward.level || idx + 1}
                        </span>
                        <h3 className="text-base font-extrabold uppercase text-slate-100 mt-0.5">
                          {reward.title}
                        </h3>
                      </div>
                      <span
                        className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[10px] font-mono font-bold uppercase border shrink-0 ${
                          isCompleted
                            ? "bg-emerald-500/15 border-emerald-400/35 text-emerald-300"
                            : isInProgress
                            ? "bg-cyan-500/15 border-cyan-400/40 text-cyan-300"
                            : "bg-white/[0.04] border-white/10 text-slate-400"
                        }`}
                      >
                        {isUnlocked ? (
                          <>
                            <Zap className="w-3 h-3" />
                            {isCompleted ? "Unlocked" : "Unlocked • Active"}
                          </>
                        ) : (
                          <>
                            <Lock className="w-3 h-3" />
                            Locked
                          </>
                        )}
                      </span>
                    </div>

                    <div className="grid grid-cols-2 gap-2.5 font-mono text-xs pt-2 border-t border-white/[0.08]">
                      <div className="p-2.5 rounded-xl bg-black/35 border border-white/[0.06]">
                        <span className="text-[9px] uppercase text-slate-400 block">Salary</span>
                        <span className="text-sm font-black text-cyan-300">${money(salaryVal)}/day</span>
                      </div>
                      <div className="p-2.5 rounded-xl bg-black/35 border border-white/[0.06]">
                        <span className="text-[9px] uppercase text-slate-400 block">Target / Leg</span>
                        <span className="text-sm font-black text-amber-300">{targetText(reward)}</span>
                      </div>
                      <div className="col-span-2 p-2.5 rounded-xl bg-black/35 border border-emerald-500/20 flex items-center justify-between gap-2">
                        <span className="text-[9px] uppercase text-slate-400">Reward Amount</span>
                        <span className="text-sm font-black text-emerald-300">
                          ${money(reward.reward_amount ?? 0)}
                        </span>
                      </div>
                    </div>

                    {reward.milestone_reward && (
                      <div className="text-[11px] font-mono text-indigo-300 font-bold">
                        Bonus: {reward.milestone_reward}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>

      <LevelCompleteModal count={newLevels} onClose={() => setNewLevels(0)} />
    </div>
  );
}