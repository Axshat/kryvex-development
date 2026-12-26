import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getAllDeposite } from "../../../redux/depositeSlice";
import { getAllUsers } from "../../../redux/userSlice";
import { getAllWithdrawal } from "../../../redux/withdrawalSlice";
import Loader from "../../../components/common/Loader";
import SuccessAlert from "../../../components/common/SuccessAlert";
import ErrorAlert from "../../../components/common/ErrorAlert";
import { Search, ChevronLeft, ChevronRight, RefreshCw, FileText, Users, DollarSign, Clock, Sparkles, ArrowUpRight, ArrowDownLeft } from "lucide-react";
import { motion } from "framer-motion";

function MiniSparkline({ color, points = "0,28 24,20 48,24 72,12 96,16 130,6" }) {
  const safeId = color.replace(/[^a-zA-Z0-9]/g, "");
  return (
    <svg viewBox="0 0 130 32" className="w-full h-8 overflow-visible" preserveAspectRatio="none">
      <defs>
        <linearGradient id={`rep-spark-${safeId}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.35" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      <polygon points={`0,32 ${points} 130,32`} fill={`url(#rep-spark-${safeId})`} />
      <polyline fill="none" stroke={color} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" points={points} />
    </svg>
  );
}

export default function Reports() {
  const dispatch = useDispatch();
  const { users } = useSelector((state) => state.users);
  const { allwithdrawal } = useSelector((state) => state.allwithdrawal);
  const { alldeposite, loading, error, message } = useSelector(
    (state) => state.alldeposite
  );

  const [allUser, setAllUser] = useState();
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage] = useState(10);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    fetchAllData();
  }, [dispatch]);

  const fetchAllData = async () => {
    setRefreshing(true);
    await Promise.all([
      dispatch(getAllUsers()),
      dispatch(getAllWithdrawal()),
      dispatch(getAllDeposite())
    ]);
    setTimeout(() => setRefreshing(false), 500);
  };

  function findLastEntryByCreatedAt(arr) {
    if (!arr || arr.length === 0) return {};
    return arr.reduce(
      (acc, current) => (acc.created_at > current.created_at ? acc : current),
      {}
    );
  }

  const combinedArray = users?.map((user) => {
    let lastWithdrawal = findLastEntryByCreatedAt(
      allwithdrawal?.filter((w) => w.user_id === user.id)
    );
    let lastDeposit = findLastEntryByCreatedAt(
      alldeposite?.filter((d) => d.user_id === user.id)
    );
    return {
      id: user?.id,
      name: user?.username,
      last_login: user?.last_login,
      created_at: user?.created_at,
      updated_at: user?.updated_at,
      active_plan: user?.active_plan,
      activation_date: user?.activation_date,
      last_withdrawal_created_at: lastWithdrawal?.createdAT || lastWithdrawal?.created_at || null,
      last_withdrawal_amount: lastWithdrawal?.amount || null,
      last_deposit_created_at: lastDeposit?.createdAT || lastDeposit?.created_at || null,
      last_deposit_amount: lastDeposit?.amount || null,
    };
  });

  useEffect(() => {
    setAllUser(combinedArray);
    if (searchQuery) {
      setAllUser(
        combinedArray?.filter((p) =>
          p.name?.toLowerCase().includes(searchQuery.toLowerCase())
        )
      );
    }
  }, [searchQuery, combinedArray]);

  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentData = (searchQuery ? allUser : combinedArray)?.slice(
    indexOfFirstItem,
    indexOfLastItem
  );
  const totalPages = Math.ceil(
    (searchQuery ? allUser : combinedArray)?.length / itemsPerPage
  );

  const handleSearch = (e) => {
    setSearchQuery(e.target.value);
    setCurrentPage(1);
  };

  const handleClearSearch = () => {
    setSearchQuery("");
    setCurrentPage(1);
  };

  const handleNext = () => {
    if (currentPage < totalPages) setCurrentPage(currentPage + 1);
  };

  const handlePrevious = () => {
    if (currentPage > 1) setCurrentPage(currentPage - 1);
  };

  const totalUsers = users?.length || 0;
  const totalDeposits = alldeposite?.reduce((sum, d) => sum + parseFloat(d.amount || 0), 0) || 0;
  const totalWithdrawals = allwithdrawal?.reduce((sum, w) => sum + parseFloat(w.amount || 0), 0) || 0;

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 2
    }).format(amount || 0);
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  return (
    <div className="min-h-screen bg-[#05070e] text-slate-200 p-4 sm:p-6 lg:p-8 font-sans antialiased">
      <div className="relative max-w-[1600px] mx-auto space-y-6">
        
        {/* Slim Command Strip */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="nw-glass flex flex-col md:flex-row md:items-center md:justify-between gap-4 px-5 py-4 rounded-2xl border border-white/10 relative overflow-hidden"
        >
          <div
            className="absolute left-0 top-0 bottom-0 w-1"
            style={{ background: "linear-gradient(180deg, var(--nw-accent-primary), var(--nw-accent-secondary))" }}
          />
          <div className="flex items-center gap-3.5 pl-2 relative z-10">
            <div
              className="w-11 h-11 rounded-xl flex items-center justify-center text-slate-950 shrink-0"
              style={{ background: "linear-gradient(135deg, var(--nw-accent-primary), var(--nw-accent-secondary))" }}
            >
              <FileText className="w-5 h-5" />
            </div>
            <div>
              <h1 className="text-xl sm:text-2xl font-black uppercase tracking-tight nw-text-gradient">
                Reports & Analytics
              </h1>
              <p className="text-slate-400 text-[11px] font-mono uppercase tracking-widest">User activity and transaction reports</p>
            </div>
          </div>
          <button 
            onClick={fetchAllData}
            disabled={refreshing}
            className="relative z-10 group flex items-center gap-2 px-4 py-2.5 bg-gradient-to-r from-cyan-400 via-indigo-400 to-amber-400 hover:opacity-95 border-none rounded-xl text-xs font-black uppercase tracking-wider text-slate-950 transition-all disabled:opacity-50 cursor-pointer"
          >
            <RefreshCw className={`w-3.5 h-3.5 transition-transform duration-500 ${refreshing ? 'animate-spin' : 'group-hover:rotate-180'}`} />
            <span>{refreshing ? 'Refreshing...' : 'Refresh'}</span>
          </button>
        </motion.div>

        {/* Asymmetric 2-Column Split Workspace: Left Metrics & Search (4) + Right Floating Activity Feed (8) */}
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-start font-mono text-xs">
          {/* Left 4 Cols: Telemetry Stack + Search */}
          <div className="xl:col-span-4 space-y-4">
            <div className="nw-glow-border nw-glass rounded-3xl overflow-hidden divide-y divide-white/[0.08]">
              <div className="p-5 flex items-center justify-between gap-3">
                <div>
                  <p className="text-slate-400 text-[10px] font-bold uppercase tracking-wider mb-1">Total Users</p>
                  <p className="text-2xl font-black text-slate-100">{totalUsers.toLocaleString()}</p>
                  <p className="text-[10px] text-slate-400 font-bold mt-1 uppercase">Registered users</p>
                </div>
                <div className="w-10 h-10 rounded-xl flex items-center justify-center bg-cyan-500/10 text-cyan-400 border border-cyan-400/25">
                  <Users size={18} />
                </div>
              </div>

              <div className="p-5 flex items-center justify-between gap-3">
                <div>
                  <p className="text-slate-400 text-[10px] font-bold uppercase tracking-wider mb-1">Total Deposits</p>
                  <p className="text-2xl font-black text-emerald-400">{formatCurrency(totalDeposits)}</p>
                  <p className="text-[10px] text-slate-400 font-bold mt-1 uppercase">From {alldeposite?.length || 0} transactions</p>
                </div>
                <div className="w-10 h-10 rounded-xl flex items-center justify-center bg-emerald-500/10 text-emerald-400 border border-emerald-400/25">
                  <ArrowDownLeft size={18} />
                </div>
              </div>

              <div className="p-5 flex items-center justify-between gap-3">
                <div>
                  <p className="text-slate-400 text-[10px] font-bold uppercase tracking-wider mb-1">Total Withdrawals</p>
                  <p className="text-2xl font-black text-amber-400">{formatCurrency(totalWithdrawals)}</p>
                  <p className="text-[10px] text-slate-400 font-bold mt-1 uppercase">From {allwithdrawal?.length || 0} transactions</p>
                </div>
                <div className="w-10 h-10 rounded-xl flex items-center justify-center bg-amber-500/10 text-amber-400 border border-amber-400/25">
                  <ArrowUpRight size={18} />
                </div>
              </div>
            </div>

            {/* Search Panel */}
            <div className="nw-glass-card rounded-3xl border border-white/10 p-5 space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-cyan-400" />
                  <h2 className="text-slate-100 font-black text-xs uppercase tracking-wider">User Activity Report</h2>
                </div>
                <span className="px-2.5 py-0.5 text-[10px] font-bold rounded-lg bg-cyan-500/10 border border-cyan-400/30 text-cyan-300">
                  {combinedArray?.length || 0} users
                </span>
              </div>
              <div className="relative">
                <Search className="absolute left-3.5 top-1/2 transform -translate-y-1/2 text-cyan-400/70 w-4 h-4" />
                <input
                  id="search"
                  name="search"
                  value={searchQuery}
                  onChange={handleSearch}
                  type="text"
                  placeholder="Search by name..."
                  className="block w-full pl-10 pr-8 py-2.5 bg-[#070b16] border border-white/10 rounded-xl text-slate-100 placeholder:text-slate-500 outline-none focus:border-cyan-400/50 font-bold text-xs transition-all"
                />
                {searchQuery && (
                  <button
                    onClick={handleClearSearch}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-100 transition-colors bg-transparent border-none cursor-pointer text-base font-bold"
                  >
                    ×
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Right 8 Cols: Floating User Activity Feed */}
          <div className="xl:col-span-8 space-y-4">
            {message && <SuccessAlert message={message} />}
            {error && <ErrorAlert error={error} />}

            {loading ? (
              <div className="nw-glass-card rounded-3xl border border-white/10 min-h-[360px] flex justify-center items-center">
                <div className="w-12 h-12 border-4 border-white/10 border-t-cyan-400 rounded-full animate-spin"></div>
              </div>
            ) : currentData?.length > 0 ? (
              <div className="space-y-3">
                {currentData.map((item, index) => (
                  <div
                    key={index}
                    className="nw-glass-card rounded-2xl border border-white/10 hover:border-cyan-400/35 p-4 sm:p-5 transition-all space-y-3"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-sm font-black text-slate-100">{item?.name || 'N/A'}</span>
                      <div className="flex flex-wrap items-center gap-2">
                        {item?.last_deposit_amount && (
                          <span className="px-2.5 py-1 text-[10px] font-bold rounded-lg bg-emerald-500/10 text-emerald-300 border border-emerald-400/30">
                            Dep +{formatCurrency(item?.last_deposit_amount)}
                          </span>
                        )}
                        {item?.last_withdrawal_amount && (
                          <span className="px-2.5 py-1 text-[10px] font-bold rounded-lg bg-rose-500/10 text-rose-300 border border-rose-400/30">
                            With -{formatCurrency(item?.last_withdrawal_amount)}
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5 pt-3 border-t border-white/[0.06] text-[10px]">
                      <div className="p-2 rounded-xl bg-[#070b16]/80 border border-white/[0.06]">
                        <p className="text-slate-400 uppercase font-bold">Last Deposit</p>
                        <p className="text-slate-200 font-bold mt-0.5">{formatDate(item?.last_deposit_created_at)}</p>
                      </div>
                      <div className="p-2 rounded-xl bg-[#070b16]/80 border border-white/[0.06]">
                        <p className="text-slate-400 uppercase font-bold">Last Withdrawal</p>
                        <p className="text-slate-200 font-bold mt-0.5">{formatDate(item?.last_withdrawal_created_at)}</p>
                      </div>
                      <div className="p-2 rounded-xl bg-[#070b16]/80 border border-white/[0.06]">
                        <p className="text-slate-400 uppercase font-bold">Activation</p>
                        <p className="text-slate-200 font-bold mt-0.5">{item?.activation_date ? formatDate(item.activation_date) : 'N/A'}</p>
                      </div>
                      <div className="p-2 rounded-xl bg-[#070b16]/80 border border-white/[0.06]">
                        <p className="text-slate-400 uppercase font-bold">Last Update</p>
                        <p className="text-slate-200 font-bold mt-0.5">{formatDate(item?.updated_at)}</p>
                      </div>
                      <div className="p-2 rounded-xl bg-[#070b16]/80 border border-white/[0.06]">
                        <p className="text-slate-400 uppercase font-bold">Last Login</p>
                        <p className="text-slate-200 font-bold mt-0.5">{formatDate(item?.last_login)}</p>
                      </div>
                      <div className="p-2 rounded-xl bg-[#070b16]/80 border border-white/[0.06]">
                        <p className="text-slate-400 uppercase font-bold">Created At</p>
                        <p className="text-slate-200 font-bold mt-0.5">{formatDate(item?.created_at)}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="nw-glass-card rounded-3xl border border-white/10 px-5 py-16 text-center text-slate-400 font-bold">
                No users found
              </div>
            )}

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="nw-glass-card rounded-2xl border border-white/10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 px-5 py-4 text-slate-400 font-bold">
                <div>
                  Showing {indexOfFirstItem + 1} to {Math.min(indexOfLastItem, (searchQuery ? allUser : combinedArray)?.length || 0)} of {(searchQuery ? allUser : combinedArray)?.length || 0} results
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={handlePrevious}
                    disabled={currentPage === 1}
                    className="px-4 py-2 text-xs font-bold text-slate-300 bg-[#0b101d] border border-white/10 rounded-xl hover:border-cyan-400/40 hover:text-cyan-300 disabled:opacity-40 transition-all cursor-pointer"
                  >
                    Previous
                  </button>
                  
                  <span className="px-3.5 py-1.5 text-xs font-black bg-gradient-to-r from-cyan-400 via-indigo-400 to-amber-400 text-slate-950 rounded-xl">
                    {currentPage} / {totalPages}
                  </span>

                  <button
                    onClick={handleNext}
                    disabled={currentPage === totalPages}
                    className="px-4 py-2 text-xs font-bold text-slate-300 bg-[#0b101d] border border-white/10 rounded-xl hover:border-cyan-400/40 hover:text-cyan-300 disabled:opacity-40 transition-all cursor-pointer"
                  >
                    Next
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}