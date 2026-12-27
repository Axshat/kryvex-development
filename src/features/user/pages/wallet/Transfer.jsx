import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useDispatch, useSelector } from "react-redux";
import {
  ArrowRightLeft,
  Wallet,
  Briefcase,
  TrendingUp,
  History,
  CheckCircle2,
  AlertCircle,
  Send,
  Sparkles,
  RefreshCw,
  ArrowDown,
} from "lucide-react";
import {
  transferToBusiness,
  getMyTransfer,
  getWalletBalance,
  clearErrors,
  clearMessage,
} from "../../../../redux/transferSlice";
import Loader from "../../../../components/common/Loader";

const WALLET_OPTIONS = [
  {
    value: "working",
    label: "Working Wallet",
    hint: "Referral & level income",
    icon: Wallet,
    accent: "#22d3ee",
  },
  {
    value: "non_working",
    label: "Non-Working Wallet",
    hint: "ROI income",
    icon: TrendingUp,
    accent: "#818cf8",
  },
];

const formatDate = (dateString) => {
  if (!dateString) return "N/A";
  return new Date(dateString).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
};

const formatAmount = (num) => {
  if (num == null || isNaN(Number(num))) return "0.00";
  return Number(num).toFixed(2);
};

const Transfer = () => {
  const dispatch = useDispatch();

  // NOTE: store keys apne project ke hisaab se check kar lena
  const { transfer, wallets, loading, error, message } = useSelector(
    (state) => state.transfer
  );

  const [walletType, setWalletType] = useState("working");
  const [amount, setAmount] = useState("");
  const [localError, setLocalError] = useState("");

  const selectedWallet = WALLET_OPTIONS.find((w) => w.value === walletType);

  const balanceOf = (key) => Number(wallets?.[key] || 0);
  const selectedBalance = balanceOf(walletType);

  // Balances + History load
  useEffect(() => {
    dispatch(getWalletBalance());
    dispatch(getMyTransfer());
  }, [dispatch]);

  // Success ke baad history refresh
  useEffect(() => {
    if (message) {
      setAmount("");
      dispatch(getWalletBalance());
      dispatch(getMyTransfer());
      const t = setTimeout(() => dispatch(clearMessage()), 4000);
      return () => clearTimeout(t);
    }
  }, [message, dispatch]);

  // Error auto clear
  useEffect(() => {
    if (error) {
      const t = setTimeout(() => dispatch(clearErrors()), 5000);
      return () => clearTimeout(t);
    }
  }, [error, dispatch]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setLocalError("");

    const amt = Number(amount);
    if (!Number.isFinite(amt) || amt <= 0) {
      setLocalError("Please enter a valid amount");
      return;
    }
    if (amt > selectedBalance) {
      setLocalError(
        `Insufficient balance. Available: $${formatAmount(selectedBalance)}`
      );
      return;
    }

    dispatch(
      transferToBusiness({
        values: { wallet_type: walletType, amount: amt },
      })
    );
  };

  const handleRefresh = () => {
    dispatch(getWalletBalance());
    dispatch(getMyTransfer());
  };

  const shownError = localError || error;

  return (
    <div className="min-h-screen bg-transparent font-sans pb-16">
      <div className="max-w-[1200px] mx-auto p-4 sm:p-6 space-y-5">
        {/* ── 1. HEADER STRIP ── */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 px-5 py-4 rounded-2xl nw-glass border border-white/10 relative overflow-hidden"
        >
          <div
            className="absolute left-0 top-0 bottom-0 w-1"
            style={{
              background:
                "linear-gradient(180deg, var(--nw-accent-primary), var(--nw-accent-secondary))",
            }}
          />
          <div className="flex items-center gap-3.5 pl-2">
            <div
              className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0"
              style={{
                background:
                  "linear-gradient(135deg, var(--nw-accent-primary), var(--nw-accent-secondary))",
                color: "var(--nw-bg-primary)",
              }}
            >
              <ArrowRightLeft className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1
                  className="text-xl sm:text-2xl font-extrabold tracking-tight uppercase"
                  style={{
                    fontFamily: "var(--font-display)",
                    color: "var(--nw-text-primary)",
                  }}
                >
                  Fund <span className="nw-text-gradient">Transfer</span>
                </h1>
                <span className="hidden sm:inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[9px] font-mono font-bold uppercase bg-cyan-500/10 text-cyan-300 border border-cyan-400/25">
                  <Sparkles size={10} /> Wallet to Business
                </span>
              </div>
              <p className="text-[11px] font-mono text-slate-400">
                Move funds from your income wallets into your business wallet
              </p>
            </div>
          </div>
        </motion.div>

        {/* ── 1.5 WALLET BALANCE OVERVIEW ── */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.03 }}
          className="grid grid-cols-1 sm:grid-cols-3 gap-4"
        >
          {WALLET_OPTIONS.map((w) => {
            const Icon = w.icon;
            const active = walletType === w.value;
            return (
              <button
                type="button"
                key={`overview-${w.value}`}
                onClick={() => setWalletType(w.value)}
                className="nw-glass-card rounded-2xl p-4 border text-left transition-all cursor-pointer flex items-center justify-between gap-3"
                style={{
                  borderColor: active
                    ? `${w.accent}60`
                    : "rgba(255,255,255,0.08)",
                  backgroundColor: active ? `${w.accent}10` : undefined,
                }}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center border shrink-0"
                    style={{
                      backgroundColor: `${w.accent}15`,
                      borderColor: `${w.accent}40`,
                      color: w.accent,
                    }}
                  >
                    <Icon className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-mono font-bold text-slate-100 truncate">
                      {w.label}
                    </p>
                    <p className="text-[10px] font-mono text-slate-400 truncate">
                      {active ? "Selected source" : w.hint}
                    </p>
                  </div>
                </div>
                <p
                  className="text-base font-mono font-black shrink-0"
                  style={{ color: w.accent }}
                >
                  ${formatAmount(balanceOf(w.value))}
                </p>
              </button>
            );
          })}

          <div className="nw-glass-card rounded-2xl p-4 border border-amber-400/25 bg-amber-500/[0.04] flex items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center border shrink-0 bg-amber-500/15 border-amber-400/35 text-amber-400">
                <Briefcase className="w-4 h-4" />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-mono font-bold text-slate-100 truncate">
                  Business Wallet
                </p>
                <p className="text-[10px] font-mono text-amber-300/70 truncate">
                  Destination wallet
                </p>
              </div>
            </div>
            <p className="text-base font-mono font-black text-amber-400 shrink-0">
              ${formatAmount(balanceOf("business"))}
            </p>
          </div>
        </motion.div>

        <div className="grid grid-cols-12 gap-5 items-stretch">
          {/* ── 2. TRANSFER FORM ── */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.05 }}
            className="col-span-12 lg:col-span-5 nw-glow-border rounded-3xl nw-glass p-1"
          >
            <form
              onSubmit={handleSubmit}
              className="bg-[#070b16]/80 rounded-[22px] p-6 space-y-5 h-full"
            >
              <div className="flex items-center gap-2.5">
                <Send className="w-4 h-4 text-cyan-400" />
                <h3 className="font-extrabold text-xs uppercase tracking-widest text-slate-200">
                  New Transfer
                </h3>
              </div>

              {/* From wallet */}
              <div className="space-y-2.5">
                <label className="text-[10px] font-mono font-bold uppercase tracking-widest text-slate-400">
                  From Wallet
                </label>
                <div className="grid grid-cols-1 gap-2.5">
                  {WALLET_OPTIONS.map((w) => {
                    const Icon = w.icon;
                    const active = walletType === w.value;
                    return (
                      <button
                        type="button"
                        key={w.value}
                        onClick={() => setWalletType(w.value)}
                        className="flex items-center justify-between gap-3 px-4 py-3 rounded-2xl border text-left transition-all cursor-pointer"
                        style={{
                          backgroundColor: active
                            ? `${w.accent}15`
                            : "rgba(255,255,255,0.02)",
                          borderColor: active
                            ? `${w.accent}60`
                            : "rgba(255,255,255,0.08)",
                        }}
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <div
                            className="w-9 h-9 rounded-xl flex items-center justify-center border shrink-0"
                            style={{
                              backgroundColor: `${w.accent}15`,
                              borderColor: `${w.accent}40`,
                              color: w.accent,
                            }}
                          >
                            <Icon className="w-4 h-4" />
                          </div>
                          <div className="min-w-0">
                            <p className="text-xs font-mono font-bold text-slate-100 truncate">
                              {w.label}
                            </p>
                            <p className="text-[10px] font-mono text-slate-400 truncate">
                              {w.hint}
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center gap-3 shrink-0">
                          <div className="text-right">
                            <p className="text-[9px] font-mono uppercase tracking-wider text-slate-500">
                              Available
                            </p>
                            <p
                              className="text-sm font-mono font-black"
                              style={{ color: w.accent }}
                            >
                              ${formatAmount(balanceOf(w.value))}
                            </p>
                          </div>
                          <span
                            className="w-3.5 h-3.5 rounded-full border-2"
                            style={{
                              borderColor: w.accent,
                              background: active ? w.accent : "transparent",
                            }}
                          />
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Visual route connector */}
              <div className="relative flex items-center justify-center -my-1">
                <div className="w-full h-px bg-white/10" />
                <div className="absolute w-7 h-7 rounded-full bg-[#0b1120] border border-cyan-400/30 flex items-center justify-center text-cyan-300 shadow-sm">
                  <ArrowDown className="w-3.5 h-3.5" />
                </div>
              </div>

              {/* To wallet (fixed) */}
              <div className="space-y-2.5">
                <label className="text-[10px] font-mono font-bold uppercase tracking-widest text-slate-400">
                  To Wallet
                </label>
                <div className="flex items-center gap-3 px-4 py-3 rounded-2xl border border-white/[0.08] bg-white/[0.02]">
                  <div className="w-9 h-9 rounded-xl flex items-center justify-center border shrink-0 bg-amber-500/10 border-amber-400/30 text-amber-400">
                    <Briefcase className="w-4 h-4" />
                  </div>
                  <p className="text-xs font-mono font-bold text-slate-100 flex-1">
                    Business Wallet
                  </p>
                  <div className="text-right shrink-0">
                    <p className="text-[9px] font-mono uppercase tracking-wider text-slate-500">
                      Balance
                    </p>
                    <p className="text-sm font-mono font-black text-amber-400">
                      ${formatAmount(balanceOf("business"))}
                    </p>
                  </div>
                </div>
              </div>

              {/* Amount */}
              <div className="space-y-2.5">
                <div className="flex items-center justify-between">
                  <label
                    htmlFor="transfer-amount"
                    className="text-[10px] font-mono font-bold uppercase tracking-widest text-slate-400"
                  >
                    Amount ($)
                  </label>
                  <div className="flex items-center gap-1.5">
                    {[
                      { label: "25%", pct: 0.25 },
                      { label: "50%", pct: 0.5 },
                      { label: "75%", pct: 0.75 },
                      { label: "Max", pct: 1 },
                    ].map((preset) => (
                      <button
                        key={preset.label}
                        type="button"
                        onClick={() =>
                          setAmount(
                            preset.pct === 1
                              ? String(selectedBalance)
                              : (selectedBalance * preset.pct).toFixed(2)
                          )
                        }
                        disabled={selectedBalance <= 0}
                        className="px-2 py-1 rounded-lg text-[10px] font-mono font-extrabold uppercase tracking-wider bg-cyan-500/10 text-cyan-300 border border-cyan-400/25 hover:bg-cyan-500/20 transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
                      >
                        {preset.label}
                      </button>
                    ))}
                  </div>
                </div>
                <input
                  id="transfer-amount"
                  type="number"
                  inputMode="decimal"
                  min="0"
                  step="0.01"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  placeholder="0.00"
                  className="w-full px-4 py-3 rounded-2xl bg-white/[0.03] border border-white/10 text-slate-100 font-mono font-bold text-lg outline-none focus:border-cyan-400/60 transition-colors placeholder:text-slate-600"
                />
                {Number(amount) > 0 && Number.isFinite(Number(amount)) && (
                  <div className="flex items-center justify-between px-3.5 py-2 rounded-xl bg-white/[0.02] border border-white/[0.06] text-[10px] font-mono text-slate-400">
                    <span>
                      Remaining:{" "}
                      <strong className="text-slate-200">
                        ${formatAmount(Math.max(0, selectedBalance - Number(amount)))}
                      </strong>
                    </span>
                    <span>
                      New Business:{" "}
                      <strong className="text-amber-400">
                        ${formatAmount(balanceOf("business") + Number(amount))}
                      </strong>
                    </span>
                  </div>
                )}
              </div>

              {/* Messages */}
              {shownError && (
                <div className="flex items-start gap-2.5 px-4 py-3 rounded-2xl bg-rose-500/10 border border-rose-400/30">
                  <AlertCircle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                  <p className="text-xs font-mono text-rose-300">
                    {shownError}
                  </p>
                </div>
              )}
              {message && (
                <div className="flex items-start gap-2.5 px-4 py-3 rounded-2xl bg-emerald-500/10 border border-emerald-400/30">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <p className="text-xs font-mono text-emerald-300">
                    {message}
                  </p>
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl text-xs font-mono font-extrabold uppercase tracking-wider transition-all cursor-pointer hover:opacity-90 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
                style={{
                  background:
                    "linear-gradient(100deg, var(--nw-accent-primary), var(--nw-accent-secondary))",
                  color: "var(--nw-bg-primary)",
                }}
              >
                <ArrowRightLeft className="w-4 h-4" />
                {loading
                  ? "Processing..."
                  : `Move ${selectedWallet?.label} to Business`}
              </button>
            </form>
          </motion.div>

          {/* ── 3. TRANSFER HISTORY ── */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.1 }}
            className="col-span-12 lg:col-span-7 nw-glass-card rounded-3xl overflow-hidden border border-white/10 flex flex-col"
          >
            <div className="flex items-center justify-between px-6 py-4 border-b border-white/10 bg-white/[0.02]">
              <div className="flex items-center gap-2.5">
                <History className="w-4 h-4 text-indigo-400" />
                <h3 className="font-extrabold text-xs uppercase tracking-widest text-slate-100">
                  Transfer History
                </h3>
                {transfer && (
                  <span className="px-2 py-0.5 rounded-md text-[10px] font-mono font-bold bg-indigo-500/15 text-indigo-300 border border-indigo-400/25">
                    {transfer.length}
                  </span>
                )}
              </div>
              <button
                onClick={handleRefresh}
                className="group inline-flex items-center gap-1.5 text-xs font-mono font-bold text-cyan-300 cursor-pointer"
              >
                <RefreshCw className="w-3.5 h-3.5 group-hover:rotate-180 transition-transform duration-700" />
                Refresh
              </button>
            </div>

            <div className="overflow-x-auto max-h-[520px] overflow-y-auto hide-scrollbar font-mono text-xs flex-1">
              {loading && !transfer ? (
                <Loader isLoading={true} />
              ) : transfer && transfer.length > 0 ? (
                <table className="w-full">
                  <thead className="sticky top-0 z-10 bg-[#0b1120]">
                    <tr className="border-b border-white/10">
                      {["#", "Description", "Amount", "Date"].map((h) => (
                        <th
                          key={h}
                          className="text-left py-3 px-6 text-[10px] font-bold uppercase tracking-widest text-slate-400"
                        >
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/[0.06]">
                    {transfer.map((tx, i) => (
                      <tr
                        key={tx.id || i}
                        className="hover:bg-white/[0.03] transition-colors"
                      >
                        <td className="py-3.5 px-6 text-slate-400">{i + 1}</td>
                        <td className="py-3.5 px-6">
                          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl text-[10px] font-extrabold uppercase tracking-wider bg-cyan-500/10 text-cyan-300 border border-cyan-400/25">
                            {tx.description || "Transfer"}
                          </span>
                        </td>
                        <td className="py-3.5 px-6">
                          <span className="font-black text-sm nw-text-gradient">
                            ${formatAmount(tx.amount)}
                          </span>
                        </td>
                        <td className="py-3.5 px-6 text-slate-400">
                          {formatDate(tx.created_at || tx.createdAt)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              ) : (
                <div className="flex flex-col items-center justify-center gap-2 py-16 text-slate-400">
                  <History className="w-8 h-8 opacity-40" />
                  <p>No transfers yet</p>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Transfer;