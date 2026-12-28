import { useDispatch, useSelector } from "react-redux";
import { useEffect, useState } from "react";
import Loader from "../../../../components/common/Loader";
import SuccessAlert from "../../../../components/common/SuccessAlert";
import ErrorAlert from "../../../../components/common/ErrorAlert";
import Confirmation from "../../../../components/modals/Confirmation";
import {
  deleteTopup,
  getAllTopupByid,
  clearErrors,
  clearMessage,
} from "../../../../redux/topupSlice";
import { getAllPlans } from "../../../../redux/planSlice";
import { selectUser } from "../../../../redux/authSlice";
import UserTopupModel from "../../modals/UserTopupModel";
import {
  Search,
  Plus,
  Clock,
  CheckCircle,
  XCircle,
  TrendingUp,
  Sparkles,
  Wallet,
} from "lucide-react";

export default function UserTopup() {
  const dispatch = useDispatch();
  const { singletopup, loading, error, message } = useSelector(
    (state) => state.alltopup
  );

  // user id: selectUser (jo modal me use hota tha) ya state.auth.auth, jo mile
  const authUser = useSelector(selectUser);
  const authState = useSelector((state) => state.auth);
  const userId = authUser?.id ?? authState?.auth?.id ?? authState?.user?.id;

  const [deleteID, setDeleteID] = useState();
  const [modalOpen, setModalOpen] = useState(false);
  const [openModel, setOpenModel] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");

  // History fetch.
  // Backend non-admin user ke liye param ignore karke request.user.id use karta hai,
  // isliye userId abhi load na ho tab bhi fetch chal jata hai.
  useEffect(() => {
    dispatch(getAllPlans());
    dispatch(getAllTopupByid(userId ?? 0));
  }, [dispatch, userId]);

  // Error 3 sec baad clear (page reload nahi)
  useEffect(() => {
    if (error) {
      const t = setTimeout(() => dispatch(clearErrors()), 3000);
      return () => clearTimeout(t);
    }
  }, [dispatch, error]);

  // Success message aane par history dobara laao (naya retopup turant dikhe), 3 sec baad clear
  useEffect(() => {
    if (message) {
      dispatch(getAllTopupByid(userId ?? 0));
      const t = setTimeout(() => dispatch(clearMessage()), 3000);
      return () => clearTimeout(t);
    }
  }, [dispatch, message, userId]);

  const handleDelete = (id) => {
    setDeleteID(id);
    setModalOpen(true);
  };

  const isClose = () => setModalOpen(false);
  function modelClose() {
    setOpenModel(false);
  }

  const topups = Array.isArray(singletopup) ? singletopup : [];

  // DB me item "Base" / "Retopup" save hota hai; screen par "Base" ki jagah "Topup" dikhao
  const getItemLabel = (itemName) => {
    if (!itemName) return "Topup";
    return itemName.toLowerCase() === "base" ? "Topup" : itemName;
  };

  // FIX: userto_email undefined ho to pehle poori list filter ho jaati thi (history khaali)
  const term = searchTerm.trim().toLowerCase();
  const filteredTopups = topups.filter((item) => {
    if (!term) return true;
    const haystack = [item?.userto_email, getItemLabel(item?.item), item?.status, item?.amount]
      .filter((v) => v !== undefined && v !== null)
      .join(" ")
      .toLowerCase();
    return haystack.includes(term);
  });

  const getStatusBadge = (status) => {
    switch (status?.toLowerCase()) {
      case "complete":
        return {
          color: "bg-[#22d3ee]/15 text-[#22d3ee] border-[#22d3ee]/35",
          icon: <CheckCircle className="w-3.5 h-3.5 text-[#22d3ee]" />,
        };
      case "pending":
        return {
          color:
            "bg-amber-500/15 text-amber-400 border-amber-500/30 animate-pulse",
          icon: <Clock className="w-3.5 h-3.5 text-amber-400" />,
        };
      case "rejected":
        return {
          color: "bg-rose-500/15 text-rose-400 border-rose-500/30",
          icon: <XCircle className="w-3.5 h-3.5 text-rose-400" />,
        };
      default:
        return {
          color: "bg-white/5 text-slate-400 border-white/10",
          icon: null,
        };
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return { date: "—", time: "" };
    const date = new Date(dateString);
    if (isNaN(date.getTime())) return { date: "—", time: "" };
    return {
      date: date.toLocaleDateString("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric",
      }),
      time: date.toLocaleTimeString("en-IN", {
        hour: "2-digit",
        minute: "2-digit",
      }),
    };
  };

  const totalAmount = topups.reduce(
    (sum, item) => sum + (Number(item?.amount) || 0),
    0
  );

  const stats = [
    {
      label: "Total Requests",
      value: topups.length,
      icon: TrendingUp,
      accent: "var(--nw-accent-primary)",
    },
    {
      label: "Completed",
      value: topups.filter((t) => t?.status?.toLowerCase() === "complete")
        .length,
      icon: CheckCircle,
      accent: "var(--nw-accent-primary)",
    },
    {
      label: "Pending",
      value: topups.filter((t) => t?.status?.toLowerCase() === "pending")
        .length,
      icon: Clock,
      accent: "var(--nw-accent-tertiary)",
    },
    {
      label: "Total Value",
      value: `$${totalAmount.toLocaleString("en-US", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      })}`,
      icon: Wallet,
      accent: "var(--nw-accent-secondary)",
    },
  ];

  return (
    <div className="min-h-screen bg-transparent font-sans relative overflow-x-clip pb-16">
      <style>{`
        @keyframes topupFadeUp {
          from { opacity: 0; transform: translateY(12px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .topup-animate-in {
          animation: topupFadeUp 0.45s ease-out both;
        }
      `}</style>
      {message && <SuccessAlert message={message} />}
      {error && <ErrorAlert error={error} />}
      <Loader isLoading={loading} />

      <div className="max-w-[1600px] mx-auto px-4 md:px-6 py-6 relative z-10">
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
          {/* ── LEFT COLUMN: COMMAND CARD + 2x2 STAT TILES ── */}
          <div className="xl:col-span-4 xl:sticky xl:top-6 space-y-5">
            <div className="nw-glow-border rounded-3xl p-6 nw-glass relative overflow-hidden topup-animate-in">
              <div
                className="absolute top-0 left-0 right-0 h-1"
                style={{
                  background:
                    "linear-gradient(90deg, var(--nw-accent-primary), var(--nw-accent-secondary))",
                }}
              />
              <div className="space-y-3">
                <div
                  className="inline-flex items-center gap-2 px-3 py-1 rounded-full border text-[10px] font-mono font-bold uppercase tracking-widest"
                  style={{
                    backgroundColor: "rgba(var(--nw-accent-primary-rgb), 0.1)",
                    borderColor: "rgba(var(--nw-accent-primary-rgb), 0.3)",
                    color: "var(--nw-accent-primary)",
                  }}
                >
                  <Sparkles className="w-3 h-3" />
                  Account Top-Up
                </div>

                <h1
                  className="text-2xl sm:text-3xl font-extrabold tracking-tight"
                  style={{
                    fontFamily: "var(--font-display)",
                    color: "var(--nw-text-primary)",
                  }}
                >
                  Top-Up & <span className="nw-text-gradient">Re-Top-Up</span>
                </h1>
                <p
                  className="text-xs sm:text-sm leading-relaxed"
                  style={{ color: "var(--nw-text-secondary)" }}
                >
                  Add funds to your account, upgrade your plan, and track your
                  top-up status in real time.
                </p>
              </div>

              <button
                type="button"
                onClick={() => setOpenModel(true)}
                className="mt-5 w-full py-3.5 px-6 rounded-2xl font-mono font-bold text-xs sm:text-sm uppercase tracking-wider flex items-center justify-center gap-2.5 transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
                style={{
                  background:
                    "linear-gradient(100deg, var(--nw-accent-primary), var(--nw-accent-secondary))",
                  color: "var(--nw-bg-primary)",
                  boxShadow: "var(--nw-shadow-mint)",
                }}
              >
                <Plus className="w-4 h-4" />
                <span>New Top-Up</span>
              </button>
            </div>

            {/* 2x2 Compact Stat Tiles */}
            <div className="grid grid-cols-2 gap-3.5">
              {stats.map((s, idx) => {
                const Icon = s.icon;
                return (
                  <div
                    key={s.label}
                    className="nw-glass-card rounded-2xl p-4 border border-white/10 border-t-2 transition-all duration-300 hover:-translate-y-1 hover:border-white/25 topup-animate-in"
                    style={{
                      borderTopColor: s.accent,
                      animationDelay: `${(idx + 1) * 60}ms`,
                    }}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span
                        className="text-[10px] font-mono uppercase tracking-wider truncate"
                        style={{ color: "var(--nw-text-muted)" }}
                      >
                        {s.label}
                      </span>
                      <Icon
                        className="w-4 h-4 shrink-0"
                        style={{ color: s.accent }}
                      />
                    </div>
                    <p
                      className="text-lg sm:text-xl font-black font-mono truncate"
                      style={{ color: "var(--nw-text-primary)" }}
                    >
                      {s.value}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* ── RIGHT COLUMN: TOP-UP LEDGER TABLE ── */}
          <div className="xl:col-span-8 nw-glass-card rounded-3xl overflow-hidden topup-animate-in" style={{ animationDelay: "180ms" }}>
            <div className="p-5 sm:px-7 border-b border-white/10 flex flex-col sm:flex-row justify-between items-center gap-4">
              <div>
                <h2
                  className="text-base sm:text-lg font-bold"
                  style={{ color: "var(--nw-text-primary)" }}
                >
                  Top-Up History
                </h2>
                <p
                  className="text-[11px] font-mono"
                  style={{ color: "var(--nw-text-muted)" }}
                >
                  {filteredTopups.length}{" "}
                  {filteredTopups.length === 1 ? "record" : "records"} • Amounts
                  in USD ($)
                </p>
              </div>

              <div className="relative w-full sm:w-72">
                <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  placeholder="Search by email, type, or status..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full rounded-xl py-2.5 pl-10 pr-4 text-sm bg-white/[0.03] border border-white/10 focus:border-white/25 outline-none transition-colors duration-200"
                />
              </div>
            </div>

            <div className="overflow-x-auto custom-scroll">
              <table className="w-full text-left border-collapse min-w-[540px]">
                <thead>
                  <tr className="border-b border-white/10">
                    {["User", "Amount", "Status", "Timestamp"].map((h) => (
                      <th
                        key={h}
                        className="px-6 py-4 text-[11px] font-mono font-bold uppercase tracking-widest"
                        style={{ color: "var(--nw-text-muted)" }}
                      >
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {filteredTopups.length > 0 ? (
                    filteredTopups.map((item, idx) => {
                      const badge = getStatusBadge(item?.status);
                      // column ka naam alag ho sakta hai (createdAT / createdAt / created_at)
                      const { date, time } = formatDate(
                        item?.createdAT ?? item?.createdAt ?? item?.created_at
                      );
                      return (
                        <tr
                          key={item?.id || idx}
                          className="hover:bg-white/[0.03] transition-colors"
                        >
                          <td className="px-6 py-4">
                            <div className="flex items-center gap-3">
                              <div
                                className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold border shrink-0"
                                style={{
                                  backgroundColor: "rgba(var(--nw-accent-primary-rgb), 0.12)",
                                  borderColor: "rgba(var(--nw-accent-primary-rgb), 0.25)",
                                  color: "var(--nw-accent-primary)",
                                }}
                              >
                                {(item?.userto_email || getItemLabel(item?.item))
                                  ?.charAt(0)
                                  ?.toUpperCase()}
                              </div>
                              <span
                                className="text-sm font-semibold truncate max-w-[220px]"
                                style={{ color: "var(--nw-text-primary)" }}
                              >
                                {item?.userto_email || getItemLabel(item?.item)}
                              </span>
                            </div>
                          </td>
                          <td className="px-6 py-4">
                            <span
                              className="font-mono font-black text-base"
                              style={{ color: "var(--nw-accent-primary)" }}
                            >
                              ${Number(item?.amount || 0).toFixed(2)}
                            </span>
                          </td>
                          <td className="px-6 py-4">
                            <span
                              className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-mono font-bold uppercase border ${badge.color}`}
                            >
                              {badge.icon}
                              {item?.status || "Unknown"}
                            </span>
                          </td>
                          <td className="px-6 py-4 text-xs font-mono">
                            <div style={{ color: "var(--nw-text-primary)" }}>
                              {date}
                            </div>
                            <div style={{ color: "var(--nw-text-muted)" }}>
                              {time}
                            </div>
                          </td>
                        </tr>
                      );
                    })
                  ) : (
                    <tr>
                      <td colSpan={4} className="py-14 text-center">
                        <p
                          className="text-xs font-mono font-bold uppercase tracking-widest mb-1"
                          style={{ color: "var(--nw-text-secondary)" }}
                        >
                          No Top-Ups Yet
                        </p>
                        <p
                          className="text-xs"
                          style={{ color: "var(--nw-text-muted)" }}
                        >
                          Your top-up requests and transaction history will show up here.
                        </p>
                      </td>
                    </tr>
                )}
              </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>

      {modalOpen && (
        <Confirmation
          isClose={isClose}
          deletefunction={deleteTopup}
          id={deleteID}
        />
      )}
      {openModel && (
        <UserTopupModel openModel={openModel} modelClose={modelClose} />
      )}
    </div>
  );
}