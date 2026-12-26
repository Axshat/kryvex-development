import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { getUserTransactions, resetTransactionState } from "../../../redux/transactionSlice";

const formatCurrency = (value) => {
  if (!value) return "$0.00";
  return new Intl.NumberFormat('en-US', {
    style: 'currency', currency: 'USD', minimumFractionDigits: 2
  }).format(value);
};

const formatDate = (dateString) => {
  if (!dateString) return "";
  const date = new Date(dateString);
  if (isNaN(date.getTime())) return dateString;
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit'
  }).format(date);
};

const useTransactionFilters = (transaction_type, initialSource, dispatch, user_id) => {
  const [filters, setFilters] = useState({
    page: 1, limit: 10, transaction_type: transaction_type || "",
    status: "", search: "", source: initialSource || "",
  });

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters((prev) => ({ ...prev, [name]: value, page: 1 }));
  };

  const applyFilters = () => {
    dispatch(getUserTransactions({ user_id, ...filters }));
  };

  const resetFilters = () => {
    const defaults = { page: 1, limit: 10, transaction_type: "", status: "", search: "", source: "" };
    setFilters(defaults);
    dispatch(getUserTransactions({ user_id, ...defaults }));
  };

  const handlePageChange = (newPage) => {
    if (newPage > 0) setFilters((prev) => ({ ...prev, page: newPage }));
  };

  return { filters, handleFilterChange, applyFilters, resetFilters, handlePageChange };
};

export default function MyTransactions({ transaction_type }) {
  const { auth } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const user_id = auth?.id;
  const { source } = useParams();
  
  const {
    userTransactions, totalPages, currentPage, loading,
    error, success, message,
  } = useSelector((state) => state.transaction);

  const {
    filters, handleFilterChange, applyFilters, resetFilters, handlePageChange,
  } = useTransactionFilters(transaction_type, source, dispatch, user_id);

  useEffect(() => {
    if (user_id) dispatch(getUserTransactions({ user_id, ...filters }));
  }, [dispatch, filters.page, filters.limit]);

  useEffect(() => {
    if (user_id && source) resetFilters();
  }, [source, user_id]);

  useEffect(() => {
    if (success || error) {
      const timer = setTimeout(() => dispatch(resetTransactionState()), 5000);
      return () => clearTimeout(timer);
    }
  }, [success, error, dispatch]);

  const stats = (() => {
    if (!userTransactions?.length) return { total: 0, deposited: 0, withdrawn: 0, transactions: 0 };
    return userTransactions.reduce((acc, t) => {
      const amt = parseFloat(t.amount) || 0;
      acc.total += amt;
      if (t.transaction_type === 'deposit') acc.deposited += amt;
      else if (t.transaction_type === 'withdrawal') acc.withdrawn += amt;
      return acc;
    }, { total: 0, deposited: 0, withdrawn: 0, transactions: userTransactions.length });
  })();

  return (
    <div className="min-h-screen bg-[#060a14] text-ink p-4 sm:p-6 font-sans relative overflow-hidden">
      <div className="relative z-10 max-w-7xl mx-auto space-y-6">
        
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-white/10 pb-6">
          <div className="space-y-1">
            <h1 className="text-2xl sm:text-4xl font-heading font-black text-ink tracking-tight uppercase leading-none">
              Transaction <span className="text-bull-light font-mono">Ledger</span>
            </h1>
            <p className="text-muted font-mono uppercase text-[10px] tracking-widest">VYRONEX Protocol Log v3.0</p>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto">
            <input
              name="search"
              value={filters.search}
              onChange={handleFilterChange}
              placeholder="Search reference..."
              className="bg-[#070b16] border border-white/10 rounded-xl px-4 py-2.5 text-xs text-ink focus:border-bull/50 outline-none w-full sm:w-64 font-medium placeholder:text-muted"
            />
            <button 
              type="button"
              onClick={applyFilters}
              className="bg-gradient-to-r from-bull via-bull-light to-gold text-abyss font-heading font-extrabold px-6 py-2.5 rounded-xl text-xs uppercase tracking-wider shadow-lg shadow-bull/15 hover:brightness-110 active:scale-95 transition-all cursor-pointer"
            >
              Filter Logs
            </button>
          </div>
        </div>

        {/* Notifications */}
        <AnimatePresence mode="wait">
          {(success || error) && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className={`p-3.5 rounded-xl border text-xs font-bold uppercase tracking-wider ${
                success ? 'bg-emerald-500/15 border-emerald-500/30 text-emerald-400' : 'bg-bear/15 border-bear/30 text-bear'
              }`}
            >
              <span>{message || error}</span>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { label: "Activity Count", val: stats.transactions, color: "text-bull-light" },
            { label: "Total Deposits", val: formatCurrency(stats.deposited), color: "text-emerald-400" },
            { label: "Total Expenses", val: formatCurrency(stats.withdrawn), color: "text-bear" },
            { label: "Net Volume", val: formatCurrency(stats.total), color: "text-gold" }
          ].map((s, i) => (
            <div 
              key={i} 
              className="bg-[#070b16] border border-white/10 p-5 rounded-2xl shadow-xl hover:border-bull/30 transition-all"
            >
              <p className="text-[10px] font-extrabold uppercase tracking-widest text-muted">{s.label}</p>
              <h3 className={`text-xl sm:text-2xl font-black font-mono mt-1 ${s.color}`}>{s.val}</h3>
            </div>
          ))}
        </div>

        {/* Table */}
        <div className="bg-[#070b16] border border-white/10 rounded-2xl overflow-hidden shadow-2xl">
          {loading ? (
            <div className="p-16 flex flex-col items-center justify-center gap-4">
              <div className="w-10 h-10 border-2 border-bull/30 border-t-bull-light rounded-full animate-spin" />
              <span className="text-[10px] font-extrabold uppercase tracking-widest text-muted font-mono">Fetching Ledger Records...</span>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-separate border-spacing-0 min-w-[700px]">
                <thead>
                  <tr className="bg-[#0a101f] border-b border-white/10">
                    <th className="px-5 py-3 text-[10px] font-heading font-extrabold uppercase tracking-widest text-muted border-b border-white/10">Seq</th>
                    <th className="px-5 py-3 text-[10px] font-heading font-extrabold uppercase tracking-widest text-muted border-b border-white/10">Volume</th>
                    <th className="px-5 py-3 text-[10px] font-heading font-extrabold uppercase tracking-widest text-muted border-b border-white/10">Type</th>
                    <th className="px-5 py-3 text-[10px] font-heading font-extrabold uppercase tracking-widest text-muted border-b border-white/10">Channel</th>
                    <th className="px-5 py-3 text-[10px] font-heading font-extrabold uppercase tracking-widest text-muted border-b border-white/10">Status</th>
                    <th className="px-5 py-3 text-[10px] font-heading font-extrabold uppercase tracking-widest text-muted text-right border-b border-white/10">Timestamp</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/10">
                  {userTransactions?.length > 0 ? (
                    userTransactions.map((t, i) => (
                      <tr 
                        key={t.transaction_id || i}
                        className="hover:bg-[#0c1324] transition-colors"
                      >
                        <td className="px-5 py-4 text-muted font-mono text-xs border-b border-white/10">#{(currentPage - 1) * filters.limit + i + 1}</td>
                        <td className={`px-5 py-4 font-black font-mono text-sm sm:text-base border-b border-white/10 ${t.transaction_type === 'deposit' ? 'text-emerald-400' : 'text-bear'}`}>
                          {formatCurrency(t.amount)}
                        </td>
                        <td className="px-5 py-4 border-b border-white/10">
                          <span className="text-[10px] font-extrabold uppercase px-2.5 py-1 bg-white/[0.03] border border-white/10 rounded-md text-muted font-mono">
                            {t.transaction_type}
                          </span>
                        </td>
                        <td className="px-5 py-4 text-xs font-bold uppercase tracking-wider text-ink border-b border-white/10">{t.source}</td>
                        <td className="px-5 py-4 border-b border-white/10">
                          <span className={`px-3 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-wider border ${
                            t.status === 'completed' || t.status === 'complete' ? 'border-emerald-500/30 text-emerald-400 bg-emerald-500/15' : 
                            t.status === 'pending' ? 'border-amber-500/30 text-amber-400 bg-amber-500/15' : 
                            'border-bear/30 text-bear bg-bear/15'
                          }`}>
                            {t.status}
                          </span>
                        </td>
                        <td className="px-5 py-4 text-xs text-muted font-mono text-right border-b border-white/10">{formatDate(t.created_at)}</td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan={6} className="py-12 text-center text-xs font-bold uppercase tracking-widest text-muted font-mono">
                        No Transaction Records Found
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Pagination */}
        <div className="flex flex-col sm:flex-row justify-between items-center bg-[#070b16] border border-white/10 p-4 rounded-2xl gap-4 shadow-xl">
          <div className="text-xs font-mono font-bold text-muted">
            Page {currentPage} of <span className="text-ink">{totalPages || 1}</span>
          </div>
          
          <div className="flex gap-2 w-full sm:w-auto">
            <button 
              type="button"
              onClick={() => handlePageChange(currentPage - 1)} 
              disabled={currentPage === 1}
              className="flex-1 sm:flex-none px-6 py-2 rounded-xl text-xs font-bold uppercase tracking-wider bg-white/5 border border-white/10 text-ink hover:bg-white/10 disabled:opacity-30 transition-all cursor-pointer"
            >
              Prev
            </button>
            <button 
              type="button"
              onClick={() => handlePageChange(currentPage + 1)} 
              disabled={currentPage === totalPages || totalPages === 0}
              className="flex-1 sm:flex-none px-6 py-2 rounded-xl text-xs font-heading font-extrabold uppercase tracking-wider bg-gradient-to-r from-bull via-bull-light to-gold text-abyss disabled:opacity-30 transition-all cursor-pointer"
            >
              Next
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}