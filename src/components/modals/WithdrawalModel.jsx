import React, { useState, useEffect } from "react";
import { Dialog, DialogBackdrop, DialogPanel } from "@headlessui/react";
import { useSelector, useDispatch } from "react-redux";
import Spinner from "../common/Spinner";
import { getMyProfile } from "../../redux/userSlice";
import {
  addWithdrawal,
  getAllWithdrawalByid,
} from "../../redux/withdrawalSlice";
import {
  sendOTP,
  verifyOTP,
  clearOtpErrors,
  clearOtpMessage,
  resetOtpState,
} from "../../redux/otpSlice";
import { X, ShieldCheck, Info, AlertTriangle, ArrowRight, ArrowLeft, Mail, Lock, Sparkles, Coins, Zap } from "lucide-react";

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
      <DialogBackdrop className="fixed inset-0 bg-black/80 backdrop-blur-md transition-opacity" />

      <div className="fixed inset-0 z-10 w-screen overflow-y-auto">
        <div className="flex min-h-full items-center justify-center p-4 text-center sm:p-0">
          <DialogPanel className="relative transform overflow-hidden rounded-3xl nw-glow-border nw-glass text-left transition-all sm:my-8 sm:w-full sm:max-w-lg">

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
                  <Coins className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-2xl font-extrabold text-slate-100 tracking-tight">
                    Withdraw Income
                  </h3>
                  <p className="text-[10px] font-mono font-bold text-cyan-300 uppercase tracking-widest mt-0.5">
                    Encrypted Settlement
                  </p>
                </div>
              </div>

              <div className="mt-6 flex items-center justify-between p-4 rounded-2xl bg-black/35 border border-white/10">
                <span className="text-xs font-mono font-bold text-slate-400 uppercase tracking-widest">Available Balance</span>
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
              {error && (
                <div className="p-4 rounded-xl bg-rose-50 border border-rose-200 text-sm font-bold text-rose-600">
                  {error}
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
                    placeholder="0x..."
                    className="w-full px-4 py-3.5 text-sm font-mono font-bold text-slate-100 rounded-xl bg-[#070b16] border border-white/10 focus:border-cyan-400/50 focus:ring-4 focus:ring-cyan-400/10 outline-none transition-all"
                  />
                  <div className="absolute top-[28px] bottom-0 left-0 w-1 bg-white/10 group-focus-within:bg-cyan-400 rounded-l-xl transition-colors" />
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
                    className="w-full px-4 py-3.5 text-sm font-mono font-black text-slate-100 rounded-xl bg-[#070b16] border border-white/10 focus:border-cyan-400/50 focus:ring-4 focus:ring-cyan-400/10 outline-none transition-all"
                  />
                  <div className="absolute top-[28px] bottom-0 left-0 w-1 bg-white/10 group-focus-within:bg-cyan-400 rounded-l-xl transition-colors" />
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
                      className="mt-0.5 accent-cyan-400 w-4 h-4 shrink-0 rounded"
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
                      className={`w-full py-4 rounded-xl font-black text-sm uppercase tracking-widest transition-all duration-300 flex items-center justify-center gap-2 ${otp.length === 6 && !loading && !withdrawalLoading
                        ? "text-slate-950 bg-gradient-to-r from-cyan-400 via-indigo-400 to-amber-400 shadow-[0_0_20px_rgba(34,211,238,0.25)] hover:opacity-95 hover:-translate-y-0.5 active:scale-95 cursor-pointer"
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
              <span className="font-black uppercase tracking-widest text-slate-400">TOKNIX · SECURE WITHDRAWAL ENGINE</span>
            </div>
          </DialogPanel>
        </div>
      </div>
    </Dialog>
  );
}