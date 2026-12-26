import React from "react";
import { motion } from "framer-motion";
import { Users, ShieldCheck, Zap, Fingerprint, DollarSign } from "lucide-react";
import { SpotlightCard } from "../../../../../public/components/MotionPrimitives";

export default function UserOverview({ data, TradeNowComponent }) {
  const formatToTwoDecimals = (value) => {
    if (value === undefined || value === null) return "0.00";
    return Number(value).toFixed(2);
  };

  const overviewItems = [
    {
      icon: Users,
      value: Number(data?.totalDirectInactiveMembers || 0).toLocaleString(),
      label: "Inactive Members",
      badgeText: "Pending",
      accent: "var(--nw-accent-secondary)",
    },
    {
      icon: ShieldCheck,
      value: Number(data?.totalActiveMembers || 0).toLocaleString(),
      label: "Active Members",
      badgeText: "Verified",
      accent: "var(--nw-accent-primary)",
    },
    {
      icon: Zap,
      value:
        Number(data?.tradellimit) > 0
          ? formatToTwoDecimals(Number(data.tradellimit))
          : "0.00",
      label: "Non Working",
      badgeText: "Capacity",
      accent: "var(--nw-accent-primary)",
    },
    {
      icon: DollarSign,
      value: `$${formatToTwoDecimals(Number(data?.user?.salary || 0))}`,
      label: "Salary Income",
      badgeText: "Monthly",
      accent: "var(--nw-accent-tertiary)",
    },
  ];

  return (
    <div className="w-full font-sans space-y-5">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <div
            className="w-11 h-11 rounded-2xl flex items-center justify-center border"
            style={{
              backgroundColor: "rgba(var(--nw-accent-secondary-rgb), 0.12)",
              borderColor: "rgba(var(--nw-accent-secondary-rgb), 0.35)",
              color: "var(--nw-accent-secondary)",
            }}
          >
            <Fingerprint className="w-5 h-5" />
          </div>
          <div>
            <h2
              className="text-xl md:text-2xl font-extrabold tracking-tight"
              style={{
                fontFamily: "var(--font-display)",
                color: "var(--nw-text-primary)",
              }}
            >
              Financial Overview
            </h2>
            <p
              className="text-xs md:text-sm"
              style={{ color: "var(--nw-text-secondary)" }}
            >
              Live network metrics & income capacity
            </p>
          </div>
        </div>

        <div
          className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border w-fit text-xs font-mono font-bold uppercase tracking-wider"
          style={{
            backgroundColor: "rgba(var(--nw-accent-primary-rgb), 0.08)",
            borderColor: "rgba(var(--nw-accent-primary-rgb), 0.28)",
            color: "var(--nw-accent-primary)",
          }}
        >
          <span
            className="w-2 h-2 rounded-full animate-pulse"
            style={{ backgroundColor: "var(--nw-accent-primary)" }}
          />
          Core Active
        </div>
      </div>

      {/* Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {overviewItems.map((item, idx) => {
          const Icon = item.icon;
          return (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.06 }}
            >
              <SpotlightCard className="p-5 h-full">
                <div className="flex items-center justify-between mb-4">
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center border"
                    style={{
                      backgroundColor: "rgba(255,255,255,0.04)",
                      borderColor: "var(--nw-border-strong)",
                      color: item.accent,
                    }}
                  >
                    <Icon size={19} />
                  </div>
                  <span
                    className="text-[10px] font-mono font-bold uppercase tracking-wider px-2.5 py-1 rounded-full border"
                    style={{
                      borderColor: "var(--nw-border)",
                      color: item.accent,
                      backgroundColor: "rgba(255,255,255,0.03)",
                    }}
                  >
                    {item.badgeText}
                  </span>
                </div>

                <p
                  className="text-xs font-mono uppercase tracking-wider mb-1"
                  style={{ color: "var(--nw-text-secondary)" }}
                >
                  {item.label}
                </p>
                <h3
                  className="text-2xl sm:text-3xl font-extrabold font-mono tracking-tight"
                  style={{ color: "var(--nw-text-primary)" }}
                >
                  {item.value}
                </h3>
              </SpotlightCard>
            </motion.div>
          );
        })}
      </div>

      {TradeNowComponent && <div className="pt-2">{TradeNowComponent}</div>}
    </div>
  );
}
