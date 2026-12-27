import React, {
  useState,
  useEffect,
  useCallback,
  useLayoutEffect,
} from "react";
import { useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import axiosInstance from "../../../services/api/axiosInstance"; // NEW
import { useUsers } from "../hooks/useUsers";
import { useUserFiltering } from "../hooks/useUserFiltering";
import SearchInput from "../../../components/common/SearchInput";
import UserTable from "../../../components/common/UserTable";
import SuccessAlert from "../../../components/common/SuccessAlert";
import ErrorAlert from "../../../components/common/ErrorAlert";
import AdminCashHandle from "../components/AdminCashHandle";
// display business modal
import AdminDisplayBusiness from "./AdminDisplayBusiness";
import { motion } from "framer-motion";
import { Users as UsersIcon } from "lucide-react";

function MiniSparkline({ color, points = "0,28 24,20 48,24 72,12 96,16 130,6" }) {
  const safeId = color.replace(/[^a-zA-Z0-9]/g, "");
  return (
    <svg viewBox="0 0 130 32" className="w-full h-8 overflow-visible" preserveAspectRatio="none">
      <defs>
        <linearGradient id={`usr-spark-${safeId}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.35" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      <polygon points={`0,32 ${points} 130,32`} fill={`url(#usr-spark-${safeId})`} />
      <polyline fill="none" stroke={color} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" points={points} />
    </svg>
  );
}

// Updated usePagination hook embedded here for full context
const usePagination = (data, itemsPerPage = 30) => {
  const [currentPage, setCurrentPage] = useState(1);

  const totalPages = React.useMemo(() => {
    return Math.ceil(data.length / itemsPerPage);
  }, [data.length, itemsPerPage]);

  const paginatedData = React.useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    return data.slice(startIndex, startIndex + itemsPerPage);
  }, [data, currentPage, itemsPerPage]);

  const handlePagination = React.useCallback((page) => {
    if (page >= 1 && page <= totalPages && page !== currentPage) {
      setCurrentPage(page);
    }
  }, [totalPages, currentPage]);

  const resetPage = React.useCallback(() => {
    setCurrentPage(1);
  }, []);

  return {
    currentPage,
    totalPages,
    paginatedData,
    handlePagination,
    resetPage,
  };
};

// Enhanced Pagination component with VYRONEX Cyberpunk design
const Pagination = ({ currentPage, totalPages, onPageChange }) => {
  if (totalPages <= 1) return null;

  const getVisiblePages = () => {
    const maxVisible = 7;
    let startPage, endPage;

    if (totalPages <= maxVisible) {
      startPage = 1;
      endPage = totalPages;
    } else {
      const halfVisible = Math.floor(maxVisible / 2);

      if (currentPage <= halfVisible) {
        startPage = 1;
        endPage = maxVisible;
      } else if (currentPage + halfVisible >= totalPages) {
        startPage = totalPages - maxVisible + 1;
        endPage = totalPages;
      } else {
        startPage = currentPage - halfVisible;
        endPage = currentPage + halfVisible;
      }
    }

    const pages = [];
    for (let i = startPage; i <= endPage; i++) {
      pages.push(i);
    }
    return pages;
  };

  const visiblePages = getVisiblePages();

  return (
    <div className="flex flex-wrap items-center justify-center gap-2 mt-6 w-full px-2 font-mono text-xs">
      <button
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
        className="px-3.5 py-2 font-bold text-slate-300 bg-[#0b101d] border border-white/10 rounded-xl hover:bg-white/5 hover:border-cyan-400/40 hover:text-cyan-300 disabled:opacity-40 disabled:cursor-not-allowed transition-all flex items-center gap-1.5 cursor-pointer"
      >
        <svg className="w-4 h-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
        <span className="hidden sm:inline uppercase">Prev</span>
      </button>

      {visiblePages[0] > 1 && (
        <>
          <button
            onClick={() => onPageChange(1)}
            className="px-3.5 py-2 font-bold text-slate-300 bg-[#0b101d] border border-white/10 rounded-xl hover:border-cyan-400/40 hover:text-cyan-300 transition-all cursor-pointer"
          >
            1
          </button>
          {visiblePages[0] > 2 && (
            <span className="px-2 py-2 text-slate-500 font-bold">...</span>
          )}
        </>
      )}

      {visiblePages.map((page) => (
        <button
          key={page}
          onClick={() => onPageChange(page)}
          disabled={page === currentPage}
          className={`px-4 py-2 font-black rounded-xl transition-all cursor-pointer ${page === currentPage
              ? "bg-gradient-to-r from-cyan-400 via-indigo-500 to-amber-400 text-slate-950 shadow-[0_0_20px_rgba(34,211,238,0.3)]"
              : "text-slate-300 bg-[#0b101d] border border-white/10 hover:border-cyan-400/40 hover:text-cyan-300"
            }`}
        >
          {page}
        </button>
      ))}

      {visiblePages[visiblePages.length - 1] < totalPages && (
        <>
          {visiblePages[visiblePages.length - 1] < totalPages - 1 && (
            <span className="px-2 py-2 text-slate-500 font-bold">...</span>
          )}
          <button
            onClick={() => onPageChange(totalPages)}
            className="px-3.5 py-2 font-bold text-slate-300 bg-[#0b101d] border border-white/10 rounded-xl hover:border-cyan-400/40 hover:text-cyan-300 transition-all cursor-pointer"
          >
            {totalPages}
          </button>
        </>
      )}

      <button
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        className="px-3.5 py-2 font-bold text-slate-300 bg-[#0b101d] border border-white/10 rounded-xl hover:bg-white/5 hover:border-cyan-400/40 hover:text-cyan-300 disabled:opacity-40 disabled:cursor-not-allowed transition-all flex items-center gap-1.5 cursor-pointer"
      >
        <span className="hidden sm:inline uppercase">Next</span>
        <svg className="w-4 h-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
      </button>
    </div>
  );
};

const Users = () => {
  const { action } = useParams();
  const dispatch = useDispatch();
  const { users, loading, resetError, resetMessage, fetchAllUsers } =
    useUsers();

  const { message, error } = useSelector((state) => state.users);

  // State management
  const [searchQuery, setSearchQuery] = useState("");
  const [modalopen, setModalopen] = useState(false);
  const [deleteID, setdeleteID] = useState();
  const [cashHandle, setCashHandle] = useState(null);
  const [userCashData, setUserCashData] = useState({
    userId: null,
    name: null,
    balance: null,
    profitWallet: null,
    roi: null,
  });
  // display business modal ke liye user
  const [displayBusinessUser, setDisplayBusinessUser] = useState(null);

  // Custom hooks
  const filteredUsers = useUserFiltering(users, searchQuery, action);
  const {
    currentPage,
    totalPages,
    paginatedData: paginatedUsers,
    handlePagination,
    resetPage,
  } = usePagination(filteredUsers, 20);

  // Effects
  useLayoutEffect(() => {
    fetchAllUsers();
  }, []);

  useEffect(() => {
    if (error) {
      const errorInterval = setInterval(() => {
        resetError();
      }, 3000);
      return () => clearInterval(errorInterval);
    }
  }, [error, message]);

  useEffect(() => {
    resetPage();
  }, [searchQuery, resetPage]);

  // Event handlers
  const handleSearch = useCallback((e) => {
    setSearchQuery(e.target.value.toLowerCase());
  }, []);

  const handleDelete = useCallback((id) => {
    setdeleteID(id);
    setModalopen(true);
  }, []);

  const handleCash = useCallback((action, user) => {
    setCashHandle(action);
    setUserCashData({
      userId: user?.id,
      name: user?.username,
      balance: user?.business,
      profitWallet:
        Number(user?.level_month || 0) +
        Number(user?.direct_income || 0) +
        Number(user?.salary || 0) +
        Number(user?.reward || 0),
      roi: user?.roi_income,
    });
  }, []);

  // "Add fund" (display business) open / close
  const handleDisplayBusiness = useCallback((user) => {
    setDisplayBusinessUser({ id: user?.id, name: user?.username });
  }, []);

  const handleDisplayBusinessClose = useCallback(() => {
    setDisplayBusinessUser(null);
  }, []);

  // NEW: Login to Session (admin ka session safe rehta hai, sirf user ka token milta hai)
  const handleSession = useCallback(async (user) => {
    // Tab click ke time hi kholo, taaki popup blocker rok na sake
    const newTab = window.open("", "_blank");

    try {
      const { data } = await axiosInstance.post(
        `/users/login-as-user/${user.id}`,
        {},
        { useAdminToken: true }
      );

      if (newTab) {
        newTab.location.href = `${window.location.origin}/impersonate#token=${data.token}`;
      } else {
        // popup block ho gaya to isi tab mein na kholo, user ko batao
        alert("Popup blocked. Please allow popups for this site and try again.");
      }
    } catch (e) {
      if (newTab) newTab.close();
      alert(e.response?.data?.message || "Login to session failed");
    }
  }, []);

  const handleCashModelClose = useCallback(() => {
    setCashHandle(null);
    setUserCashData({
      userId: null,
      name: null,
      balance: null,
      profitWallet: null,
      roi: null,
    });
  }, []);

  const totalUsersCount = filteredUsers?.length || 0;
  const activeUsersCount = filteredUsers?.filter((u) => u?.is_active === "active")?.length || 0;
  const blockedUsersCount = filteredUsers?.filter((u) => u?.status === "block")?.length || 0;
  const totalBusinessSum = filteredUsers?.reduce((sum, u) => sum + (Number(u?.business) || 0), 0) || 0;

  return (
    <div className="min-h-screen bg-none p-4 sm:p-6 lg:p-8 text-slate-200 font-sans antialiased">
      <div className="max-w-[1600px] mx-auto space-y-5">

        {/* Slim Command Strip */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="nw-glass rounded-2xl px-5 py-4 border border-white/10 relative overflow-hidden"
        >
          <div
            className="absolute left-0 top-0 bottom-0 w-1"
            style={{ background: "linear-gradient(180deg, var(--nw-accent-primary), var(--nw-accent-secondary))" }}
          />
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 pl-2 relative z-10">
            <div className="flex items-center gap-3.5">
              <div
                className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0 text-slate-950 shadow-[0_0_20px_rgba(34,211,238,0.25)]"
                style={{ background: "linear-gradient(135deg, var(--nw-accent-primary), var(--nw-accent-secondary))" }}
              >
                <UsersIcon className="w-5 h-5" />
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <div>
                  <h2 className="text-xl sm:text-2xl font-black uppercase tracking-tight nw-text-gradient">
                    Users Management
                  </h2>
                  <p className="text-[11px] font-mono text-slate-400">
                    Manage accounts, wallets, sessions &amp; status
                  </p>
                </div>
                <span className="px-3 py-1 text-xs font-mono font-bold rounded-lg bg-cyan-500/10 border border-cyan-400/30 text-cyan-300 tabular-nums">
                  {totalUsersCount} users
                </span>
              </div>
            </div>
            <div className="w-full lg:w-auto min-w-[260px] max-w-sm">
              <SearchInput value={searchQuery} onChange={handleSearch} />
            </div>
          </div>
        </motion.div>

        {/* Compact KPI Summary Strip */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 font-mono">
          <div className="nw-glass rounded-2xl border border-white/10 p-4 flex items-center justify-between gap-3">
            <div>
              <p className="text-[10px] uppercase tracking-wider text-slate-400 font-bold">Total Users</p>
              <p className="text-xl font-black text-slate-100 tabular-nums mt-0.5">{totalUsersCount}</p>
            </div>
            <div className="w-16 opacity-80">
              <MiniSparkline color="#22d3ee" />
            </div>
          </div>
          <div className="nw-glass rounded-2xl border border-white/10 p-4 flex items-center justify-between gap-3">
            <div>
              <p className="text-[10px] uppercase tracking-wider text-slate-400 font-bold">Activated</p>
              <p className="text-xl font-black text-emerald-400 tabular-nums mt-0.5">{activeUsersCount}</p>
            </div>
            <div className="w-16 opacity-80">
              <MiniSparkline color="#34d399" />
            </div>
          </div>
          <div className="nw-glass rounded-2xl border border-white/10 p-4 flex items-center justify-between gap-3">
            <div>
              <p className="text-[10px] uppercase tracking-wider text-slate-400 font-bold">Blocked</p>
              <p className="text-xl font-black text-rose-400 tabular-nums mt-0.5">{blockedUsersCount}</p>
            </div>
            <div className="w-16 opacity-80">
              <MiniSparkline color="#fb7185" />
            </div>
          </div>
          <div className="nw-glass rounded-2xl border border-white/10 p-4 flex items-center justify-between gap-3">
            <div>
              <p className="text-[10px] uppercase tracking-wider text-slate-400 font-bold">Total Wallet</p>
              <p className="text-xl font-black text-amber-400 tabular-nums mt-0.5">
                ${totalBusinessSum.toLocaleString(undefined, { maximumFractionDigits: 2 })}
              </p>
            </div>
            <div className="w-16 opacity-80">
              <MiniSparkline color="#fbbf24" />
            </div>
          </div>
        </div>

        {/* Dynamic System Notifications */}
        {message && <div className="rounded-2xl overflow-hidden"><SuccessAlert message={message} /></div>}
        {error && <div className="rounded-2xl overflow-hidden"><ErrorAlert error={error} /></div>}

        {/* Main View Area Container */}
        <div className={`nw-glow-border nw-glass overflow-x-auto rounded-3xl border border-white/10 p-1.5 ${loading ? "h-[400px] flex items-center justify-center" : "h-full"}`}>
          {loading ? (
            <div className="flex flex-col justify-center items-center py-16 gap-3">
              <div className="w-12 h-12 border-4 border-white/10 border-t-cyan-400 rounded-full animate-spin"></div>
              <span className="text-slate-400 text-xs font-mono uppercase tracking-widest font-bold">Synchronizing Users Ledger...</span>
            </div>
          ) : (
            <UserTable
              users={paginatedUsers}
              currentPage={currentPage}
              itemsPerPage={20}
              onHandleCash={handleCash}
              onHandleSession={handleSession}
              onHandleDelete={handleDelete}
              onHandleDisplayBusiness={handleDisplayBusiness}
            />
          )}
        </div>

        {/* Secondary Layer Modules */}
        {cashHandle && (
          <AdminCashHandle
            HandleCashmodel={handleCashModelClose}
            cashHandle={cashHandle}
            userId={userCashData.userId}
            name={userCashData.name}
            balance={userCashData.balance}
            profitWallet={userCashData.profitWallet}
            roi={userCashData.roi}
          />
        )}

        {/* Display business (add fund) modal */}
        {displayBusinessUser && (
          <AdminDisplayBusiness
            onClose={handleDisplayBusinessClose}
            userId={displayBusinessUser.id}
            name={displayBusinessUser.name}
          />
        )}

        {/* Bottom Pagination Component */}
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={handlePagination}
        />
      </div>
    </div>
  );
};

export default Users;