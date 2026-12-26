import { useDispatch, useSelector } from "react-redux";
import { useEffect, useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Loader from "../../../components/common/Loader";
import {
  getTransactionById,
  clearErrors,
  clearMessage,
} from "../../../redux/transactionSlice";
import {
  Search,
  ChevronLeft,
  ChevronRight,
  TrendingUp,
  Sparkles,
  Database,
  DollarSign,
  ArrowDownRight,
  Filter,
} from "lucide-react";

// ROI amount DB me 3 decimal tak save hota hai (0.258), isliye screen par bhi 3 tak dikhao
const AMOUNT_MIN_DECIMALS = 2; // 0.26 nahi, 0.258; 5 -> $5.00
const AMOUNT_MAX_DECIMALS = 3;

const getRoiTab = (item) => (item?.roi_type === "booster" ? "booster" : "base");

function RoiBadge({ item }) {
  if (item?.roi_type === "booster") {
    return (
      <span className="px-3 py-1 rounded-full text-[10px] font-mono font-bold uppercase tracking-wider bg-amber-500/10 text-amber-300 border border-amber-400/30 inline-flex items-center gap-1.5">
        <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-ping" />
        Booster #{item?.booster_no || 1} ROI
      </span>
    );
  }

  // Retopup ROI (type = "Retopup ROI") alag label se dikhao
  if (String(item?.type || "").toLowerCase().includes("retopup")) {
    return (
      <span className="px-3 py-1 rounded-full text-[10px] font-mono font-bold uppercase tracking-wider bg-indigo-500/10 text-indigo-300 border border-indigo-400/30 inline-flex items-center gap-1.5">
        <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 animate-ping" />
        Retopup ROI
      </span>
    );
  }

  return (
    <span className="px-3 py-1 rounded-full text-[10px] font-mono font-bold uppercase tracking-wider bg-cyan-500/10 text-cyan-300 border border-cyan-400/30 inline-flex items-center gap-1.5">
      <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-ping" />
      Base ROI
    </span>
  );
}

export default function TradeTransactions() {
  const table_name = "roi_transaction";
  const dispatch = useDispatch();

  const { auth } = useSelector((state) => state.auth);
  const { transaction, loading, error, message } = useSelector(
    (state) => state.transaction
  );

  const [currentPage, setCurrentPage] = useState(1);
  const [searchTerm, setSearchTerm] = useState("");
  const [activeTab, setActiveTab] = useState("all");
  const entriesPerPage = 20;

  useEffect(() => {
    if (table_name && auth?.id) {
      dispatch(getTransactionById({ table_name, user_id: auth.id }));
    }
  }, [dispatch, table_name, auth?.id]);

  useEffect(() => {
    let errorInterval, messageInterval;
    if (error) errorInterval = setInterval(() => dispatch(clearErrors()), 3000);
    if (message) messageInterval = setInterval(() => dispatch(clearMessage()), 3000);
    return () => {
      if (errorInterval) clearInterval(errorInterval);
      if (messageInterval) clearInterval(messageInterval);
    };
  }, [error, message, dispatch]);

  const transactionTypes = useMemo(() => {
    if (!transaction?.length) return [];
    const types = new Set();
    transaction.forEach((item) => types.add(getRoiTab(item)));
    return Array.from(types);
  }, [transaction]);

  const processedTransactions = useMemo(() => {
    if (!transaction?.length) return [];
    let data = [...transaction].reverse();

    if (activeTab !== "all") {
      data = data.filter((item) => getRoiTab(item) === activeTab);
    }

    if (searchTerm) {
      data = data.filter((item) =>
        Object.values(item).some(
          (v) => v && v.toString().toLowerCase().includes(searchTerm.toLowerCase())
        )
      );
    }
    return data;
  }, [transaction, activeTab, searchTerm]);

  const totalPages = Math.max(
    1,
    Math.ceil(processedTransactions.length / entriesPerPage)
  );
  const currentTransactions = useMemo(
    () =>
      processedTransactions.slice(
        (currentPage - 1) * entriesPerPage,
        currentPage * entriesPerPage
      ),
    [processedTransactions, currentPage, entriesPerPage]
  );

  const goToNextPage = () => {
    if (currentPage < totalPages) setCurrentPage((p) => p + 1);
  };
  const goToPreviousPage = () => {
    if (currentPage > 1) setCurrentPage((p) => p - 1);
  };

  // Amount: 0.258 -> $0.258, 5 -> $5.00, 1234.5 -> $1,234.50
  const formatCurrency = (v) =>
    Number(v)
      ? new Intl.NumberFormat("en-US", {
          style: "currency",
          currency: "USD",
          minimumFractionDigits: AMOUNT_MIN_DECIMALS,
          maximumFractionDigits: AMOUNT_MAX_DECIMALS,
        }).format(Number(v))
      : "$0.00";

  // Principle (investment amount): $100.000 ki jagah $100.00
  const formatPrinciple = (v) =>
    new Intl.NumberFormat("en-US", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(Number(v) || 0);

  const formatDate = (ds) =>
    ds
      ? new Intl.DateTimeFormat("en-US", {
          year: "numeric",
          month: "short",
          day: "numeric",
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: true,
        }).format(new Date(ds))
      : "";

  // Total credited ROI (3 decimal tak sahi jodta hai, float error hata kar)
  const totalRevenue = parseFloat(
    (
      transaction
        ?.filter((i) => i.tr_type === "credit")
        .reduce((a, b) => a + (parseFloat(b.amount) || 0), 0) || 0
    ).toFixed(AMOUNT_MAX_DECIMALS)
  );

  const recentPayoutRaw = useMemo(() => {
    if (!transaction?.length) return 0;
    const today = new Date();
    const total = transaction
      .filter((item) => {
        const itemDate = new Date(item.createdAt);
        return (
          item.tr_type === "debit" &&
          itemDate.getUTCFullYear() === today.getUTCFullYear() &&
          itemDate.getUTCMonth() === today.getUTCMonth() &&
          itemDate.getUTCDate() === today.getUTCDate()
        );
      })
      .reduce((acc, item) => acc + (parseFloat(item.amount) || 0), 0);
    return parseFloat(total.toFixed(AMOUNT_MAX_DECIMALS));
  }, [transaction]);

  const recentPayoutDisplay =
    recentPayoutRaw > 0 ? `-${formatCurrency(recentPayoutRaw)}` : "$0.00";

  const filteredCreditCount = useMemo(
    () => processedTransactions.filter((i) => i.tr_type === "credit").length,
    [processedTransactions]
  );

  const TABLE_HEADERS = [
    "Ref",
    "Amount",
    "Status",
    "Principle",
    "Yield",
    "Pair",
    "Date",
  ];

  return (
    <div className="min-h-screen bg-transparent p-4 md:p-6 font-sans relative overflow-x-hidden pb-16">
      <div className="max-w-[1600px] mx-auto relative z-10 space-y-6">
        {/* ── 1. TOP BENTO SPLIT: ROI HERO + 4 STATS ── */}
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
                  <TrendingUp size={26} />
                </div>
                <div>
                  <span
                    className="inline-flex items-center gap-1.5 text-[10px] font-mono font-bold uppercase tracking-widest"
                    style={{ color: "var(--nw-accent-tertiary)" }}
                  >
                    <Sparkles size={12} /> Live Algorithmic Stream
                  </span>
                  <h1
                    className="text-2xl sm:text-3xl font-extrabold tracking-tight"
                    style={{
                      fontFamily: "var(--font-display)",
                      color: "var(--nw-text-primary)",
                    }}
                  >
                    ROI <span className="nw-text-gradient">Earnings Ledger</span>
                  </h1>
                </div>
              </div>
            </div>

            <div className="relative z-10">
              <Search
                size={15}
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
              />
              <input
                value={searchTerm}
                onChange={(e) => {
                  setSearchTerm(e.target.value);
                  setCurrentPage(1);
                }}
                className="w-full h-11 pl-10 pr-4 rounded-xl bg-black/35 border border-white/10 text-xs text-slate-100 outline-none focus:border-cyan-400/60 transition-all placeholder:text-slate-500 font-mono font-semibold"
                placeholder="Search by ID, Amount..."
              />
            </div>
          </motion.div>

          {/* Right: 4 KPI Cards */}
          <div className="xl:col-span-7 grid grid-cols-2 sm:grid-cols-4 gap-4">
            {[
              {
                label: "Total Data",
                value: transaction?.length || 0,
                sub: "All Records",
                icon: Database,
                hex: "#22d3ee",
                bars: [35, 60, 48, 76, 65, 88, 94],
              },
              {
                label: "Revenue",
                value: formatCurrency(totalRevenue),
                sub: "Credited Yield",
                icon: DollarSign,
                hex: "#818cf8",
                bars: [40, 55, 75, 60, 86, 78, 95],
              },
              {
                label: "Recent Payout",
                value: recentPayoutDisplay,
                sub: "Today's Debit",
                icon: ArrowDownRight,
                hex: recentPayoutRaw > 0 ? "#fb7185" : "#22d3ee",
                bars: [30, 50, 40, 62, 52, 70, 65],
              },
              {
                label: "Filtered",
                value: filteredCreditCount,
                sub: "Credit Entries",
                icon: Filter,
                hex: "#f59e0b",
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

        {/* ── 2. TABS: ALL / BASE / BOOSTER ── */}
        {transactionTypes.length > 1 && (
          <div className="flex gap-2.5 flex-wrap">
            {["all", ...transactionTypes].map((tab) => (
              <button
                key={tab}
                onClick={() => {
                  setActiveTab(tab);
                  setCurrentPage(1);
                }}
                className={`px-5 py-2.5 rounded-2xl text-xs font-mono font-extrabold uppercase tracking-wider border transition-all cursor-pointer ${
                  activeTab === tab
                    ? "border-transparent text-[#05070e]"
                    : "bg-white/[0.04] text-slate-400 border-white/10 hover:border-cyan-400/40 hover:text-slate-100"
                }`}
                style={
                  activeTab === tab
                    ? {
                        background:
                          "linear-gradient(100deg, var(--nw-accent-primary), var(--nw-accent-secondary))",
                      }
                    : undefined
                }
              >
                {tab}
              </button>
            ))}
          </div>
        )}

        {/* ── 3. BENTO LEDGER TABLE ── */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.12 }}
          className="nw-glass-card rounded-3xl border border-white/10 overflow-hidden"
        >
          {loading ? (
            <div className="flex justify-center items-center h-96">
              <Loader />
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead className="bg-white/[0.03] border-b border-white/10 font-mono">
                  <tr>
                    {TABLE_HEADERS.map((h) => (
                      <th
                        key={h}
                        className="px-6 py-4 text-[10px] font-extrabold uppercase tracking-widest text-slate-400"
                      >
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/[0.06] font-mono">
                  <AnimatePresence mode="popLayout">
                    {currentTransactions.length > 0 ? (
                      currentTransactions.map((item, index) => (
                        <motion.tr
                          key={item?.id ?? index}
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, scale: 0.95 }}
                          transition={{ duration: 0.25, delay: index * 0.015 }}
                          className="hover:bg-white/[0.03] transition-colors"
                        >
                          <td className="px-6 py-4 text-xs font-bold text-cyan-300">
                            #{(currentPage - 1) * entriesPerPage + index + 1}
                          </td>
                          <td
                            className={`px-6 py-4 text-base font-bold tracking-tight ${
                              item.tr_type === "debit"
                                ? "text-rose-400"
                                : "text-cyan-300"
                            }`}
                          >
                            {item.tr_type === "debit"
                              ? `-${formatCurrency(item?.amount)}`
                              : `+${formatCurrency(item?.amount)}`}
                          </td>
                          <td className="px-6 py-4">
                            <RoiBadge item={item} />
                          </td>
                          <td className="px-6 py-4 text-sm font-bold text-slate-100">
                            ${formatPrinciple(item?.onamount)}
                          </td>
                          <td className="px-6 py-4 text-sm font-black nw-text-gradient">
                            {item?.percent}%
                          </td>
                          <td className="px-6 py-4 text-xs font-semibold text-slate-400">
                            {item?.pair || "-"}
                          </td>
                          <td className="px-6 py-4 text-xs font-semibold text-slate-400">
                            {formatDate(item?.createdAt)}
                          </td>
                        </motion.tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan={7} className="px-6 py-20 text-center">
                          <div className="flex flex-col items-center justify-center gap-3">
                            <div className="w-14 h-14 rounded-2xl bg-white/[0.04] border border-white/10 flex items-center justify-center text-cyan-400">
                              <TrendingUp className="w-6 h-6" />
                            </div>
                            <h3 className="text-base font-extrabold text-slate-100 uppercase">
                              No Ledger Matches
                            </h3>
                            <p className="text-xs text-slate-400 font-mono">
                              No matching nodes in database.
                            </p>
                          </div>
                        </td>
                      </tr>
                    )}
                  </AnimatePresence>
                </tbody>
              </table>
            </div>
          )}
        </motion.div>

        {/* ── 4. PAGINATION ── */}
        {!loading && (
          <div className="nw-glass-card rounded-2xl border border-white/10 px-6 py-4 flex flex-col sm:flex-row justify-between items-center gap-4 font-mono">
            <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400">
              Viewing <span className="text-slate-100">Page {currentPage}</span>
              <span className="text-slate-500"> / {totalPages}</span>
            </p>
            <div className="flex gap-2">
              <button
                onClick={goToPreviousPage}
                disabled={currentPage === 1}
                className="w-10 h-10 rounded-xl bg-white/[0.04] border border-white/10 disabled:opacity-30 hover:border-cyan-400/50 hover:text-cyan-300 text-slate-300 flex items-center justify-center cursor-pointer transition-all"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                onClick={goToNextPage}
                disabled={currentPage === totalPages}
                className="w-10 h-10 rounded-xl bg-white/[0.04] border border-white/10 disabled:opacity-30 hover:border-cyan-400/50 hover:text-cyan-300 text-slate-300 flex items-center justify-center cursor-pointer transition-all"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}