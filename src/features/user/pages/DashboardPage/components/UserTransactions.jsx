import { useDispatch, useSelector } from "react-redux";
import { useEffect, useMemo } from "react";
import { getAllDepositeByid } from "../../../../../redux/depositeSlice";
import { getAllWithdrawalByid } from "../../../../../redux/withdrawalSlice";
import { selectUser } from "../../../../../redux/authSlice";
import { motion } from "framer-motion";

import {
  ArrowUpRight,
  ArrowDownLeft,
  History,
  ChevronRight,
} from "lucide-react";

export default function UserTransactions() {
  const dispatch = useDispatch();
  const { singleDeposite } = useSelector((state) => state.alldeposite);
  const { singleWithdrawal } = useSelector((state) => state.allwithdrawal);
  const auth = useSelector(selectUser);

  useEffect(() => {
    if (!auth?.id) return;
    dispatch(getAllDepositeByid(auth.id));
    dispatch(getAllWithdrawalByid(auth.id));
  }, [auth?.id, dispatch]);

  const transactions = useMemo(() => {
    const deposits =
      singleDeposite?.map((d) => ({ ...d, type: "deposit" })) || [];
    const withdrawals =
      singleWithdrawal?.map((w) => ({ ...w, type: "withdrawal" })) || [];
    return [...deposits, ...withdrawals]
      .sort((a, b) => new Date(b.createdAT) - new Date(a.createdAT))
      .slice(0, 8);
  }, [singleDeposite, singleWithdrawal]);

  const getStatusStyle = (status) => {
    switch (status) {
      case "complete":
      case "TRN-ADM002":
        return {
          bg: "bg-cyan-500/10",
          text: "text-cyan-300",
          border: "border-cyan-400/30",
          dot: "bg-cyan-400",
        };
      case "pending":
        return {
          bg: "bg-amber-500/10",
          text: "text-amber-300",
          border: "border-amber-400/30",
          dot: "bg-amber-400",
        };
      default:
        return {
          bg: "bg-rose-500/10",
          text: "text-rose-300",
          border: "border-rose-400/30",
          dot: "bg-rose-400",
        };
    }
  };

  return (
    <div className="w-full my-2 font-sans bg-transparent">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="flex items-center gap-3 mb-5 px-1"
      >
        <div className="p-2.5 rounded-xl border border-cyan-400/25 bg-cyan-500/10 text-cyan-300">
          <History className="w-5 h-5" />
        </div>
        <div>
          <h2
            className="text-lg sm:text-xl font-extrabold tracking-tight"
            style={{ color: "var(--nw-text-primary)" }}
          >
            Transaction History
          </h2>
          <p
            className="text-xs font-mono"
            style={{ color: "var(--nw-text-muted)" }}
          >
            Recent deposits & withdrawals
          </p>
        </div>
        <span className="ml-auto text-[11px] font-mono font-bold text-amber-300 bg-amber-500/10 border border-amber-400/25 px-3 py-1 rounded-full">
          Last {transactions.length} records
        </span>
      </motion.div>

      {/* Transaction List */}
      {transactions.length > 0 ? (
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.1 }}
          className="nw-glass-card rounded-3xl border border-white/10 overflow-hidden"
        >
          {/* Table Header (desktop only) */}
          <div className="hidden md:grid md:grid-cols-[2fr_1fr_1fr_1fr] gap-4 px-6 py-4 bg-white/[0.03] border-b border-white/10">
            <span className="text-[10px] font-mono font-extrabold uppercase tracking-widest text-slate-400">
              Transaction
            </span>
            <span className="text-[10px] font-mono font-extrabold uppercase tracking-widest text-slate-400">
              Amount
            </span>
            <span className="text-[10px] font-mono font-extrabold uppercase tracking-widest text-slate-400">
              Date & Time
            </span>
            <span className="text-[10px] font-mono font-extrabold uppercase tracking-widest text-slate-400 text-right">
              Status
            </span>
          </div>

          {/* Rows */}
          {transactions.map((tx, index) => {
            const isDeposit = tx.type === "deposit";
            const status = getStatusStyle(tx.status);

            return (
              <div
                key={tx.id || index}
                className="group grid grid-cols-1 md:grid-cols-4 gap-3 md:gap-4 items-center px-6 py-4 border-b border-white/[0.06] last:border-0 hover:bg-white/[0.03] transition-colors duration-200 cursor-pointer"
              >
                {/* Type + Icon */}
                <div className="flex items-center gap-4">
                  <div
                    className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 border transition-transform duration-300 group-hover:scale-105 ${
                      isDeposit
                        ? "bg-cyan-500/10 border-cyan-400/25 text-cyan-300"
                        : "bg-amber-500/10 border-amber-400/25 text-amber-300"
                    }`}
                  >
                    {isDeposit ? (
                      <ArrowDownLeft size={18} strokeWidth={2.5} />
                    ) : (
                      <ArrowUpRight size={18} strokeWidth={2.5} />
                    )}
                  </div>
                  <div>
                    <p className="text-sm font-bold text-slate-100">
                      {isDeposit ? "Deposit" : "Withdrawal"}
                    </p>
                    <p className="text-[11px] font-mono text-slate-400 mt-0.5">
                      {isDeposit ? "Funds received" : "Withdrawal order"}
                    </p>
                  </div>
                </div>

                {/* Amount */}
                <div>
                  <p
                    className={`text-base font-black font-mono tabular-nums ${
                      isDeposit ? "text-cyan-300" : "text-amber-300"
                    }`}
                  >
                    {isDeposit ? "+" : "-"}$
                    {Number(tx.amount || 0).toLocaleString()}
                  </p>
                </div>

                {/* Date */}
                <div>
                  <p className="text-xs font-mono font-bold text-slate-200">
                    {new Date(tx.createdAT).toLocaleDateString("en-IN", {
                      day: "2-digit",
                      month: "short",
                      year: "numeric",
                    })}
                  </p>
                  <p className="text-[11px] text-slate-500 font-mono mt-0.5">
                    {new Date(tx.createdAT).toLocaleTimeString([], {
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </p>
                </div>

                {/* Status */}
                <div className="flex items-center justify-start md:justify-end gap-3">
                  <div
                    className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full border text-[10px] font-mono font-extrabold uppercase tracking-wider ${status.bg} ${status.text} ${status.border}`}
                  >
                    <div
                      className={`w-1.5 h-1.5 rounded-full animate-pulse ${status.dot}`}
                    />
                    {tx.status === "complete" || tx.status === "TRN-ADM002"
                      ? "Success"
                      : tx.status}
                  </div>
                  <ChevronRight
                    size={16}
                    className="shrink-0 text-slate-500 group-hover:text-cyan-300 group-hover:translate-x-1 transition-all hidden md:block"
                  />
                </div>
              </div>
            );
          })}
        </motion.div>
      ) : (
        /* Dark Crypto Empty State (no white illustration) */
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4 }}
          className="nw-glass-card rounded-3xl border border-white/10 py-14 px-6 text-center relative overflow-hidden"
        >
          <motion.div
            animate={{ y: [-4, 4, -4] }}
            transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
            className="w-14 h-14 rounded-2xl mx-auto mb-4 flex items-center justify-center border border-cyan-400/25 bg-cyan-500/10 text-cyan-300 shadow-[0_0_24px_rgba(34,211,238,0.18)]"
          >
            <History size={24} />
          </motion.div>
          <h3 className="text-base font-extrabold text-slate-100 mb-1">
            No Transactions Yet
          </h3>
          <p className="text-xs font-mono text-slate-400">
            Your recent activity will appear here once you start.
          </p>
        </motion.div>
      )}
    </div>
  );
}
