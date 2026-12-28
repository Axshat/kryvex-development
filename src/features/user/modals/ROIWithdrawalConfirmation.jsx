import {
  addROIWithdrawal,
  getAllWithdrawalByid,
} from "../../../redux/withdrawalSlice";
import { Dialog, DialogBackdrop, DialogPanel, DialogTitle } from "@headlessui/react";
import { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import Spinner from "../../../components/common/Spinner";
import { getMyProfile } from "../../../redux/userSlice";
import {
  sendOTP,
  verifyOTP,
  clearOtpErrors,
  clearOtpMessage,
  resetOtpState,
} from "../../../redux/otpSlice";
import { X, ShieldCheck, Info, AlertTriangle, Mail, Lock, Zap } from "lucide-react";

export default function ROIWithdrawalConfirmation({ openModel, modelClose }) {
  const dispatch = useDispatch();
  const { auth } = useSelector((state) => state.auth);
  const { singleWithdrawal } = useSelector((state) => state.allwithdrawal);
  const { loading, success, error: otpErr, message } = useSelector((state) => state.otp);
  const { myprofile: singleuser } = useSelector((state) => state.users);

  const withdrawalState = useSelector(
    (state) => state.withdrawal || state.allwithdrawal || state.staff || {},
  );
  const withdrawalError = withdrawalState.error;
  const withdrawalLoading = withdrawalState.loading;
  const withdrawalMessage = withdrawalState.message;

  const [values, setValues] = useState({});
  const [isOTPRequested, setIsOTPRequested] = useState(false);
  const [otp, setOtp] = useState("");
  const [maxAmount, setMaxAmount] = useState(0);
  const [agreeToBep20, setAgreeToBep20] = useState(false);
  const [bep20Address, setBep20Address] = useState("");
  const [hasPendingWithdrawal, setHasPendingWithdrawal] = useState(false);

  // ✅ NEW: Plan activation ke 15 din tak ROI withdrawal lock rehta hai
  const MIN_ACTIVATION_DAYS = 15;
  const [daysSinceActivation, setDaysSinceActivation] = useState(null); // null = not known yet
  const isActivationLocked =
    daysSinceActivation !== null && daysSinceActivation < MIN_ACTIVATION_DAYS;
  const daysRemaining =
    daysSinceActivation !== null
      ? Math.max(MIN_ACTIVATION_DAYS - daysSinceActivation, 0)
      : null;

  useEffect(() => {
    dispatch(getMyProfile());
    dispatch(getAllWithdrawalByid());
    if (otpErr) { const t = setTimeout(() => dispatch(clearOtpErrors()), 3000); return () => clearTimeout(t); }
    if (success) { const t = setTimeout(() => dispatch(clearOtpMessage()), 3000); return () => clearTimeout(t); }
  }, [dispatch, otpErr, success]);

  useEffect(() => {
    if (singleuser) {
      const nonWorking = parseFloat(singleuser?.non_working) || 0;
      setMaxAmount(nonWorking);
      const wa = singleuser?.wallet_address || singleuser?.bep20_address || "";
      if (wa) setBep20Address(wa);

      // ✅ NEW: activation_date se days-since-activation nikalna
      const activationDateRaw = singleuser?.activation_date;
      if (activationDateRaw) {
        const activationDate = new Date(activationDateRaw);
        const now = new Date();
        const diffDays = Math.floor((now - activationDate) / (1000 * 60 * 60 * 24));
        setDaysSinceActivation(diffDays);
      }
    }
    if (Array.isArray(singleWithdrawal)) {
      setHasPendingWithdrawal(
        singleWithdrawal.some(
          (w) => w.status === "pending" && (w.type === "ROI" || w.type === "working"),
        ),
      );
    }
  }, [singleuser, singleWithdrawal]);

  useEffect(() => {
    if (!openModel) {
      setIsOTPRequested(false);
      setOtp("");
      setValues({});
      setAgreeToBep20(false);
      setBep20Address("");
      dispatch(resetOtpState());
    }
  }, [openModel, dispatch]);

  const isReady =
    values.amount &&
    agreeToBep20 &&
    bep20Address &&
    parseFloat(values.amount) >= 10 &&
    parseFloat(values.amount) <= maxAmount &&
    maxAmount > 0 &&
    !loading &&
    !hasPendingWithdrawal &&
    !isActivationLocked; // ✅ NEW

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues((p) => ({ ...p, [name]: value }));
  };

  const handleOTPChange = (e) => {
    const v = e.target.value.replace(/\D/g, "");
    if (v.length <= 6) setOtp(v);
  };

  const requestOTP = async () => {
    if (hasPendingWithdrawal) { alert("You have a pending withdrawal. Please wait."); return; }
    if (isActivationLocked) { alert(`ROI withdrawal is allowed only after ${MIN_ACTIVATION_DAYS} days of plan activation. ${daysRemaining} day(s) remaining.`); return; } // ✅ NEW
    try {
      const result = await dispatch(sendOTP({ userId: auth?.id, email: singleuser?.email }));
      if (result.meta.requestStatus === "fulfilled") setIsOTPRequested(true);
    } catch (e) { console.error("❌ ROI - Failed to send OTP:", e); }
  };

  const verifyAndSubmit = async (e) => {
    e.preventDefault();
    try {
      const result = await dispatch(verifyOTP({ userId: auth?.id, otp }));
      if (result.meta.requestStatus === "fulfilled") {
        const allValues = {
          ...values,
          bep20usdt: bep20Address,
          user_id: auth?.id,
          type: "ROI",
          income_type: "non_working",
        };
        const wr = await dispatch(addROIWithdrawal({ values: allValues }));
        if (wr.type === "withdrawal/addROI/rejected") return;
        if (wr.meta.requestStatus === "fulfilled") {
          modelClose();
          setOtp("");
          setIsOTPRequested(false);
          setValues({});
          setAgreeToBep20(false);
          setBep20Address("");
        }
      }
    } catch (e) { console.error("❌ ROI - An error occurred:", e); }
  };

  const getButtonLabel = () => {
    if (loading) return <Spinner />;
    if (hasPendingWithdrawal) return "Pending Withdrawal Exists";
    if (isActivationLocked) return `Available in ${daysRemaining} day${daysRemaining === 1 ? "" : "s"}`; // ✅ NEW
    if (maxAmount <= 0) return "No Amount Available";
    return "REQUEST OTP →";
  };

  return (
    <Dialog open={openModel} onClose={modelClose} className="relative z-50 font-sans">
      <DialogBackdrop transition className="fixed inset-0 bg-slate-950/75 backdrop-blur-lg transition-opacity duration-300 data-[closed]:opacity-0" />

      <div className="fixed inset-0 z-10 w-screen overflow-y-auto">
        <div className="flex min-h-full items-center justify-center p-4 text-center sm:p-0">
          <DialogPanel
            transition
            className="kx-dialog kx-dialog--income relative transform rounded-3xl p-[1.5px] bg-gradient-to-br from-amber-300/70 via-cyan-400/60 to-emerald-400/70 shadow-[0_0_55px_-10px_rgba(34,211,238,0.4)] text-left transition-all duration-300 ease-out data-[closed]:scale-95 data-[closed]:opacity-0 data-[closed]:translate-y-4 sm:my-8 sm:w-full sm:max-w-lg"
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
              <div className="pointer-events-none absolute -top-20 -right-20 h-52 w-52 rounded-full bg-amber-400/15 blur-3xl animate-pulse" />
              <div className="pointer-events-none absolute -bottom-24 -left-24 h-56 w-56 rounded-full bg-cyan-400/20 blur-3xl animate-pulse" />

            {/* Header */}
            <div className="px-6 sm:px-8 pt-8 pb-6 border-b border-white/10 relative z-10">
              <button
                type="button"
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  if (typeof modelClose === "function") modelClose();
                }}
                className="absolute right-6 top-6 w-9 h-9 rounded-xl bg-white/[0.04] hover:border-cyan-400/50 flex items-center justify-center text-slate-300 hover:text-white transition-colors border border-white/10 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="flex items-center gap-4">
                <div
                  className="w-12 h-12 rounded-2xl flex items-center justify-center shadow-lg shrink-0"
                  style={{
                    background: "linear-gradient(100deg, var(--nw-accent-primary), var(--nw-accent-secondary))",
                    color: "var(--nw-bg-primary)",
                  }}
                >
                  <Zap className="w-6 h-6" />
                </div>
                <div>
                  <DialogTitle as="h3" className="text-2xl font-extrabold text-slate-100 tracking-tight">
                    Withdraw ROI
                  </DialogTitle>
                  <p className="text-[10px] font-mono font-bold text-cyan-300 uppercase tracking-widest mt-0.5">
                    Review your withdrawal details
                  </p>
                </div>
              </div>

              <div className="mt-6 flex items-center justify-between p-4 rounded-2xl bg-black/35 border border-white/10">
                <span className="text-xs font-mono font-bold text-slate-400 uppercase tracking-widest">ROI Wallet</span>
                <div className="flex items-center gap-3">
                  <span className="relative flex h-2.5 w-2.5">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-cyan-400"></span>
                  </span>
                  <strong className="text-2xl font-black font-mono nw-text-gradient">
                    ${maxAmount.toLocaleString()}
                  </strong>
                </div>
              </div>
            </div>

            {/* Body */}
            <div className="px-6 sm:px-8 py-6 space-y-6 relative z-10">
              {/* Alerts */}
              {message && (
                <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-sm font-bold text-emerald-600">
                  {message}
                </div>
              )}
              {withdrawalMessage && (
                <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-sm font-bold text-emerald-600">
                  {withdrawalMessage}
                </div>
              )}
              {otpErr && (
                <div className="p-4 rounded-xl bg-rose-50 border border-rose-200 text-sm font-bold text-rose-600">
                  {otpErr}
                </div>
              )}
              {withdrawalError && (
                <div className="p-4 rounded-xl bg-rose-50 border border-rose-200 text-sm font-bold text-rose-600 space-y-1">
                  <p className="font-black uppercase tracking-wider">Withdrawal Error</p>
                  <p>{withdrawalError}</p>
                </div>
              )}
              {hasPendingWithdrawal && (
                <div className="p-4 rounded-xl bg-amber-50 border border-amber-200 text-sm flex items-start gap-3">
                  <AlertTriangle className="w-5 h-5 shrink-0 text-amber-500 mt-0.5" />
                  <div>
                    <p className="font-black text-amber-700 uppercase tracking-wider">Pending Withdrawal</p>
                    <p className="text-amber-600/80 mt-0.5">Please wait for your existing request to be processed.</p>
                  </div>
                </div>
              )}
              {/* ✅ NEW: Activation lock notice */}
              {!hasPendingWithdrawal && isActivationLocked && (
                <div className="p-4 rounded-xl bg-indigo-50 border border-indigo-200 text-sm flex items-start gap-3">
                  <Lock className="w-5 h-5 shrink-0 text-indigo-500 mt-0.5" />
                  <div>
                    <p className="font-black text-indigo-700 uppercase tracking-wider">Withdrawal Locked</p>
                    <p className="text-indigo-600/80 mt-0.5">
                      ROI withdrawal unlocks {MIN_ACTIVATION_DAYS} days after plan activation.{" "}
                      <strong className="text-indigo-700">{daysRemaining} day{daysRemaining === 1 ? "" : "s"} remaining.</strong>
                    </p>
                  </div>
                </div>
              )}

              {/* 2-COLUMN BOXES */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {/* Left Box */}
                <div className="space-y-2 relative group">
                  <label className="flex items-center gap-1.5 text-[10px] font-black uppercase tracking-widest text-slate-400">
                    <Info className="w-3.5 h-3.5" /> BEP-20 USDT Address
                  </label>
                  <input
                    type="text"
                    value={bep20Address}
                    onChange={(e) => setBep20Address(e.target.value)}
                    disabled={true}
                    placeholder="0x..."
                    className="w-full px-4 py-3.5 text-sm font-mono font-bold text-slate-300 rounded-xl bg-[#070b16] border border-white/10 outline-none transition-all cursor-not-allowed opacity-80"
                  />
                  <div className="text-[10px] text-slate-400 px-1 pt-1 space-y-0.5 flex justify-between">
                    <span>Min: <strong className="text-slate-200">$10</strong></span>
                    <span>Fee: <strong className="text-rose-400">10%</strong></span>
                  </div>
                </div>

                {/* Right Box */}
                <div className="space-y-2 relative group">
                  <label className="flex items-center gap-1.5 text-[10px] font-black uppercase tracking-widest text-slate-400">
                    <ShieldCheck className="w-3.5 h-3.5" /> Withdrawal Amount ($)
                  </label>
                  <input
                    type="number"
                    name="amount"
                    value={values.amount || ""}
                    onChange={handleChange}
                    placeholder="Enter amount"
                    min={10}
                    max={maxAmount}
                    disabled={hasPendingWithdrawal || maxAmount <= 0 || isActivationLocked}
                    className="w-full px-4 py-3.5 text-sm font-mono font-black text-slate-100 rounded-xl bg-[#070b16] border border-white/10 focus:border-cyan-400/50 focus:ring-4 focus:ring-cyan-400/10 outline-none transition-all disabled:opacity-50 [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                  />
                  <div className="text-[10px] text-slate-400 px-1 pt-1">
                    Instant email OTP verification required.
                  </div>
                </div>
              </div>

              {!isOTPRequested ? (
                <div className="space-y-5 pt-2">
                  {/* Agreement Checkbox */}
                  <label className="flex items-start gap-3 p-4 rounded-xl bg-white/[0.03] border border-white/10 cursor-pointer hover:bg-white/[0.05] transition-colors">
                    <input
                      type="checkbox"
                      checked={agreeToBep20}
                      onChange={(e) => setAgreeToBep20(e.target.checked)}
                      disabled={hasPendingWithdrawal || isActivationLocked}
                      className="mt-0.5 accent-cyan-400 w-4 h-4 shrink-0 rounded disabled:opacity-50"
                    />
                    <span className="text-xs text-slate-300 leading-relaxed font-medium">
                      I confirm my BEP-20 USDT address is correct. Incorrect address may result in permanent loss of funds.
                    </span>
                  </label>

                  {/* Request OTP Button */}
                  <button
                    type="button"
                    disabled={!isReady}
                    onClick={requestOTP}
                    className={`w-full py-4.5 rounded-2xl font-black text-sm uppercase tracking-widest transition-all duration-300 flex items-center justify-center gap-2 ${isReady
                      ? "text-slate-950 bg-gradient-to-r from-cyan-400 via-indigo-400 to-amber-400 shadow-[0_0_20px_rgba(34,211,238,0.25)] hover:opacity-95 hover:-translate-y-1 active:scale-[0.98] cursor-pointer"
                      : "bg-white/[0.04] border border-white/10 text-slate-500 opacity-70 cursor-not-allowed"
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
                      className={`w-full py-4.5 rounded-2xl font-black text-sm uppercase tracking-widest transition-all duration-300 flex items-center justify-center gap-2 ${otp.length === 6 && !loading && !withdrawalLoading
                        ? "text-slate-950 bg-gradient-to-r from-cyan-400 via-indigo-400 to-amber-400 shadow-[0_0_20px_rgba(34,211,238,0.25)] hover:opacity-95 hover:-translate-y-1 active:scale-[0.98] cursor-pointer"
                        : "bg-white/[0.04] border border-white/10 text-slate-500 opacity-70 cursor-not-allowed"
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
            <div className="py-4 border-t border-white/10 text-[10px] text-slate-400 text-center flex items-center justify-center gap-2 bg-white/[0.02]">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span className="font-black uppercase tracking-widest text-slate-400">Kryvex · SECURE YIELD ENGINE</span>
            </div>
            </div>
          </DialogPanel>
        </div>
      </div>
    </Dialog>
  );
}