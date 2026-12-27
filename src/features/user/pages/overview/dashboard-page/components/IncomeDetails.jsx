import {
  DollarSign,
  CreditCard,
  Users,
  Gift,
  Zap,
  TrendingUp,
  Activity,
  ShieldCheck,
  ArrowUpRight,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { SpotlightCard } from "../../../../../../public/components/MotionPrimitives";

export default function IncomeDetails({
  totalBusiness,
  totalWithdrawals,
  totalDeposits,
  totalTeamCount,
  user,
  totalEarning,
}) {
  const navigate = useNavigate();

  const handleTeamClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    navigate("/user/referral-tree");
  };

  const handleCardClick = (link) => {
    if (!link) return;
    navigate(link);
  };

  const cardData = [
    {
      title: "Total Business",
      amount: `$${Number(totalBusiness || 0).toLocaleString()}`,
      icon: DollarSign,
      link: "/user/income",
      accent: "var(--nw-accent-primary)",
    },
    {
      title: "Activity Reward",
      amount: `$${Number(user?.reward || 0).toLocaleString()}`,
      icon: Gift,
      link: "/user/transaction/reward_transaction",
      accent: "var(--nw-accent-secondary)",
    },
    {
      title: "Total Withdrawal",
      amount: `$${Number(totalWithdrawals || 0).toLocaleString()}`,
      icon: Zap,
      link: "/user/withdrawal",
      accent: "var(--nw-accent-tertiary)",
    },
    {
      title: "Total Deposit",
      amount: `$${Number(totalDeposits || 0).toLocaleString()}`,
      icon: CreditCard,
      link: "/user/deposit-history",
      accent: "var(--nw-accent-primary)",
    },
    {
      title: "Total Team",
      amount: Number(totalTeamCount || 0).toLocaleString(),
      icon: Users,
      link: "/user/referral-tree",
      accent: "var(--nw-accent-secondary)",
      onClick: handleTeamClick,
    },
    {
      title: "Total Income",
      amount: `$${Number(totalEarning || 0).toLocaleString()}`,
      icon: Activity,
      link: "/user/income",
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
              backgroundColor: "rgba(var(--nw-accent-primary-rgb), 0.1)",
              borderColor: "rgba(var(--nw-accent-primary-rgb), 0.3)",
              color: "var(--nw-accent-primary)",
            }}
          >
            <TrendingUp className="w-5 h-5" />
          </div>
          <div>
            <h2
              className="text-xl md:text-2xl font-extrabold tracking-tight"
              style={{
                fontFamily: "var(--font-display)",
                color: "var(--nw-text-primary)",
              }}
            >
              System Overview
            </h2>
            <p
              className="text-xs md:text-sm"
              style={{ color: "var(--nw-text-secondary)" }}
            >
              Secure network node · live account summary
            </p>
          </div>
        </div>

        <div
          className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border w-fit text-xs font-mono font-bold uppercase tracking-wider"
          style={{
            backgroundColor: "rgba(var(--nw-accent-secondary-rgb), 0.1)",
            borderColor: "rgba(var(--nw-accent-secondary-rgb), 0.3)",
            color: "var(--nw-accent-secondary)",
          }}
        >
          <ShieldCheck size={14} />
          Verified Node
        </div>
      </div>

      {/* Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {cardData.map((card, idx) => {
          const IconComponent = card.icon;
          return (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.05 }}
              onClick={(e) => {
                if (card.onClick) card.onClick(e);
                else handleCardClick(card.link);
              }}
              className="cursor-pointer"
            >
              <SpotlightCard className="p-5 h-full">
                <div className="flex items-center justify-between mb-4">
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center border"
                    style={{
                      backgroundColor: "rgba(255,255,255,0.04)",
                      borderColor: "var(--nw-border-strong)",
                      color: card.accent,
                    }}
                  >
                    <IconComponent size={19} />
                  </div>
                  <ArrowUpRight
                    size={16}
                    style={{ color: "var(--nw-text-muted)" }}
                  />
                </div>

                <p
                  className="text-xs font-mono uppercase tracking-wider mb-1"
                  style={{ color: "var(--nw-text-secondary)" }}
                >
                  {card.title}
                </p>
                <p
                  className="text-2xl font-extrabold font-mono tracking-tight"
                  style={{ color: "var(--nw-text-primary)" }}
                >
                  {card.amount || "0"}
                </p>
              </SpotlightCard>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
