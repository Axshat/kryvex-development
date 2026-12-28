import { useState, useEffect } from "react";
import { Dialog, DialogBackdrop, DialogPanel, DialogTitle } from "@headlessui/react";
import { useSelector, useDispatch } from "react-redux";
import Spinner from "../../../components/common/Spinner";
import { getMyProfile } from "../../../redux/userSlice";
import {
  addWithdrawal,
  getAllWithdrawalByid,
} from "../../../redux/withdrawalSlice";
import {
  sendOTP,
  verifyOTP,
  clearOtpErrors,
  clearOtpMessage,
  resetOtpState,
} from "../../../redux/otpSlice";
import { X, ShieldCheck, Info, AlertTriangle, Mail, Coins } from "lucide-react";

export const calculateMaxWithdrawal = (user, transactions, currentDate, dispatch) => {
  const EARNING_MULTIPLIER = 4;
  const WITHDRAWAL_PERCENTAGE = 0.5;
  const totalLimit = user.active_plan * EARNING_MULTIPLIER;
  const maxWithdrawableTotal = totalLimit * WITHDRAWAL_PERCENTAGE;
  const totalWithdrawals = transactions
    .filter((item) => item.status !== "decline")
    .reduce((acc, item) => acc + (item.amount || 0) + (item.deduction || 0), 0);
  const remainingWithdrawalLimit = Math.max(0, maxWithdrawableTotal - totalWithdrawals);
  let availableForWithdrawal = Math.min(remainingWithdrawalLimit, user.working);
  return {
    canWithdrawFullBalance: true,
    maxAmount: availableForWithdrawal,
    remainingLimit: remainingWithdrawalLimit,
    alreadyWithdrawn: totalWithdrawals,
    totalLimit: totalLimit,
    remainingFromTotal: totalLimit - totalWithdrawals,
  };
};

export default function UserWithdrawalModel({ openModel, modelClose }) {
  const dispatch = useDispatch();
  const { auth } = useSelector((state) => state.auth);
  const { loading, error, message } = useSelector((state) => state.otp);
  const { myprofile: singleuser } = useSelector((state) => state.users);
  const { singleWithdrawal } = useSelector((state) => state.allwithdrawal);
  const withdrawalState = useSelector((state) => state.withdrawal || state.allwithdrawal || state.staff || {});
  const withdrawalError = withdrawalState.error;
  const withdrawalLoading = withdrawalState.loading;
  const withdrawalMessage = withdrawalState.message;

  const [values, setValues] = useState({});
  const [check, setCheck] = useState(null);
  const [maxAmount, setMaxAmount] = useState(0);
  const [errorMessage, setErrorMessage] = useState("");
  const [isOTPRequested, setIsOTPRequested] = useState(false);
  const [otp, setOtp] = useState("");
  const [agreeToBep20, setAgreeToBep20] = useState(false);
  const [bep20Address, setBep20Address] = useState("");
  const [hasPendingWithdrawal, setHasPendingWithdrawal] = useState(false);

  useEffect(() => { dispatch(getMyProfile()); dispatch(getAllWithdrawalByid()); }, [dispatch]);

  useEffect(() => {
    if (singleuser) {
      setMaxAmount(singleuser?.working || 0);
      const wa = singleuser?.wallet_address || singleuser?.bep20_address || "";
      if (wa) setBep20Address(wa);
    }
    if (Array.isArray(singleWithdrawal)) {
      setHasPendingWithdrawal(
        singleWithdrawal.some((w) => w.status === "pending" && (w.type === "ROI" || w.type === "working"))
      );
    }
  }, [singleuser, singleWithdrawal]);

  useEffect(() => {
    if (error) { const t = setTimeout(() => dispatch(clearOtpErrors()), 5000); return () => clearTimeout(t); }
    if (message) { const t = setTimeout(() => dispatch(clearOtpMessage()), 5000); return () => clearTimeout(t); }
  }, [dispatch, error, message]);

  useEffect(() => {
    if (!openModel) {
      setIsOTPRequested(false); setOtp(""); setValues({});
      setAgreeToBep20(false); setBep20Address("");
      dispatch(resetOtpState());
    }
  }, [openModel, dispatch]);

  const isReady =
    values.amount &&
    agreeToBep20 &&
    bep20Address &&
    !loading &&
    !hasPendingWithdrawal;

  const handleChange = (e) => { const { name, value } = e.target; setValues((p) => ({ ...p, [name]: value })); };
  const handleOTPChange = (e) => { const v = e.target.value.replace(/\D/g, ""); if (v.length <= 6) setOtp(v); };

  const requestOTP = async () => {
    if (hasPendingWithdrawal) { alert("You have a pending withdrawal. Please wait."); return; }
    try {
      const result = await dispatch(sendOTP({ userId: auth?.id, email: singleuser?.email }));
      if (result.meta.requestStatus === "fulfilled") setIsOTPRequested(true);
    } catch (e) { console.error(e); }
  };

  const verifyAndSubmit = async (e) => {
    e.preventDefault();
    try {
      const result = await dispatch(verifyOTP({ userId: auth?.id, otp }));
      if (result.meta.requestStatus === "fulfilled") {
        const allValues = { amount: values.amount, bep20usdt: bep20Address, user_id: auth?.id, check };
        const wr = await dispatch(addWithdrawal({ values: allValues }));
        if (wr.type === "withdrawal/add/rejected") return;
        if (wr.meta.requestStatus === "fulfilled") {
          modelClose(); setOtp(""); setIsOTPRequested(false);
          setValues({}); setAgreeToBep20(false); setBep20Address("");
        }
      }
    } catch (e) { console.error(e); }
  };

  const getButtonLabel = () => {
    if (loading) return <Spinner />;
    if (hasPendingWithdrawal) return "Pending Withdrawal Exists";
    return "REQUEST OTP →";
  };

  return (
    <Dialog open={openModel} onClose={modelClose} className="relative z-50 font-sans">
      <DialogBackdrop
        transition
        className="fixed inset-0 bg-slate-950/75 backdrop-blur-lg transition-opacity duration-300 ease-out data-[closed]:opacity-0"
      />

      <div className="fixed inset-0 z-10 w-screen overflow-y-auto">
        <div className="flex min-h-full items-center justify-center p-4 text-center sm:p-0">
          <DialogPanel
            transition
            className="kx-dialog kx-dialog--withdraw relative transform rounded-3xl p-[1.5px] bg-gradient-to-br from-amber-300/70 via-cyan-400/60 to-emerald-400/70 shadow-[0_0_55px_-10px_rgba(34,211,238,0.4),0_0_25px_-5px_rgba(251,191,36,0.25)] text-left transition-all duration-300 ease-out data-[closed]:scale-95 data-[closed]:opacity-0 data-[closed]:translate-y-4 sm:my-8 sm:w-full sm:max-w-lg"
          >
            <div className="relative overflow-hidden rounded-[22px] bg-[#0d1526] bg-[linear-gradient(to_bottom,transparent_31px,rgba(56,189,248,0.08)_32px)] bg-[length:100%_32px]">
              {/* Notepad Spiral Rings */}
              <div className="relative z-20 flex items-center justify-around px-8 pt-3 pb-2 bg-slate-950/60 border-b border-amber-300/20">
                {[...Array(8)].map((_, i) => (
                  <div key={i} className="flex flex-col items-center">
                    <span className="w-2.5 h-5 rounded-full bg-gradient-to-b from-amber-200 via-cyan-300 to-slate-400 shadow-[0_0_8px_rgba(34,211,238,0.5)]" />
                    <span className="w-3.5 h-1.5 -mt-1 rounded-full bg-slate-950 border border-white/20" />
                  </div>
                ))}
              </div>

              {/* Bright animated ambient light effects */}
              <div className="pointer-events-none absolute -top-20 -right-20 h-52 w-52 rounded-full bg-amber-400/15 blur-3xl animate-pulse" />
              <div className="pointer-events-none absolute -bottom-24 -left-24 h-56 w-56 rounded-full bg-cyan-400/20 blur-3xl animate-pulse" />

              {/* Header */}
              <div className="px-6 sm:px-7 pt-6 pb-5 border-b border-white/15 relative z-10 bg-white/[0.02]">
                <button
                  type="button"
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    if (typeof modelClose === "function") modelClose();
                  }}
                  className="group absolute right-5 top-5 w-9 h-9 rounded-xl bg-white/[0.06] hover:bg-cyan-400/20 hover:border-cyan-300/60 flex items-center justify-center text-slate-300 hover:text-cyan-200 transition-all duration-200 hover:rotate-90 border border-white/15 cursor-pointer"
                >
                  <X className="w-4 h-4 transition-transform duration-200" />
                </button>

                <div className="flex items-center gap-4">
                  <div
                    className="w-12 h-12 rounded-2xl flex items-center justify-center shadow-[0_0_24px_rgba(34,211,238,0.5)] shrink-0 bg-gradient-to-br from-cyan-400 via-sky-400 to-indigo-500 text-slate-950 ring-2 ring-cyan-300/50 animate-[pulse_3s_ease-in-out_infinite]"
                  >
                    <Coins className="w-6 h-6" />
                  </div>
                  <div>
                    <DialogTitle as="h3" className="text-2xl font-extrabold bg-gradient-to-r from-white via-cyan-100 to-sky-300 bg-clip-text text-transparent tracking-tight">
                      Withdraw Income
                    </DialogTitle>
                    <p className="text-[10px] font-mono font-bold text-cyan-300 uppercase tracking-widest mt-0.5">
                      Review your withdrawal details
                    </p>
                  </div>
                </div>

                {/* 2-Column Hero Stats Strip */}
                <div className="mt-5 grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div className="sm:col-span-2 flex items-center justify-between p-3.5 rounded-2xl bg-gradient-to-r from-cyan-500/15 via-sky-500/10 to-indigo-500/15 border border-cyan-400/35 shadow-[inset_0_1px_0_rgba(255,255,255,0.1)]">
                    <div>
                      <span className="block text-[10px] font-mono font-bold text-cyan-200/80 uppercase tracking-widest">Available Balance</span>
                      <strong className="text-2xl font-black font-mono bg-gradient-to-r from-cyan-300 via-emerald-300 to-amber-300 bg-clip-text text-transparent drop-shadow-[0_0_12px_rgba(34,211,238,0.4)]">
                        ${maxAmount.toLocaleString()}
                      </strong>
                    </div>
                    <span className="relative flex h-3 w-3">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-85"></span>
                      <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-400 shadow-[0_0_10px_#34d399]"></span>
                    </span>
                  </div>

                  <div className="flex sm:flex-col justify-between sm:justify-center gap-1 p-3.5 rounded-2xl bg-white/[0.04] border border-white/15">
                    <div className="flex items-center justify-between text-[11px] font-mono">
                      <span className="text-slate-400">Min</span>
                      <strong className="text-cyan-300">$10</strong>
                    </div>
                    <div className="flex items-center justify-between text-[11px] font-mono">
                      <span className="text-slate-400">Fee</span>
                      <strong className="text-rose-400">10%</strong>
                    </div>
                  </div>
                </div>
              </div>

              {/* Body */}
              <div className="px-6 sm:px-7 py-6 space-y-6 relative z-10">
                {/* Alerts */}
                {message && (
                  <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-400/30 text-sm font-bold text-emerald-300">
                    {message}
                  </div>
                )}
                {withdrawalMessage && (
                  <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-400/30 text-sm font-bold text-emerald-300">
                    {withdrawalMessage}
                  </div>
                )}
                {error && (
                  <div className="p-4 rounded-xl bg-rose-500/10 border border-rose-400/30 text-sm font-bold text-rose-300">
                    {error}
                  </div>
                )}
                {withdrawalError && (
                  <div className="p-4 rounded-xl bg-rose-500/10 border border-rose-400/30 text-sm font-bold text-rose-300 space-y-1">
                    <p className="font-black uppercase tracking-wider">Withdrawal Error</p>
                    <p>{withdrawalError}</p>
                  </div>
                )}
                {hasPendingWithdrawal && (
                  <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-400/30 text-sm flex items-start gap-3">
                    <AlertTriangle className="w-5 h-5 shrink-0 text-amber-400 mt-0.5" />
                    <div>
                      <p className="font-black text-amber-300 uppercase tracking-wider">Pending Withdrawal</p>
                      <p className="text-amber-200/80 mt-0.5">Please wait for your existing request to be processed.</p>
                    </div>
                  </div>
                )}

                {/* INPUT FIELDS */}
                <div className="space-y-5">
                  {/* BEP-20 USDT Address (full width so address isn't truncated) */}
                  <div className="space-y-2">
                    <label className="flex items-center gap-1.5 text-[10px] font-black uppercase tracking-widest text-slate-400">
                      <Info className="w-3.5 h-3.5 text-cyan-400" /> BEP-20 USDT Address
                    </label>
                    <input
                      type="text"
                      value={bep20Address}
                      onChange={(e) => setBep20Address(e.target.value)}
                      placeholder="0x..."
                      className="w-full px-4 py-3.5 text-sm font-mono font-bold text-white rounded-xl bg-slate-900/90 border border-cyan-400/20 hover:border-cyan-400/40 focus:border-cyan-300 focus:ring-4 focus:ring-cyan-400/20 outline-none transition-all duration-200 placeholder:text-slate-500 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]"
                    />
                    <div className="text-[11px] font-mono text-slate-400 px-1 flex justify-between">
                      <span>Min: <strong className="text-slate-200">$10</strong></span>
                      <span>Fee: <strong className="text-rose-400">10%</strong></span>
                    </div>
                  </div>

                  {/* Withdrawal Amount */}
                  <div className="space-y-2">
                    <label className="flex items-center gap-1.5 text-[10px] font-black uppercase tracking-widest text-slate-400">
                      <ShieldCheck className="w-3.5 h-3.5 text-cyan-400" /> Withdrawal Amount ($)
                    </label>
                    <input
                      type="number"
                      name="amount"
                      value={values.amount || ""}
                      onChange={handleChange}
                      placeholder="Enter amount"
                      min={10}
                      max={maxAmount}
                      className="w-full px-4 py-3.5 text-sm font-mono font-black text-white rounded-xl bg-slate-900/90 border border-cyan-400/20 hover:border-cyan-400/40 focus:border-cyan-300 focus:ring-4 focus:ring-cyan-400/20 outline-none transition-all duration-200 placeholder:text-slate-500 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                    />
                    <div className="text-[11px] font-mono text-slate-400 px-1">
                      Instant email OTP verification required.
                    </div>
                  </div>
                </div>

                {!isOTPRequested ? (
                  <div className="space-y-5 pt-2">
                    {/* Agreement Checkbox */}
                    <label className="flex items-start gap-3 p-4 rounded-xl bg-white/[0.04] border border-white/15 cursor-pointer hover:bg-cyan-500/[0.07] hover:border-cyan-400/35 transition-all duration-200">
                      <input
                        type="checkbox"
                        checked={agreeToBep20}
                        onChange={(e) => setAgreeToBep20(e.target.checked)}
                        className="mt-0.5 accent-cyan-400 w-4 h-4 shrink-0 rounded cursor-pointer"
                      />
                      <span className="text-xs text-slate-200 leading-relaxed font-medium">
                        I confirm my BEP-20 USDT address is correct. Incorrect address may result in permanent loss of funds.
                      </span>
                    </label>

                    {/* Request OTP Button */}
                    <button
                      type="button"
                      disabled={!isReady}
                      onClick={requestOTP}
                      className={`relative overflow-hidden w-full py-4.5 rounded-2xl font-black text-sm uppercase tracking-widest transition-all duration-300 flex items-center justify-center gap-2 ${isReady
                        ? "text-slate-950 bg-gradient-to-r from-cyan-300 via-sky-400 to-emerald-300 shadow-[0_0_28px_rgba(34,211,238,0.45)] hover:shadow-[0_0_36px_rgba(34,211,238,0.65)] hover:-translate-y-0.5 active:scale-[0.98] cursor-pointer"
                        : "bg-white/[0.06] border border-white/15 text-slate-400 opacity-80 cursor-not-allowed"
                        }`}
                    >
                      {getButtonLabel()}
                    </button>
                  </div>
                ) : (
                  <div className="space-y-6 pt-2">
                    {/* OTP Sent notification */}
                    <div className="p-4 rounded-xl bg-cyan-500/10 border border-cyan-400/30 flex items-center gap-4">
                      <div className="w-10 h-10 rounded-full bg-cyan-500/20 flex items-center justify-center shrink-0">
                        <Mail className="w-5 h-5 text-cyan-300" />
                      </div>
                      <div>
                        <p className="text-sm font-black text-slate-100">OTP Sent Successfully</p>
                        <p className="text-xs text-slate-400 mt-0.5">Sent to {singleuser?.email}</p>
                      </div>
                    </div>

                    {/* OTP Input */}
                    <div>
                      <label className="block text-xs font-black uppercase tracking-widest text-slate-400 mb-3 text-center">
                        ENTER 6-DIGIT SECURITY OTP
                      </label>
                      <input
                        id="otp"
                        type="text"
                        placeholder="· · · · · ·"
                        value={otp}
                        onChange={handleOTPChange}
                        maxLength={6}
                        className="w-full bg-[#070b16] border border-white/10 focus:border-cyan-400/50 focus:ring-4 focus:ring-cyan-400/15 rounded-2xl py-4 text-center text-3xl font-mono font-black text-cyan-300 tracking-[12px] outline-none transition-all placeholder:text-slate-600"
                      />

                      <div className="text-center mt-4">
                        <button type="button" onClick={requestOTP} disabled={loading} className="text-xs font-bold text-cyan-400 hover:text-cyan-300 underline underline-offset-4 cursor-pointer transition-colors bg-transparent border-none">
                          Resend OTP
                        </button>
                      </div>
                    </div>

                    <div className="space-y-3">
                      <button
                        type="submit"
                        disabled={otp.length !== 6 || loading || withdrawalLoading}
                        onClick={verifyAndSubmit}
                        className={`w-full py-4 rounded-xl font-black text-sm uppercase tracking-widest transition-all duration-300 flex items-center justify-center gap-2 ${otp.length === 6 && !loading && !withdrawalLoading
                          ? "text-slate-950 bg-gradient-to-r from-cyan-300 via-sky-400 to-emerald-300 shadow-[0_0_28px_rgba(34,211,238,0.45)] hover:shadow-[0_0_36px_rgba(34,211,238,0.65)] hover:-translate-y-0.5 active:scale-95 cursor-pointer"
                          : "bg-white/[0.06] border border-white/15 text-slate-400 opacity-80 cursor-not-allowed"
                          }`}
                      >
                        {loading || withdrawalLoading ? <Spinner /> : "SUBMIT WITHDRAWAL →"}
                      </button>

                      <button
                        type="button"
                        onClick={() => { setIsOTPRequested(false); setOtp(""); }}
                        className="w-full py-3.5 rounded-xl font-bold text-sm text-slate-300 hover:bg-white/[0.05] hover:text-white cursor-pointer transition-colors border border-white/10 bg-white/[0.02]"
                      >
                        ← Back
                      </button>
                    </div>
                  </div>
                )}
              </div>

              {/* Footer Badge */}
              <div className="py-4 border-t border-white/15 text-[10px] text-slate-300 text-center flex items-center justify-center gap-2 bg-gradient-to-r from-cyan-500/[0.04] via-white/[0.03] to-fuchsia-500/[0.04]">
                <ShieldCheck className="w-4 h-4 text-emerald-400 drop-shadow-[0_0_6px_rgba(52,211,153,0.6)]" />
                <span className="font-black uppercase tracking-widest text-slate-300">Kryvex · SECURE WITHDRAWAL ENGINE</span>
              </div>
            </div>
          </DialogPanel>
        </div>
      </div>
    </Dialog>
  );
}