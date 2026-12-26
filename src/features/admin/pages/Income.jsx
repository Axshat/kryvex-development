import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Search, DollarSign, Sparkles } from "lucide-react";
import SuccessAlert from "../../../components/common/SuccessAlert";
import ErrorAlert from "../../../components/common/ErrorAlert";
import Confirmation from "../../../components/modals/Confirmation";
import Loader from "../../../components/common/Loader";
import { TbBinaryTree } from "react-icons/tb";
import {
  getAllUsers,
  clearErrors,
  deleteUsers,
  clearMessage,
} from "../../../redux/userSlice";
import { useDispatch, useSelector } from "react-redux";

export default function Income() {
  const dispatch = useDispatch();
  const { users, loading, error, message } = useSelector((state) => state.users);
  const [allUser, setAllUser] = useState(users);
  const [searchQuery, setSearchQuery] = useState("");
  const [modalopen, setModalopen] = useState(false);
  const [deleteID] = useState();
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage] = useState(10);

  useEffect(() => {
    dispatch(getAllUsers());
    setAllUser(users);
    if (error) {
      const errorInterval = setInterval(() => dispatch(clearErrors()), 3000);
      return () => clearInterval(errorInterval);
    }
    if (message) {
      const messageInterval = setInterval(() => dispatch(clearMessage()), 3000);
      return () => clearInterval(messageInterval);
    }
  }, [dispatch, error, message]);

  const handleSearch = (e) => {
    const searchTerm = e.target.value.toLowerCase();
    setAllUser(users?.filter((p) => p.username?.toLowerCase().includes(searchTerm)));
    setSearchQuery(e.target.value);
    setCurrentPage(1);
  };

  const totalPages = Math.ceil((searchQuery ? allUser : users)?.length / itemsPerPage);
  const currentUsers = (searchQuery ? allUser : users)?.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const handlePagination = (direction) => {
    if (direction === "next" && currentPage < totalPages) {
      setCurrentPage(currentPage + 1);
    } else if (direction === "prev" && currentPage > 1) {
      setCurrentPage(currentPage - 1);
    }
  };

  function isClose() {
    setModalopen(false);
  }

  return (
    <div className="p-4 sm:p-6 min-h-screen bg-transparent font-sans pb-16">
      <div className="max-w-[1600px] mx-auto space-y-6">
        {/* ── 1. BENTO HERO HEADER ── */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="nw-glass rounded-2xl px-5 py-4 border border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4 relative overflow-hidden"
        >
          <div
            className="absolute left-0 top-0 bottom-0 w-1"
            style={{ background: "linear-gradient(180deg, var(--nw-accent-primary), var(--nw-accent-secondary))" }}
          />
          <div className="flex items-center gap-3.5 pl-2">
            <div
              className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0"
              style={{
                background: "linear-gradient(135deg, var(--nw-accent-primary), var(--nw-accent-secondary))",
                color: "var(--nw-bg-primary)",
              }}
            >
              <DollarSign className="w-5 h-5" />
            </div>
            <div>
              <span className="inline-flex items-center gap-1.5 text-[10px] font-mono font-bold uppercase tracking-widest text-amber-300">
                <Sparkles size={11} /> Real-Time Ledger Distribution
              </span>
              <h1 className="text-xl sm:text-2xl font-extrabold uppercase tracking-tight text-slate-100">
                Income <span className="nw-text-gradient">Statements</span>
              </h1>
            </div>
          </div>

          <div className="w-full sm:w-80 relative font-mono text-xs">
            <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              id="search"
              name="search"
              value={searchQuery}
              onChange={handleSearch}
              type="text"
              placeholder="Search statements here..."
              className="block w-full pl-10 pr-4 py-2.5 border border-white/10 bg-[#070b16] text-slate-100 rounded-xl placeholder:text-slate-500 outline-none focus:border-cyan-400 font-bold"
            />
          </div>
        </motion.div>

        {message && <SuccessAlert message={message} />}
        {error && <ErrorAlert error={error} />}

        {/* ── 2. FLOATING INCOME LEDGER CARDS ── */}
        <div className="font-mono text-xs">
          {loading ? (
            <div className="nw-glass-card rounded-3xl border border-white/10 h-[360px] flex items-center justify-center">
              <Loader isLoading={true} />
            </div>
          ) : (
            <div className="space-y-3">
              {currentUsers?.map((item, index) => (
                <div
                  key={index}
                  className="nw-glass-card rounded-2xl border border-white/10 hover:border-cyan-400/35 p-4 sm:p-5 transition-all flex flex-col xl:flex-row xl:items-center justify-between gap-4"
                >
                  {/* Left: User Email & Active Plan */}
                  <div className="flex items-center justify-between xl:justify-start gap-3 xl:w-4/12 min-w-0">
                    <div className="min-w-0">
                      <p className="text-[10px] uppercase tracking-wider text-slate-400 font-bold mb-0.5">Name / E-mail</p>
                      <p className="text-sm font-bold text-slate-100 truncate" title={item?.email}>{item?.email}</p>
                    </div>
                    <span className="px-3 py-1 rounded-lg bg-amber-500/10 border border-amber-400/30 text-amber-300 font-black shrink-0">
                      {item?.active_plan || "None"}
                    </span>
                  </div>

                  {/* Middle: 4 Metric Pills */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 xl:w-7/12">
                    <div className="p-2.5 rounded-xl bg-[#070b16]/80 border border-white/[0.07]">
                      <p className="text-[9px] uppercase tracking-wider text-slate-400 font-bold">Salary</p>
                      <p className="text-sm font-black text-slate-100 mt-0.5">${parseFloat(item?.total_salary || 0).toLocaleString()}</p>
                    </div>
                    <div className="p-2.5 rounded-xl bg-[#070b16]/80 border border-white/[0.07]">
                      <p className="text-[9px] uppercase tracking-wider text-slate-400 font-bold">ROI (Day / Total)</p>
                      <p className="text-xs font-bold mt-0.5">
                        <span className="text-cyan-300">${item?.roi_income_day || 0}</span>
                        <span className="text-slate-500 mx-1">/</span>
                        <span className="text-slate-200">${item?.roi_income || 0}</span>
                      </p>
                    </div>
                    <div className="p-2.5 rounded-xl bg-[#070b16]/80 border border-white/[0.07]">
                      <p className="text-[9px] uppercase tracking-wider text-slate-400 font-bold">Level (Day / Total)</p>
                      <p className="text-xs font-bold mt-0.5">
                        <span className="text-indigo-300">${item?.level_month_day || 0}</span>
                        <span className="text-slate-500 mx-1">/</span>
                        <span className="text-slate-200">${item?.level_month || 0}</span>
                      </p>
                    </div>
                    <div className="p-2.5 rounded-xl bg-[#070b16]/80 border border-white/[0.07]">
                      <p className="text-[9px] uppercase tracking-wider text-slate-400 font-bold">Reward</p>
                      <p className="text-sm font-black nw-text-gradient mt-0.5">${parseFloat(item?.reward || 0).toLocaleString()}</p>
                    </div>
                  </div>

                  {/* Right: Network Tree */}
                  <div className="flex justify-end xl:w-1/12">
                    <Link to={`/admin/refferal/${item?.refferal_code}`} className="inline-flex items-center gap-2 px-3.5 py-2.5 rounded-xl bg-cyan-500/10 border border-cyan-400/25 text-cyan-300 hover:bg-cyan-500/20 transition-all font-bold">
                      <TbBinaryTree className="w-4 h-4" title="View genealogy details" />
                      <span className="xl:hidden text-[11px] uppercase">Tree</span>
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* ── 3. PAGINATION ── */}
        <div className="nw-glass-card flex items-center justify-between p-4 border border-white/10 rounded-2xl gap-2 font-mono text-xs">
          <button
            onClick={() => handlePagination("prev")}
            disabled={currentPage === 1}
            className="px-4 py-2 font-bold text-slate-300 bg-white/[0.04] border border-white/10 rounded-xl hover:border-cyan-400/50 disabled:opacity-40 cursor-pointer"
          >
            Previous
          </button>
          <div className="font-bold text-slate-400 uppercase tracking-wider">
            Page <span className="text-slate-100 font-black">{currentPage}</span> of{" "}
            <span className="text-slate-100 font-black">{totalPages || 1}</span>
          </div>
          <button
            onClick={() => handlePagination("next")}
            disabled={currentPage === totalPages || totalPages === 0}
            className="px-4 py-2 font-bold text-slate-300 bg-white/[0.04] border border-white/10 rounded-xl hover:border-cyan-400/50 disabled:opacity-40 cursor-pointer"
          >
            Next
          </button>
        </div>

        {modalopen && (
          <Confirmation isClose={isClose} deletefunction={deleteUsers} id={deleteID} />
        )}
      </div>
    </div>
  );
}
