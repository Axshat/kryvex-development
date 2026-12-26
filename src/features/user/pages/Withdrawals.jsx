import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  getAllWithdrawalByid,
  clearErrors,
  clearMessage,
} from "../../../redux/withdrawalSlice";
import { getMyProfile } from "../../../redux/userSlice";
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
import Loader from "../../../components/common/Loader";
import SuccessAlert from "../../../components/common/SuccessAlert";
import ErrorAlert from "../../../components/common/ErrorAlert";
import WithdrawalModel from "../../../components/modals/WithdrawalModel";
import ROIWithdrawalConfirmation from "../../../components/modals/ROIWithdrawalConfirmation";
import PrincipleWithdrawal from "../../../components/modals/PrincipleWithdrawal";
import BebModal from "../../../components/modals/BebModal";
import { selectUser } from "../../../redux/authSlice";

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
          {/* Left: Command Header & Wallet Selectors */}
          <div className="xl:col-span-7 nw-glow-border rounded-3xl p-6 sm:p-7 nw-glass flex flex-col justify-between gap-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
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
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border text-xs font-mono font-bold"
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

            {/* Two Sleek Wallet Action Pods */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div
                onClick={() => openWithdrawalModal("income")}
                className="group rounded-2xl p-5 border transition-all duration-300 hover:-translate-y-1 cursor-pointer flex flex-col justify-between gap-4"
                style={{
                  backgroundColor: "rgba(5,7,14,0.65)",
                  borderColor: "var(--nw-border-strong)",
                }}
              >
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
                  <span
                    className="text-[10px] font-mono font-bold px-2.5 py-0.5 rounded-full border"
                    style={{
                      borderColor: "rgba(var(--nw-accent-primary-rgb), 0.3)",
                      color: "var(--nw-accent-primary)",
                    }}
                  >
                    PRIMARY
                  </span>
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

                <div
                  className="w-full py-2.5 rounded-xl text-xs font-mono font-bold uppercase tracking-wider flex items-center justify-center gap-1.5 transition-transform group-hover:scale-[1.02]"
                  style={{
                    background:
                      "linear-gradient(100deg, var(--nw-accent-primary), var(--nw-accent-secondary))",
                    color: "var(--nw-bg-primary)",
                  }}
                >
                  <span>Withdraw Income</span>
                  <ArrowUpRight className="w-4 h-4" />
                </div>
              </div>

              <div
                onClick={() => openWithdrawalModal("roi")}
                className="group rounded-2xl p-5 border transition-all duration-300 hover:-translate-y-1 cursor-pointer flex flex-col justify-between gap-4"
                style={{
                  backgroundColor: "rgba(5,7,14,0.65)",
                  borderColor: "var(--nw-border-strong)",
                }}
              >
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
                  <span
                    className="text-[10px] font-mono font-bold px-2.5 py-0.5 rounded-full border"
                    style={{
                      borderColor: "rgba(var(--nw-accent-tertiary-rgb), 0.3)",
                      color: "var(--nw-accent-tertiary)",
                    }}
                  >
                    YIELD
                  </span>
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

                <div
                  className="w-full py-2.5 rounded-xl text-xs font-mono font-bold uppercase tracking-wider flex items-center justify-center gap-1.5 transition-transform group-hover:scale-[1.02]"
                  style={{
                    background:
                      "linear-gradient(100deg, var(--nw-accent-tertiary), var(--nw-accent-secondary))",
                    color: "var(--nw-bg-primary)",
                  }}
                >
                  <span>Withdraw ROI</span>
                  <ArrowUpRight className="w-4 h-4" />
                </div>
              </div>
            </div>
          </div>

          {/* Right: Payout Metrics Summary */}
          <div className="xl:col-span-5 nw-glass-card rounded-3xl p-6 sm:p-7 flex flex-col justify-between gap-5">
            <div className="flex items-center justify-between">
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
              <Wallet
                className="w-5 h-5"
                style={{ color: "var(--nw-accent-primary)" }}
              />
            </div>

            <div className="grid grid-cols-2 gap-3.5">
              <div
                className="col-span-2 p-4 rounded-2xl border"
                style={{
                  backgroundColor: "rgba(5,7,14,0.55)",
                  borderColor: "var(--nw-border)",
                }}
              >
                <p
                  className="text-[11px] font-mono uppercase"
                  style={{ color: "var(--nw-text-muted)" }}
                >
                  Total Settled Volume
                </p>
                <p className="text-3xl font-black font-mono nw-text-gradient mt-1">
                  ${totalSettled.toLocaleString("en-US", {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2,
                  })}
                </p>
              </div>

              <div
                className="p-4 rounded-2xl border"
                style={{
                  backgroundColor: "rgba(5,7,14,0.55)",
                  borderColor: "var(--nw-border)",
                }}
              >
                <p
                  className="text-[11px] font-mono uppercase"
                  style={{ color: "var(--nw-text-muted)" }}
                >
                  Approved
                </p>
                <p
                  className="text-2xl font-black font-mono mt-1"
                  style={{ color: "var(--nw-accent-primary)" }}
                >
                  {approvedCount}
                </p>
              </div>

              <div
                className="p-4 rounded-2xl border"
                style={{
                  backgroundColor: "rgba(5,7,14,0.55)",
                  borderColor: "var(--nw-border)",
                }}
              >
                <p
                  className="text-[11px] font-mono uppercase"
                  style={{ color: "var(--nw-text-muted)" }}
                >
                  Pending
                </p>
                <p
                  className="text-2xl font-black font-mono mt-1"
                  style={{ color: "var(--nw-accent-tertiary)" }}
                >
                  {pendingCount}
                </p>
              </div>
            </div>

            <div
              className="p-3.5 rounded-xl border flex items-center justify-between text-xs font-mono"
              style={{
                backgroundColor: "rgba(var(--nw-accent-secondary-rgb), 0.08)",
                borderColor: "rgba(var(--nw-accent-secondary-rgb), 0.25)",
                color: "var(--nw-text-secondary)",
              }}
            >
              <span>BEP-20 Payout Address</span>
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
