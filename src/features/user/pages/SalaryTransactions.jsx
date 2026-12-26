import { useDispatch, useSelector } from "react-redux";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Loader from "../../../components/common/Loader";
import {
  getUserSalaryTransactions,
  clearErrors,
  clearMessage,
} from "../../../redux/transactionSlice";
import {
  ChevronLeft,
  ChevronRight,
  Activity,
  Wallet,
  Calendar,
  Hash,
  Receipt,
  ArrowUpRight,
} from "lucide-react";

export default function SalaryTransactions() {
  const dispatch = useDispatch();

  const { auth } = useSelector((state) => state.auth);
  const {
    userSalaryTransactions,
    userSalaryPagination,
    loading,
    error,
    message,
  } = useSelector((state) => state.transaction);

  const [currentPage, setCurrentPage] = useState(1);
  const [entriesPerPage] = useState(20);

  useEffect(() => {
    if (auth?.id) {
      dispatch(
        getUserSalaryTransactions({
          user_id: auth.id,
          page: currentPage,
          limit: entriesPerPage,
        })
      );
    }
  }, [dispatch, auth?.id, currentPage]);

  useEffect(() => {
    let errorInterval, messageInterval;
    if (error) errorInterval = setInterval(() => dispatch(clearErrors()), 3000);
    if (message) messageInterval = setInterval(() => dispatch(clearMessage()), 3000);
    return () => {
      if (errorInterval) clearInterval(errorInterval);
      if (messageInterval) clearInterval(messageInterval);
    };
  }, [error, message, dispatch]);

  const totalPages = userSalaryPagination?.last_page || 1;

  const goToNextPage = () => {
    if (currentPage < totalPages) setCurrentPage((p) => p + 1);
  };
  const goToPreviousPage = () => {
    if (currentPage > 1) setCurrentPage((p) => p - 1);
  };

  const formatCurrency = (v) =>
    v
      ? new Intl.NumberFormat("en-US", {
          style: "currency",
          currency: "USD",
          maximumFractionDigits: 2,
        }).format(v)
      : "$0.00";

  const formatDate = (ds) =>
    ds
      ? new Intl.DateTimeFormat("en-US", {
          month: "short",
          day: "2-digit",
          year: "numeric",
          hour: "2-digit",
          minute: "2-digit",
        }).format(new Date(ds))
      : "";

  const totalRevenue = userSalaryTransactions?.reduce(
    (a, b) => a + (parseFloat(b.paid_amount) || 0),
    0
  );

  const recentPayout =
    userSalaryTransactions?.length > 0
      ? formatCurrency(userSalaryTransactions[0]?.paid_amount)
      : "$0.00";

  return (
    <div className="min-h-screen bg-transparent p-4 md:p-6 font-sans overflow-x-hidden relative pb-16">
      <div className="max-w-[1600px] mx-auto relative z-10 space-y-6">
        {/* ── 1. TOP BENTO SPLIT: SALARY HERO + 4 KPI CARDS ── */}
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-stretch">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="xl:col-span-5 nw-glow-border rounded-3xl p-6 nw-glass flex flex-col justify-between gap-4 relative overflow-hidden"
          >
            <motion.div
              animate={{ scale: [1, 1.15, 1], opacity: [0.14, 0.25, 0.14] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="pointer-events-none absolute -top-10 -right-10 w-44 h-44 rounded-full blur-3xl"
              style={{ background: "var(--nw-accent-primary)" }}
            />

            <div className="flex items-start justify-between gap-4 relative z-10">
              <div className="flex items-center gap-4">
                <div
                  className="w-13 h-13 rounded-2xl flex items-center justify-center shrink-0"
                  style={{
                    background:
                      "linear-gradient(100deg, var(--nw-accent-primary), var(--nw-accent-secondary))",
                    color: "var(--nw-bg-primary)",
                    boxShadow: "0 0 24px rgba(34,211,238,0.28)",
                  }}
                >
                  <Wallet size={26} />
                </div>
                <div>
                  <span
                    className="inline-flex items-center gap-1.5 text-[10px] font-mono font-bold uppercase tracking-widest"
                    style={{ color: "var(--nw-accent-tertiary)" }}
                  >
                    <Activity size={12} /> Financial Dashboard
                  </span>
                  <h1
                    className="text-2xl sm:text-3xl font-extrabold tracking-tight"
                    style={{
                      fontFamily: "var(--font-display)",
                      color: "var(--nw-text-primary)",
                    }}
                  >
                    Salary <span className="nw-text-gradient">Ledger</span>
                  </h1>
                </div>
              </div>

              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-mono font-bold uppercase border border-white/10 bg-white/[0.04] text-cyan-300 shrink-0">
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-ping" />
                Live Sync
              </span>
            </div>

            <p
              className="text-xs font-mono leading-relaxed relative z-10"
              style={{ color: "var(--nw-text-secondary)" }}
            >
              Monitor your incoming salary deposits, view transaction details, and keep track of your financial milestones in real-time.
            </p>
          </motion.div>

          {/* Right: 4 KPI Cards */}
          <div className="xl:col-span-7 grid grid-cols-2 sm:grid-cols-4 gap-4">
            {[
              {
                label: "Total Entries",
                value: userSalaryPagination?.total || 0,
                sub: "Salary Records",
                icon: Hash,
                hex: "#22d3ee",
                bars: [35, 60, 48, 76, 65, 88, 94],
              },
              {
                label: "Page Revenue",
                value: formatCurrency(totalRevenue),
                sub: "Page Sum",
                icon: Wallet,
                hex: "#818cf8",
                bars: [40, 55, 75, 60, 86, 78, 95],
              },
              {
                label: "Latest Payout",
                value: recentPayout,
                sub: "Most Recent",
                icon: ArrowUpRight,
                hex: "#f59e0b",
                bars: [30, 52, 68, 54, 78, 70, 86],
              },
              {
                label: "Logs Visible",
                value: userSalaryTransactions?.length || 0,
                sub: "Current Page",
                icon: Receipt,
                hex: "#22d3ee",
                bars: [45, 70, 55, 80, 62, 74, 88],
              },
            ].map((s, idx) => (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: idx * 0.07 }}
                whileHover={{ y: -3 }}
                className="nw-glass-card rounded-2xl p-4 sm:p-5 flex flex-col justify-between gap-3 relative overflow-hidden"
              >
                <div className="flex items-center justify-between">
                  <span
                    className="text-[10px] font-mono uppercase tracking-wider"
                    style={{ color: "var(--nw-text-muted)" }}
                  >
                    {s.label}
                  </span>
                  <div
                    className="w-8 h-8 rounded-xl flex items-center justify-center border border-white/10 bg-white/[0.04]"
                    style={{ color: s.hex }}
                  >
                    <s.icon size={15} />
                  </div>
                </div>

                <div className="flex items-end gap-1.5 h-8 my-1">
                  {s.bars.map((h, bIdx) => (
                    <motion.div
                      key={bIdx}
                      animate={{
                        height: [
                          `${Math.max(20, h - 18)}%`,
                          `${h}%`,
                          `${Math.max(24, h - 10)}%`,
                        ],
                      }}
                      transition={{
                        duration: 2.2 + bIdx * 0.2,
                        repeat: Infinity,
                        repeatType: "reverse",
                        ease: "easeInOut",
                      }}
                      className="flex-1 rounded-full opacity-75"
                      style={{
                        background: `linear-gradient(180deg, ${s.hex}, rgba(255,255,255,0.05))`,
                      }}
                    />
                  ))}
                </div>

                <div>
                  <p
                    className="text-xl sm:text-2xl font-black font-mono leading-none truncate"
                    style={{ color: "var(--nw-text-primary)" }}
                  >
                    {s.value}
                  </p>
                  <p className="text-[10px] font-mono mt-1.5" style={{ color: s.hex }}>
                    {s.sub}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* ── 2. TRANSACTIONS LIST ── */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.12 }}
          className="nw-glass-card rounded-3xl border border-white/10 overflow-hidden p-4 sm:p-6 space-y-4"
        >
          <div className="flex items-center justify-between">
            <h2
              className="text-lg font-extrabold flex items-center gap-2"
              style={{ color: "var(--nw-text-primary)" }}
            >
              <Calendar className="text-cyan-400" size={18} />
              Recent Transactions
            </h2>
          </div>

          {loading ? (
            <div className="flex justify-center items-center h-64">
              <Loader />
            </div>
          ) : userSalaryTransactions?.length > 0 ? (
            <div className="grid grid-cols-1 gap-2.5">
              <AnimatePresence>
                {userSalaryTransactions.map((item, index) => (
                  <motion.div
                    key={item?.id || index}
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ delay: index * 0.04 }}
                    className="group flex flex-col md:flex-row md:items-center justify-between p-4 sm:p-5 rounded-2xl bg-black/30 hover:bg-white/[0.04] transition-all duration-300 gap-4 border border-white/10"
                  >
                    <div className="flex items-center gap-4 sm:gap-5">
                      <div
                        className="hidden sm:flex items-center justify-center w-12 h-12 rounded-2xl shrink-0"
                        style={{
                          background:
                            "linear-gradient(100deg, var(--nw-accent-primary), var(--nw-accent-secondary))",
                          color: "var(--nw-bg-primary)",
                        }}
                      >
                        <Receipt size={20} />
                      </div>
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-[11px] font-mono font-bold px-2.5 py-0.5 rounded-lg bg-cyan-500/10 text-cyan-300 border border-cyan-400/20">
                            #{(userSalaryPagination?.from || 0) + index}
                          </span>
                          <span className="text-sm font-mono font-bold text-slate-100">
                            ID: {item?.salary_id ?? "N/A"}
                          </span>
                        </div>
                        <p className="text-xs text-slate-400 line-clamp-1 max-w-md font-mono">
                          {item?.notes || "No additional notes provided."}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between md:justify-end gap-6 md:gap-8 w-full md:w-auto pt-3 md:pt-0 border-t md:border-0 border-white/10">
                      <div className="text-left md:text-right font-mono">
                        <p className="text-[10px] font-semibold text-slate-500 uppercase tracking-wider mb-0.5">
                          Date
                        </p>
                        <p className="text-xs text-slate-200 font-bold">
                          {formatDate(item?.transaction_date)}
                        </p>
                      </div>
                      <div className="text-right font-mono">
                        <p className="text-[10px] font-semibold text-slate-500 uppercase tracking-wider mb-0.5">
                          Amount
                        </p>
                        <div className="inline-flex items-center gap-1 text-cyan-300 bg-cyan-500/10 px-3.5 py-1.5 rounded-xl border border-cyan-400/25 font-black text-base">
                          +{formatCurrency(item?.paid_amount)}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-16 px-4 text-center">
              <div className="w-16 h-16 rounded-2xl bg-white/[0.04] border border-white/10 flex items-center justify-center mb-4 text-cyan-400">
                <Receipt size={28} />
              </div>
              <h3 className="text-lg font-bold text-slate-100 mb-1">
                No Transactions Found
              </h3>
              <p className="text-xs text-slate-400 max-w-sm font-mono">
                Looks like you don't have any salary transactions yet. When they arrive, they'll show up here.
              </p>
            </div>
          )}
        </motion.div>

        {/* ── 3. PAGINATION ── */}
        {!loading && totalPages > 1 && (
          <div className="nw-glass-card rounded-2xl border border-white/10 px-6 py-4 flex items-center justify-between font-mono">
            <p className="text-xs text-slate-400">
              Page <span className="text-slate-100 font-black">{currentPage}</span> of{" "}
              <span className="text-slate-100 font-black">{totalPages}</span>
            </p>
            <div className="flex items-center gap-2">
              <button
                onClick={goToPreviousPage}
                disabled={currentPage === 1}
                className="w-10 h-10 rounded-xl bg-white/[0.04] hover:border-cyan-400/50 text-slate-300 disabled:opacity-40 transition-all border border-white/10 flex items-center justify-center cursor-pointer"
              >
                <ChevronLeft size={18} />
              </button>
              <button
                onClick={goToNextPage}
                disabled={currentPage === totalPages}
                className="w-10 h-10 rounded-xl bg-white/[0.04] hover:border-cyan-400/50 text-slate-300 disabled:opacity-40 transition-all border border-white/10 flex items-center justify-center cursor-pointer"
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
