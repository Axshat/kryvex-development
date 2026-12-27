import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  getAllWithdrawalByid,
  clearErrors,
  clearMessage,
} from "../../../../redux/withdrawalSlice";
import { getMyProfile } from "../../../../redux/userSlice";
import {
  Banknote,
  Search,
  ArrowUpRight,
  History,
  ShieldCheck,
  TrendingUp,
  AlertCircle,
  ClockIcon,
  Sparkles,
  Wallet,
} from "lucide-react";
import Loader from "../../../../components/common/Loader";
import SuccessAlert from "../../../../components/common/SuccessAlert";
import ErrorAlert from "../../../../components/common/ErrorAlert";
import WithdrawalModel from "../../modals/WithdrawalModel";
import ROIWithdrawalConfirmation from "../../modals/ROIWithdrawalConfirmation";
import PrincipleWithdrawal from "../../modals/PrincipleWithdrawal";
import BebModal from "../../modals/BebModal";
import { selectUser } from "../../../../redux/authSlice";

const getStatusBadge = (status) => {
  const s = status?.toLowerCase();
  if (s === "pending")
    return (
      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-mono font-bold uppercase tracking-wider text-amber-400 bg-amber-500/15 border border-amber-500/30">
        <ClockIcon className="w-3 h-3" /> Pending
      </span>
    );
  if (s === "approved" || s === "complete")
    return (
      <span
        className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-mono font-bold uppercase tracking-wider border"
        style={{
          color: "var(--nw-accent-primary)",
          backgroundColor: "rgba(var(--nw-accent-primary-rgb), 0.14)",
          borderColor: "rgba(var(--nw-accent-primary-rgb), 0.35)",
        }}
      >
        <ShieldCheck className="w-3 h-3" /> Approved
      </span>
    );
  return (
    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-mono font-bold uppercase tracking-wider text-rose-400 bg-rose-500/15 border border-rose-500/30">
      <AlertCircle className="w-3 h-3" /> {status}
    </span>
  );
};

export default function Withdrawals() {
  const dispatch = useDispatch();

  const { singleWithdrawal, loading, error, message } = useSelector(
    (state) => state.allwithdrawal
  );
  const { myprofile } = useSelector((state) => state.users);
  const auth = useSelector(selectUser);

  const [searchTerm, setSearchTerm] = useState("");
  const [selectedType, setSelectedType] = useState("income");
  const [bebModal, setBebModal] = useState(false);
  const [openModel, setOpenModel] = useState(false);
  const [withdrawalROIModel, setWithdrawalROIModel] = useState(false);
  const [withdrawalPrincipleModel, setWithdrawalPrincipleModel] = useState(false);

  useEffect(() => {
    dispatch(getMyProfile());
    dispatch(getAllWithdrawalByid());
  }, [dispatch]);

  useEffect(() => {
    if (error || message) {
      const t = setTimeout(() => {
        if (error) dispatch(clearErrors());
        if (message) dispatch(clearMessage());
      }, 3000);
      return () => clearTimeout(t);
    }
  }, [dispatch, error, message]);

  const closeAllModals = () => {
    setOpenModel(false);
    setWithdrawalROIModel(false);
    setWithdrawalPrincipleModel(false);
  };

  const openWithdrawalModal = (type) => {
    if (myprofile?.bep20_address) {
      if (type === "income") setOpenModel(true);
      else if (type === "roi") setWithdrawalROIModel(true);
      else if (type === "principle") setWithdrawalPrincipleModel(true);
    } else {
      setBebModal(true);
    }
  };

  const filteredWithdrawals = singleWithdrawal?.filter(
    (item) =>
      item?.status?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item?.type?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const totalSettled =
    singleWithdrawal?.reduce(
      (sum, item) =>
        sum + (Number(item?.amount) || 0) + (Number(item?.deduction) || 0),
      0
    ) || 0;
  const approvedCount =
    singleWithdrawal?.filter((w) =>
      ["approved", "complete"].includes(w?.status?.toLowerCase())
    ).length || 0;
  const pendingCount =
    singleWithdrawal?.filter((w) => w?.status?.toLowerCase() === "pending")
      .length || 0;

  return (
    <div className="min-h-screen bg-transparent font-sans relative overflow-x-hidden pb-16">
      {message && <SuccessAlert message={message} />}
      {error && <ErrorAlert error={error} />}
      <Loader isLoading={loading} />

      <div className="max-w-[1600px] mx-auto px-4 md:px-6 py-6 space-y-6 relative z-10">
        {/* ── TOP BENTO SPLIT: WITHDRAWAL COMMAND + SUMMARY ── */}
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-stretch">
          {/* Left: Command Header & Radio Wallet Selector */}
          <div className="xl:col-span-7 nw-glow-border rounded-3xl p-6 sm:p-7 nw-glass flex flex-col justify-between gap-6 relative overflow-hidden">
            {/* Moon & Lunar Orbit Illustration */}
            <svg
              viewBox="0 0 260 220"
              fill="none"
              aria-hidden="true"
              className="pointer-events-none absolute -right-4 -top-4 w-56 h-48 opacity-30 select-none"
            >
              <defs>
                <radialGradient id="lunarMoonGrad" cx="35%" cy="35%" r="65%">
                  <stop offset="0%" stopColor="#e0f2fe" stopOpacity="0.95" />
                  <stop offset="55%" stopColor="#38bdf8" stopOpacity="0.55" />
                  <stop offset="100%" stopColor="#818cf8" stopOpacity="0.15" />
                </radialGradient>
              </defs>
              {/* Orbital rings */}
              <ellipse
                cx="175"
                cy="95"
                rx="78"
                ry="32"
                transform="rotate(-18 175 95)"
                stroke="#38bdf8"
                strokeOpacity="0.35"
                strokeWidth="1"
                strokeDasharray="4 5"
              />
              <circle
                cx="175"
                cy="95"
                r="58"
                stroke="#818cf8"
                strokeOpacity="0.2"
                strokeWidth="1"
              />
              {/* Moon body */}
              <circle cx="175" cy="95" r="40" fill="url(#lunarMoonGrad)" />
              {/* Subtle lunar craters */}
              <circle cx="160" cy="82" r="6" fill="#0f172a" fillOpacity="0.2" />
              <circle cx="188" cy="108" r="8" fill="#0f172a" fillOpacity="0.16" />
              <circle cx="184" cy="78" r="3.5" fill="#0f172a" fillOpacity="0.18" />
              {/* Twinkling stars */}
              <circle cx="95" cy="48" r="1.8" fill="#22d3ee" fillOpacity="0.8" />
              <circle cx="118" cy="130" r="1.5" fill="#818cf8" fillOpacity="0.7" />
              <circle cx="225" cy="42" r="2" fill="#f59e0b" fillOpacity="0.75" />
              <circle cx="238" cy="145" r="1.5" fill="#22d3ee" fillOpacity="0.6" />
            </svg>

            <div className="flex flex-wrap items-center justify-between gap-4 relative z-10">
              <div>
                <div
                  className="inline-flex items-center gap-2 px-3 py-1 rounded-full border text-[10px] font-mono font-bold uppercase tracking-widest mb-2"
                  style={{
                    backgroundColor: "rgba(var(--nw-accent-primary-rgb), 0.1)",
                    borderColor: "rgba(var(--nw-accent-primary-rgb), 0.3)",
                    color: "var(--nw-accent-primary)",
                  }}
                >
                  <Sparkles className="w-3 h-3" />
                  INSTANT BLOCKCHAIN SETTLEMENT
                </div>
                <h1
                  className="text-2xl sm:text-3xl font-extrabold tracking-tight"
                  style={{
                    fontFamily: "var(--font-display)",
                    color: "var(--nw-text-primary)",
                  }}
                >
                  Withdraw <span className="nw-text-gradient">Crypto Assets</span>
                </h1>
              </div>

              <span
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border text-xs font-mono font-bold backdrop-blur-md"
                style={{
                  backgroundColor: "rgba(5,7,14,0.6)",
                  borderColor: "var(--nw-border-strong)",
                  color: "var(--nw-accent-primary)",
                }}
              >
                <ShieldCheck className="w-4 h-4" />
                256-Bit Encrypted
              </span>
            </div>

            {/* Radio Button Withdrawal Type Selector */}
            <div className="space-y-4 relative z-10">
              <p className="text-[11px] font-mono font-bold uppercase tracking-widest text-slate-400">
                Select Withdrawal Source
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Radio Option 1: Income Wallet */}
                <label
                  className={`group rounded-2xl p-5 border transition-all duration-300 cursor-pointer flex flex-col justify-between gap-4 ${
                    selectedType === "income"
                      ? "bg-cyan-500/10 border-cyan-400/60 shadow-[0_0_24px_rgba(34,211,238,0.12)]"
                      : "bg-[#05070e]/65 border-white/10 hover:border-white/25"
                  }`}
                >
                  <input
                    type="radio"
                    name="withdrawalType"
                    value="income"
                    checked={selectedType === "income"}
                    onChange={() => setSelectedType("income")}
                    className="sr-only"
                  />
                  <div className="flex items-center justify-between">
                    <div
                      className="w-11 h-11 rounded-xl flex items-center justify-center border"
                      style={{
                        backgroundColor: "rgba(var(--nw-accent-primary-rgb), 0.12)",
                        borderColor: "rgba(var(--nw-accent-primary-rgb), 0.35)",
                        color: "var(--nw-accent-primary)",
                      }}
                    >
                      <Banknote className="w-5 h-5" />
                    </div>

                    <div className="flex items-center gap-2">
                      <span
                        className="text-[10px] font-mono font-bold px-2.5 py-0.5 rounded-full border"
                        style={{
                          borderColor: "rgba(var(--nw-accent-primary-rgb), 0.3)",
                          color: "var(--nw-accent-primary)",
                        }}
                      >
                        PRIMARY
                      </span>
                      <span
                        className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-colors ${
                          selectedType === "income"
                            ? "border-cyan-400 bg-cyan-400/20"
                            : "border-slate-600"
                        }`}
                      >
                        {selectedType === "income" && (
                          <span className="w-2.5 h-2.5 rounded-full bg-cyan-400" />
                        )}
                      </span>
                    </div>
                  </div>

                  <div>
                    <h3
                      className="text-base font-bold"
                      style={{ color: "var(--nw-text-primary)" }}
                    >
                      Income Wallet
                    </h3>
                    <p
                      className="text-xs mt-1"
                      style={{ color: "var(--nw-text-secondary)" }}
                    >
                      Withdraw referral commission &amp; direct team earnings.
                    </p>
                  </div>
                </label>

                {/* Radio Option 2: ROI Income Wallet */}
                <label
                  className={`group rounded-2xl p-5 border transition-all duration-300 cursor-pointer flex flex-col justify-between gap-4 ${
                    selectedType === "roi"
                      ? "bg-amber-500/10 border-amber-400/60 shadow-[0_0_24px_rgba(245,158,11,0.12)]"
                      : "bg-[#05070e]/65 border-white/10 hover:border-white/25"
                  }`}
                >
                  <input
                    type="radio"
                    name="withdrawalType"
                    value="roi"
                    checked={selectedType === "roi"}
                    onChange={() => setSelectedType("roi")}
                    className="sr-only"
                  />
                  <div className="flex items-center justify-between">
                    <div
                      className="w-11 h-11 rounded-xl flex items-center justify-center border"
                      style={{
                        backgroundColor:
                          "rgba(var(--nw-accent-tertiary-rgb), 0.12)",
                        borderColor: "rgba(var(--nw-accent-tertiary-rgb), 0.35)",
                        color: "var(--nw-accent-tertiary)",
                      }}
                    >
                      <TrendingUp className="w-5 h-5" />
                    </div>

                    <div className="flex items-center gap-2">
                      <span
                        className="text-[10px] font-mono font-bold px-2.5 py-0.5 rounded-full border"
                        style={{
                          borderColor: "rgba(var(--nw-accent-tertiary-rgb), 0.3)",
                          color: "var(--nw-accent-tertiary)",
                        }}
                      >
                        YIELD
                      </span>
                      <span
                        className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-colors ${
                          selectedType === "roi"
                            ? "border-amber-400 bg-amber-400/20"
                            : "border-slate-600"
                        }`}
                      >
                        {selectedType === "roi" && (
                          <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                        )}
                      </span>
                    </div>
                  </div>

                  <div>
                    <h3
                      className="text-base font-bold"
                      style={{ color: "var(--nw-text-primary)" }}
                    >
                      ROI Income Wallet
                    </h3>
                    <p
                      className="text-xs mt-1"
                      style={{ color: "var(--nw-text-secondary)" }}
                    >
                      Withdraw daily trading returns &amp; investment yield.
                    </p>
                  </div>
                </label>
              </div>

              {/* Proceed Button */}
              <button
                type="button"
                onClick={() => openWithdrawalModal(selectedType)}
                className="w-full py-3.5 rounded-2xl text-xs font-mono font-black uppercase tracking-widest flex items-center justify-center gap-2 transition-all hover:opacity-95 hover:-translate-y-0.5 active:scale-[0.99] cursor-pointer shadow-lg"
                style={{
                  background:
                    selectedType === "roi"
                      ? "linear-gradient(100deg, var(--nw-accent-tertiary), var(--nw-accent-secondary))"
                      : "linear-gradient(100deg, var(--nw-accent-primary), var(--nw-accent-secondary))",
                  color: "var(--nw-bg-primary)",
                }}
              >
                <span>
                  {selectedType === "roi" ? "Withdraw ROI" : "Withdraw Income"}
                </span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Right: Payout Metrics Summary */}
          <div className="xl:col-span-5 nw-glow-border nw-glass-card rounded-3xl p-6 sm:p-7 flex flex-col justify-between gap-5 relative overflow-hidden">
            {/* Subtle Crescent Moon & Starlight Accent */}
            <svg
              viewBox="0 0 140 140"
              fill="none"
              aria-hidden="true"
              className="pointer-events-none absolute -right-4 -top-4 w-36 h-36 opacity-20 select-none"
            >
              <path
                d="M88 26C66 26 48 44 48 66C48 88 66 106 88 106C97 106 105 103 112 98C98 96 86 83 86 66C86 49 98 36 112 34C105 29 97 26 88 26Z"
                fill="url(#summaryMoonGrad)"
              />
              <circle cx="38" cy="40" r="1.5" fill="#22d3ee" />
              <circle cx="28" cy="88" r="1.2" fill="#818cf8" />
              <circle cx="116" cy="24" r="1.8" fill="#f59e0b" />
              <defs>
                <linearGradient id="summaryMoonGrad" x1="48" y1="26" x2="112" y2="106" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#22d3ee" />
                  <stop offset="1" stopColor="#818cf8" />
                </linearGradient>
              </defs>
            </svg>

            <div className="flex items-center justify-between relative z-10">
              <div>
                <p
                  className="text-[11px] font-mono uppercase tracking-widest"
                  style={{ color: "var(--nw-text-muted)" }}
                >
                  Settlement Summary
                </p>
                <h2
                  className="text-xl font-extrabold mt-0.5"
                  style={{
                    fontFamily: "var(--font-display)",
                    color: "var(--nw-text-primary)",
                  }}
                >
                  Payout Telemetry
                </h2>
              </div>
              <div className="w-10 h-10 rounded-2xl bg-cyan-500/10 border border-cyan-400/25 flex items-center justify-center">
                <Wallet
                  className="w-5 h-5"
                  style={{ color: "var(--nw-accent-primary)" }}
                />
              </div>
            </div>

            {/* Featured Volume Banner with Wave */}
            <div className="relative rounded-2xl p-5 bg-[#05070e]/70 border border-white/10 overflow-hidden z-10">
              <svg
                viewBox="0 0 240 60"
                fill="none"
                aria-hidden="true"
                className="pointer-events-none absolute bottom-0 right-0 w-44 h-14 opacity-25 select-none"
              >
                <path
                  d="M0 48 Q 40 18, 85 34 T 165 20 T 240 10 L 240 60 L 0 60 Z"
                  fill="#22d3ee"
                  fillOpacity="0.25"
                />
                <path
                  d="M0 48 Q 40 18, 85 34 T 165 20 T 240 10"
                  stroke="#22d3ee"
                  strokeWidth="1.5"
                />
              </svg>

              <div className="relative z-10 flex items-start justify-between gap-3">
                <div>
                  <p className="text-[10px] font-mono font-bold uppercase tracking-widest text-slate-400">
                    Total Settled Volume
                  </p>
                  <p className="text-3xl sm:text-4xl font-black font-mono nw-text-gradient mt-1.5 leading-none">
                    ${totalSettled.toLocaleString("en-US", {
                      minimumFractionDigits: 2,
                      maximumFractionDigits: 2,
                    })}
                  </p>
                </div>
                <span className="px-2.5 py-1 rounded-full text-[10px] font-mono font-bold uppercase tracking-wider bg-cyan-500/10 border border-cyan-400/25 text-cyan-300 shrink-0">
                  {approvedCount + pendingCount} Total
                </span>
              </div>
            </div>

            {/* Approved vs Pending Visual Ratio */}
            <div className="space-y-3 relative z-10">
              <div className="w-full h-2 rounded-full bg-white/10 overflow-hidden flex">
                {approvedCount + pendingCount > 0 && (
                  <>
                    <div
                      className="h-full bg-cyan-400 transition-all duration-500"
                      style={{
                        width: `${(approvedCount / (approvedCount + pendingCount)) * 100}%`,
                      }}
                    />
                    <div
                      className="h-full bg-amber-400 transition-all duration-500"
                      style={{
                        width: `${(pendingCount / (approvedCount + pendingCount)) * 100}%`,
                      }}
                    />
                  </>
                )}
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="p-3.5 rounded-2xl bg-[#05070e]/60 border border-white/10 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-cyan-400" />
                    <span className="text-[11px] font-mono uppercase text-slate-400 font-bold">
                      Approved
                    </span>
                  </div>
                  <span className="text-lg font-black font-mono text-cyan-300">
                    {approvedCount}
                  </span>
                </div>

                <div className="p-3.5 rounded-2xl bg-[#05070e]/60 border border-white/10 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-amber-400" />
                    <span className="text-[11px] font-mono uppercase text-slate-400 font-bold">
                      Pending
                    </span>
                  </div>
                  <span className="text-lg font-black font-mono text-amber-400">
                    {pendingCount}
                  </span>
                </div>
              </div>
            </div>

            {/* BEP-20 Payout Address Strip */}
            <div className="p-3.5 rounded-2xl bg-indigo-500/10 border border-indigo-400/25 flex items-center justify-between text-xs font-mono relative z-10">
              <div className="flex items-center gap-2 text-slate-300">
                <span
                  className={`w-2 h-2 rounded-full ${
                    myprofile?.bep20_address ? "bg-emerald-400" : "bg-rose-400"
                  }`}
                />
                <span>BEP-20 Payout</span>
              </div>
              <span
                className="font-bold"
                style={{ color: "var(--nw-accent-primary)" }}
              >
                {myprofile?.bep20_address
                  ? `${myprofile.bep20_address.slice(0, 6)}...${myprofile.bep20_address.slice(-4)}`
                  : "Not Linked"}
              </span>
            </div>
          </div>
        </div>

        {/* ── BOTTOM FULL-WIDTH WITHDRAWAL LEDGER ── */}
        <div className="nw-glass-card rounded-3xl overflow-hidden">
          <div className="p-5 sm:px-7 flex flex-col md:flex-row justify-between items-center gap-4 border-b border-white/10">
            <div className="flex items-center gap-3 w-full md:w-auto">
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center border"
                style={{
                  backgroundColor: "rgba(var(--nw-accent-primary-rgb), 0.1)",
                  borderColor: "rgba(var(--nw-accent-primary-rgb), 0.3)",
                  color: "var(--nw-accent-primary)",
                }}
              >
                <History className="w-5 h-5" />
              </div>
              <div>
                <h3
                  className="font-bold text-base sm:text-lg"
                  style={{ color: "var(--nw-text-primary)" }}
                >
                  Recent Withdrawal Logs
                </h3>
                <p
                  className="text-[11px] font-mono"
                  style={{ color: "var(--nw-text-muted)" }}
                >
                  {filteredWithdrawals?.length || 0} total records
                </p>
              </div>
            </div>

            <div className="relative w-full md:w-80">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                type="text"
                placeholder="Filter by status or type..."
                className="w-full rounded-xl py-2.5 pl-10 pr-4 text-sm font-medium border outline-none"
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[700px]">
              <thead>
                <tr className="border-b border-white/10">
                  {["Transaction ID", "Amount", "Timestamp", "Status"].map(
                    (h) => (
                      <th
                        key={h}
                        className="px-6 py-4 text-[11px] font-mono font-bold uppercase tracking-widest"
                      >
                        {h}
                      </th>
                    )
                  )}
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {filteredWithdrawals?.length > 0 ? (
                  filteredWithdrawals
                    .slice()
                    .reverse()
                    .map((item, index) => (
                      <tr
                        key={index}
                        className="hover:bg-white/[0.03] transition-colors"
                      >
                        <td className="px-6 py-4">
                          <div
                            className="text-sm font-mono font-bold"
                            style={{ color: "var(--nw-text-primary)" }}
                          >
                            #WDL-{1000 + index}
                          </div>
                          <div
                            className="text-[10px] font-mono uppercase tracking-wider mt-0.5"
                            style={{ color: "var(--nw-accent-primary)" }}
                          >
                            {item?.type || "Transfer"}
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <span
                            className="font-mono font-black text-base"
                            style={{ color: "var(--nw-text-primary)" }}
                          >
                            $
                            {(
                              (Number(item?.amount) || 0) +
                              (Number(item?.deduction) || 0)
                            ).toFixed(2)}
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          <div
                            className="text-sm font-semibold"
                            style={{ color: "var(--nw-text-primary)" }}
                          >
                            {new Date(item?.createdAT).toLocaleDateString(
                              "en-IN",
                              {
                                day: "2-digit",
                                month: "short",
                                year: "numeric",
                              }
                            )}
                          </div>
                          <div
                            className="text-xs font-mono mt-0.5"
                            style={{ color: "var(--nw-text-muted)" }}
                          >
                            {new Date(item?.createdAT).toLocaleTimeString([], {
                              hour: "2-digit",
                              minute: "2-digit",
                            })}
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          {getStatusBadge(item?.status)}
                        </td>
                      </tr>
                    ))
                ) : (
                  <tr>
                    <td colSpan={4} className="py-14 text-center">
                      <p
                        className="text-xs font-mono font-bold uppercase tracking-widest mb-1"
                        style={{ color: "var(--nw-text-secondary)" }}
                      >
                        No Withdrawal Records Found
                      </p>
                      <p
                        className="text-xs"
                        style={{ color: "var(--nw-text-muted)" }}
                      >
                        When you make a withdrawal, it will appear here.
                      </p>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Modals */}
      {openModel && (
        <WithdrawalModel openModel={openModel} modelClose={closeAllModals} />
      )}
      {withdrawalROIModel && (
        <ROIWithdrawalConfirmation
          openModel={withdrawalROIModel}
          modelClose={closeAllModals}
          id={auth?.id}
        />
      )}
      {withdrawalPrincipleModel && (
        <PrincipleWithdrawal
          openModel={withdrawalPrincipleModel}
          modelClose={closeAllModals}
        />
      )}
      {bebModal && <BebModal handleBebClose={() => setBebModal(false)} />}
    </div>
  );
}
