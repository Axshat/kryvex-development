import "./DashboardPage.css";
import { useEffect, useMemo } from "react";
import { useSelector, useDispatch } from "react-redux";
import { Link } from "react-router-dom";
import { getMyProfile, selectMyProfile } from "../../../../../redux/userSlice";
import { getTreeData } from "../../../../../redux/referralSlice";
import { getAllDepositeByid } from "../../../../../redux/depositSlice";
import { getAllWithdrawalByid, getUplineTransactions } from "../../../../../redux/withdrawalSlice";
import ReferralCard from "./components/ReferralCard";
import { CryptoAdvancedChart } from "../../../../../public/components/TradingViewWidgets";
import UserTransactions from "./components/UserTransactions";
import Loader from "../../../../../components/common/Loader";
import { calculateTotalEarnings, countTotalTeamWithActiveInactive } from "../../../../../utils/dashboardUtils";
import {
  ArrowRight, Activity, ArrowDownLeft, ArrowUpRight, ChartCandlestick, ExternalLink, CalendarDays,
  Crown, Gift, Layers3, Network, RefreshCw, ShieldCheck, TimerReset, TrendingUp, Users, Wallet,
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
        <div className="flex min-h-64 flex-col items-start justify-center gap-5 p-6 sm:min-h-72 sm:p-8">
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

      <section className={card}>
        <ReferralCard user={singleuser} />
      </section>

      <section className="dashboard-market-card rounded-2xl border border-[#294762] p-4 sm:p-5">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#4fd8ff]/25 bg-[#14314a] text-[#65ddff]">
              <ChartCandlestick className="dashboard-icon h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <h2 className="text-lg font-semibold tracking-tight text-[#eaf6ff]">Bitcoin market</h2>
              <p className="mt-0.5 text-xs text-[#9db4d0]">BTC / USDT · Binance</p>
            </div>
          </div>
          <a href="https://www.tradingview.com/chart/?symbol=BINANCE%3ABTCUSDT" target="_blank" rel="noreferrer"
            className="dashboard-action inline-flex items-center gap-2 rounded-xl border border-[#294762] bg-[#10243b] px-3 py-2 text-xs font-semibold text-[#80e5ff] hover:border-[#4fd8ff]/60">
            Open in TradingView <ExternalLink className="dashboard-icon dashboard-icon-forward h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
        <div className="dashboard-market-frame overflow-hidden rounded-xl border border-[#294762]">
          <CryptoAdvancedChart symbol="BINANCE:BTCUSDT" height={460} showHeader={false} className="dashboard-market-widget" />
        </div>
        <p className="mt-3 text-xs text-[#9db4d0]">Chart and market data provided by TradingView.</p>
      </section>

      <section className={dark}>
        <UserTransactions />
      </section>

      <Loader isLoading={loading} />
    </div>
  );
}
