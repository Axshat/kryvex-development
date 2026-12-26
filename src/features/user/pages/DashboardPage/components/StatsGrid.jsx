import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  CreditCard,
  Users,
  TrendingUp,
  LineChart,
  ChevronRight,
  Gauge,
  PieChart,
  Trophy,
  Award,
  Crown,
} from "lucide-react";
import { SpotlightCard } from "../../../../../public/components/MotionPrimitives";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.06, delayChildren: 0.04 },
  },
};

const itemVariants = {
  hidden: { y: 12, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: { type: "spring", stiffness: 160, damping: 20 },
  },
};

export default function StatsGrid({ user, tradellimit }) {
  const getUserValue = (userObj, possibleKeys, defaultValue = 0) => {
    if (!userObj) return defaultValue;
    for (let key of possibleKeys) {
      if (userObj[key] !== undefined && userObj[key] !== null) {
        return userObj[key];
      }
    }
    return defaultValue;
  };

  const activePlan = getUserValue(
    user,
    ["limit_plan", "active_plan", "activePlan", "plan", "current_plan", "investment", "amount"],
    0
  );
  const directIncome = getUserValue(
    user,
    ["direct_income", "directIncome", "directEarning", "direct_earning", "direct"],
    0
  );
  const levelIncome = getUserValue(
    user,
    ["level_month", "levelMonth", "levelIncome", "monthlyLevel", "level_income", "level"],
    0
  );
  const tradeIncome = getUserValue(
    user,
    ["non_working", "nonWorking", "tradeIncome", "roiIncome", "roi_income", "trading_income", "roi"],
    0
  );
  const teamRoyalty = getUserValue(
    user,
    ["royalty_income", "royaltyIncome", "team_royalty"],
    0
  );
  const ctoIncome = getUserValue(
    user,
    ["cto_income", "ctoIncome"],
    0
  );

  const totalEarned = Number(tradeIncome);
  const capMultiplier = 2;
  const baseCap = Number(activePlan) || 0;
  const totalLimit = baseCap * capMultiplier;
  const limitRemaining =
    tradellimit !== undefined
      ? Math.max(0, Number(tradellimit))
      : Math.max(0, totalLimit - totalEarned);
  const limitPercentage =
    totalLimit > 0 ? Math.min(100, (totalEarned / totalLimit) * 100) : 0;

  const stats = [
    {
      label: "Subscription Plan",
      value: `$${Number(activePlan).toLocaleString("en-US")}`,
      link: "/user/subscription",
      icon: CreditCard,
      accent: "var(--nw-accent-primary)",
      tag: "ACTIVE TIER",
    },
    {
      label: "Direct Income",
      value: `$${Number(directIncome).toLocaleString("en-US")}`,
      link: "/user/transaction/direct_transaction",
      icon: Users,
      accent: "var(--nw-accent-secondary)",
      tag: "REFERRAL",
    },
    {
      label: "Level Income",
      value: `$${Number(levelIncome).toLocaleString("en-US")}`,
      link: "/user/transaction/invest_level_transaction/invest",
      icon: TrendingUp,
      accent: "var(--nw-accent-primary)",
      tag: "MULTI-TIER",
    },
    {
      label: "ROI Income",
      value: `$${Number(tradeIncome).toLocaleString("en-US")}`,
      link: "/user/transaction/roi_transaction/invest",
      icon: LineChart,
      accent: "var(--nw-accent-tertiary)",
      tag: "DAILY YIELD",
    },
    {
      label: "TTO Income",
      value: `$${Number(teamRoyalty).toLocaleString("en-US")}`,
      link: "/user/transaction/team_royalty_transaction",
      icon: Award,
      accent: "var(--nw-accent-secondary)",
      tag: "ROYALTY",
    },
    {
      label: "CTO Income",
      value: `$${Number(ctoIncome).toLocaleString("en-US")}`,
      link: "/user/transaction/cto_transaction",
      icon: Crown,
      accent: "var(--nw-accent-tertiary)",
      tag: "TURNOVER",
    },
  ];

  if (!user) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {[1, 2, 3, 4, 5, 6].map((i) => (
          <div
            key={i}
            className="rounded-2xl p-5 border animate-pulse flex flex-col justify-between h-[132px]"
            style={{
              backgroundColor: "var(--nw-bg-elevated)",
              borderColor: "var(--nw-border)",
            }}
          >
            <div className="w-10 h-10 rounded-xl bg-white/5" />
            <div className="h-5 rounded bg-white/5 w-28" />
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="w-full space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <div
            className="w-11 h-11 rounded-2xl flex items-center justify-center border"
            style={{
              backgroundColor: "rgba(var(--nw-accent-primary-rgb), 0.1)",
              borderColor: "rgba(var(--nw-accent-primary-rgb), 0.3)",
              color: "var(--nw-accent-primary)",
            }}
          >
            <TrendingUp className="w-5 h-5" />
          </div>
          <div>
            <h2
              className="text-xl md:text-2xl font-extrabold tracking-tight flex items-center gap-2"
              style={{
                fontFamily: "var(--font-display)",
                color: "var(--nw-text-primary)",
              }}
            >
              Portfolio Telemetry
              <span
                className="w-2 h-2 rounded-full animate-pulse"
                style={{ backgroundColor: "var(--nw-accent-primary)" }}
              />
            </h2>
            <p
              className="text-xs md:text-sm"
              style={{ color: "var(--nw-text-secondary)" }}
            >
              Real-time earnings & active plan performance
            </p>
          </div>
        </div>
      </div>

      {/* Asymmetric 6-Node Stat Strip */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
      >
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <motion.div key={index} variants={itemVariants}>
              <Link to={stat.link} className="block h-full">
                <SpotlightCard
                  glowBorder={index === 0 || index === 3}
                  className="p-5 h-full"
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div
                        className="w-10 h-10 rounded-xl flex items-center justify-center border"
                        style={{
                          backgroundColor: "rgba(255,255,255,0.04)",
                          borderColor: "var(--nw-border-strong)",
                          color: stat.accent,
                        }}
                      >
                        <Icon size={19} />
                      </div>
                      <span
                        className="text-[10px] font-mono font-bold uppercase tracking-widest px-2.5 py-1 rounded-full border"
                        style={{
                          borderColor: "var(--nw-border)",
                          color: stat.accent,
                          backgroundColor: "rgba(255,255,255,0.03)",
                        }}
                      >
                        {stat.tag}
                      </span>
                    </div>

                    <ChevronRight
                      size={16}
                      style={{ color: "var(--nw-text-muted)" }}
                    />
                  </div>

                  <p
                    className="text-xs font-mono uppercase tracking-wider mb-1"
                    style={{ color: "var(--nw-text-secondary)" }}
                  >
                    {stat.label}
                  </p>
                  <p
                    className="text-2xl sm:text-3xl font-extrabold font-mono tracking-tight"
                    style={{ color: "var(--nw-text-primary)" }}
                  >
                    {stat.value}
                  </p>
                </SpotlightCard>
              </Link>
            </motion.div>
          );
        })}
      </motion.div>

      {/* Bottom Split: CTO Highlight + 2X Income Limit Capping Gauge */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
        {/* CTO Income Pod */}
        <div className="lg:col-span-5 nw-glow-border rounded-2xl p-5 nw-glass flex flex-col justify-between gap-4">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div
                className="w-11 h-11 rounded-xl flex items-center justify-center border"
                style={{
                  backgroundColor: "rgba(var(--nw-accent-tertiary-rgb), 0.12)",
                  borderColor: "rgba(var(--nw-accent-tertiary-rgb), 0.35)",
                  color: "var(--nw-accent-tertiary)",
                }}
              >
                <Trophy size={20} />
              </div>
              <div>
                <h3
                  className="text-base font-bold"
                  style={{ color: "var(--nw-text-primary)" }}
                >
                  CTO Income
                </h3>
                <p
                  className="text-xs"
                  style={{ color: "var(--nw-text-secondary)" }}
                >
                  Company Turnover Bonus
                </p>
              </div>
            </div>
            <Link
              to="/user/transaction/cto_transaction"
              className="text-xs font-mono font-bold uppercase tracking-wider inline-flex items-center gap-1 hover:underline"
              style={{ color: "var(--nw-accent-primary)" }}
            >
              Details <ChevronRight size={13} />
            </Link>
          </div>

          <div className="pt-3 border-t border-white/10 flex items-baseline justify-between">
            <span
              className="text-xs font-mono uppercase"
              style={{ color: "var(--nw-text-muted)" }}
            >
              Total Bonus
            </span>
            <span className="text-2xl sm:text-3xl font-black font-mono nw-text-gradient">
              $
              {Number(
                getUserValue(user, ["cto_income", "ctoIncome", "cto"], 0)
              ).toLocaleString("en-US", {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2,
              })}
            </span>
          </div>
        </div>

        {/* 2X Income Limit (Capping) Gauge */}
        <div className="lg:col-span-7 rounded-2xl p-5 nw-glass-card flex flex-col justify-between gap-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div
                className="w-11 h-11 rounded-xl flex items-center justify-center border"
                style={{
                  backgroundColor: "rgba(var(--nw-accent-primary-rgb), 0.12)",
                  borderColor: "rgba(var(--nw-accent-primary-rgb), 0.3)",
                  color: "var(--nw-accent-primary)",
                }}
              >
                <Gauge size={20} />
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h3
                    className="text-base font-bold"
                    style={{ color: "var(--nw-text-primary)" }}
                  >
                    2X Income Limit (Capping)
                  </h3>
                  <span
                    className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full border"
                    style={{
                      backgroundColor:
                        "rgba(var(--nw-accent-secondary-rgb), 0.15)",
                      borderColor:
                        "rgba(var(--nw-accent-secondary-rgb), 0.35)",
                      color: "var(--nw-accent-secondary)",
                    }}
                  >
                    Package Earning Limit
                  </span>
                </div>
                <p
                  className="text-xs font-mono mt-0.5"
                  style={{ color: "var(--nw-text-secondary)" }}
                >
                  Base Cap: $
                  {baseCap.toLocaleString("en-US", {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 6,
                  })}{" "}
                  × 2X = $
                  {totalLimit.toLocaleString("en-US", {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 6,
                  })}
                </p>
              </div>
            </div>

            <div
              className="px-3 py-1.5 rounded-xl font-mono font-bold text-xs flex items-center gap-1.5"
              style={{
                background:
                  "linear-gradient(90deg, var(--nw-accent-primary), var(--nw-accent-secondary))",
                color: "var(--nw-bg-primary)",
              }}
            >
              <PieChart size={14} />
              {limitPercentage.toFixed(1)}% EARNED
            </div>
          </div>

          <div className="space-y-2.5">
            <div className="flex flex-wrap items-center justify-between text-xs font-mono gap-2">
              <span style={{ color: "var(--nw-text-secondary)" }}>
                Earned:{" "}
                <strong style={{ color: "var(--nw-accent-primary)" }}>
                  $
                  {totalEarned.toLocaleString("en-US", {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 6,
                  })}
                </strong>
              </span>
              <span style={{ color: "var(--nw-text-secondary)" }}>
                Remaining:{" "}
                <strong style={{ color: "var(--nw-accent-tertiary)" }}>
                  $
                  {limitRemaining.toLocaleString("en-US", {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 6,
                  })}{" "}
                  USDT
                </strong>
              </span>
            </div>

            <div className="w-full h-2.5 rounded-full bg-white/10 overflow-hidden">
              <div
                className="h-full rounded-full transition-all duration-1000"
                style={{
                  width: `${limitPercentage}%`,
                  background:
                    "linear-gradient(90deg, var(--nw-accent-primary), var(--nw-accent-secondary), var(--nw-accent-tertiary))",
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
