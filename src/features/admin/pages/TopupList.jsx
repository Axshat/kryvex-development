import NotepadBinding from "../../../components/common/NotepadBinding";
import { Link } from "react-router-dom";
import { useState, useEffect, useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";
import SuccessAlert from "../../../components/common/SuccessAlert";
import ErrorAlert from "../../../components/common/ErrorAlert";
import {
  getAllTopup,
  deleteTopup,
  clearErrors,
  clearMessage,
  updateTopup,
} from "../../../redux/topupSlice";
import { getAllUsers } from "../../../redux/userSlice";
import Confirmation from "../../../components/modals/Confirmation";
import {
  Search,
  Filter,
  Edit,
  Trash2,
  Check,
  X,
  TrendingUp,
  DollarSign,
  Clock,
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
  RefreshCw,
  Wallet,
  AlertCircle,
  CheckCircle,
  Sparkles,
} from "lucide-react";
import { motion } from "framer-motion";

function MiniSparkline({ color, points = "0,28 24,20 48,24 72,12 96,16 130,6" }) {
  const safeId = color.replace(/[^a-zA-Z0-9]/g, "");
  return (
    <svg viewBox="0 0 130 32" className="w-full h-8 overflow-visible" preserveAspectRatio="none">
      <defs>
        <linearGradient id={`top-spark-${safeId}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.35" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      <polygon points={`0,32 ${points} 130,32`} fill={`url(#top-spark-${safeId})`} />
      <polyline fill="none" stroke={color} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" points={points} />
    </svg>
  );
}

export default function TopupList() {
  const dispatch = useDispatch();
  const [editMode, setEditMode] = useState(false);
  const [editableTopup, setEditableTopup] = useState(null);
  const [deleteID, setDeleteID] = useState();
  const [modalOpen, setModalOpen] = useState(false);
  const [values, setValues] = useState({});
  const [previewImage, setPreviewImage] = useState(null);
  const [filterquery, setFilterquery] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [refreshing, setRefreshing] = useState(false);

  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);

  const { alltopup, loading, error, message } = useSelector(
    (state) => state.alltopup
  );
  const { users } = useSelector((state) => state.users);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setRefreshing(true);
    await Promise.all([dispatch(getAllTopup()), dispatch(getAllUsers())]);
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

  const handleClosePreview = () => {
    setPreviewImage(null);
  };

  const filteredTopups = useMemo(() => {
    if (!alltopup || !Array.isArray(alltopup)) return [];

    return alltopup.filter((item) => {
      const matchesStatus = filterquery ? item?.status === filterquery : true;
      const matchesSearch = searchQuery
        ? item?.amount?.toString().includes(searchQuery) ||
        item?.userby_email?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item?.userto_email?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item?.id?.toString().includes(searchQuery)
        : true;
      return matchesStatus && matchesSearch;
    });
  }, [alltopup, filterquery, searchQuery]);

  const stats = {
    total: filteredTopups.length,
    totalAmount: filteredTopups.reduce((sum, item) => sum + parseFloat(item?.amount || 0), 0),
    completed: alltopup?.filter((item) => item?.status === "complete")?.length || 0,
    pending: alltopup?.filter((item) => item?.status === "pending")?.length || 0,
    declined: alltopup?.filter((item) => item?.status === "decline")?.length || 0,
    totalOverall: alltopup?.length || 0,
    totalAmountOverall: alltopup?.reduce((sum, item) => sum + parseFloat(item?.amount || 0), 0) || 0,
  };

  const totalItems = filteredTopups.length;
  const totalPages = Math.ceil(totalItems / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentData = filteredTopups.slice(startIndex, endIndex);

  useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery, filterquery]);

  const handlePageChange = (page) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
    }
  };

  const handleItemsPerPageChange = (newItemsPerPage) => {
    setItemsPerPage(newItemsPerPage);
    setCurrentPage(1);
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
    setEditableTopup(item);
    setEditMode(true);
    setValues({ status: item.status });
  };

  const handleCancelEdit = () => {
    setEditMode(false);
    setEditableTopup(null);
    setValues({});
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues((prevState) => ({
      ...prevState,
      [name]: value,
    }));
  };

  const handleSaveChange = (id) => {
    if (editableTopup) {
      dispatch(updateTopup({ id: id, updatedData: values }));
      setEditMode(false);
      setEditableTopup(null);
    }
  };

  const handleClearFilters = () => {
    setFilterquery("");
    setSearchQuery("");
  };

  const getStatusColor = (status) => {
    switch (status?.toLowerCase()) {
      case "complete":
        return "bg-emerald-500/10 text-emerald-300 border-emerald-400/30";
      case "pending":
        return "bg-amber-500/10 text-amber-300 border-amber-400/30";
      case "decline":
        return "bg-rose-500/10 text-rose-300 border-rose-400/30";
      case "inprogress":
        return "bg-cyan-500/10 text-cyan-300 border-cyan-400/30";
      default:
        return "bg-white/[0.04] text-slate-400 border-white/10";
    }
  };

  const getStatusIcon = (status) => {
    switch (status?.toLowerCase()) {
      case "complete":
        return <CheckCircle className="w-3 h-3" />;
      case "pending":
        return <Clock className="w-3 h-3" />;
      case "decline":
        return <AlertCircle className="w-3 h-3" />;
      default:
        return null;
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return "N/A";
    try {
      const date = new Date(dateString);
      if (isNaN(date.getTime())) return "N/A";
      return date.toLocaleDateString("en-US", {
        year: "numeric",
        month: "short",
        day: "numeric",
      });
    } catch {
      return "N/A";
    }
  };

  const getPageNumbers = () => {
    const delta = 2;
    const range = [];
    const rangeWithDots = [];

    for (let i = Math.max(2, currentPage - delta); i <= Math.min(totalPages - 1, currentPage + delta); i++) {
      range.push(i);
    }

    if (currentPage - delta > 2) {
      rangeWithDots.push(1, "...");
    } else {
      rangeWithDots.push(1);
    }

    rangeWithDots.push(...range);

    if (currentPage + delta < totalPages - 1) {
      rangeWithDots.push("...", totalPages);
    } else {
      if (totalPages > 1) rangeWithDots.push(totalPages);
    }

    return rangeWithDots;
  };

  const statsData = [
    { title: "Total Transactions", value: stats.totalOverall, filteredValue: stats.total, icon: TrendingUp, accent: "#22d3ee", points: "0,27 26,22 52,19 78,15 104,11 130,6" },
    { title: "Total Amount", value: `$${stats.totalAmountOverall.toLocaleString()}`, filteredValue: `$${stats.totalAmount.toLocaleString()}`, icon: DollarSign, accent: "#818cf8", points: "0,28 26,24 52,20 78,14 104,9 130,4" },
    { title: "Completed", value: stats.completed, icon: CheckCircle, accent: "#34d399", points: "0,29 26,24 52,18 78,16 104,8 130,4" },
    { title: "Pending", value: stats.pending, icon: Clock, accent: "#f59e0b", points: "0,26 26,21 52,23 78,14 104,10 130,5" },
    { title: "Declined", value: stats.declined, icon: AlertCircle, accent: "#fb7185", points: "0,25 26,23 52,20 78,22 104,17 130,14" },
  ];

  return (
    <div className="min-h-screen bg-none text-slate-200 p-4 sm:p-6 lg:p-8 font-sans antialiased">
      <div className="relative max-w-[1600px] mx-auto space-y-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          className="nw-glow-border nw-glass flex flex-col md:flex-row md:items-center md:justify-between gap-4 p-6 rounded-3xl relative overflow-hidden"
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
              <Wallet className="w-7 h-7" />
            </div>
            <div>
              <span className="inline-flex items-center gap-1.5 text-[10px] font-mono font-bold uppercase tracking-[0.22em] text-cyan-400/90 mb-1">
                <Sparkles size={12} /> Kryvex Command Center
              </span>
              <h1 className="text-2xl sm:text-3xl font-black nw-text-gradient uppercase tracking-tight">
                Topup Management
              </h1>
              <p className="text-slate-400 text-xs font-mono font-bold uppercase tracking-widest mt-0.5">Monitor and manage all topup transactions</p>
            </div>
          </div>
          <button
            onClick={fetchData}
            disabled={refreshing}
            className="relative z-10 group flex items-center gap-2 px-5 py-3 bg-gradient-to-r from-cyan-400 via-indigo-400 to-amber-400 hover:opacity-95 border-none rounded-2xl text-xs font-black uppercase tracking-wider text-slate-950 transition-all disabled:opacity-50 cursor-pointer shadow-[0_0_20px_rgba(34,211,238,0.22)] w-fit"
          >
            <RefreshCw className={`w-3.5 h-3.5 transition-transform duration-500 ${refreshing ? "animate-spin" : "group-hover:rotate-180"}`} />
            <span>{refreshing ? "Refreshing..." : "Refresh"}</span>
          </button>
        </motion.div>

        {/* Unified 5-Column Hairline Telemetry Strip */}
        <div className="nw-glow-border nw-glass rounded-3xl overflow-hidden grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 divide-y sm:divide-y-0 sm:divide-x divide-white/[0.08] font-mono text-xs">
          {statsData.map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <div key={idx} className="p-5 flex items-center justify-between gap-2">
                <div>
                  <p className="text-slate-400 text-[10px] font-bold uppercase tracking-wider mb-1">{stat.title}</p>
                  <p className="text-xl font-black text-slate-100">{stat.value}</p>
                  {stat.filteredValue && (
                    <p className="text-[10px] text-slate-400 mt-1">Filtered: {stat.filteredValue}</p>
                  )}
                </div>
                <div
                  className="w-9 h-9 rounded-xl border border-white/10 flex items-center justify-center shrink-0"
                  style={{ background: `${stat.accent}18`, color: stat.accent }}
                >
                  <Icon className="w-4 h-4" />
                </div>
              </div>
            );
          })}
        </div>

        {/* Alerts */}
        {message && <SuccessAlert message={message} />}
        {error && <ErrorAlert error={error} />}

        {/* Filters */}
        <div className="nw-glass-card rounded-3xl border border-white/10 p-5">
          <div className="flex flex-col lg:flex-row gap-4 font-mono text-xs">
            <div className="flex-1 relative">
              <Search className="absolute left-3.5 top-1/2 transform -translate-y-1/2 text-cyan-400/70 w-4 h-4" />
              <input
                type="text"
                placeholder="Search by amount, email, or transaction ID..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-3 bg-[#070b16] border border-white/10 rounded-2xl text-slate-100 placeholder:text-slate-500 outline-none focus:border-cyan-400/50 transition-all font-bold"
              />
            </div>
            <div className="lg:w-56 relative">
              <Filter className="absolute left-3.5 top-1/2 transform -translate-y-1/2 text-cyan-400/70 w-4 h-4" />
              <select
                value={filterquery}
                onChange={(e) => setFilterquery(e.target.value)}
                className="w-full pl-10 pr-8 py-3 bg-[#070b16] border border-white/10 rounded-2xl text-slate-100 font-bold outline-none focus:border-cyan-400/50 appearance-none cursor-pointer"
              >
                <option value="" className="bg-[#0b101d]">All Status</option>
                <option value="complete" className="bg-[#0b101d] text-emerald-400">Complete</option>
                <option value="decline" className="bg-[#0b101d] text-rose-400">Decline</option>
                <option value="pending" className="bg-[#0b101d] text-amber-400">Pending</option>
                <option value="inprogress" className="bg-[#0b101d] text-cyan-400">In Progress</option>
              </select>
            </div>
            <div className="lg:w-36">
              <select
                value={itemsPerPage}
                onChange={(e) => handleItemsPerPageChange(Number(e.target.value))}
                className="w-full px-4 py-3 bg-[#070b16] border border-white/10 rounded-2xl text-slate-100 font-bold outline-none focus:border-cyan-400/50 cursor-pointer"
              >
                <option value={5} className="bg-[#0b101d]">5 per page</option>
                <option value={10} className="bg-[#0b101d]">10 per page</option>
                <option value={25} className="bg-[#0b101d]">25 per page</option>
                <option value={50} className="bg-[#0b101d]">50 per page</option>
                <option value={100} className="bg-[#0b101d]">100 per page</option>
              </select>
            </div>
            {(filterquery || searchQuery) && (
              <button
                onClick={handleClearFilters}
                className="px-4 py-3 text-xs font-mono font-bold text-rose-400 hover:underline bg-transparent border-none cursor-pointer"
              >
                Clear filters
              </button>
            )}
          </div>
        </div>

        {/* Table */}
        <div className="nw-glass-card rounded-3xl border border-white/10 overflow-hidden font-mono text-xs">
          <div className="overflow-x-auto custom-scrollbar">
            {loading ? (
              <div className="text-center py-16">
                <div className="w-12 h-12 border-4 border-white/10 border-t-cyan-400 rounded-full animate-spin mx-auto"></div>
                <p className="text-slate-400 text-xs mt-3 font-bold uppercase tracking-widest">Loading transactions...</p>
              </div>
            ) : currentData.length === 0 ? (
              <div className="text-center py-16 text-slate-400">
                <p className="text-base font-bold">No transactions found</p>
              </div>
            ) : (
              <div className="p-4 space-y-3">
                {currentData.map((item, index) => (
                  <div
                    key={item?.id || index}
                    className="rounded-2xl bg-[#070b16]/90 border border-white/10 hover:border-cyan-400/35 p-4 sm:p-5 transition-all flex flex-col xl:flex-row xl:items-center justify-between gap-4"
                  >
                    <div className="flex flex-wrap items-center gap-3 min-w-0">
                      <span className="px-2.5 py-1 rounded-lg bg-white/[0.04] border border-white/10 font-bold text-cyan-300">
                        #{item?.id}
                      </span>
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] uppercase text-slate-400">By:</span>
                        <Link to={`/admin/check/profile/${item?.userby_id}`} className="text-xs text-slate-200 hover:text-cyan-300 font-bold">
                          {item?.userby_email}
                        </Link>
                      </div>
                      <span className="text-slate-600">→</span>
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] uppercase text-slate-400">To:</span>
                        <Link to={`/admin/check/profile/${item?.userto_id}`} className="text-xs text-amber-300 hover:text-amber-200 font-bold">
                          {item?.userto_email}
                        </Link>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center justify-between xl:justify-end gap-4 pt-3 xl:pt-0 border-t xl:border-t-0 border-white/[0.06]">
                      <span className="text-base font-black text-emerald-400">
                        ${parseFloat(item?.amount || 0).toLocaleString()}
                      </span>

                      {editMode && editableTopup?.id === item?.id ? (
                        <select
                          name="status"
                          value={values.status || item?.status}
                          onChange={handleChange}
                          className="px-3 py-1.5 bg-[#0b101d] border border-cyan-400/40 rounded-xl text-slate-100 font-bold text-xs outline-none"
                        >
                          <option value="pending" className="bg-[#0b101d]">Pending</option>
                          <option value="inprogress" className="bg-[#0b101d]">In Progress</option>
                          <option value="decline" className="bg-[#0b101d]">Decline</option>
                          <option value="complete" className="bg-[#0b101d]">Complete</option>
                        </select>
                      ) : (
                        <span className={`inline-flex items-center gap-1.5 px-3 py-1 text-[10px] font-bold rounded-xl border uppercase tracking-wider ${getStatusColor(item?.status)}`}>
                          {getStatusIcon(item?.status)}
                          {item?.status?.charAt(0)?.toUpperCase() + item?.status?.slice(1)}
                        </span>
                      )}

                      <span className="text-xs text-slate-400 font-semibold">
                        {formatDate(item?.createdAT)}
                      </span>

                      <div className="flex items-center gap-2 pl-2 border-l border-white/10">
                        {editMode && editableTopup?.id === item?.id ? (
                          <>
                            <button onClick={() => handleSaveChange(item?.id)} className="p-2 rounded-xl bg-emerald-500/10 border border-emerald-400/25 text-emerald-400 hover:bg-emerald-500/20 transition-all cursor-pointer">
                              <Check className="w-4 h-4" />
                            </button>
                            <button onClick={handleCancelEdit} className="p-2 rounded-xl bg-rose-500/10 border border-rose-400/25 text-rose-400 hover:bg-rose-500/20 transition-all cursor-pointer">
                              <X className="w-4 h-4" />
                            </button>
                          </>
                        ) : (
                          <>
                            <button onClick={() => handleEdit(item)} className="p-2 rounded-xl bg-amber-500/10 border border-amber-400/25 text-amber-400 hover:bg-amber-500/20 transition-all cursor-pointer">
                              <Edit className="w-4 h-4" />
                            </button>
                            <button onClick={() => handleDelete(item?.id)} className="p-2 rounded-xl bg-rose-500/10 border border-rose-400/25 text-rose-400 hover:bg-rose-500/20 transition-all cursor-pointer">
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Pagination */}
          {!loading && totalItems > 0 && totalPages > 1 && (
            <div className="border-t border-white/10 px-5 py-4 bg-white/[0.02]">
              <div className="flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-slate-400">
                <div className="font-bold">
                  Showing {startIndex + 1} to {Math.min(endIndex, totalItems)} of {totalItems} results
                </div>
                <div className="flex items-center gap-1">
                  <button
                    onClick={() => handlePageChange(1)}
                    disabled={currentPage === 1}
                    className="p-2 rounded-xl bg-[#0b101d] border border-white/10 hover:border-cyan-400/40 disabled:opacity-40 disabled:cursor-not-allowed transition-all cursor-pointer text-slate-300"
                  >
                    <ChevronsLeft className="w-4 h-4 text-cyan-400" />
                  </button>
                  <button
                    onClick={() => handlePageChange(currentPage - 1)}
                    disabled={currentPage === 1}
                    className="p-2 rounded-xl bg-[#0b101d] border border-white/10 hover:border-cyan-400/40 disabled:opacity-40 disabled:cursor-not-allowed transition-all cursor-pointer text-slate-300"
                  >
                    <ChevronLeft className="w-4 h-4 text-cyan-400" />
                  </button>
                  <div className="flex items-center gap-1">
                    {getPageNumbers().map((page, idx) => (
                      <button
                        key={idx}
                        onClick={() => typeof page === "number" && handlePageChange(page)}
                        disabled={typeof page !== "number"}
                        className={`px-3.5 py-1.5 rounded-xl text-xs font-black transition-all cursor-pointer ${page === currentPage
                            ? "bg-gradient-to-r from-cyan-400 via-indigo-400 to-amber-400 text-slate-950 shadow-sm border-none"
                            : typeof page === "number"
                              ? "text-slate-300 hover:text-cyan-300 bg-[#0b101d] border border-white/10"
                              : "text-slate-500 cursor-default border-none bg-transparent"
                          }`}
                      >
                        {page}
                      </button>
                    ))}
                  </div>
                  <button
                    onClick={() => handlePageChange(currentPage + 1)}
                    disabled={currentPage === totalPages}
                    className="p-2 rounded-xl bg-[#0b101d] border border-white/10 hover:border-cyan-400/40 disabled:opacity-40 disabled:cursor-not-allowed transition-all cursor-pointer text-slate-300"
                  >
                    <ChevronRight className="w-4 h-4 text-cyan-400" />
                  </button>
                  <button
                    onClick={() => handlePageChange(totalPages)}
                    disabled={currentPage === totalPages}
                    className="p-2 rounded-xl bg-[#0b101d] border border-white/10 hover:border-cyan-400/40 disabled:opacity-40 disabled:cursor-not-allowed transition-all cursor-pointer text-slate-300"
                  >
                    <ChevronsRight className="w-4 h-4 text-cyan-400" />
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Image Preview Modal */}
      {previewImage && (
        <div className="kx-overlay kx-overlay--scan fixed inset-0 flex items-center justify-center bg-black/80 backdrop-blur-sm z-50 p-4" onClick={handleClosePreview}>
          <div className="kx-notepad-host relative max-w-4xl max-h-[90vh]" onClick={(e) => e.stopPropagation()}>
<NotepadBinding />
            <img src={previewImage} alt="Preview" className="object-contain max-w-full max-h-[85vh] rounded-3xl border border-white/15 shadow-2xl bg-[#0b101d] p-2" />
            <button
              onClick={handleClosePreview}
              className="absolute top-6 right-6 w-9 h-9 text-slate-300 hover:text-white bg-[#0b101d] border border-white/15 rounded-full flex items-center justify-center transition-all cursor-pointer font-bold shadow-lg"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* Confirmation Modal */}
      {modalOpen && (
        <Confirmation isClose={isClose} deletefunction={deleteTopup} id={deleteID} />
      )}
    </div>
  );
}