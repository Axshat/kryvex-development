import NotepadBinding from "../../../components/common/NotepadBinding";
import { Link } from "react-router-dom";
import { useState, useEffect, useMemo } from "react";
import AdminPagination from "../../../components/common/AdminPagination";
import { useDispatch, useSelector } from "react-redux";
import SuccessAlert from "../../../components/common/SuccessAlert";
import ErrorAlert from "../../../components/common/ErrorAlert";
import Loader from "../../../components/common/Loader";
import { useParams } from "react-router-dom";
import {
  getAllDeposite,
  deleteDeposite,
  clearErrors,
  clearMessage,
  updateDeposite,
} from "../../../redux/depositSlice";
import Confirmation from "../../../components/modals/Confirmation";
import { getAllUsers } from "../../../redux/userSlice";
import { Check, Eye, TimerReset, RefreshCw, Filter, Search, DollarSign, Clock, CheckCircle, XCircle, Sparkles, Layers } from "lucide-react";
import { motion } from "framer-motion";

function MiniSparkline({ color, points = "0,28 24,20 48,24 72,12 96,16 130,6" }) {
  const safeId = color.replace(/[^a-zA-Z0-9]/g, "");
  return (
    <svg viewBox="0 0 130 32" className="w-full h-8 overflow-visible" preserveAspectRatio="none">
      <defs>
        <linearGradient id={`dep-spark-${safeId}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.35" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      <polygon points={`0,32 ${points} 130,32`} fill={`url(#dep-spark-${safeId})`} />
      <polyline fill="none" stroke={color} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" points={points} />
    </svg>
  );
}

export default function Deposits() {
  const { action } = useParams();
  const dispatch = useDispatch();
  const [editMode, setEditMode] = useState(false);
  const [editableDeposite, setEditableDeposite] = useState(null);
  const [deleteID, setDeleteID] = useState();
  const [modalOpen, setModalOpen] = useState(false);
  const [filterquery, setFilterquery] = useState("");
  const [values, setValues] = useState();
  const [previewImage, setPreviewImage] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [refreshing, setRefreshing] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const ITEMS_PER_PAGE = 30;

  const { alldeposite, loading, error, message } = useSelector(
    (state) => state.alldeposite
  );
  const { users } = useSelector((state) => state.users || {});

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setRefreshing(true);
    await Promise.all([
      dispatch(getAllDeposite()),
      dispatch(getAllUsers())
    ]);
    setTimeout(() => setRefreshing(false), 500);
  };

  useEffect(() => {
    if (error) {
      const timer = setTimeout(() => {
        dispatch(clearErrors());
      }, 3000);
      return () => clearTimeout(timer);
    }
    if (message) {
      const timer = setTimeout(() => {
        dispatch(clearMessage());
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [dispatch, error, message]);

  useEffect(() => {
    if (action) {
      setFilterquery(action);
    }
  }, [action]);

  // Memoized filtered data
  const filteredDeposits = useMemo(() => {
    if (!alldeposite || !Array.isArray(alldeposite)) return [];
    
    return alldeposite.filter((item) => {
      const matchesStatus = filterquery ? item?.status === filterquery : true;
      const user = users?.find((u) => u?.id === item?.user_id);
      const matchesSearch = searchQuery 
        ? user?.email?.toLowerCase().includes(searchQuery.toLowerCase()) ||
          item?.amount?.toString().includes(searchQuery)
        : true;
      
      return matchesStatus && matchesSearch;
    });
  }, [alldeposite, filterquery, searchQuery, users]);

  const formatDateTime = (isoString) => {
    if (!isoString) return 'N/A';
    try {
      const date = new Date(isoString);
      if (isNaN(date.getTime())) return 'N/A';
      return date.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      });
    } catch (e) {
      return 'N/A';
    }
  };

  const getStatusColor = (status) => {
    switch (status?.toLowerCase()) {
      case 'complete':
        return 'bg-emerald-500/10 text-emerald-300 border-emerald-400/30';
      case 'pending':
        return 'bg-amber-500/10 text-amber-300 border-amber-400/30';
      case 'inprogress':
        return 'bg-cyan-500/10 text-cyan-300 border-cyan-400/30';
      case 'decline':
        return 'bg-rose-500/10 text-rose-300 border-rose-400/30';
      default:
        return 'bg-white/[0.04] text-slate-400 border-white/10';
    }
  };

  const getStatusIcon = (status) => {
    switch (status?.toLowerCase()) {
      case 'complete':
        return <CheckCircle className="w-3 h-3" />;
      case 'pending':
        return <Clock className="w-3 h-3" />;
      case 'inprogress':
        return <TimerReset className="w-3 h-3" />;
      case 'decline':
        return <XCircle className="w-3 h-3" />;
      default:
        return null;
    }
  };

  const handleDelete = (id) => {
    setDeleteID(id);
    setModalOpen(true);
  };

  const isClose = () => {
    setModalOpen(false);
    setPreviewImage(null);
  };

  const handleEdit = (item) => {
    setEditableDeposite(item);
    setEditMode(true);
    setValues(item.status);
  };

  const handleCancelEdit = () => {
    setEditMode(false);
    setEditableDeposite(null);
    setValues(undefined);
  };

  const handleChange = (e) => {
    setValues(e.target.value);
  };

  const handleSaveChange = (id) => {
    if (editableDeposite) {
      dispatch(
        updateDeposite({
          id: id,
          status: values,
          amount: editableDeposite?.amount,
          user_id: editableDeposite?.user_id,
        })
      );
      setEditMode(false);
      setEditableDeposite(null);
      setValues(undefined);
    }
  };

  const handleImageClick = (imageName) => {
    setPreviewImage(`/uploads/${imageName}`);
  };

  const handleClosePreview = () => {
    setPreviewImage(null);
  };

  const handleClearFilters = () => {
    setFilterquery("");
    setSearchQuery("");
  };

  useEffect(() => {
    setCurrentPage(1);
  }, [filterquery, searchQuery]);

  const totalPages = Math.max(1, Math.ceil(filteredDeposits.length / ITEMS_PER_PAGE));
  
  const paginatedDeposits = useMemo(() => {
    const reversedDeposits = [...filteredDeposits].reverse();
    const start = (currentPage - 1) * ITEMS_PER_PAGE;
    return reversedDeposits.slice(start, start + ITEMS_PER_PAGE);
  }, [filteredDeposits, currentPage]);

  const handlePageChange = (direction) => {
    if (direction === 'prev') setCurrentPage((p) => Math.max(1, p - 1));
    if (direction === 'next') setCurrentPage((p) => Math.min(totalPages, p + 1));
  };

  const totalDeposits = filteredDeposits.length;
  const totalAmount = filteredDeposits.reduce((sum, d) => sum + (d.amount || 0), 0);
  const pendingCount = filteredDeposits.filter(d => d.status === 'pending').length;
  const completedCount = filteredDeposits.filter(d => d.status === 'complete').length;

  if (loading && filteredDeposits.length === 0) {
    return <Loader />;
  }

  return (
    <div className="min-h-screen bg-none text-slate-200 p-4 sm:p-6 lg:p-8 font-sans antialiased">
      <div className="relative max-w-[1600px] mx-auto space-y-6">
        
        {/* Header Section */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          className="nw-glow-border nw-glass flex flex-col md:flex-row md:items-center md:justify-between gap-4 p-6 rounded-3xl relative overflow-hidden"
        >
          <motion.div
            animate={{ scale: [1, 1.15, 1], opacity: [0.14, 0.25, 0.14] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="pointer-events-none absolute -top-12 -right-12 w-56 h-56 rounded-full blur-3xl bg-emerald-400"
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
              <h1 className="text-2xl md:text-3xl font-black nw-text-gradient uppercase tracking-tight">
                Deposit Management
              </h1>
              <p className="text-slate-400 text-xs font-mono font-bold mt-0.5 uppercase tracking-widest">Manage and monitor all deposit transactions</p>
            </div>
          </div>
          <button 
            onClick={fetchData}
            disabled={refreshing}
            className="relative z-10 group flex items-center gap-2 px-5 py-3 bg-gradient-to-r from-cyan-400 via-indigo-400 to-amber-400 hover:opacity-95 border-none rounded-2xl text-xs font-black uppercase tracking-wider text-slate-950 transition-all disabled:opacity-50 cursor-pointer shadow-[0_0_20px_rgba(34,211,238,0.22)] w-fit"
          >
            <RefreshCw className={`w-4 h-4 transition-transform duration-500 ${refreshing ? 'animate-spin' : 'group-hover:rotate-180'}`} />
            <span>{refreshing ? 'Refreshing...' : 'Refresh'}</span>
          </button>
        </motion.div>

        {/* Unified 4-Column Hairline Telemetry Strip */}
        <div className="nw-glow-border nw-glass rounded-3xl overflow-hidden grid grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-white/[0.08] font-mono text-xs">
          <div className="p-5 flex items-center justify-between gap-3">
            <div>
              <p className="text-slate-400 text-[10px] font-bold uppercase tracking-wider mb-1">Total Deposits</p>
              <p className="text-2xl font-black text-slate-100">{totalDeposits}</p>
              <p className="text-[10px] text-slate-400 mt-1">Total transactions</p>
            </div>
            <div className="w-10 h-10 rounded-xl flex items-center justify-center bg-cyan-500/10 text-cyan-400 border border-cyan-400/25">
              <Layers size={18} />
            </div>
          </div>

          <div className="p-5 flex items-center justify-between gap-3">
            <div>
              <p className="text-slate-400 text-[10px] font-bold uppercase tracking-wider mb-1">Total Amount</p>
              <p className="text-2xl font-black text-indigo-300">${totalAmount.toFixed(2)}</p>
              <p className="text-[10px] text-slate-400 mt-1">Total deposited amount</p>
            </div>
            <div className="w-10 h-10 rounded-xl flex items-center justify-center bg-indigo-500/10 text-indigo-400 border border-indigo-400/25">
              <DollarSign size={18} />
            </div>
          </div>

          <div className="p-5 flex items-center justify-between gap-3">
            <div>
              <p className="text-slate-400 text-[10px] font-bold uppercase tracking-wider mb-1">Pending</p>
              <p className="text-2xl font-black text-amber-400">{pendingCount}</p>
              <p className="text-[10px] text-slate-400 mt-1">Awaiting approval</p>
            </div>
            <div className="w-10 h-10 rounded-xl flex items-center justify-center bg-amber-500/10 text-amber-400 border border-amber-400/25">
              <Clock size={18} />
            </div>
          </div>

          <div className="p-5 flex items-center justify-between gap-3">
            <div>
              <p className="text-slate-400 text-[10px] font-bold uppercase tracking-wider mb-1">Completed</p>
              <p className="text-2xl font-black text-emerald-400">{completedCount}</p>
              <p className="text-[10px] text-slate-400 mt-1">Successfully processed</p>
            </div>
            <div className="w-10 h-10 rounded-xl flex items-center justify-center bg-emerald-500/10 text-emerald-400 border border-emerald-400/25">
              <CheckCircle size={18} />
            </div>
          </div>
        </div>

        {/* Main Content Card */}
        <div className="nw-glass-card rounded-3xl border border-white/10 overflow-hidden">
          
          {/* Filters Section */}
          <div className="p-5 border-b border-white/10 bg-white/[0.03]">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div className="flex items-center gap-2.5">
                <Filter className="w-5 h-5 text-cyan-400" />
                <h2 className="text-slate-100 font-black text-base uppercase tracking-tight">Deposit Transactions</h2>
                <span className="px-3 py-1 text-xs font-mono font-bold rounded-full bg-cyan-500/10 border border-cyan-400/30 text-cyan-300">
                  {totalDeposits} deposits
                </span>
              </div>
              <div className="flex flex-col sm:flex-row gap-3 font-mono text-xs">
                <div className="relative">
                  <Filter className="absolute left-3.5 top-1/2 transform -translate-y-1/2 w-4 h-4 text-cyan-400/70" />
                  <select
                    value={filterquery}
                    onChange={(e) => setFilterquery(e.target.value)}
                    className="pl-10 pr-8 py-2.5 bg-[#070b16] border border-white/10 rounded-2xl text-slate-100 outline-none focus:border-cyan-400/50 appearance-none cursor-pointer font-bold"
                  >
                    <option value="" className="bg-[#0b101d]">All Status</option>
                    <option value="complete" className="bg-[#0b101d] text-emerald-400">Complete</option>
                    <option value="decline" className="bg-[#0b101d] text-rose-400">Decline</option>
                    <option value="pending" className="bg-[#0b101d] text-amber-400">Pending</option>
                    <option value="inprogress" className="bg-[#0b101d] text-cyan-400">In Progress</option>
                  </select>
                </div>
                <div className="relative">
                  <Search className="absolute left-3.5 top-1/2 transform -translate-y-1/2 w-4 h-4 text-cyan-400/70" />
                  <input
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    type="text"
                    placeholder="Search email or amount..."
                    className="pl-10 pr-4 py-2.5 bg-[#070b16] border border-white/10 rounded-2xl text-slate-100 placeholder:text-slate-500 outline-none focus:border-cyan-400/50 w-full sm:w-64 font-bold"
                  />
                </div>
                {(filterquery || searchQuery) && (
                  <button
                    onClick={handleClearFilters}
                    className="px-3 py-2 text-xs font-mono font-bold text-rose-400 hover:underline bg-transparent border-none cursor-pointer"
                  >
                    Clear filters
                  </button>
                )}
              </div>
            </div>
          </div>

          {message && (
            <div className="mx-5 mt-4">
              <SuccessAlert message={message} />
            </div>
          )}
          {error && (
            <div className="mx-5 mt-4">
              <ErrorAlert error={error} />
            </div>
          )}

          <div className="overflow-x-auto custom-scrollbar font-mono text-xs">
            {loading ? (
              <div className="flex justify-center items-center py-16">
                <div className="w-12 h-12 border-4 border-white/10 border-t-cyan-400 rounded-full animate-spin"></div>
                <span className="ml-3 text-slate-400 font-bold">Loading data...</span>
              </div>
            ) : filteredDeposits.length === 0 ? (
              <div className="text-center py-16">
                <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-white/[0.03] border border-white/10 flex items-center justify-center">
                  <DollarSign className="w-8 h-8 text-slate-400" />
                </div>
                <p className="text-slate-400 text-base font-bold">No deposit transactions found</p>
              </div>
            ) : (
              <div className="p-4 space-y-3">
                {paginatedDeposits.map((item, index) => {
                  const user = users?.find((u) => u?.id === item?.user_id);
                  return (
                    <div
                      key={item?.id || index}
                      className="rounded-2xl bg-[#070b16]/90 border border-white/10 hover:border-cyan-400/35 p-4 sm:p-5 transition-all flex flex-col lg:flex-row lg:items-center justify-between gap-4"
                    >
                      <div className="flex items-center gap-3.5 min-w-0">
                        <span className="px-2.5 py-1 rounded-lg bg-white/[0.04] border border-white/10 text-slate-400 font-bold shrink-0">
                          #{(currentPage - 1) * ITEMS_PER_PAGE + index + 1}
                        </span>
                        <Link to={`/admin/check/profile/${item?.user_id}`} className="flex items-center gap-2.5 min-w-0">
                          <div className="w-9 h-9 rounded-xl bg-cyan-500/10 border border-cyan-400/30 text-cyan-300 flex items-center justify-center font-bold text-xs shrink-0">
                            {user?.username?.charAt(0)?.toUpperCase() || 'U'}
                          </div>
                          <div className="min-w-0">
                            <div className="text-sm font-bold text-slate-100 truncate">{user?.username || 'N/A'}</div>
                            <div className="text-[11px] text-slate-400 truncate">{user?.email || 'N/A'}</div>
                          </div>
                        </Link>
                      </div>

                      <div className="flex flex-wrap items-center justify-between lg:justify-end gap-4 pt-3 lg:pt-0 border-t lg:border-t-0 border-white/[0.06]">
                        <span className="text-base font-black text-emerald-400">
                          ${item?.amount?.toFixed(2) || '0.00'}
                        </span>

                        {item?.image_name ? (
                          <button
                            onClick={() => handleImageClick(item?.image_name)}
                            className="px-3 py-1.5 rounded-xl bg-cyan-500/10 border border-cyan-400/25 text-cyan-300 hover:bg-cyan-500/20 text-xs font-bold transition-all cursor-pointer"
                          >
                            📎 View Receipt
                          </button>
                        ) : (
                          <span className="text-slate-500 text-xs">No receipt</span>
                        )}

                        {editMode && editableDeposite?.id === item?.id ? (
                          <select
                            value={values}
                            onChange={handleChange}
                            className="px-3 py-1.5 bg-[#0b101d] border border-cyan-400/40 rounded-xl text-slate-100 text-xs outline-none"
                          >
                            <option value="pending" className="bg-[#0b101d]">Pending</option>
                            <option value="inprogress" className="bg-[#0b101d]">In Progress</option>
                            <option value="decline" className="bg-[#0b101d]">Decline</option>
                            <option value="complete" className="bg-[#0b101d]">Complete</option>
                          </select>
                        ) : (
                          <span className={`inline-flex items-center gap-1.5 px-3 py-1 text-[10px] font-bold uppercase tracking-wider rounded-xl border ${getStatusColor(item?.status)}`}>
                            {getStatusIcon(item?.status)}
                            {item?.status || 'N/A'}
                          </span>
                        )}

                        <div className="text-[10px] text-slate-400">
                          <div>{formatDateTime(item?.createdAT)}</div>
                          {item?.acceptat && <div className="text-emerald-400">{formatDateTime(item?.acceptat)}</div>}
                        </div>

                        <div className="flex items-center gap-2 pl-2 border-l border-white/10">
                          <Link to={`/user/profile/${item?.user_id}`} className="p-2 rounded-xl bg-cyan-500/10 border border-cyan-400/25 text-cyan-400 hover:bg-cyan-500/20 transition-all">
                            <Eye className="w-4 h-4" />
                          </Link>
                          {editMode && editableDeposite?.id === item?.id ? (
                            <>
                              <button onClick={() => handleSaveChange(item?.id)} className="p-2 rounded-xl bg-emerald-500/10 border border-emerald-400/25 text-emerald-400 hover:bg-emerald-500/20 transition-all cursor-pointer">
                                <Check className="w-4 h-4" />
                              </button>
                              <button onClick={handleCancelEdit} className="p-2 rounded-xl bg-rose-500/10 border border-rose-400/25 text-rose-400 hover:bg-rose-500/20 transition-all cursor-pointer">
                                <TimerReset className="w-4 h-4" />
                              </button>
                            </>
                          ) : null}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
          {/* Pagination */}
          {!loading && filteredDeposits.length > 0 && (
            <div className="px-5 py-4 border-t border-white/10 bg-white/[0.02]">
              <AdminPagination currentPage={currentPage} totalPages={totalPages} onPageChange={handlePageChange} />
            </div>
          )}
        </div>
      </div>

      {/* Image Preview Modal */}
      {previewImage && (
        <div className="kx-overlay kx-overlay--scan fixed inset-0 flex items-center justify-center bg-black/80 backdrop-blur-sm z-50 p-4" onClick={handleClosePreview}>
          <div className="kx-notepad-host relative max-w-4xl max-h-[90vh]" onClick={(e) => e.stopPropagation()}>
<NotepadBinding />
            <img
              src={previewImage}
              alt="Preview"
              className="object-contain max-w-full max-h-[85vh] rounded-3xl border border-white/15 shadow-2xl bg-[#0b101d] p-2"
            />
            <button
              onClick={handleClosePreview}
              className="absolute top-6 right-6 w-9 h-9 text-slate-300 hover:text-white bg-[#0b101d] border border-white/15 rounded-full flex items-center justify-center transition-all cursor-pointer font-bold shadow-lg"
            >
              ✕
            </button>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {modalOpen && (
        <Confirmation
          isClose={isClose}
          id={deleteID}
          deletefunction={deleteDeposite}
        />
      )}
    </div>
  );
}
