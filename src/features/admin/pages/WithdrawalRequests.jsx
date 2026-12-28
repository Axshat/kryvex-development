import NotepadBinding from "../../../components/common/NotepadBinding";
import { Link } from "react-router-dom";
import AdminPagination from "../../../components/common/AdminPagination";
import { useState, useEffect, useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";
import SuccessAlert from "../../../components/common/SuccessAlert";
import ErrorAlert from "../../../components/common/ErrorAlert";
import { useParams } from "react-router-dom";

import {
  getAllWithdrawal,
  deleteWithdrawal,
  clearErrors,
  clearMessage,
  updateWithdrawal,
} from "../../../redux/withdrawalSlice";
import Confirmation from "../../../components/modals/Confirmation";
import { getAllUsers } from "../../../redux/userSlice";
import { Copy, Check, RefreshCw, Filter, Search, Eye, CheckCircle, XCircle, Edit2, Trash2, AlertCircle, X, DollarSign, Sparkles, Layers, Clock } from "lucide-react";
import { motion } from "framer-motion";
import WagmiCryptoComponent from "../../../components/shared/WagmiCryptoComponent";

function MiniSparkline({ color, points = "0,28 24,20 48,24 72,12 96,16 130,6" }) {
  const safeId = color.replace(/[^a-zA-Z0-9]/g, "");
  return (
    <svg viewBox="0 0 130 32" className="w-full h-8 overflow-visible" preserveAspectRatio="none">
      <defs>
        <linearGradient id={`wdr-spark-${safeId}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.35" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      <polygon points={`0,32 ${points} 130,32`} fill={`url(#wdr-spark-${safeId})`} />
      <polyline fill="none" stroke={color} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" points={points} />
    </svg>
  );
}

const CopyButton = ({ address }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(address);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <button
      onClick={handleCopy}
      className="ml-2 inline-flex items-center gap-1 text-blue-600 bg-blue-50 hover:bg-blue-100 rounded-xl px-2.5 py-1 text-[10px] font-mono font-bold transition-all border border-blue-200 cursor-pointer"
    >
      {copied ? (
        <>
          <Check size={12} />
          <span>Copied</span>
        </>
      ) : (
        <>
          <Copy size={12} />
          <span>Copy</span>
        </>
      )}
    </button>
  );
};

export default function WithdrawalRequests() {
  const { action } = useParams();
  const dispatch = useDispatch();
  const [editMode, setEditMode] = useState(false);
  const [editableWithdrawal, setEditableWithdrawal] = useState(null);
  const [deleteID, setDeleteID] = useState();
  const [modalOpen, setModalOpen] = useState(false);
  const [values, setValues] = useState();
  const [filterquery, setFilterquery] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const ITEMS_PER_PAGE = 30;
  const [refreshing, setRefreshing] = useState(false);

  const [selectedWithdrawal, setSelectedWithdrawal] = useState(null);

  const { allwithdrawal, loading, error, message } = useSelector(
    (state) => state.allwithdrawal
  );

  useEffect(() => {
    fetchData();
  }, [dispatch]);

  const fetchData = async () => {
    setRefreshing(true);
    await Promise.all([
      dispatch(getAllWithdrawal()),
      dispatch(getAllUsers())
    ]);
    setTimeout(() => setRefreshing(false), 500);
  };

  useEffect(() => {
    if (error) {
      const errorInterval = setTimeout(() => {
        dispatch(clearErrors());
      }, 3000);
      return () => clearTimeout(errorInterval);
    }
    if (message) {
      const messageInterval = setTimeout(() => {
        dispatch(clearMessage());
      }, 3000);
      return () => clearTimeout(messageInterval);
    }
  }, [dispatch, error, message]);

  useEffect(() => {
    if (action) {
      setFilterquery(action);
    }
  }, [action]);

  const filteredWithdrawals = useMemo(() => {
    if (!allwithdrawal) return [];

    return allwithdrawal.filter((item) => {
      const matchesType = item?.type === "working";
      const matchesStatus = filterquery ? item?.status === filterquery : true;
      const matchesSearch = searchQuery
        ? item?.email?.toLowerCase().includes(searchQuery.toLowerCase()) ||
          item?.user_name?.toLowerCase().includes(searchQuery.toLowerCase())
        : true;

      return matchesType && matchesStatus && matchesSearch;
    });
  }, [allwithdrawal, filterquery, searchQuery]);

  useEffect(() => {
    setCurrentPage(1);
  }, [filterquery, searchQuery]);

  const totalPages = Math.max(1, Math.ceil(filteredWithdrawals.length / ITEMS_PER_PAGE));
  const paginatedWithdrawals = useMemo(() => {
    const start = (currentPage - 1) * ITEMS_PER_PAGE;
    return filteredWithdrawals.slice(start, start + ITEMS_PER_PAGE);
  }, [filteredWithdrawals, currentPage]);

  const handlePageChange = (direction) => {
    if (direction === 'prev') setCurrentPage((p) => Math.max(1, p - 1));
    if (direction === 'next') setCurrentPage((p) => Math.min(totalPages, p + 1));
  };

  const formatDateTime = (isoString) => {
    if (!isoString) {
      const now = new Date();
      return now.toLocaleDateString('en-US', {
        year: 'numeric', month: 'short', day: 'numeric',
        hour: '2-digit', minute: '2-digit'
      });
    }
    try {
      const date = new Date(isoString);
      if (isNaN(date.getTime())) return 'N/A';
      return date.toLocaleDateString('en-US', {
        year: 'numeric', month: 'short', day: 'numeric',
        hour: '2-digit', minute: '2-digit'
      });
    } catch (e) {
      return 'N/A';
    }
  };

  const getStatusColor = (status) => {
    switch (status?.toLowerCase()) {
      case 'complete': return 'bg-emerald-500/10 text-emerald-300 border-emerald-400/30';
      case 'pending': return 'bg-amber-500/10 text-amber-300 border-amber-400/30';
      case 'inprogress': return 'bg-cyan-500/10 text-cyan-300 border-cyan-400/30';
      case 'decline': return 'bg-rose-500/10 text-rose-300 border-rose-400/30';
      default: return 'bg-white/[0.04] text-slate-400 border-white/10';
    }
  };

  const getStatusIcon = (status) => {
    switch (status?.toLowerCase()) {
      case 'complete': return <CheckCircle className="w-3 h-3" />;
      case 'pending': return <AlertCircle className="w-3 h-3" />;
      case 'decline': return <XCircle className="w-3 h-3" />;
      default: return null;
    }
  };

  const handleDelete = (id) => {
    setDeleteID(id);
    setModalOpen(true);
  };

  const isClose = () => setModalOpen(false);

  const handleEdit = (item) => {
    setEditableWithdrawal(item);
    setEditMode(true);
    setValues(item.status);
  };

  const handleCancelEdit = () => {
    setEditMode(false);
    setEditableWithdrawal(null);
    setValues(undefined);
  };

  const handleChange = (e) => setValues(e.target.value);

  const handleSaveChange = (id) => {
    if (editableWithdrawal) {
      dispatch(updateWithdrawal({
        id: id,
        status: values,
        amount: editableWithdrawal?.amount + editableWithdrawal?.deduction,
        user_id: editableWithdrawal?.user_id,
      }));
      setEditMode(false);
      setEditableWithdrawal(null);
      setValues(undefined);
    }
  };

  const handleClearFilters = () => {
    setFilterquery("");
    setSearchQuery("");
  };

  const totalRequests = filteredWithdrawals.length;
  const totalAmount = filteredWithdrawals.reduce((sum, w) => sum + (w.amount || 0), 0);
  const pendingCount = filteredWithdrawals.filter(w => w.status === 'pending').length;
  const completedCount = filteredWithdrawals.filter(w => w.status === 'complete').length;

  return (
    <div className="min-h-screen bg-none text-slate-200 p-4 sm:p-6 lg:p-8 font-sans antialiased">
      <div className="relative max-w-[1600px] mx-auto space-y-6">

        {/* Top Control Title Block Header */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          className="nw-glow-border nw-glass flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 p-6 rounded-3xl relative overflow-hidden"
        >
          <motion.div
            animate={{ scale: [1, 1.15, 1], opacity: [0.14, 0.25, 0.14] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="pointer-events-none absolute -top-12 -right-12 w-56 h-56 rounded-full blur-3xl bg-cyan-400"
          />
          <div className="flex items-center gap-4 relative z-10">
            <div
              className="w-14 h-14 rounded-2xl flex items-center justify-center text-slate-950 shadow-[0_0_24px_rgba(34,211,238,0.28)] shrink-0"
              style={{ background: "linear-gradient(100deg, var(--nw-accent-primary), var(--nw-accent-secondary))" }}
            >
              <DollarSign className="w-7 h-7" />
            </div>
            <div>
              <span className="inline-flex items-center gap-1.5 text-[10px] font-mono font-bold uppercase tracking-[0.22em] text-cyan-400/90 mb-1">
                <Sparkles size={12} /> Kryvex Command Center
              </span>
              <h1 className="text-2xl sm:text-3xl font-black uppercase tracking-tight nw-text-gradient">
                Withdrawal Requests
              </h1>
              <p className="text-slate-400 text-xs font-mono uppercase tracking-widest mt-0.5">Manage and process active withdrawals</p>
            </div>
          </div>
          <button
            onClick={fetchData}
            disabled={refreshing}
            className="relative z-10 group flex items-center gap-2 px-5 py-3 bg-gradient-to-r from-cyan-400 via-indigo-400 to-amber-400 hover:opacity-95 border-none rounded-2xl text-xs font-black uppercase tracking-wider text-slate-950 transition-all disabled:opacity-50 cursor-pointer shadow-[0_0_20px_rgba(34,211,238,0.22)]"
          >
            <RefreshCw className={`w-3.5 h-3.5 transition-transform duration-500 ${refreshing ? 'animate-spin' : 'group-hover:rotate-180'}`} />
            <span>{refreshing ? 'Syncing...' : 'Refresh'}</span>
          </button>
        </motion.div>

        {/* Unified 4-Column Hairline Telemetry Strip */}
        <div className="nw-glow-border nw-glass rounded-3xl overflow-hidden grid grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-white/[0.08] font-mono text-xs">
          <div className="p-5 flex items-center justify-between gap-3">
            <div>
              <p className="text-slate-400 text-[10px] font-bold uppercase tracking-wider mb-1">Total Requests</p>
              <p className="text-2xl font-black text-slate-100">{totalRequests}</p>
              <p className="text-[10px] text-slate-400 font-bold mt-1 uppercase">Withdrawal nodes</p>
            </div>
            <div className="w-10 h-10 rounded-xl flex items-center justify-center bg-cyan-500/10 text-cyan-400 border border-cyan-400/25">
              <Layers size={18} />
            </div>
          </div>

          <div className="p-5 flex items-center justify-between gap-3">
            <div>
              <p className="text-slate-400 text-[10px] font-bold uppercase tracking-wider mb-1">Total Amount</p>
              <p className="text-2xl font-black text-indigo-300">${totalAmount.toFixed(2)}</p>
              <p className="text-[10px] text-slate-400 font-bold mt-1 uppercase">Requested volume</p>
            </div>
            <div className="w-10 h-10 rounded-xl flex items-center justify-center bg-indigo-500/10 text-indigo-400 border border-indigo-400/25">
              <DollarSign size={18} />
            </div>
          </div>

          <div className="p-5 flex items-center justify-between gap-3">
            <div>
              <p className="text-slate-400 text-[10px] font-bold uppercase tracking-wider mb-1">Pending Approval</p>
              <p className="text-2xl font-black text-amber-400">{pendingCount}</p>
              <p className="text-[10px] text-slate-400 font-bold mt-1 uppercase">Awaiting approval</p>
            </div>
            <div className="w-10 h-10 rounded-xl flex items-center justify-center bg-amber-500/10 text-amber-400 border border-amber-400/25">
              <Clock size={18} />
            </div>
          </div>

          <div className="p-5 flex items-center justify-between gap-3">
            <div>
              <p className="text-slate-400 text-[10px] font-bold uppercase tracking-wider mb-1">Completed Requests</p>
              <p className="text-2xl font-black text-emerald-400">{completedCount}</p>
              <p className="text-[10px] text-slate-400 font-bold mt-1 uppercase">Processed ledger</p>
            </div>
            <div className="w-10 h-10 rounded-xl flex items-center justify-center bg-emerald-500/10 text-emerald-400 border border-emerald-400/25">
              <CheckCircle size={18} />
            </div>
          </div>
        </div>

        {/* Central Records Main Filter Core Box */}
        <div className="nw-glass-card rounded-3xl border border-white/10 overflow-hidden">
          
          {/* Inner Header Filter Input Bar Layer */}
          <div className="p-5 border-b border-white/10 bg-white/[0.03]">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
              <div className="flex items-center gap-2.5">
                <Filter className="w-5 h-5 text-cyan-400" />
                <h2 className="text-slate-100 font-black text-base uppercase tracking-tight">Request Batches</h2>
                <span className="px-3 py-1 text-xs font-mono font-bold rounded-full bg-cyan-500/10 border border-cyan-400/30 text-cyan-300">
                  {totalRequests} ledger lines
                </span>
              </div>
              <div className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto font-mono text-xs">
                <div className="relative w-full sm:w-48">
                  <Filter className="absolute left-3.5 top-1/2 transform -translate-y-1/2 w-4 h-4 text-cyan-400/70" />
                  <select
                    value={filterquery}
                    onChange={(e) => setFilterquery(e.target.value)}
                    className="w-full pl-10 pr-8 py-2.5 bg-[#070b16] border border-white/10 rounded-2xl text-slate-100 font-bold outline-none focus:border-cyan-400/50 appearance-none cursor-pointer"
                  >
                    <option value="" className="bg-[#0b101d] text-slate-200">All Status Types</option>
                    <option value="complete" className="bg-[#0b101d] text-emerald-400">Complete</option>
                    <option value="decline" className="bg-[#0b101d] text-rose-400">Decline</option>
                    <option value="pending" className="bg-[#0b101d] text-amber-400">Pending</option>
                    <option value="inprogress" className="bg-[#0b101d] text-cyan-400">In Progress</option>
                  </select>
                </div>
                <div className="relative w-full sm:w-72">
                  <Search className="absolute left-3.5 top-1/2 transform -translate-y-1/2 w-4 h-4 text-cyan-400/70" />
                  <input
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    type="text"
                    placeholder="Search name or email..."
                    className="w-full pl-10 pr-4 py-2.5 bg-[#070b16] border border-white/10 rounded-2xl text-slate-100 font-bold placeholder:text-slate-500 outline-none focus:border-cyan-400/50"
                  />
                </div>
                {(filterquery || searchQuery) && (
                  <button onClick={handleClearFilters} className="px-3 py-2 text-xs font-mono font-bold text-rose-400 hover:underline self-center bg-transparent border-none cursor-pointer">
                    Clear Query Filters
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Dynamic Alert Messages Blocks */}
          {message && <div className="mx-5 mt-4"><SuccessAlert message={message} /></div>}
          {error && <div className="mx-5 mt-4"><ErrorAlert error={error} /></div>}

          {/* Table Element Content Box */}
          <div className="overflow-x-auto custom-scrollbar font-mono text-xs">
            {loading ? (
              <div className="flex flex-col justify-center items-center py-16 gap-2">
                <div className="w-12 h-12 border-4 border-white/10 border-t-cyan-400 rounded-full animate-spin"></div>
                <span className="text-slate-400 text-xs uppercase tracking-widest font-bold mt-1">Compiling ledger records...</span>
              </div>
            ) : filteredWithdrawals.length === 0 ? (
              <div className="text-center py-16 text-slate-400">
                <p className="text-base font-bold">No matching withdrawal items located</p>
              </div>
            ) : (
              <div className="p-4 space-y-3">
                {paginatedWithdrawals.map((item, index) => (
                  <div
                    key={item?.id || index}
                    className="rounded-2xl bg-[#070b16]/90 border border-white/10 hover:border-cyan-400/35 p-4 sm:p-5 transition-all space-y-3"
                  >
                    <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
                      <div className="flex flex-wrap items-center gap-3 min-w-0">
                        <span className="px-2.5 py-1 rounded-lg bg-white/[0.04] border border-white/10 text-slate-400 font-bold">
                          #{(currentPage - 1) * ITEMS_PER_PAGE + index + 1}
                        </span>
                        <div className="min-w-0">
                          <div className="text-sm font-bold text-slate-100 truncate">{item?.user_name || 'N/A'}</div>
                          <div className="text-[11px] text-slate-400 truncate" title={item?.email}>{item?.email || 'N/A'}</div>
                        </div>
                        {item.status === 'pending' && item?.bep20 && (
                          <button
                            onClick={() => setSelectedWithdrawal(item)}
                            className="text-[10px] uppercase tracking-wider font-black bg-gradient-to-r from-cyan-400 via-indigo-400 to-amber-400 hover:opacity-95 text-slate-950 px-3 py-1.5 rounded-xl transition-all border-none cursor-pointer"
                          >
                            Pay Now
                          </button>
                        )}
                      </div>

                      <div className="flex flex-wrap items-center justify-between lg:justify-end gap-3">
                        {editMode && editableWithdrawal?.id === item?.id ? (
                          <select
                            value={values}
                            onChange={handleChange}
                            className="px-3 py-1.5 bg-[#0b101d] border border-cyan-400/40 rounded-xl text-slate-100 font-bold text-xs outline-none"
                          >
                            <option value="pending" className="bg-[#0b101d] text-amber-400">Pending</option>
                            <option value="inprogress" className="bg-[#0b101d] text-cyan-400">In Progress</option>
                            <option value="decline" className="bg-[#0b101d] text-rose-400">Decline</option>
                            <option value="complete" className="bg-[#0b101d] text-emerald-400">Complete</option>
                          </select>
                        ) : (
                          <span className={`inline-flex items-center gap-1.5 px-3 py-1 text-[10px] font-bold rounded-xl border uppercase tracking-wider ${getStatusColor(item?.status)}`}>
                            {getStatusIcon(item?.status)}
                            {item?.status || 'N/A'}
                          </span>
                        )}

                        <div className="flex items-center gap-2 pl-2 border-l border-white/10">
                          <Link to={`/admin/check/profile/${item?.user_id}`} className="p-2 rounded-xl bg-cyan-500/10 border border-cyan-400/25 text-cyan-400 hover:bg-cyan-500/20 transition-all">
                            <Eye className="w-4 h-4" />
                          </Link>
                          {editMode && editableWithdrawal?.id === item?.id ? (
                            <>
                              <button onClick={() => handleSaveChange(item?.id)} className="p-2 rounded-xl bg-emerald-500/10 border border-emerald-400/25 text-emerald-400 hover:bg-emerald-500/20 transition-all cursor-pointer">
                                <CheckCircle className="w-4 h-4" />
                              </button>
                              <button onClick={handleCancelEdit} className="p-2 rounded-xl bg-rose-500/10 border border-rose-400/25 text-rose-400 hover:bg-rose-500/20 transition-all cursor-pointer">
                                <XCircle className="w-4 h-4" />
                              </button>
                            </>
                          ) : (
                            <>
                              {item?.status !== "decline" && item?.status !== "complete" && (
                                <button onClick={() => handleEdit(item)} className="p-2 rounded-xl bg-amber-500/10 border border-amber-400/25 text-amber-400 hover:bg-amber-500/20 transition-all cursor-pointer">
                                  <Edit2 className="w-4 h-4" />
                                </button>
                              )}
                              <button onClick={() => handleDelete(item?.id)} className="p-2 rounded-xl bg-rose-500/10 border border-rose-400/25 text-rose-400 hover:bg-rose-500/20 transition-all cursor-pointer">
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </>
                          )}
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-3 border-t border-white/[0.06]">
                      <div className="p-2.5 rounded-xl border border-white/[0.06]">
                        <span className="text-[9px] uppercase text-slate-400 font-bold block">Amount</span>
                        <span className="text-sm font-bold text-slate-100">${item?.amount?.toFixed(2) || '0.00'}</span>
                      </div>
                      <div className="p-2.5 rounded-xl border border-white/[0.06]">
                        <span className="text-[9px] uppercase text-slate-400 font-bold block">Deduction</span>
                        <span className="text-sm font-bold text-rose-400">-${item?.deduction?.toFixed(2) || '0.00'}</span>
                      </div>
                      <div className="p-2.5 rounded-xl border border-white/[0.06]">
                        <span className="text-[9px] uppercase text-slate-400 font-bold block">Total Ledger</span>
                        <span className="text-sm font-black text-amber-300">${((item?.amount || 0) + (item?.deduction || 0)).toFixed(2)}</span>
                      </div>
                      <div className="p-2.5 rounded-xl border border-white/[0.06] text-[10px] text-slate-400">
                        <div className="truncate">Req: {formatDateTime(item?.createdAT)}</div>
                        {item?.acceptat && <div className="truncate text-slate-200 font-bold">Act: {formatDateTime(item?.acceptat)}</div>}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
          {/* Pagination */}
          {!loading && filteredWithdrawals.length > 0 && (
            <div className="px-5 py-4 border-t border-white/10 bg-white/[0.02]">
              <AdminPagination currentPage={currentPage} totalPages={totalPages} onPageChange={handlePageChange} />
            </div>
          )}
        </div>
      </div>

      {/* Crypto payout modal */}
      {selectedWithdrawal && (
        <div className="kx-overlay kx-overlay--withdraw fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="kx-notepad-host nw-glow-border bg-[#0b101d] rounded-3xl shadow-2xl border border-white/10 w-full max-w-md p-6 relative">
<NotepadBinding />
            <button
              onClick={() => setSelectedWithdrawal(null)}
              className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white/[0.05] border border-white/10 hover:border-cyan-400/50 flex items-center justify-center text-slate-400 hover:text-slate-100 transition-all cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
            <div className="pt-2">
              <WagmiCryptoComponent
                mode="withdrawal"
                val={parseFloat(selectedWithdrawal?.amount || 0)}
                toAddress={selectedWithdrawal?.withdrawal_address}
                user={selectedWithdrawal}
                onTransactionComplete={() => {
                  setSelectedWithdrawal(null);
                }}
              />
            </div>
          </div>
        </div>
      )}

      {modalOpen && (
        <Confirmation
          isClose={isClose}
          deletefunction={deleteWithdrawal}
          id={deleteID}
        />
      )}
    </div>
  );
}