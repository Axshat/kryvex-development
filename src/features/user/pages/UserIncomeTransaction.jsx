import { useParams } from "react-router-dom";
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
  Mail,
  Percent,
  Database,
  DollarSign,
  Zap,
  CheckCircle,
} from "lucide-react";

// ROI / level amounts chhote hote hain (0.258, 0.0258), isliye 4 decimal tak dikhao.
// Kam se kam 2 decimal rahenge: $100.00, $0.258, $0.0258
const AMOUNT_DECIMALS = 4;

// Percent ko saaf dikhao: "10.00" -> 10, "0.258065" -> 0.2581
const formatPercent = (v) => {
  const n = Number(v);
  if (!Number.isFinite(n)) return v;
  return parseFloat(n.toFixed(AMOUNT_DECIMALS));
};

export default function UserIncomeTransaction() {
  const { table_name, fit } = useParams();
  const dispatch = useDispatch();
  const { auth } = useSelector((state) => state.auth);
  const { transaction, loading, error, message } = useSelector(
    (state) => state.transaction
  );

  const [currentPage, setCurrentPage] = useState(1);
  const [searchTerm, setSearchTerm] = useState("");
  const [activeTab, setActiveTab] = useState("all");
  const entriesPerPage = 20;

  // Reward page par Yield / Ref me reward ka naam dikhana hai
  const isRewardTable = table_name === "reward_transaction";
  // TTO page (URL me team_royalty_transaction, data tto_transaction se aata hai)
  const isTtoTable = table_name === "team_royalty_transaction";

  const getPageTitle = () => {
    switch (table_name) {
      case "direct_transaction":
        return { title: "Direct Referral", accent: "Earnings" };
      case "invest_level_transaction":
        return { title: "Multi-Level", accent: "Income" };
      case "reward_transaction":
        return { title: "Activity Reward", accent: "Ledger" };
      case "team_royalty_transaction":
        return { title: "TTO Income", accent: "Earnings" };
      case "cto_transaction":
        return { title: "CTO", accent: "Income" };
      default:
        return { title: "ROI Yield", accent: "Earnings" };
    }
  };

  const userInitials = auth?.fullname
    ? auth.fullname
        .trim()
        .split(" ")
        .filter(Boolean)
        .slice(0, 2)
        .map((n) => n[0].toUpperCase())
        .join("")
    : "VX";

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
    transaction.forEach((item) => {
      const type =
        table_name === "invest_level_transaction"
          ? item?.type
          : table_name.split("_")[0];
      if (type) types.add(type.toLowerCase());
    });
    return Array.from(types);
  }, [transaction, table_name]);

  const processedTransactions = useMemo(() => {
    if (!transaction?.length) return [];
    let data = [...transaction].reverse();

    if (fit) {
      data = data.filter((item) =>
        item?.type?.toLowerCase().includes(fit.toLowerCase())
      );
    }

    if (activeTab !== "all") {
      data = data.filter((item) => {
        const itemType =
          table_name === "invest_level_transaction"
            ? item?.type
            : table_name.split("_")[0];
        return itemType?.toLowerCase() === activeTab.toLowerCase();
      });
    }

    if (searchTerm) {
      data = data.filter((item) =>
        Object.values(item).some(
          (v) => v && v.toString().toLowerCase().includes(searchTerm.toLowerCase())
        )
      );
    }
    return data;
  }, [transaction, fit, activeTab, searchTerm, table_name]);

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

  // Kam se kam 2, zyada se zyada 4 decimal (0.0258 ab 0.03 nahi dikhega)
  const formatCurrency = (v) => {
    const n = Number(v);
    if (v === null || v === undefined || v === "" || !Number.isFinite(n)) return "$0.00";
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      minimumFractionDigits: 2,
      maximumFractionDigits: AMOUNT_DECIMALS,
    }).format(n);
  };

  const formatDate = (ds) => {
    if (!ds) return { date: "", time: "" };
    const d = new Date(ds);
    if (isNaN(d.getTime())) return { date: ds, time: "" };
    return {
      date: new Intl.DateTimeFormat("en-US", {
        year: "numeric",
        month: "short",
        day: "numeric",
      }).format(d),
      time: new Intl.DateTimeFormat("en-US", {
        hour: "2-digit",
        minute: "2-digit",
      }).format(d),
    };
  };

  const pageTitle = getPageTitle();
  const showExtraCols = true;

  // Total / latest: float error (0.5159999) na aaye, isliye 4 decimal par round karke jodo
  const totalAccumulated = useMemo(() => {
    const sum = (transaction || []).reduce(
      (a, b) => a + (parseFloat(b.amount) || 0),
      0
    );
    return parseFloat(sum.toFixed(AMOUNT_DECIMALS));
  }, [transaction]);

  const getTypeBadgeClass = (item) => {
    const type = (item?.type || "").toLowerCase();
    if (type.includes("level"))
      return "bg-amber-500/10 text-amber-300 border border-amber-400/30";
    if (type.includes("direct"))
      return "bg-cyan-500/10 text-cyan-300 border border-cyan-400/30";
    if (type.includes("reward"))
      return "bg-indigo-500/10 text-indigo-300 border border-indigo-400/30";
    return "bg-cyan-500/10 text-cyan-300 border border-cyan-400/30";
  };

  return (
    <div className="min-h-screen bg-transparent p-4 md:p-6 font-sans relative overflow-x-hidden pb-16">
      <div className="max-w-[1600px] mx-auto relative z-10 space-y-6">
        {/* ── 1. TOP BENTO SPLIT: INCOME HERO + 4 STATS ── */}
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
                  className="w-13 h-13 rounded-2xl flex items-center justify-center shrink-0 font-mono font-black text-lg"
                  style={{
                    background:
                      "linear-gradient(100deg, var(--nw-accent-primary), var(--nw-accent-secondary))",
                    color: "var(--nw-bg-primary)",
                    boxShadow: "0 0 24px rgba(34,211,238,0.28)",
                  }}
                >
                  {userInitials}
                </div>
                <div>
                  <span
                    className="inline-flex items-center gap-1.5 text-[10px] font-mono font-bold uppercase tracking-widest"
                    style={{ color: "var(--nw-accent-primary)" }}
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-ping" />
                    Verified Income Node
                  </span>
                  <h1
                    className="text-2xl sm:text-3xl font-extrabold tracking-tight uppercase"
                    style={{
                      fontFamily: "var(--font-display)",
                      color: "var(--nw-text-primary)",
                    }}
                  >
                    {pageTitle.title}{" "}
                    <span className="nw-text-gradient">{pageTitle.accent}</span>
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
                placeholder="Search transaction records..."
              />
            </div>
          </motion.div>

          {/* Right: 4 KPI Cards */}
          <div className="xl:col-span-7 grid grid-cols-2 sm:grid-cols-4 gap-4">
            {[
              {
                label: "Aggregate Volume",
                value: transaction?.length || 0,
                sub: "Total Entries",
                icon: Database,
                hex: "#22d3ee",
                bars: [35, 60, 48, 76, 65, 88, 94],
              },
              {
                label: "Total Accumulated",
                value: formatCurrency(totalAccumulated),
                sub: "Cumulative Earned",
                icon: DollarSign,
                hex: "#818cf8",
                bars: [40, 55, 75, 60, 86, 78, 95],
              },
              {
                label: "Latest Entry",
                value:
                  transaction?.length > 0
                    ? formatCurrency(transaction[transaction.length - 1]?.amount)
                    : "$0.00",
                sub: "Most Recent",
                icon: Zap,
                hex: "#f59e0b",
                bars: [30, 52, 68, 54, 78, 70, 86],
              },
              {
                label: "Active Matchings",
                value: processedTransactions.length,
                sub: "Filtered Count",
                icon: CheckCircle,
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
                  {/* truncate hata diya: 3-4 decimal wale amount poore dikhne chahiye */}
                  <p
                    className="text-lg sm:text-xl font-black font-mono leading-none whitespace-nowrap"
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

        {/* ── 2. TABS FILTER SWITCH ── */}
        {transactionTypes.length > 0 && (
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
                {tab === "all" ? "All Records" : isTtoTable ? "TTO Income" : tab}
              </button>
            ))}
          </div>
        )}

        {/* ── 3. TABLE FEED CONTAINER ── */}
        <div className="relative">
          {loading ? (
            <div className="flex justify-center items-center h-48 nw-glass-card border border-white/10 rounded-3xl">
              <Loader />
            </div>
          ) : (
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.12 }}
              className="nw-glass-card rounded-3xl border border-white/10 overflow-hidden"
            >
              <AnimatePresence mode="popLayout">
                {currentTransactions.length > 0 ? (
                  <>
                    {/* Desktop Header */}
                    <div
                      className={`hidden md:grid gap-4 px-6 py-4 bg-white/[0.03] border-b border-white/10 font-mono ${
                        showExtraCols
                          ? "md:grid-cols-[auto_2fr_1.5fr_1.5fr_1.5fr]"
                          : "md:grid-cols-[auto_2fr_1.5fr_1.5fr]"
                      }`}
                    >
                      <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400 w-10 text-center">
                        #
                      </span>
                      {table_name !== "cto_transaction" ? (
                        <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400">
                          Recipient Node
                        </span>
                      ) : (
                        <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400">
                          Transaction Info
                        </span>
                      )}
                      {showExtraCols && (
                        <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400">
                          {isRewardTable
                            ? "Reward Name"
                            : isTtoTable
                            ? "Team Business / %"
                            : "Yield / Ref"}
                        </span>
                      )}
                      <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400">
                        Date & Time
                      </span>
                      <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400 text-right">
                        Volume
                      </span>
                    </div>

                    {/* Table Rows */}
                    <div className="flex flex-col divide-y divide-white/[0.06]">
                      {currentTransactions.map((item, index) => {
                        const { date, time } = formatDate(item?.createdAt);
                        const idx = (currentPage - 1) * entriesPerPage + index + 1;
                        return (
                          <motion.div
                            key={item?.id ?? index}
                            layout
                            initial={{ opacity: 0, y: 8 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.96 }}
                            className={`group grid grid-cols-1 gap-3 md:gap-4 items-center px-6 py-4 hover:bg-white/[0.03] transition-colors ${
                              showExtraCols
                                ? "md:grid-cols-[auto_2fr_1.5fr_1.5fr_1.5fr]"
                                : "md:grid-cols-[auto_2fr_1.5fr_1.5fr]"
                            }`}
                          >
                            {/* Index */}
                            <div className="hidden md:flex justify-center">
                              <div className="font-mono text-[10px] font-black text-cyan-300 bg-cyan-500/10 border border-cyan-400/20 w-8 h-8 rounded-xl flex items-center justify-center shrink-0">
                                #{idx}
                              </div>
                            </div>

                            {/* Mobile Index Header */}
                            <div className="md:hidden flex justify-between items-center mb-1">
                              <div className="font-mono text-[10px] font-bold text-cyan-300 bg-cyan-500/10 border border-cyan-400/20 px-2 py-0.5 rounded-lg">
                                #{idx}
                              </div>
                              <span
                                className={`px-2.5 py-0.5 rounded-full text-[9px] font-mono font-bold uppercase tracking-widest ${getTypeBadgeClass(
                                  item
                                )} shrink-0`}
                              >
                                {table_name === "invest_level_transaction"
                                  ? item?.type
                                  : isTtoTable
                                  ? "TTO income"
                                  : table_name.split("_")[0]}
                              </span>
                            </div>

                            {/* Recipient / Info */}
                            <div className="flex flex-col gap-1">
                              {isTtoTable ? (
                                <span className="text-sm font-bold text-slate-100">
                                  {`Level ${item?.level || "-"} TTO Income${
                                    item?.closing_month ? ` (${item.closing_month})` : ""
                                  }`}
                                </span>
                              ) : table_name !== "cto_transaction" ? (
                                <div className="flex items-center gap-2 text-sm font-bold text-slate-100">
                                  <Mail className="w-3.5 h-3.5 text-cyan-400 shrink-0 hidden md:block" />
                                  <span className="truncate max-w-[200px] sm:max-w-xs font-mono">
                                    {item?.email || item?.useremail || "—"}
                                  </span>
                                </div>
                              ) : (
                                <span className="text-sm font-bold text-slate-100 capitalize">
                                  {item?.type ||
                                    (item?.closing_month
                                      ? `CTO (${item.closing_month})`
                                      : "CTO Income")}
                                </span>
                              )}

                              <div className="hidden md:block">
                                <span
                                  className={`inline-block px-2.5 py-0.5 rounded-full text-[9px] font-mono font-bold uppercase tracking-widest ${getTypeBadgeClass(
                                    item
                                  )} shrink-0`}
                                >
                                  {table_name === "invest_level_transaction"
                                    ? item?.type
                                    : isTtoTable
                                    ? "TTO income"
                                    : table_name.split("_")[0]}
                                </span>
                              </div>
                            </div>

                            {/* Yield / Ref  (reward page par: reward ka naam) */}
                            {showExtraCols && (
                              <div className="flex justify-between md:flex-col gap-1">
                                {isRewardTable ? (
                                  <div>
                                    <span className="md:hidden text-[9px] font-mono font-bold text-slate-500 uppercase tracking-wider block">
                                      Reward
                                    </span>
                                    <span className="text-xs font-mono font-bold text-slate-200">
                                      {item?.reward_name || item?.title || "-"}
                                    </span>
                                    {item?.level != null && (
                                      <span className="block text-[10px] font-mono font-medium text-slate-500 mt-0.5">
                                        Level {item.level}
                                      </span>
                                    )}
                                  </div>
                                ) : (
                                  <>
                                    <div>
                                      <span className="md:hidden text-[9px] font-mono font-bold text-slate-500 uppercase tracking-wider block">
                                        {isTtoTable ? "Team Business" : "Reference"}
                                      </span>
                                      <span className="text-xs font-mono font-bold text-slate-200">
                                        {formatCurrency(
                                          item?.onamount ??
                                            item?.team_business ??
                                            item?.total_business
                                        )}
                                      </span>
                                    </div>
                                    {(item?.percent ?? item?.royalty_percent) != null && (
                                      <div>
                                        <span className="md:hidden text-[9px] font-mono font-bold text-slate-500 uppercase tracking-wider block">
                                          {isTtoTable ? "TTO %" : "Yield"}
                                        </span>
                                        <span className="text-xs font-mono font-black text-amber-300 flex items-center gap-0.5">
                                          <Percent className="w-3 h-3 shrink-0 text-amber-300" />
                                          {formatPercent(item?.percent ?? item?.royalty_percent)}%
                                        </span>
                                      </div>
                                    )}
                                  </>
                                )}
                              </div>
                            )}

                            {/* Date */}
                            <div className="flex justify-between md:flex-col gap-0.5 items-center md:items-start font-mono">
                              <span className="md:hidden text-[9px] font-bold text-slate-500 uppercase tracking-wider">
                                Date
                              </span>
                              <div>
                                <p className="text-xs font-bold text-slate-200">{date}</p>
                                <p className="text-[10px] text-slate-500 font-medium">
                                  {time}
                                </p>
                              </div>
                            </div>

                            {/* Volume */}
                            <div className="flex justify-between md:justify-end items-center mt-2 md:mt-0 pt-2 md:pt-0 border-t border-white/10 md:border-t-0 font-mono">
                              <span className="md:hidden text-[9px] font-bold text-slate-500 uppercase tracking-wider">
                                Volume
                              </span>
                              <span className="text-base font-black nw-text-gradient">
                                +{formatCurrency(item?.amount)}
                              </span>
                            </div>
                          </motion.div>
                        );
                      })}
                    </div>
                  </>
                ) : (
                  <div className="p-16 text-center">
                    <div className="w-14 h-14 rounded-2xl bg-white/[0.04] border border-white/10 flex items-center justify-center mx-auto mb-4 text-cyan-400">
                      <TrendingUp className="w-6 h-6" />
                    </div>
                    <h3 className="text-base font-extrabold text-slate-100 uppercase mb-1">
                      No Ledger Matches
                    </h3>
                    <p className="text-xs text-slate-400 font-mono">
                      The transaction query returned 0 records.
                    </p>
                  </div>
                )}
              </AnimatePresence>
            </motion.div>
          )}
        </div>

        {/* ── 4. PAGINATION BAR ── */}
        {!loading && processedTransactions.length > 0 && (
          <div className="nw-glass-card rounded-2xl border border-white/10 px-6 py-4 flex flex-col sm:flex-row justify-between items-center gap-4">
            <p className="text-[10px] font-mono font-extrabold uppercase tracking-widest text-slate-400">
              Showing{" "}
              <span className="text-slate-100">
                {(currentPage - 1) * entriesPerPage + 1}
              </span>
              <span className="text-slate-500"> – </span>
              <span className="text-slate-100">
                {Math.min(currentPage * entriesPerPage, processedTransactions.length)}
              </span>
              <span className="text-slate-500">
                {" "}
                of {processedTransactions.length}
              </span>
            </p>

            <div className="flex gap-2 items-center">
              <button
                onClick={goToPreviousPage}
                disabled={currentPage === 1}
                className="w-10 h-10 rounded-xl bg-white/[0.04] border border-white/10 disabled:opacity-40 hover:border-cyan-400/50 hover:text-cyan-300 transition-all text-slate-300 flex items-center justify-center cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>

              <span className="font-mono text-xs font-extrabold text-cyan-300 bg-cyan-500/10 px-3.5 py-2 rounded-xl border border-cyan-400/20 flex items-center">
                {currentPage} / {totalPages}
              </span>

              <button
                onClick={goToNextPage}
                disabled={currentPage === totalPages}
                className="w-10 h-10 rounded-xl bg-white/[0.04] border border-white/10 disabled:opacity-40 hover:border-cyan-400/50 hover:text-cyan-300 transition-all text-slate-300 flex items-center justify-center cursor-pointer"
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