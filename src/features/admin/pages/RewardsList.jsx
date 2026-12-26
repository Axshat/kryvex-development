import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { motion } from "framer-motion";
import { fetchRewards } from "../../../redux/rewardSlice";
import { useNavigate } from "react-router-dom";
import { Trophy, Clock, DollarSign, Target, ChevronRight, ShieldCheck, ShieldAlert, Zap } from "lucide-react";
import Loader from "../../../components/common/Loader";

const RewardsList = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { rewards, loading, error } = useSelector((state) => state.rewards);

  useEffect(() => {
    dispatch(fetchRewards());
  }, [dispatch]);

  const handleEdit = (reward) => {
    navigate("/admin/rewards/edit", { state: { reward } });
  };

  const formatCurrency = (amount) =>
    new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);

  if (loading) return <Loader isLoading={true} />;

  if (error) {
    return (
      <div className="min-h-screen bg-transparent flex items-center justify-center p-4">
        <div className="nw-glow-border rounded-3xl nw-glass p-6 max-w-md w-full text-center">
          <p className="font-mono font-bold text-sm uppercase tracking-wider text-rose-300">{error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-transparent p-4 sm:p-6 font-sans pb-16">
      <div className="max-w-[1600px] mx-auto space-y-5">
        {/* ── 1. SLIM COMMAND STRIP ── */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="nw-glass rounded-2xl px-5 py-4 border border-white/10 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 relative overflow-hidden"
        >
          <div
            className="absolute left-0 top-0 bottom-0 w-1"
            style={{ background: "linear-gradient(180deg, var(--nw-accent-primary), var(--nw-accent-secondary))" }}
          />
          <div className="flex items-center gap-3.5 pl-2">
            <div
              className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0"
              style={{
                background: "linear-gradient(135deg, var(--nw-accent-primary), var(--nw-accent-secondary))",
                color: "var(--nw-bg-primary)",
              }}
            >
              <Trophy className="w-5 h-5" />
            </div>
            <div>
              <h1 className="text-xl sm:text-2xl font-extrabold nw-text-gradient uppercase tracking-tight">
                Reward Engines
              </h1>
              <p className="text-slate-400 text-[11px] font-mono uppercase tracking-widest">
                System Configuration &amp; Node Thresholds
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5 bg-white/[0.03] px-4 py-2 rounded-xl border border-white/10 font-mono text-xs">
            <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Active Nodes</span>
            <span className="text-base font-black text-cyan-300">{rewards?.length || 0}</span>
          </div>
        </motion.div>

        {/* ── 2. HORIZONTAL MILESTONE STRIPS ── */}
        <div className="space-y-3 font-mono text-xs">
          {rewards?.map((reward, idx) => (
            <motion.div
              key={reward.id}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3, delay: idx * 0.03 }}
              className="nw-glass-card rounded-2xl p-4 sm:p-5 border border-white/10 hover:border-cyan-400/40 transition-all group flex flex-col lg:flex-row lg:items-center justify-between gap-4"
            >
              {/* Left: Title + Status + Description */}
              <div className="flex items-start sm:items-center gap-4 lg:w-5/12 min-w-0">
                <div className="w-11 h-11 rounded-xl bg-cyan-500/10 border border-cyan-400/25 text-cyan-300 flex items-center justify-center shrink-0 font-black text-sm">
                  #{idx + 1}
                </div>
                <div className="min-w-0 space-y-1">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <h2 className="text-sm sm:text-base font-extrabold text-slate-100 group-hover:text-cyan-300 transition-colors uppercase tracking-tight">
                      {reward.title}
                    </h2>
                    {reward.is_active ? (
                      <span className="inline-flex items-center gap-1 text-[10px] font-bold text-cyan-300 uppercase tracking-wider bg-cyan-500/10 border border-cyan-400/30 px-2 py-0.5 rounded-md">
                        <ShieldCheck size={10} /> Online
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-[10px] font-bold text-slate-400 uppercase tracking-wider bg-white/[0.04] border border-white/10 px-2 py-0.5 rounded-md">
                        <ShieldAlert size={10} /> Offline
                      </span>
                    )}
                  </div>
                  <p className="text-slate-400 text-[11px] leading-relaxed line-clamp-1">
                    {reward.description}
                  </p>
                </div>
              </div>

              {/* Middle: Goal & Payout Inline Strip */}
              <div className="grid grid-cols-2 sm:flex sm:items-center gap-3 lg:gap-6 lg:w-4/12">
                <div className="flex items-center gap-2.5 px-3.5 py-2 rounded-xl bg-[#070b16]/80 border border-white/[0.07]">
                  <Target size={14} className="text-cyan-300 shrink-0" />
                  <div>
                    <p className="text-[9px] font-bold text-slate-400 uppercase tracking-wider">Goal</p>
                    <p className="text-sm font-black text-slate-100">${reward.threshold.toLocaleString()}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2.5 px-3.5 py-2 rounded-xl bg-[#070b16]/80 border border-white/[0.07]">
                  <DollarSign size={14} className="text-amber-300 shrink-0" />
                  <div>
                    <p className="text-[9px] font-bold text-slate-400 uppercase tracking-wider">Payout</p>
                    <p className="text-sm font-black text-amber-300">{formatCurrency(reward.reward_amount)}</p>
                  </div>
                </div>
              </div>

              {/* Right: Expiry + Manage */}
              <div className="flex items-center justify-between lg:justify-end gap-4 lg:w-3/12 pt-2 lg:pt-0 border-t lg:border-t-0 border-white/[0.06]">
                <div className="flex items-center gap-1.5 text-slate-400 font-bold text-[10px]">
                  <Clock size={12} className="text-cyan-300" />
                  <span className="uppercase">{reward.duration_days} Days Expiry</span>
                </div>
                <button
                  onClick={() => handleEdit(reward)}
                  className="flex items-center gap-1 px-4 py-2 font-extrabold text-[10px] uppercase tracking-wider rounded-xl hover:opacity-90 transition-all cursor-pointer shrink-0"
                  style={{
                    background: "linear-gradient(100deg, var(--nw-accent-primary), var(--nw-accent-secondary))",
                    color: "var(--nw-bg-primary)",
                  }}
                >
                  Manage <ChevronRight size={12} />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default RewardsList;
