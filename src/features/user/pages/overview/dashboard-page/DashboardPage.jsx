import "./DashboardPage.css";
import { useEffect, useId, useMemo } from "react";
import { useSelector, useDispatch } from "react-redux";
import { Link } from "react-router-dom";
import { getMyProfile, selectMyProfile } from "../../../../../redux/userSlice";
import { getTreeData } from "../../../../../redux/referralSlice";
import { getAllDepositeByid } from "../../../../../redux/depositSlice";
import { getAllWithdrawalByid, getUplineTransactions } from "../../../../../redux/withdrawalSlice";
import ReferralCard from "./components/ReferralCard";
import UserTransactions from "./components/UserTransactions";
import Loader from "../../../../../components/common/Loader";
import { calculateTotalEarnings, countTotalTeamWithActiveInactive } from "../../../../../utils/dashboardUtils";
import {
  ArrowRight, Activity, ArrowDownLeft, ArrowUpRight, CalendarDays,
  Crown, Gift, Layers3, Network, RefreshCw, ShieldCheck, TimerReset, TrendingUp, Users, Wallet,
  Sparkles,
} from "lucide-react";
import dashboardBanner from "../../../../../assets/dashboard/kryvex-dashboard.webp";
import incomeWave from "../../../../../assets/dashboard/income-wave.svg";

const AMOUNT_DECIMALS = 3;

const fmtUsd = (n) =>
  `$${(Number(n) || 0).toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: AMOUNT_DECIMALS,
  })}`;

// Same team business as the Income page: active members' active_plan + investment_plan
function calcTeamBusiness(treeData) {
  const num = (v) => (Number.isFinite(Number(v)) ? Number(v) : 0);
  const queue = Array.isArray(treeData) ? [...treeData] : treeData ? [treeData] : [];
  let total = 0;
  while (queue.length > 0) {
    const node = queue.shift();
    if (!node) continue;
    if (node.is_active === "active") total += num(node.active_plan) + num(node.investment_plan);
    if (node.referrals && node.referrals.length > 0) queue.push(...node.referrals);
  }
  return total;
}

const card =
  "rounded-2xl bg-gradient-to-br from-[#101f39] to-[#091326] border border-[#294762] shadow-[0_8px_30px_rgba(2,4,10,0.35)] p-5";
const dark =
  "rounded-2xl bg-gradient-to-br from-[#101f39] to-[#091326] border border-[#294762] shadow-[0_8px_30px_rgba(2,4,10,0.35)] p-4 sm:p-5 text-[#eaf6ff] overflow-x-auto";
const h2 = "text-base font-semibold tracking-tight text-[#eaf6ff]";
const overviewIcons = [TrendingUp, ArrowDownLeft, ArrowUpRight, RefreshCw, Network, ShieldCheck, Users];
const incomeIcons = [Users, Layers3, ArrowUpRight, Activity, Network, TrendingUp, Wallet, Gift];

const features = [
  { title: "Deposit", description: "Add funds to your account.", action: "Deposit funds", to: "/user/web3-deposit", color: "#55dfff" },
  { title: "Withdraw", description: "Request a withdrawal of available funds.", action: "Withdraw funds", to: "/user/withdrawal", color: "#a5a0ff" },
  { title: "Transfer", description: "Send funds to another user.", action: "Transfer funds", to: "/user/transfer-fund", color: "#5ce3c2" },
  { title: "Referral", description: "Explore your referral network.", action: "View network", to: "/user/referral-tree", color: "#f3b56b" },
  { title: "Subscription", description: "Explore available plans.", action: "View plans", to: "/user/subscription", color: "#e99bdf" },
];

function FeatureIllustration({ type }) {
  const id = useId().replace(/:/g, "");
  const fill = `url(#${id}-fill)`;
  const wallet = (
    <g stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round">
      <path d="M48 40 96 31 109 39 61 49Z" fill="#24435b" />
      <path d="M48 40 61 49 61 75 48 66Z" fill="#193046" />
      <path d="M61 49 109 39 109 65 61 75Z" fill={fill} />
      <path d="m94 51 18-4v12l-18 4Z" fill="#173047" />
      <circle cx="102" cy="55" r="2" fill="currentColor" />
    </g>
  );
  const person = (x, y, scale = 1) => (
    <g transform={`translate(${x} ${y}) scale(${scale})`} stroke="currentColor" strokeWidth="1.5">
      <circle cy="-5" r="5" fill={fill} />
      <path d="M-9 10c0-11 18-11 18 0Z" fill={fill} />
    </g>
  );
  return (
    <svg viewBox="0 0 160 88" className="h-full w-full text-[var(--feature-color)]" aria-hidden="true">
      <defs>
        <linearGradient id={`${id}-fill`} x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="currentColor" stopOpacity=".65" />
          <stop offset="1" stopColor="#193047" />
        </linearGradient>
      </defs>
      <ellipse cx="80" cy="77" rx="42" ry="5" fill="currentColor" opacity=".12" />
      {(type === "Deposit" || type === "Withdraw") && <>
        {wallet}
        <g stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="80" cy="17" r="10" fill={fill} />
          <path d="M80 11v12m-3-9h5m-5 6h5" />
          {type === "Deposit"
            ? <path d="M80 29v13m-5-5 5 5 5-5" fill="none" />
            : <path d="M100 34V16m-5 5 5-5 5 5" fill="none" />}
        </g>
      </>}
      {type === "Transfer" && <g stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
        <rect x="28" y="27" width="31" height="35" rx="7" fill={fill} />
        <rect x="101" y="27" width="31" height="35" rx="7" fill={fill} />
        <path d="M36 38h15m-15 6h10m63 7h15m-15 5h10M64 34h31l-5-5m5 5-5 5M96 53H65l5-5m-5 5 5 5" fill="none" />
      </g>}
      {type === "Referral" && <>
        <path d="M80 32v13H43v10m37-10h37v10M80 45v10" stroke="currentColor" strokeWidth="1.5" fill="none" />
        {person(80, 21, 1.1)}{person(43, 64, .85)}{person(80, 64, .85)}{person(117, 64, .85)}
      </>}
      {type === "Subscription" && <g stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round">
        <rect x="42" y="18" width="72" height="51" rx="8" transform="rotate(-8 78 43)" fill="#193047" opacity=".75" />
        <rect x="49" y="22" width="72" height="51" rx="8" fill={fill} />
        <path d="m65 41 6 9 9-13 9 13 6-9-4 16H69Z" fill={fill} />
        <path d="M99 58h13m-13 5h8" strokeLinecap="round" />
      </g>}
    </svg>
  );
}

function FeatureShowcase() {
  return (
    <section className="rounded-2xl border border-[#294762] bg-[radial-gradient(ellipse_at_top_right,#193b52_0%,transparent_45%),linear-gradient(145deg,#142338,#0b1729)] p-4 shadow-[0_8px_30px_rgba(2,4,10,0.35)] sm:p-5" aria-labelledby="feature-showcase-title">
      <div className="mb-5 flex items-center gap-3">
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#4fd8ff]/25 bg-[#14314a] text-[#65ddff]">
          <Sparkles className="dashboard-icon h-5 w-5" aria-hidden="true" />
        </span>
        <div>
          <h2 id="feature-showcase-title" className="text-lg font-semibold tracking-tight text-[#eaf6ff]">Feature showcase</h2>
          <p className="mt-0.5 text-xs text-[#9db4d0]">Explore the tools available in your account.</p>
        </div>
      </div>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
        {features.map((feature) => {
          const { title, description, action, to, color } = feature;
          return (
          <Link key={title} to={to} className="group flex min-w-0 flex-col rounded-xl border border-[#294762] bg-[#0e1d35] p-4 transition duration-200 hover:-translate-y-1 hover:border-[var(--feature-color)] hover:shadow-lg motion-reduce:transform-none" style={{ "--feature-color": color }}>
            <div className="relative mb-4 h-28 overflow-hidden rounded-lg border border-[color-mix(in_srgb,var(--feature-color)_20%,transparent)] bg-[radial-gradient(ellipse_at_center,color-mix(in_srgb,var(--feature-color)_18%,transparent),transparent_75%)]" aria-hidden="true">
              <FeatureIllustration type={title} />
            </div>
            <h3 className="text-base font-semibold text-[#eaf6ff]">{title}</h3>
            <p className="mt-1 flex-1 text-sm text-[#9db4d0]">{description}</p>
            <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold" style={{ color }}>
              {action} <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </span>
          </Link>
          );
        })}
      </div>
    </section>
  );
}

export default function Dashboard() {
  const dispatch = useDispatch();

  const { singleDeposite, loading } = useSelector((state) => state.alldeposite);
  const { singleWithdrawal } = useSelector((state) => state.allwithdrawal);
  const { treeData } = useSelector((state) => state.referralTree);
  const singleuser = useSelector(selectMyProfile);

  const totalEarning = Number(calculateTotalEarnings(singleuser)) || 0;
  const activePlan = Number(singleuser?.limit_plan || 0);
  const totalLimit = activePlan * 2; // ROI cap = 2x
  const tradeIncome = Number(singleuser?.non_working || 0);

  // Backend keeps the remaining ROI cap in user_plans.non_working_limit
  const hasNonWorkingLimit =
    singleuser?.non_working_limit !== undefined && singleuser?.non_working_limit !== null;
  const limitRemaining = Math.max(
    0,
    hasNonWorkingLimit ? Number(singleuser.non_working_limit) || 0 : totalLimit - tradeIncome
  );
  const capUsed = Math.max(0, totalLimit - limitRemaining);
  const limitPercentage =
    totalLimit > 0 ? Math.min(100, Math.max(0, (capUsed / totalLimit) * 100)) : 0;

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
    singleDeposite?.reduce((total, d) => total + (Number(d.amount) || 0), 0) || 0;
  const totalWithdrawals =
    singleWithdrawal?.reduce(
      (total, w) => total + (Number(w.amount) || 0) + (Number(w.deduction) || 0),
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
      dispatch(getUplineTransactions({ page: 1, limit: 1 }));
    }
  }, [singleuser?.id, dispatch]);

  const combinedBusiness = useMemo(() => calcTeamBusiness(treeData), [treeData]);

  const ttoValue = singleuser?.tto_income ?? singleuser?.royalty_income;
  const retopupValue = singleuser?.retopup ?? singleuser?.retopup_amount;

  const incomes = [
    ["Direct income", singleuser?.direct_income, "/user/transaction/direct_transaction"],
    ["Level income", singleuser?.level_month, "/user/transaction/invest_level_transaction/invest"],
    ["Upline income", singleuser?.upline_income, "/user/upline_transaction"],
    ["ROI income", tradeIncome, "/user/transaction/roi_transaction/invest"],
    ["Team royalty", ttoValue, "/user/transaction/team_royalty_transaction"],
    ["CTO income", singleuser?.cto_income, "/user/transaction/cto_transaction"],
    ["Salary income", singleuser?.salary, "/user/salary/transaction"],
    ["Activity reward", singleuser?.reward, "/user/transaction/reward_transaction"],
  ];

  const overview = [
    ["Total business", fmtUsd(combinedBusiness), "/user/income"],
    ["Total deposit", fmtUsd(totalDeposits), "/user/deposit-history"],
    ["Total withdrawal", fmtUsd(totalWithdrawals), "/user/withdrawal"],
    ["Plan top-up", fmtUsd(retopupValue), "/user/retopup"],
    ["Total team", totalTeamCount.toLocaleString(), "/user/referral-tree"],
    ["Active members", totalActiveMembers.toLocaleString(), "/user/referral-tree"],
    ["Inactive direct members", totalDirectInactiveMembers.toLocaleString(), "/user/direct-members"],
  ];

  const today = new Date();
  const week = Array.from({ length: 7 }, (_, i) => {
    const d = new Date(today);
    d.setDate(today.getDate() - today.getDay() + i);
    return d;
  });

  return (
    <div className="dashboard-page space-y-4 pb-10">
      <section className="relative isolate overflow-hidden rounded-3xl border border-[#31658a] bg-[#07172d] shadow-[0_12px_40px_rgba(0,9,24,0.5)]">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
          <img src={dashboardBanner} alt="" className="dashboard-hero-image absolute right-0 h-full w-full object-cover object-right sm:w-[65%]" />
          <div className="absolute inset-0 dashboard-hero-shade" />
        </div>
        <div className="flex min-h-64 flex-col justify-between gap-6 p-6 sm:min-h-72 sm:p-8 lg:flex-row lg:items-center">
          <div className="flex flex-col items-start gap-5">
            <div>
              <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#4fd8ff]/30 bg-[#0b2740]/85 px-3 py-1 text-xs font-semibold text-[#80e5ff]">
                <Crown className="dashboard-icon h-3.5 w-3.5" /> Subscription plan
              </div>
              <p className="text-4xl font-semibold tracking-tight text-[#eaf6ff] tabular-nums sm:text-5xl">
                ${activePlan.toLocaleString("en-US")}
              </p>
              <p className="mt-2 text-sm text-[#b0c7df]">
                Total income <span className="font-semibold text-[#65ddff] tabular-nums">{fmtUsd(totalEarning)}</span>
              </p>
            </div>
            <div className="flex flex-wrap gap-2.5">
              <Link to="/user/subscription" className="dashboard-action inline-flex items-center gap-2 rounded-xl bg-[#4fd8ff] px-5 py-2.5 text-sm font-semibold text-[#02040a] transition-colors hover:bg-[#a6ecff]">
                View plans <ArrowRight className="dashboard-icon dashboard-icon-forward h-4 w-4" />
              </Link>
              <Link to="/user/retopup" className="dashboard-action inline-flex items-center gap-2 rounded-xl border border-[#4fd8ff]/35 bg-[#0e1d3d]/90 px-5 py-2.5 text-sm font-semibold text-[#eaf6ff] transition-colors hover:border-[#4fd8ff]">
                <RefreshCw className="dashboard-icon dashboard-icon-rotate h-4 w-4" /> Top up plan
              </Link>
            </div>
          </div>
          <div className="w-full lg:max-w-md lg:self-end">
            <ReferralCard user={singleuser} variant="hero" />
          </div>
        </div>
      </section>
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-4 items-stretch">
        <div className="xl:col-span-9 grid grid-cols-1 lg:grid-cols-12 lg:grid-rows-[auto_1fr] gap-4 h-full">
          {/* Income limit */}
          <section className="income-limit-card relative isolate flex h-full flex-col overflow-hidden rounded-2xl border border-[#36536c] p-5 text-[#eaf6ff] sm:p-6 lg:col-span-7">
            <div className="relative z-10 flex items-start justify-between gap-3">
              <div>
                <h2 className={`${h2} flex items-center gap-2`}><ShieldCheck className="dashboard-icon h-5 w-5 text-[#65ddff]" /> Income limit</h2>
                <p className="mt-0.5 text-xs text-[#9db4d0]">Direct, level, royalty, CTO, upline and salary</p>
              </div>
              <span className="shrink-0 rounded-full bg-[#0e1d3d] border border-[rgba(79,216,255,0.24)] px-2.5 py-0.5 text-[11px] font-semibold text-[#4fd8ff]">
                10×
              </span>
            </div>
            <div aria-hidden="true" className="income-limit-wave">
              <img src={incomeWave} alt="" />
            </div>
            <div className="income-limit-panel relative z-10 rounded-2xl border border-[#36516a] p-4 sm:p-5">
              <p className="mb-1 text-xs font-medium text-[#a7bdd6]">Available to earn</p>
              <p className="text-3xl font-semibold tabular-nums tracking-tight text-[#eaf6ff] sm:text-4xl">{fmtUsd(workingLimitLeft)}</p>
              <div role="progressbar" aria-label="Income limit used" aria-valuenow={Number(workingPercentage.toFixed(1))} aria-valuemin={0} aria-valuemax={100} className="mt-4 h-2 overflow-hidden rounded-full bg-[#0b182a]">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[#4fd8ff] to-[#2f8bff] transition-all duration-500"
                  style={{ width: `${workingPercentage}%` }}
                />
              </div>
              <div className="mt-3 grid grid-cols-2 gap-3 text-xs tabular-nums">
                <div><p className="text-[#9db4d0]">Used · {workingPercentage.toFixed(1)}%</p><p className="mt-1 font-semibold text-[#eaf6ff]">{fmtUsd(workingUsed)}</p></div>
                <div className="text-right"><p className="text-[#9db4d0]">Total limit</p><p className="mt-1 font-semibold text-[#eaf6ff]">{fmtUsd(totalWorkingLimit)}</p></div>
              </div>
            </div>
          </section>

          {/* Overview */}
          <section className="lg:col-span-5 h-full">
            <div className={`${card} h-full flex flex-col`}>
              <div className="mb-3 flex items-center justify-between">
                <h2 className={h2}>Account overview</h2>
              </div>
              <div className="flex-1 divide-y divide-[rgba(0,140,255,0.1)]">
                {overview.map(([label, value, to], i) => (
                  <Link
                    key={label}
                    to={to}
                    className="dashboard-row flex items-center justify-between gap-3 py-3 px-2 -mx-2 rounded-xl text-sm"
                  >
                    <span className="flex items-center gap-2.5 text-[#b0c5dd]">
                      {(() => { const Icon = overviewIcons[i]; return <Icon className="dashboard-icon h-4 w-4 shrink-0 text-[#65ddff]" aria-hidden="true" />; })()}
                      {label}
                    </span>
                    <span className="font-semibold text-[#eaf6ff] tabular-nums">{value}</span>
                  </Link>
                ))}
              </div>
            </div>
          </section>

          {/* Income streams */}
          <section className="lg:col-span-12 h-full">
            <div className={`${card} h-full flex flex-col`}>
              <div className="mb-4 flex items-center justify-between">
                <h2 className={h2}>Earnings by source</h2>
                <Link to="/user/income" className="dashboard-text-link rounded-md text-xs font-medium text-[#4fd8ff] hover:text-[#a6ecff]">
                  View earnings
                </Link>
              </div>
              <div className="flex-1 grid grid-cols-1 gap-2.5 md:grid-cols-2">
                {incomes.map(([label, value, to], i) => (
                  <Link
                    key={label}
                    to={to}
                    className="dashboard-row group flex items-center gap-3 rounded-xl border border-[#234563] bg-[#0e1d35] px-4 py-2.5 text-sm text-[#eaf6ff]"
                  >
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#4fd8ff]/20 bg-[#14314a] text-[#65ddff]">
                      {(() => { const Icon = incomeIcons[i]; return <Icon className="dashboard-icon h-4 w-4" aria-hidden="true" />; })()}
                    </span>
                    <span className="mr-auto min-w-0 font-medium">{label}</span>
                    <span className="font-semibold tabular-nums text-[#4fd8ff]">{fmtUsd(value)}</span>
                    <ArrowRight className="h-4 w-4 shrink-0 text-[#9db4d0] transition-transform group-hover:translate-x-0.5 group-hover:text-[#4fd8ff]" />
                  </Link>
                ))}
              </div>
            </div>
          </section>
        </div>

        {/* Right column */}
        <aside className="xl:col-span-3 space-y-4">
          <section className={card}>
            <h2 className={`${h2} flex items-center gap-2`}><CalendarDays className="dashboard-icon h-4 w-4 text-[#65ddff]" /> This week</h2>
            <p className="mt-1 text-xs text-[#9db4d0]">{today.toLocaleDateString("en-US", { month: "long", year: "numeric" })}</p>
            <div className="mt-3 grid grid-cols-7 gap-1 text-center">
              {week.map((d) => (
                <div key={d.getDay()} className={`rounded-xl py-2 ${d.getDay() === today.getDay() ? "bg-[#4fd8ff] text-[#02040a]" : "text-[#9db4d0]"}`}>
                  <p className="text-[10px] opacity-70">{d.toLocaleDateString("en-US", { weekday: "short" }).slice(0, 2)}</p>
                  <p className="text-xs font-semibold">{d.getDate()}</p>
                </div>
              ))}
            </div>
          </section>

          <section className={`${card} flex flex-col items-center gap-4`}>
            <div className="w-full flex items-center justify-between">
              <h2 className={h2}>ROI limit</h2>
              <span className="rounded-full bg-[#0e1d3d] border border-[rgba(79,216,255,0.24)] px-2.5 py-0.5 text-[11px] font-semibold text-[#4fd8ff]">
                2X
              </span>
            </div>
            <div className="w-40 h-40 rounded-full p-3.5" style={{ background: `conic-gradient(#4fd8ff ${limitPercentage * 3.6}deg, #0e1d3d 0)` }}>
              <div className="w-full h-full rounded-full bg-[#09132a] flex flex-col items-center justify-center">
                <p className="text-3xl font-semibold tabular-nums text-[#eaf6ff]">{limitPercentage.toFixed(1)}%</p>
                <p className="text-xs text-[#7089a8]">used</p>
              </div>
            </div>
            <dl className="w-full divide-y divide-[rgba(0,140,255,0.1)] text-sm">
              {[
                ["Used", fmtUsd(capUsed)],
                ["Available", fmtUsd(limitRemaining)],
                ["Total limit", fmtUsd(totalLimit)],
                ["ROI credited", fmtUsd(tradeIncome)],
              ].map(([k, v]) => (
                <div key={k} className="flex justify-between py-2 first:pt-0 last:pb-0">
                  <dt className="text-[#9db4d0]">{k}</dt>
                  <dd className="font-semibold text-[#eaf6ff] tabular-nums">{v}</dd>
                </div>
              ))}
            </dl>
          </section>

          <section aria-label="Earnings above limits" className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-1">
            {[
              { label: "ROI above limit", value: singleuser?.lapsed_roi, note: "Beyond the 2× limit", icon: TimerReset },
              { label: "Income above limit", value: singleuser?.lapsed_working, note: "Beyond the 10× limit", icon: Layers3 },
            ].map(({ label, value, note, icon }) => {
              const Icon = icon;
              return (
              <div
                key={label}
                className="relative overflow-hidden rounded-2xl border border-[#70404e] bg-gradient-to-br from-[#261b30] to-[#101a2d] p-4 shadow-[0_8px_24px_rgba(2,4,10,0.3)]"
              >
                <div aria-hidden="true" className="absolute inset-y-0 left-0 w-1 bg-[#fb7185]" />
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#fb7185]/30 bg-[#fb7185]/10 text-[#fda4af]">
                    <Icon className="dashboard-icon h-5 w-5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-[#eaf6ff]">{label}</p>
                    <p className="mt-0.5 text-xs text-[#b0b7cc]">{note}</p>
                  </div>
                </div>
                <p className="mt-3 break-words text-2xl font-semibold tracking-tight text-[#fda4af] tabular-nums">
                  {fmtUsd(value)}
                </p>
              </div>
              );
            })}
          </section>
        </aside>
      </div>

      <FeatureShowcase />

      <section className={dark}>
        <UserTransactions />
      </section>

      <Loader isLoading={loading} />
    </div>
  );
}
