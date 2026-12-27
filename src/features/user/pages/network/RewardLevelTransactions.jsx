import { useDispatch, useSelector } from "react-redux";
import { useEffect, useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Loader from "../../../../components/common/Loader";
import { fetchRewardLevelTransactions } from "../../../../redux/rewardTransaction";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.05, delayChildren: 0.05 },
  },
};

const itemVariants = {
  hidden: { y: 15, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: { type: "spring", stiffness: 140, damping: 20 },
  },
};

/* Cyber Stat Card */
function GrowthStat({ label, value, index }) {
  return (
    <motion.div
      variants={itemVariants}
      className="relative flex-1 min-w-[200px] bg-[#070b16] border border-white/10 hover:border-bull/40 p-5 rounded-2xl shadow-2xl transition-all duration-300 group"
    >
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="text-[11px] font-mono font-extrabold text-bull-light bg-bull/15 border border-bull/30 px-2 py-0.5 rounded-lg">
            {String(index + 1).padStart(2, "0")}
          </span>
          <span className="text-[10px] font-mono font-extrabold uppercase tracking-[2px] text-muted">
            {label}
          </span>
        </div>
      </div>
      <p className="mt-3 text-2xl lg:text-3xl font-mono font-black text-ink tracking-tight group-hover:text-bull-light transition-colors duration-300">
        {value}
      </p>
      <div className="mt-4 h-[3px] w-full bg-[#060a14] overflow-hidden rounded-full border border-white/5">
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 1.2, delay: 0.2 + index * 0.1, ease: "circOut" }}
          style={{ transformOrigin: "left" }}
          className="h-full bg-gradient-to-r from-bull via-bull-light to-gold rounded-full"
        />
      </div>
    </motion.div>
  );
}

export default function RewardLevelTransactions() {
  const dispatch = useDispatch();
  const { auth } = useSelector((state) => state.auth);

  const { rewardLevelTransactions: transaction, loading } = useSelector(
    (state) => state.rewardTransaction
  );

  const [currentPage, setCurrentPage] = useState(1);
  const [searchTerm, setSearchTerm] = useState("");
  const entriesPerPage = 20;

  useEffect(() => {
    if (auth?.id) {
      dispatch(fetchRewardLevelTransactions(auth.id));
    }
  }, [dispatch, auth?.id]);

  const processedTransactions = useMemo(() => {
    if (!transaction?.length) return [];
    let data = [...transaction].reverse();

    if (searchTerm) {
      data = data.filter((item) =>
        Object.values(item).some(
          (v) =>
            v && v.toString().toLowerCase().includes(searchTerm.toLowerCase())
        )
      );
    }
    return data;
  }, [transaction, searchTerm]);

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

  const formatCurrency = (v) =>
    v != null
      ? new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: "USD",
      }).format(v)
      : "$0.00";

  const formatDate = (ds) =>
    ds
      ? new Intl.DateTimeFormat("en-US", {
        year: "numeric",
        month: "short",
        day: "numeric",
      }).format(new Date(ds))
      : "";

  const totalRevenue = transaction
    ?.reduce((a, b) => a + (parseFloat(b.reward_income) || 0), 0);

  const recentPayout =
    transaction?.length > 0
      ? formatCurrency(transaction[transaction.length - 1]?.reward_income)
      : "$0.00";

  const userInitials = auth?.fullname
    ? auth.fullname
      .trim()
      .split(" ")
      .filter(Boolean)
      .slice(0, 2)
      .map((n) => n[0].toUpperCase())
      .join("")
    : "VX";

  const TABLE_HEADERS = [
    "Ref",
    "ROI Amount",
    "Reward Income",
    "Percent",
    "Level",
    "Date",
  ];

  const stats = [
    { label: "Total Records", value: transaction?.length || 0 },
    { label: "Total Reward", value: formatCurrency(totalRevenue) },
    { label: "Recent Payout", value: recentPayout },
    { label: "Filtered", value: processedTransactions.length },
  ];

  return (
    <div className="min-h-screen bg-[#060a14] text-ink p-4 lg:p-8 font-sans relative overflow-x-hidden">
      {/* Ambient Glow Backgrounds */}
      <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-bull/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-1/3 left-10 w-[400px] h-[400px] bg-gold/10 rounded-full blur-[120px] pointer-events-none" />

      <motion.div
        initial="hidden"
        animate="visible"
        variants={containerVariants}
        className="relative z-10 max-w-6xl mx-auto space-y-6"
      >
        {/* Header */}
        <motion.div
          variants={itemVariants}
          className="relative overflow-hidden rounded-3xl bg-[#070b16] border border-white/10 p-6 sm:p-8 shadow-2xl flex flex-col md:flex-row md:items-center justify-between gap-6"
        >
          <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-bull-light via-gold to-bull-light opacity-80" />

          <div className="flex items-center gap-5">
            <div className="relative w-14 h-14 shrink-0 rounded-2xl bg-[#060a14] border border-bull/30 flex items-center justify-center shadow-[0_0_25px_rgba(0,240,255,0.2)]">
              <span className="font-heading font-black text-lg text-bull-light tracking-wider">
                {userInitials}
              </span>
            </div>
            <div>
              <p className="text-[10px] font-mono font-extrabold uppercase tracking-[3px] text-bull-light mb-1">
                VYRONEX Network · Ledger
              </p>
              <h1 className="text-2xl lg:text-3xl font-heading font-black text-ink uppercase tracking-tight">
                Activity Reward <span className="bg-gradient-to-r from-white via-bull-light to-gold bg-clip-text text-transparent">Level</span>
              </h1>
            </div>
          </div>

          {/* Search Bar */}
          <div className="relative w-full md:w-80">
            <input
              value={searchTerm}
              onChange={(e) => {
                setSearchTerm(e.target.value);
                setCurrentPage(1);
              }}
              className="w-full bg-[#060a14] border border-white/10 text-ink focus:border-bull-light rounded-2xl pl-4 pr-10 py-2.5 text-xs placeholder:text-muted/50 font-bold outline-none transition-all"
              placeholder="Search statements..."
            />
            <svg
              className="absolute right-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2.5"
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
          </div>
        </motion.div>

        {/* Dashboard Grid Row */}
        <motion.div
          variants={itemVariants}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
        >
          {stats.map((s, i) => (
            <GrowthStat key={s.label} label={s.label} value={s.value} index={i} />
          ))}
        </motion.div>

        {/* Table / Statement Sheet */}
        <motion.div variants={itemVariants}>
          {loading ? (
            <div className="flex justify-center items-center h-80 bg-[#070b16] border border-white/10 rounded-3xl">
              <Loader />
            </div>
          ) : (
            <div className="overflow-x-auto rounded-3xl border border-white/10 bg-[#070b16] shadow-2xl">
              <table className="w-full text-left border-collapse min-w-[700px]">
                <thead>
                  <tr className="border-b border-white/10 bg-[#060a14] font-mono">
                    {TABLE_HEADERS.map((h) => (
                      <th
                        key={h}
                        className="py-4 px-6 text-[10px] font-extrabold uppercase tracking-[2px] text-muted"
                      >
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5 font-mono">
                  <AnimatePresence mode="popLayout">
                    {currentTransactions.length > 0 ? (
                      currentTransactions.map((item, index) => (
                        <motion.tr
                          key={item.id || index}
                          initial={{ opacity: 0, y: 4 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0 }}
                          transition={{ duration: 0.2, delay: Math.min(index * 0.02, 0.3) }}
                          className="hover:bg-white/[0.02] transition-colors group"
                        >
                          <td className="py-4 px-6 text-[12px] font-bold text-bull-light">
                            #{String((currentPage - 1) * entriesPerPage + index + 1).padStart(3, "0")}
                          </td>
                          <td className="py-4 px-6 text-[13px] font-bold text-ink">
                            {formatCurrency(item?.roi_amount)}
                          </td>
                          <td className="py-4 px-6 text-[13px] font-bold text-emerald-400">
                            +{formatCurrency(item?.reward_income)}
                          </td>
                          <td className="py-4 px-6 text-[13px] text-muted">
                            {item?.percent}%
                          </td>
                          <td className="py-4 px-6">
                            <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wide text-bull-light bg-bull/15 border border-bull/30 px-3 py-1 rounded-full">
                              <span className="w-1.5 h-1.5 rounded-full bg-bull-light animate-ping" />
                              Lvl {item?.total_levels}
                            </span>
                          </td>
                          <td className="py-4 px-6 text-[12px] text-muted">
                            {formatDate(item?.createdAt)}
                          </td>
                        </motion.tr>
                      ))
                    ) : (
                      <tr>
                        <td
                          colSpan={6}
                          className="py-20 text-center text-[10px] font-mono font-bold uppercase tracking-[3px] text-muted bg-[#060a14]"
                        >
                          No Transactions Found
                        </td>
                      </tr>
                    )}
                  </AnimatePresence>
                </tbody>
              </table>
            </div>
          )}
        </motion.div>

        {/* Pagination Strip */}
        {!loading && (
          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row justify-between items-center gap-4 bg-[#070b16] border border-white/10 rounded-2xl p-4 shadow-2xl font-mono"
          >
            <p className="text-[10px] font-bold uppercase tracking-[1.5px] text-muted">
              Showing page <span className="text-ink font-bold">{currentPage}</span> of {totalPages}
            </p>

            <div className="flex items-center gap-2">
              <button
                onClick={goToPreviousPage}
                disabled={currentPage === 1}
                className="px-4 py-2 border border-white/10 bg-[#060a14] hover:border-bull-light rounded-xl text-[10px] font-bold uppercase tracking-[1.5px] text-ink disabled:opacity-30 transition-all flex items-center gap-2 cursor-pointer"
              >
                Prev
              </button>

              <button
                onClick={goToNextPage}
                disabled={currentPage === totalPages}
                className="px-4 py-2 border border-white/10 bg-[#060a14] hover:border-bull-light rounded-xl text-[10px] font-bold uppercase tracking-[1.5px] text-ink disabled:opacity-30 transition-all flex items-center gap-2 cursor-pointer"
              >
                Next
              </button>
            </div>
          </motion.div>
        )}
      </motion.div>
    </div>
  );
}