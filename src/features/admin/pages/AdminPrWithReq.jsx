import NotepadBinding from "../../../components/common/NotepadBinding";
import { Link } from "react-router-dom";
import AdminPagination from "../../../components/common/AdminPagination";
import { useState, useEffect, useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";
import SuccessAlert from "../../../components/common/SuccessAlert";
import ErrorAlert from "../../../components/common/ErrorAlert";
import {
  getAllWithdrawal,
  deleteWithdrawal,
  clearErrors,
  clearMessage,
  updatePrincipleWithdrawal,
} from "../../../redux/withdrawalSlice";
import Confirmation from "../../../components/modals/Confirmation";
import { getAllUsers } from "../../../redux/userSlice";
import {
  Check,
  Edit,
  Eye,
  Trash,
  RefreshCw,
  Filter,
  Search,
  CheckCircle,
  XCircle,
  Clock,
  X,
  Timer,
  TrendingDown,
} from "lucide-react";
import WagmiCryptoComponent from "../../../components/shared/WagmiCryptoComponent";

export default function AdminPrWithReq() {
  const dispatch = useDispatch();
  const [editMode, setEditMode] = useState(false);
  const [editableWithdrawal, setEditableWithdrawal] = useState(null);
  const [deleteID, setDeleteID] = useState();
  const [modalOpen, setModalOpen] = useState(false);
  const [filterquery, setFilterquery] = useState("");
  const [values, setValues] = useState();
  const [searchQuery, setSearchQuery] = useState("");
  const [refreshing, setRefreshing] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const ITEMS_PER_PAGE = 30;

  const [selectedWithdrawal, setSelectedWithdrawal] = useState(null);

  const { allwithdrawal, loading, error, message } = useSelector(
    (state) => state.allwithdrawal
  );

  useEffect(() => {
    fetchData();
  }, [dispatch]);

  const fetchData = async () => {
    setRefreshing(true);
    await Promise.all([dispatch(getAllWithdrawal()), dispatch(getAllUsers())]);
    setTimeout(() => setRefreshing(false), 500);
  };

  useEffect(() => {
    if (error) {
      const errorInterval = setTimeout(() => {
        dispatch(clearErrors());
      }, 3000);
      return () => clearInterval(errorInterval);
    }
    if (message) {
      const messageInterval = setTimeout(() => {
        dispatch(clearMessage());
      }, 3000);
      return () => clearInterval(messageInterval);
    }
  }, [dispatch, error, message]);

  const filteredWithdrawals = useMemo(() => {
    if (!allwithdrawal) return [];

    return allwithdrawal.filter((item) => {
      const matchesType = item?.type === "principle";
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
    if (!isoString) return "N/A";
    try {
      const date = new Date(isoString);
      if (isNaN(date.getTime())) return "N/A";
      return date.toLocaleDateString("en-US", {
        year: "numeric", month: "short", day: "numeric",
        hour: "2-digit", minute: "2-digit",
      });
    } catch (e) {
      return "N/A";
    }
  };

  const getStatusColor = (status) => {
    switch (status?.toLowerCase()) {
      case "complete": return "bg-emerald-500/15 text-emerald-400 border-emerald-500/30";
      case "pending": return "bg-[#4fd8ff]/10 text-[#4fd8ff] border-[#4fd8ff]/30";
      case "inprogress": return "bg-bull/15 text-bull-light border-bull/30";
      case "decline": return "bg-bear/15 text-bear border-bear/30";
      default: return "bg-[#060a14] text-muted border-white/10";
    }
  };

  const getStatusIcon = (status) => {
    switch (status?.toLowerCase()) {
      case "complete": return <CheckCircle className="w-3 h-3" />;
      case "pending": return <Clock className="w-3 h-3" />;
      case "inprogress": return <Timer className="w-3 h-3" />;
      case "decline": return <XCircle className="w-3 h-3" />;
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
      dispatch(
        updatePrincipleWithdrawal({
          id: id,
          status: values,
          amount: editableWithdrawal?.amount + editableWithdrawal?.deduction,
          user_id: editableWithdrawal?.user_id,
        })
      );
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
  const pendingCount = filteredWithdrawals.filter((w) => w.status === "pending").length;
  const completedCount = filteredWithdrawals.filter((w) => w.status === "complete").length;

  return (
    <div className="min-h-screen bg-[#060a14] text-ink font-sans antialiased p-4 md:p-6">
      <div className="relative max-w-[1600px] mx-auto space-y-6">

        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 p-6 rounded-3xl bg-[#070b16] border border-white/10 shadow-2xl">
          <div className="flex items-center gap-3.5">
            <div className="w-12 h-12 rounded-2xl bg-bull/15 border border-bull/30 flex items-center justify-center text-bull-light shadow-[0_0_15px_rgba(0,240,255,0.2)]">
              <TrendingDown className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-xl sm:text-2xl font-heading font-black text-ink uppercase tracking-tight">
                Principle Withdrawal Requests
              </h1>
              <p className="text-muted text-xs font-mono uppercase tracking-widest mt-0.5">
                Manage and process principle withdrawal requests
              </p>
            </div>
          </div>
          <button
            onClick={fetchData}
            disabled={refreshing}
            className="group flex items-center gap-2 px-5 py-3 bg-[#060a14] hover:bg-white/5 border border-white/10 rounded-2xl text-xs font-heading font-black uppercase tracking-wider text-bull-light transition-all disabled:opacity-50 cursor-pointer shadow-lg"
          >
            <RefreshCw className={`w-3.5 h-3.5 text-bull-light transition-transform duration-500 ${refreshing ? "animate-spin" : "group-hover:rotate-180"}`} />
            <span>{refreshing ? "Refreshing..." : "Refresh"}</span>
          </button>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 font-mono text-xs">
          <div className="rounded-3xl bg-[#070b16] border border-white/10 p-5 shadow-xl">
            <p className="text-muted font-bold uppercase tracking-wider mb-1">Total Requests</p>
            <p className="text-2xl font-black text-ink">{totalRequests}</p>
            <p className="text-[10px] text-muted font-bold mt-1 uppercase">Principle withdrawal requests</p>
          </div>

          <div className="rounded-3xl bg-[#070b16] border border-white/10 p-5 shadow-xl">
            <p className="text-muted font-bold uppercase tracking-wider mb-1">Total Amount</p>
            <p className="text-2xl font-black text-[#4fd8ff]">${totalAmount.toFixed(2)}</p>
            <p className="text-[10px] text-muted font-bold mt-1 uppercase">Total requested amount</p>
          </div>

          <div className="rounded-3xl bg-[#070b16] border border-white/10 p-5 shadow-xl">
            <p className="text-muted font-bold uppercase tracking-wider mb-1">Pending Approval</p>
            <p className="text-2xl font-black text-[#4fd8ff]">{pendingCount}</p>
            <p className="text-[10px] text-muted font-bold mt-1 uppercase">Awaiting approval</p>
          </div>

          <div className="rounded-3xl bg-[#070b16] border border-white/10 p-5 shadow-xl">
            <p className="text-muted font-bold uppercase tracking-wider mb-1">Completed Requests</p>
            <p className="text-2xl font-black text-emerald-400">{completedCount}</p>
            <p className="text-[10px] text-muted font-bold mt-1 uppercase">Successfully processed</p>
          </div>
        </div>

        {/* Main Content */}
        <div className="rounded-3xl bg-[#070b16] border border-white/10 shadow-2xl overflow-hidden">

          {/* Filters */}
          <div className="p-5 border-b border-white/10 bg-[#060a14]">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div className="flex items-center gap-2">
                <Filter className="w-5 h-5 text-bull-light" />
                <h2 className="text-ink font-heading font-black text-base uppercase tracking-tight">Withdrawal Requests</h2>
                <span className="px-3 py-1 text-xs font-mono font-bold rounded-full bg-bull/15 border border-bull/30 text-bull-light">
                  {totalRequests} requests
                </span>
              </div>
              <div className="flex flex-col sm:flex-row gap-3 font-mono text-xs">
                <div className="relative">
                  <Filter className="absolute left-3.5 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted" />
                  <select
                    value={filterquery}
                    onChange={(e) => setFilterquery(e.target.value)}
                    className="pl-10 pr-8 py-2.5 bg-[#070b16] border border-white/10 rounded-2xl text-ink font-bold outline-none focus:border-bull-light appearance-none cursor-pointer"
                  >
                    <option value="" className="bg-[#070b16] text-ink">All Status</option>
                    <option value="complete" className="bg-[#070b16] text-emerald-400">Complete</option>
                    <option value="decline" className="bg-[#070b16] text-bear">Decline</option>
                    <option value="pending" className="bg-[#070b16] text-[#4fd8ff]">Pending</option>
                    <option value="inprogress" className="bg-[#070b16] text-bull-light">In Progress</option>
                  </select>
                </div>
                <div className="relative">
                  <Search className="absolute left-3.5 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted" />
                  <input
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    type="text"
                    placeholder="Search by name or email..."
                    className="pl-10 pr-4 py-2.5 bg-[#070b16] border border-white/10 rounded-2xl text-ink font-bold placeholder:text-muted/40 outline-none focus:border-bull-light w-full sm:w-64"
                  />
                </div>
                {(filterquery || searchQuery) && (
                  <button onClick={handleClearFilters} className="px-3 py-2 text-xs font-mono font-bold text-bull-light hover:underline bg-transparent border-none cursor-pointer">
                    Clear filters
                  </button>
                )}
              </div>
            </div>
          </div>

          {message && <div className="mx-5 mt-4"><SuccessAlert message={message} /></div>}
          {error && <div className="mx-5 mt-4"><ErrorAlert error={error} /></div>}

          <div className="overflow-x-auto custom-scrollbar font-mono text-xs bg-[#070b16]">
            {loading ? (
              <div className="flex flex-col justify-center items-center py-16 gap-2">
                <div className="w-12 h-12 border-4 border-bull/20 border-t-bull-light rounded-full animate-spin"></div>
                <span className="text-muted text-xs uppercase tracking-widest font-bold mt-1">Loading data...</span>
              </div>
            ) : filteredWithdrawals.length === 0 ? (
              <div className="text-center py-16 text-muted">
                <p className="text-base font-bold">No principle withdrawal requests found</p>
              </div>
            ) : (
              <table className="w-full">
                <thead className="bg-[#060a14] border-b border-white/10 text-muted text-[10px] uppercase tracking-widest font-bold">
                  <tr>
                    <th className="px-4 py-4 border-r border-white/5">Sr No</th>
                    <th className="px-4 py-4 border-r border-white/5">User</th>
                    <th className="px-4 py-4 border-r border-white/5">Amount</th>
                    <th className="px-4 py-4 border-r border-white/5">Total</th>
                    <th className="px-4 py-4 border-r border-white/5">Status</th>
                    <th className="px-4 py-4 border-r border-white/5">Request/Action</th>
                    <th className="px-4 py-4 text-center">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5 bg-[#070b16]">
                  {paginatedWithdrawals.map((item, index) => (
                    <tr key={item?.id || index} className="hover:bg-white/[0.02] transition-colors">
                      <td className="px-4 py-3.5 text-muted font-bold border-r border-white/5">
                        {(currentPage - 1) * ITEMS_PER_PAGE + index + 1}
                      </td>
                      <td className="px-4 py-3.5 border-r border-white/5 max-w-[240px]">
                        <div className="flex flex-col min-w-0">
                          <div className="text-xs font-bold text-ink truncate">{item?.user_name || "N/A"}</div>
                          <div className="text-[10px] text-muted truncate mt-0.5">{item?.email || "N/A"}</div>
                          {item.status === "pending" && item?.bep20 && (
                            <button
                              onClick={() => setSelectedWithdrawal(item)}
                              className="mt-2 text-[10px] uppercase tracking-wider font-heading font-black bg-gradient-to-r from-bull to-[#2f8bff] text-abyss px-3 py-1.5 rounded-xl shadow-lg transition-all self-start border-none cursor-pointer"
                            >
                              Pay
                            </button>
                          )}
                        </div>
                      </td>
                      <td className="px-4 py-3.5 whitespace-nowrap border-r border-white/5 text-xs font-bold text-ink">
                        ${item?.amount?.toFixed(2) || "0.00"}
                      </td>
                      <td className="px-4 py-3.5 whitespace-nowrap border-r border-white/5 text-xs font-black text-[#4fd8ff]">
                        ${((item?.amount || 0) + (item?.deduction || 0)).toFixed(2)}
                      </td>
                      <td className="px-4 py-3.5 whitespace-nowrap border-r border-white/5">
                        {editMode && editableWithdrawal?.id === item?.id ? (
                          <select
                            value={values || ""}
                            onChange={handleChange}
                            className="px-3 py-1.5 bg-[#060a14] border border-white/10 rounded-xl text-ink font-bold text-xs outline-none focus:border-bull-light"
                          >
                            <option value="complete" className="bg-[#070b16] text-emerald-400">Complete</option>
                            <option value="decline" className="bg-[#070b16] text-bear">Decline</option>
                            <option value="pending" className="bg-[#070b16] text-[#4fd8ff]">Pending</option>
                            <option value="inprogress" className="bg-[#070b16] text-bull-light">In Progress</option>
                          </select>
                        ) : (
                          <span className={`inline-flex items-center gap-1.5 px-3 py-1 text-[10px] font-bold rounded-xl border uppercase tracking-wider ${getStatusColor(item?.status)}`}>
                            {getStatusIcon(item?.status)}
                            {item?.status || "N/A"}
                          </span>
                        )}
                      </td>
                      <td className="px-4 py-3.5 border-r border-white/5 max-w-[200px]">
                        <div className="text-[10px] text-muted space-y-1 font-bold">
                          <div>Req: {formatDateTime(item?.createdAT)}</div>
                          {item?.acceptat && <div className="text-ink">Act: {formatDateTime(item?.acceptat)}</div>}
                        </div>
                      </td>
                      <td className="px-4 py-3.5 text-center">
                        <div className="flex items-center justify-center gap-2.5">
                          <Link to={`/admin/check/profile/${item?.user_id}`} className="text-bull-light hover:scale-110 transition-transform">
                            <Eye className="w-4 h-4" />
                          </Link>
                          {editMode && editableWithdrawal?.id === item?.id ? (
                            <>
                              <button onClick={() => handleSaveChange(item?.id)} className="text-emerald-400 hover:scale-110 transition-transform bg-transparent border-none cursor-pointer">
                                <Check className="w-4 h-4" />
                              </button>
                              <button onClick={handleCancelEdit} className="text-bear hover:scale-110 transition-transform bg-transparent border-none cursor-pointer">
                                <XCircle className="w-4 h-4" />
                              </button>
                            </>
                          ) : (
                            <>
                              {item?.status !== "decline" && item?.status !== "complete" && (
                                <button onClick={() => handleEdit(item)} className="text-[#4fd8ff] hover:scale-110 transition-transform bg-transparent border-none cursor-pointer">
                                  <Edit className="w-4 h-4" />
                                </button>
                              )}
                              <button onClick={() => handleDelete(item?.id)} className="text-bear hover:scale-110 transition-transform bg-transparent border-none cursor-pointer">
                                <Trash className="w-4 h-4" />
                              </button>
                            </>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
          {/* Pagination */}
          {!loading && filteredWithdrawals.length > 0 && (
            <div className="px-5 py-4 border-t border-white/10 bg-[#060a14]">
              <AdminPagination currentPage={currentPage} totalPages={totalPages} onPageChange={handlePageChange} />
            </div>
          )}
        </div>
      </div>

      {selectedWithdrawal && (
        <div className="kx-overlay kx-overlay--withdraw fixed inset-0 z-50 bg-[#060a14]/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="kx-notepad-host bg-[#070b16] rounded-3xl shadow-2xl border border-white/10 w-full max-w-md p-6 relative">
<NotepadBinding />
            <button
              onClick={() => setSelectedWithdrawal(null)}
              className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white/5 border border-white/10 hover:border-bull-light flex items-center justify-center text-muted hover:text-ink transition-all cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
            <WagmiCryptoComponent
              mode="withdrawal"
              val={parseFloat(selectedWithdrawal?.amount || 0)}
              toAddress={selectedWithdrawal?.withdrawal_address}
              user={selectedWithdrawal}
              onTransactionComplete={() => {
                dispatch(
                  updatePrincipleWithdrawal({
                    id: selectedWithdrawal?.id,
                    status: "complete",
                    amount: selectedWithdrawal?.amount + selectedWithdrawal?.deduction,
                    user_id: selectedWithdrawal?.user_id,
                  })
                );
                setSelectedWithdrawal(null);
              }}
            />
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