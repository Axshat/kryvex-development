import React, { useEffect, useMemo } from "react";
import { useSelector, useDispatch } from "react-redux";
import { Link } from "react-router-dom";
import { getMyProfile, selectMyProfile } from "../../../../redux/userSlice";
import { getTreeData } from "../../../../redux/referralSlice";
import { getAllDepositeByid } from "../../../../redux/depositSlice";
import { getAllWithdrawalByid, getUplineTransactions } from "../../../../redux/withdrawalSlice";
import ReferralCard from "./components/ReferralCard";
import { CryptoAdvancedChart } from "../../../../public/components/TradingViewWidgets";
import UserTransactions from "./components/UserTransactions";
import Loader from "../../../../components/common/Loader";
import { calculateTotalEarnings, countTotalTeamWithActiveInactive } from "../../../../utils/dashboardUtils";
import { ArrowRight } from "lucide-react";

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
  "rounded-2xl bg-[#09132a]/95 border border-[rgba(79,216,255,0.14)] shadow-[0_8px_30px_rgba(2,4,10,0.45)] p-5";
const dark =
  "rounded-2xl bg-[#09132a]/95 border border-[rgba(79,216,255,0.14)] shadow-[0_8px_30px_rgba(2,4,10,0.45)] p-4 sm:p-5 text-[#eaf6ff] overflow-x-auto";
const h2 = "text-base font-semibold tracking-tight text-[#eaf6ff]";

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
    ["TTO income", ttoValue, "/user/transaction/team_royalty_transaction"],
    ["CTO income", singleuser?.cto_income, "/user/transaction/cto_transaction"],
    ["Salary income", singleuser?.salary, "/user/salary/transaction"],
    ["Activity reward", singleuser?.reward, "/user/transaction/reward_transaction"],
  ];
  const tints = [
    "bg-[#0e1d3d]/75 border border-[rgba(0,140,255,0.18)]",
    "bg-[#0e1d3d]/75 border border-[rgba(0,140,255,0.18)]",
    "bg-[#0e1d3d]/75 border border-[rgba(0,140,255,0.18)]",
    "bg-[#0e1d3d]/75 border border-[rgba(0,140,255,0.18)]",
  ];

  const overview = [
    ["Total business", fmtUsd(combinedBusiness), "/user/income"],
    ["Total deposit", fmtUsd(totalDeposits), "/user/deposit-history"],
    ["Total withdrawal", fmtUsd(totalWithdrawals), "/user/withdrawal"],
    ["Retopup", fmtUsd(retopupValue), "/user/retopup"],
    ["Total team", totalTeamCount.toLocaleString(), "/user/referral-tree"],
    ["Active members", totalActiveMembers.toLocaleString(), "/user/referral-tree"],
    ["Inactive members", totalDirectInactiveMembers.toLocaleString(), "/user/direct-members"],
  ];

  const today = new Date();
  const week = Array.from({ length: 7 }, (_, i) => {
    const d = new Date(today);
    d.setDate(today.getDate() - today.getDay() + i);
    return d;
  });

  return (
    <div className="space-y-4 pb-10">
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-4 items-start">
        <div className="xl:col-span-9 grid grid-cols-1 lg:grid-cols-12 gap-4">
          {/* Plan banner */}
          <section className="lg:col-span-6 h-full rounded-2xl p-6 flex flex-col justify-between gap-6 bg-gradient-to-br from-[#0e1d3d] via-[#09132a] to-[#060e20] border border-[rgba(79,216,255,0.28)] shadow-[0_8px_30px_rgba(2,4,10,0.45)] text-[#eaf6ff]">
            <div>
              <p className="text-xs font-medium uppercase tracking-wider text-[#9db4d0]">Subscription plan</p>
              <p className="mt-1.5 text-4xl font-semibold tabular-nums tracking-tight text-[#eaf6ff]">
                ${activePlan.toLocaleString("en-US")}
              </p>
              <p className="mt-3 text-sm text-[#9db4d0]">
                Total income <span className="font-semibold text-[#4fd8ff] tabular-nums">{fmtUsd(totalEarning)}</span>
              </p>
            </div>
            <div className="flex flex-wrap gap-2.5">
              <Link
                to="/user/subscription"
                className="inline-flex items-center gap-2 rounded-full bg-[#4fd8ff] px-5 py-2.5 text-sm font-semibold text-[#02040a] hover:bg-[#a6ecff] transition-colors"
              >
                View plans <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/user/retopup"
                className="inline-flex items-center rounded-full bg-[#0e1d3d]/90 border border-[rgba(79,216,255,0.28)] px-5 py-2.5 text-sm font-semibold text-[#eaf6ff] hover:border-[#4fd8ff] hover:bg-[#0e1d3d] transition-colors"
              >
                Retopup
              </Link>
            </div>
          </section>

          {/* Working cap */}
          <section className="lg:col-span-6 h-full rounded-2xl bg-[#09132a]/95 border border-[rgba(79,216,255,0.18)] shadow-[0_8px_30px_rgba(2,4,10,0.45)] p-6 flex flex-col justify-between gap-5 text-[#eaf6ff]">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h2 className={h2}>Working cap</h2>
                <p className="mt-0.5 text-xs text-[#9db4d0]">Direct, level, TTO, CTO, upline and salary</p>
              </div>
              <span className="shrink-0 rounded-full bg-[#0e1d3d] border border-[rgba(79,216,255,0.24)] px-2.5 py-0.5 text-[11px] font-semibold text-[#4fd8ff]">
                10X
              </span>
            </div>
            <div>
              <p className="text-3xl font-semibold tabular-nums tracking-tight text-[#eaf6ff]">{fmtUsd(workingLimitLeft)}</p>
              <p className="mt-0.5 text-xs text-[#7089a8]">left to earn</p>
              <div className="mt-3.5 h-2 rounded-full bg-[#050b18] overflow-hidden">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[#4fd8ff] to-[#2f8bff] transition-all duration-500"
                  style={{ width: `${workingPercentage}%` }}
                />
              </div>
              <div className="mt-2.5 flex justify-between text-xs text-[#9db4d0] tabular-nums">
                <span>Used {fmtUsd(workingUsed)} ({workingPercentage.toFixed(1)}%)</span>
                <span>Max {fmtUsd(totalWorkingLimit)}</span>
              </div>
            </div>
          </section>

          {/* Overview */}
          <section className="lg:col-span-5 h-full">
            <div className={`${card} h-full flex flex-col`}>
              <div className="mb-3 flex items-center justify-between">
                <h2 className={h2}>Overview</h2>
              </div>
              <div className="flex-1 divide-y divide-[rgba(0,140,255,0.1)]">
                {overview.map(([label, value, to]) => (
                  <Link
                    key={label}
                    to={to}
                    className="flex items-center justify-between gap-3 py-3 px-2 -mx-2 rounded-xl text-sm hover:bg-[#0e1d3d]/60 transition-colors"
                  >
                    <span className="text-[#9db4d0]">{label}</span>
                    <span className="font-semibold text-[#eaf6ff] tabular-nums">{value}</span>
                  </Link>
                ))}
              </div>
            </div>
          </section>

          {/* Income streams */}
          <section className="lg:col-span-7 h-full">
            <div className={`${card} h-full flex flex-col`}>
              <div className="mb-3 flex items-center justify-between">
                <h2 className={h2}>Income</h2>
                <Link to="/user/income" className="text-xs font-medium text-[#4fd8ff] hover:text-[#a6ecff] transition-colors">
                  View all
                </Link>
              </div>
              <div className="space-y-2">
                {incomes.map(([label, value, to], i) => (
                  <Link
                    key={label}
                    to={to}
                    className={`${tints[i % 4]} group flex items-center justify-between gap-3 rounded-xl px-4 py-2.5 text-sm text-[#eaf6ff] hover:bg-[#0e1d3d] hover:border-[#4fd8ff]/45 transition-all`}
                  >
                    <span className="font-medium mr-auto">{label}</span>
                    <span className="font-semibold tabular-nums text-[#4fd8ff]">{fmtUsd(value)}</span>
                    <ArrowRight className="w-4 h-4 text-[#9db4d0] group-hover:text-[#4fd8ff] group-hover:translate-x-0.5 transition-all" />
                  </Link>
                ))}
              </div>
            </div>
          </section>
        </div>

        {/* Right column */}
        <aside className="xl:col-span-3 space-y-4">
          <section className={card}>
            <h2 className={h2}>{today.toLocaleDateString("en-US", { month: "long" })}</h2>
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
              <h2 className={h2}>ROI cap</h2>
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
                ["Cap used", fmtUsd(capUsed)],
                ["Cap left", fmtUsd(limitRemaining)],
                ["Max cap", fmtUsd(totalLimit)],
                ["ROI credited", fmtUsd(tradeIncome)],
              ].map(([k, v]) => (
                <div key={k} className="flex justify-between py-2 first:pt-0 last:pb-0">
                  <dt className="text-[#9db4d0]">{k}</dt>
                  <dd className="font-semibold text-[#eaf6ff] tabular-nums">{v}</dd>
                </div>
              ))}
            </dl>
          </section>

          <section className="grid grid-cols-2 gap-3">
            {[
              ["Lapsed ROI", singleuser?.lapsed_roi, "Above 2X cap"],
              ["Lapsed working", singleuser?.lapsed_working, "Above 10X cap"],
            ].map(([label, value, note]) => (
              <div
                key={label}
                className="rounded-2xl bg-[#09132a]/95 border border-[rgba(244,63,94,0.26)] hover:border-[rgba(244,63,94,0.45)] shadow-[0_8px_24px_rgba(2,4,10,0.4)] p-4 text-[#eaf6ff] flex flex-col justify-between gap-1.5 transition-colors"
              >
                <p className="text-xs font-medium text-[#9db4d0] whitespace-nowrap">{label}</p>
                <p className="text-base font-semibold tabular-nums text-[#f43f5e]">{fmtUsd(value)}</p>
                <p className="text-[11px] text-[#7089a8]">{note}</p>
              </div>
            ))}
          </section>
        </aside>
      </div>

      <section className={card}>
        <ReferralCard user={singleuser} />
      </section>

      <section className={dark}>
        <h2 className="mb-3 text-lg font-medium text-[#eaf6ff]">BTC / USDT</h2>
        <CryptoAdvancedChart symbol="BINANCE:BTCUSDT" height={420} />
      </section>

      <section className={dark}>
        <UserTransactions />
      </section>

      <Loader isLoading={loading} />
    </div>
  );
}
