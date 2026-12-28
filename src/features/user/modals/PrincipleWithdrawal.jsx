import {
  getAllWithdrawalByid,
  WithdrawalPrinciple,
} from "../../../redux/withdrawalSlice";
import {
  sendOTP,
  verifyOTP,
} from "../../../redux/otpSlice";
import { Dialog, DialogBackdrop, DialogPanel, DialogTitle } from "@headlessui/react";
import { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import Spinner from "../../../components/common/Spinner";
import { getMyProfile } from "../../../redux/userSlice";
import api from '../../../services/api/axiosInstance';
import { selectUser } from "../../../redux/authSlice";

export default function PrincipleWithdrawal({ openModel, modelClose }) {
  const dispatch = useDispatch();

  const auth = useSelector(selectUser);
  const { myprofile: singleuser } = useSelector((state) => state.users);
  const { singleWithdrawal } = useSelector((state) => state.allwithdrawal);

  const [isOTPRequested, setIsOTPRequested] = useState(false);
  const [otp, setOtp] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [bep20Address, setBep20Address] = useState("");
  const [agreeToBep20, setAgreeToBep20] = useState(false);
  const [acknowledged, setAcknowledged] = useState(false);
  const [hasPendingPrincipleWithdrawal, setHasPendingPrincipleWithdrawal] = useState(false);

  // Backend se aayega
  const [principleAmount, setPrincipleAmount] = useState(0);
  const [daysRemaining, setDaysRemaining] = useState(null);
  const [canWithdraw, setCanWithdraw] = useState(false);
  const [withdrawalInfo, setWithdrawalInfo] = useState(null);

  // Backend se principle amount fetch karo
  const fetchPrincipleAmount = async (id) => {
    try {
      const res = await api.get(`/withdrawalrequest/principle/info/${id}`);
      const data = res.data;

      if (data?.success) {
        setPrincipleAmount(data.principleAmount);
        setCanWithdraw(true);
        setDaysRemaining(null);
        setWithdrawalInfo(data);
      }
    } catch (err) {
      const errData = err?.response?.data;
      if (errData?.daysRemaining) {
        setDaysRemaining(errData.daysRemaining);
        setCanWithdraw(false);
      }
      console.log("Principle info error:", errData?.message || err.message);
    }
  };

  useEffect(() => {
    if (singleuser) {
      const walletAddress = singleuser?.wallet_address || singleuser?.bep20 || "";
      if (walletAddress) setBep20Address(walletAddress);
    }
  }, [singleuser]);

  useEffect(() => {
    if (Array.isArray(singleWithdrawal)) {
      const pendingExists = singleWithdrawal.some(
        (w) => w.status === "pending" && w.type === "principle"
      );
      setHasPendingPrincipleWithdrawal(pendingExists);
    }
  }, [singleWithdrawal]);

  useEffect(() => {
    dispatch(getMyProfile());
    dispatch(getAllWithdrawalByid());

    if (auth?.id) {
      fetchPrincipleAmount(auth.id);
    }
  }, [dispatch, auth?.id]);

  useEffect(() => {
    // OTP error/success clear
    if (error) {
      const t = setTimeout(() => setError(""), 4000);
      return () => clearTimeout(t);
    }
  }, [error]);

  const handleOTPChange = (e) => setOtp(e.target.value);
  const handleBep20Change = (e) => setBep20Address(e.target.value);
  const handleCheckboxChange = (e) => setAgreeToBep20(e.target.checked);

  const requestOTP = async () => {
    if (hasPendingPrincipleWithdrawal) {
      alert("⚠️ You have a pending principle withdrawal request.");
      return;
    }

    if (!canWithdraw) {
      setError(`You cannot withdraw yet. ${daysRemaining} days remaining.`);
      return;
    }

    if (!bep20Address) {
      setError("Please enter your BEP20 address");
      return;
    }

    if (!agreeToBep20) {
      setError("Please confirm your BEP20 address");
      return;
    }

    if (!acknowledged) {
      setError("Please acknowledge the withdrawal conditions");
      return;
    }

    const emailToUse = singleuser?.email || auth?.email;
    if (!emailToUse) {
      setError("Email not found. Please refresh and try again.");
      return;
    }

    if (!auth?.id) {
      setError("User ID not found. Please login again.");
      return;
    }

    dispatch(sendOTP({ userId: auth.id, email: emailToUse }));
    setIsOTPRequested(true);
    setError("");
  };

  const verifyAndSubmit = async (e) => {
    e.preventDefault();

    if (!auth?.id) {
      setError("User session expired. Please login again.");
      return;
    }

    try {
      setLoading(true);

      // OTP verify karo
      const response = await dispatch(verifyOTP({ userId: auth.id, otp }));

      if (response?.payload?.success) {

        // Sirf user_id aur bep20usdt bhejna hai — amount backend calculate karega
        const allValues = {
          user_id: auth.id,
          bep20usdt: bep20Address,
        };

        const withdrawalResult = await dispatch(WithdrawalPrinciple({ values: allValues }));

        if (withdrawalResult.meta.requestStatus === 'fulfilled') {
          modelClose();
          setOtp("");
          setIsOTPRequested(false);
          setAgreeToBep20(false);
          setBep20Address("");
          setAcknowledged(false);
        } else {
          setError(withdrawalResult.payload || "Withdrawal submission failed");
        }
      } else {
        setError("OTP verification failed. Please try again.");
      }
    } catch (err) {
      setError(err?.response?.data?.message || "An error occurred");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={!!openModel} onClose={modelClose} className="relative z-50">
      <DialogBackdrop transition className="fixed inset-0 bg-slate-950/75 backdrop-blur-lg transition-opacity duration-300 data-[closed]:opacity-0" />
      <div className="fixed inset-0 z-50 w-screen overflow-y-auto hide-scrollbar">
        <div className="flex min-h-full items-center justify-center p-4">
          <DialogPanel
            transition
            className="kx-dialog kx-dialog--withdraw relative transform rounded-3xl p-[1.5px] bg-gradient-to-br from-amber-300/70 via-cyan-400/60 to-emerald-400/70 shadow-[0_0_55px_-10px_rgba(34,211,238,0.4)] text-left transition-all duration-300 ease-out data-[closed]:scale-95 data-[closed]:opacity-0 data-[closed]:translate-y-4 sm:my-8 sm:w-full sm:max-w-lg"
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
            <div className="relative border-b border-white/10 px-6 py-5 overflow-hidden">
              <div className="pr-10">
                <DialogTitle as="h3" className="text-[20px] font-extrabold nw-text-gradient tracking-wider uppercase m-0">Principal withdrawal</DialogTitle>
                <p className="text-[10px] font-mono text-slate-400 tracking-[3px] mt-1 uppercase">Withdrawal request</p>

                {/* Amount Pill */}
                <div className="inline-flex items-center gap-2 bg-cyan-500/10 border border-cyan-400/25 rounded-full px-3.5 py-1.5 mt-3">
                  <div className="w-[7px] h-[7px] rounded-full bg-cyan-400 animate-pulse" />
                  <span className="text-xs font-mono text-cyan-300 tracking-wider">
                    PRINCIPLE WALLET: <span className="text-slate-100 font-bold">${canWithdraw ? principleAmount.toFixed(2) : "0.00"}</span>
                  </span>
                </div>
              </div>
              <button
                onClick={modelClose}
                className="absolute top-[18px] right-[20px] bg-white/[0.04] border border-white/10 rounded-xl w-8 h-8 flex items-center justify-center text-slate-300 hover:text-white hover:border-cyan-400/50 transition-colors cursor-pointer"
              >
                ✕
              </button>
            </div>

            <div className="p-6">

              {/* Info Box Details */}
              {withdrawalInfo && canWithdraw && (
                <div className="bg-amber-500/10 border border-amber-400/25 border-l-4 border-l-amber-400 rounded-r-xl p-4 flex gap-3 items-start mb-6">
                  <div className="mt-1 text-xs text-slate-400 space-y-1.5 w-full">
                    <div className="flex justify-between items-center">
                      <span>Original Plan:</span>
                      <span className="text-slate-100 font-semibold">${withdrawalInfo.originalPlan}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span>ROI Taken (Deducted):</span>
                      <span className="text-rose-400 font-semibold">-${withdrawalInfo.roiDeducted}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span>Activation Days:</span>
                      <span className="text-amber-400 font-semibold">{withdrawalInfo.daysSinceActivation} days</span>
                    </div>
                  </div>
                </div>
              )}

              {/* 45 din nahi hue toh warning */}
              {!canWithdraw && daysRemaining !== null && (
                <div className="bg-amber-500/10 border border-amber-400/30 rounded-xl p-4 flex gap-3 items-start mb-6">
                  <svg className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
                  </svg>
                  <div>
                    <h4 className="text-[13px] font-bold text-amber-300 m-0">Withdrawal Locked</h4>
                    <p className="text-xs text-amber-200/80 mt-1 leading-relaxed">
                      Withdrawal is available after 45 days.
                      <span className="block font-bold text-amber-300 mt-1">{daysRemaining} days remaining</span>
                    </p>
                  </div>
                </div>
              )}

              {/* 45 din ho gaye toh green */}
              {canWithdraw && (
                <div className="bg-emerald-500/10 border border-emerald-400/30 rounded-xl p-4 flex gap-3 items-start mb-6">
                  <svg className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <div>
                    <h4 className="text-[13px] font-bold text-emerald-300 m-0">Withdrawal Available</h4>
                    <p className="text-xs text-slate-300 mt-1 leading-relaxed">
                      The 45-day lock period is complete. You can now withdraw your principle.
                    </p>
                  </div>
                </div>
              )}

              {/* Pending warning */}
              {hasPendingPrincipleWithdrawal && (
                <div className="bg-amber-500/10 border border-amber-400/30 rounded-xl p-4 flex gap-3 items-start mb-6">
                  <svg className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                  </svg>
                  <div>
                    <h4 className="text-[13px] font-bold text-amber-300 m-0">Pending Principal withdrawal</h4>
                    <p className="text-xs text-amber-200/80 mt-1 leading-relaxed">
                      You have a pending request. Please wait for it to be processed.
                    </p>
                  </div>
                </div>
              )}

              {!isOTPRequested ? (
                <form className="space-y-6">

                  {/* BEP20 Address */}
                  <div className="mb-6">
                    <label htmlFor="bep20usdt" className="block text-[11px] font-bold text-cyan-300 uppercase tracking-[1.5px] mb-2 font-mono">
                      BEP-20 USDT Address
                    </label>
                    <input
                      type="text"
                      id="bep20usdt"
                      className="w-full bg-[#070b16] border border-white/10 rounded-xl px-4 py-3.5 text-sm text-slate-100 placeholder-slate-500 outline-none focus:border-cyan-400/50 focus:ring-4 focus:ring-cyan-400/10 transition-all disabled:opacity-50 disabled:cursor-not-allowed font-mono"
                      placeholder="Enter your BEP20 USDT wallet address"
                      value={bep20Address}
                      onChange={handleBep20Change}
                      disabled={hasPendingPrincipleWithdrawal || !canWithdraw}
                    />
                    <div className="flex items-center gap-3 mt-3 px-3 py-2.5 bg-white/[0.03] border border-white/10 rounded-xl">
                      <input
                        id="agreeToBep20"
                        type="checkbox"
                        checked={agreeToBep20}
                        onChange={handleCheckboxChange}
                        disabled={hasPendingPrincipleWithdrawal || !canWithdraw}
                        className="w-4 h-4 rounded border-white/20 bg-[#070b16] text-cyan-400 focus:ring-cyan-400 accent-cyan-400 cursor-pointer"
                      />
                      <label htmlFor="agreeToBep20" className="text-xs text-slate-300 cursor-pointer select-none">
                        I confirm my BEP-20 USDT address is correct
                      </label>
                    </div>
                  </div>

                  {/* Amount — readonly, backend se */}
                  <div className="mb-6">
                    <label htmlFor="amount" className="block text-[11px] font-bold text-cyan-300 uppercase tracking-[1.5px] mb-2 font-mono">
                      Withdrawable Amount
                    </label>
                    <div className="relative">
                      <span className="absolute left-4 top-1/2 -translate-y-1/2 text-sm font-bold text-amber-400">$</span>
                      <input
                        id="amount"
                        type="text"
                        value={canWithdraw ? principleAmount.toFixed(2) : "0.00"}
                        disabled
                        className="w-full bg-[#070b16] border border-white/10 rounded-xl pl-8 pr-4 py-3.5 text-lg font-bold text-amber-400 cursor-not-allowed opacity-90"
                      />
                    </div>
                  </div>

                  {/* Warning box */}
                  <div className="bg-amber-500/10 border border-amber-400/25 border-l-4 border-l-amber-400 rounded-r-xl p-4 mb-6">
                    <div className="flex items-start gap-3">
                      <svg className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                      </svg>
                      <div>
                        <h4 className="text-[13px] font-bold text-amber-300 m-0">Important Conditions</h4>
                        <ul className="mt-2 space-y-1.5 text-xs text-slate-300 list-disc pl-4">
                          <li>Account will become <span className="text-amber-300 font-semibold">inactive</span> after withdrawal</li>
                          <li>ROI already taken is deducted from principle</li>
                          <li>Future income & commissions will be disabled</li>
                        </ul>
                      </div>
                    </div>
                    <div className="mt-4 flex items-center gap-3 px-3 py-2 bg-[#070b16]/70 border border-white/10 rounded-lg">
                      <input
                        id="acknowledge"
                        type="checkbox"
                        className="w-4 h-4 rounded border-white/20 bg-[#070b16] text-amber-400 focus:ring-amber-400 accent-amber-400 cursor-pointer"
                        checked={acknowledged}
                        onChange={() => setAcknowledged(!acknowledged)}
                        disabled={hasPendingPrincipleWithdrawal || !canWithdraw}
                      />
                      <label htmlFor="acknowledge" className="text-xs text-slate-300 cursor-pointer select-none">
                        I understand and accept these conditions
                      </label>
                    </div>
                  </div>

                  {error && (
                    <div className="bg-rose-500/10 border border-rose-400/30 rounded-xl p-4 mb-6">
                      <p className="text-sm text-rose-300 m-0">{error}</p>
                    </div>
                  )}

                  <button
                    type="button"
                    disabled={
                      !acknowledged ||
                      !agreeToBep20 ||
                      !bep20Address ||
                      !canWithdraw ||
                      hasPendingPrincipleWithdrawal
                    }
                    onClick={requestOTP}
                    className="w-full py-4 rounded-xl font-black text-sm tracking-[1.5px] uppercase transition-all cursor-pointer
                      disabled:bg-white/[0.04] disabled:text-slate-500 disabled:cursor-not-allowed
                      enabled:bg-gradient-to-r enabled:from-cyan-400 enabled:via-indigo-400 enabled:to-amber-400 enabled:text-slate-950 enabled:shadow-lg enabled:hover:opacity-95"
                  >
                    {hasPendingPrincipleWithdrawal
                      ? "Pending Withdrawal Exists"
                      : !canWithdraw
                        ? `${daysRemaining} Days Remaining`
                        : "Proceed to Verification →"}
                  </button>
                  <p className="text-center text-[10px] tracking-[4px] text-slate-500 mt-6 uppercase">Kryvex · SECURE WITHDRAWAL</p>
                </form>
              ) : (
                <form className="space-y-6" onSubmit={verifyAndSubmit}>

                  {/* Summary Card */}
                  <div className="bg-white/[0.03] border border-white/10 rounded-xl p-5 space-y-3">
                    <div className="flex justify-between items-center text-sm">
                      <span className="text-slate-400">Withdrawal Amount:</span>
                      <span className="text-amber-400 font-bold">${principleAmount.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between items-center text-sm">
                      <span className="text-slate-400">Admin Charge:</span>
                      <span className="text-rose-400 font-bold">$0.00</span>
                    </div>
                    <div className="pt-3 border-t border-white/10 flex justify-between items-center">
                      <span className="text-amber-300 font-bold">Net Payable:</span>
                      <span className="text-amber-400 text-xl font-bold">${principleAmount.toFixed(2)}</span>
                    </div>
                    <div className="mt-2 pt-2 text-[10px] text-slate-400 font-mono break-all text-center">
                      ADDRESS: {bep20Address}
                    </div>
                  </div>

                  {/* OTP Input */}
                  <div className="text-center">
                    <label htmlFor="otp" className="block text-[11px] font-bold text-cyan-300 uppercase tracking-[1.5px] mb-4 font-mono">
                      Enter 6-Digit OTP
                    </label>
                    <input
                      id="otp"
                      type="text"
                      placeholder="· · · · · ·"
                      value={otp}
                      onChange={handleOTPChange}
                      maxLength={6}
                      required
                      className="w-full bg-[#070b16] border border-white/10 rounded-2xl p-5 text-3xl text-cyan-300 font-bold tracking-[12px] text-center outline-none focus:border-cyan-400/50 focus:ring-4 focus:ring-cyan-400/15 transition-all placeholder-slate-600"
                    />

                    {/* Progress dots */}
                    <div className="flex justify-center gap-2.5 mt-4">
                      {[0, 1, 2, 3, 4, 5].map((i) => (
                        <div
                          key={i}
                          className={`w-2 h-2 rounded-full transition-all duration-300 ${i < otp.length ? "bg-cyan-400 shadow-[0_0_8px_rgba(34,211,238,0.8)]" : "bg-white/10"
                            }`}
                        />
                      ))}
                    </div>

                    <p className="mt-4 text-xs text-slate-400">
                      OTP sent to <span className="text-cyan-300 font-semibold">{singleuser?.email || auth?.email}</span>
                    </p>
                  </div>

                  {error && (
                    <div className="bg-rose-500/10 border border-rose-400/30 rounded-xl p-4">
                      <p className="text-rose-300 text-sm m-0">{error}</p>
                    </div>
                  )}

                  <div className="space-y-3">
                    <button
                      type="submit"
                      disabled={otp.length !== 6 || loading}
                      className="w-full py-4 rounded-xl font-black text-sm tracking-[1.5px] uppercase transition-all cursor-pointer
                        disabled:bg-white/[0.04] disabled:text-slate-500 disabled:cursor-not-allowed
                        enabled:bg-gradient-to-r enabled:from-cyan-400 enabled:via-indigo-400 enabled:to-amber-400 enabled:text-slate-950 enabled:shadow-lg enabled:hover:opacity-95"
                    >
                      {loading ? <Spinner /> : "Submit Withdrawal →"}
                    </button>

                    <div className="flex gap-3">
                      <button
                        type="button"
                        onClick={() => { setIsOTPRequested(false); setOtp(""); }}
                        className="flex-1 py-3 bg-white/[0.04] border border-white/10 text-slate-300 rounded-xl text-sm font-semibold hover:bg-white/10 transition-all cursor-pointer"
                      >
                        ← Back
                      </button>
                      <button
                        type="button"
                        onClick={requestOTP}
                        disabled={loading}
                        className="flex-1 py-3 bg-white/[0.04] border border-white/10 text-slate-300 rounded-xl text-sm font-semibold hover:bg-white/10 transition-all disabled:opacity-50 cursor-pointer"
                      >
                        Resend OTP
                      </button>
                    </div>
                  </div>
                  <p className="text-center text-[10px] tracking-[4px] text-slate-500 mt-6 uppercase">Kryvex · SECURE WITHDRAWAL</p>
                </form>
              )}
            </div>
            </div>
          </DialogPanel>
        </div>
      </div>
    </Dialog>
  );
}