import NotepadBinding from "../../../components/common/NotepadBinding";
import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import Spinner from "../../../components/common/Spinner";
import {
  Dialog,
  DialogBackdrop,
  DialogPanel,
} from "@headlessui/react";
import {
  debitAmount,
  clearErrors,
  clearMessage,
} from "../../../redux/withdrawalSlice";
import api from '../../../services/api/axiosInstance';
import { X, ArrowLeft, ShieldCheck, DollarSign } from "lucide-react";

export default function AdminCashHandle({
  HandleCashmodel,
  cashHandle,
  name,
  userId,
  balance,
  roi,
  profitWallet,
}) {
  const dispatch = useDispatch();
  const [open, setOpen] = useState(true);
  const [amount, setAmount] = useState("");
  const [wallet_type, setWallet_type] = useState("profit");
  const [maxamount, setMaxamount] = useState(0);
  const { admin } = useSelector((state) => state.auth);

  // OTP States
  const [step, setStep] = useState(1);
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [otpLoading, setOtpLoading] = useState(false);
  const [otpError, setOtpError] = useState("");
  const [otpSuccess, setOtpSuccess] = useState("");
  const [resendTimer, setResendTimer] = useState(0);
  const [pendingData, setPendingData] = useState(null);

  const { loading, error, message } = useSelector((state) => state.allwithdrawal);

  // Update maxamount based on wallet type
  useEffect(() => {
    if (wallet_type === "business") {
      setMaxamount(balance || 0);
    } else if (wallet_type === "profit") {
      setMaxamount(profitWallet || 0);
    } else if (wallet_type === "working") {
      setMaxamount(roi || 0);
    }
  }, [wallet_type, balance, profitWallet, roi]);

  // Set initial amount for debit
  useEffect(() => {
    if (cashHandle === "debit" && maxamount > 0) {
      setAmount(maxamount.toString());
    }
  }, [maxamount, cashHandle]);

  // Redux error/success handling
  useEffect(() => {
    if (error) {
      alert(error);
      dispatch(clearErrors());
    }

    if (message) {
      alert(message);
      dispatch(clearMessage());
      HandleCashmodel();
      setTimeout(() => {
        window.location.reload();
      }, 2000);
    }
  }, [error, message, dispatch, HandleCashmodel]);

  // Timer effect for resend OTP
  useEffect(() => {
    if (resendTimer > 0) {
      const timer = setTimeout(() => setResendTimer(resendTimer - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [resendTimer]);

  // Send OTP to admin's email
  const sendOTP = async () => {
    try {
      setOtpLoading(true);
      setOtpError("");

      const res = await api.post("/auth/verification", {
        email: admin.email,
      });

      const data = res.data;

      if (data?.success !== false) {
        setStep(2);
        setOtpSuccess(data?.message || "OTP sent successfully to your email");
        setResendTimer(60);
        setTimeout(() => setOtpSuccess(""), 3000);
      } else {
        setOtpError(data?.message || data?.error || "Failed to send OTP");
        setTimeout(() => setOtpError(""), 3000);
        setStep(1);
      }
    } catch (err) {
      console.error("❌ Send OTP error:", err);

      const msg =
        err?.response?.data?.message ||
        err?.response?.data?.error ||
        err?.message ||
        "Network error. Please try again.";

      setOtpError(msg);
      setTimeout(() => setOtpError(""), 3000);
      setStep(1);
    } finally {
      setOtpLoading(false);
    }
  };

  // Verify OTP with axios instance
  const handleVerifyOTP = async () => {
    const otpCode = otp.join("");

    if (otpCode.length !== 6) {
      setOtpError("Please enter complete OTP");
      setTimeout(() => setOtpError(""), 3000);
      return;
    }

    try {
      setOtpLoading(true);
      setOtpError("");

      const payload = {
        email: admin.email,
        otp: otpCode,
      };

      const res = await api.post("/auth/otp-code", payload);
      const data = res.data;

      if (data?.success) {
        setOtpSuccess(data?.message || "OTP verified successfully!");

        setTimeout(() => {
          dispatch(debitAmount({ updatedData: pendingData }));
        }, 500);

        setTimeout(() => {
          window.location.reload();
        }, 2000);
      } else {
        const errorMessage = data?.error || data?.message || "Invalid OTP";
        setOtpError(errorMessage);
        setTimeout(() => setOtpError(""), 3000);
      }
    } catch (err) {
      console.error("❌ OTP verification error:", err);

      const msg =
        err?.response?.data?.error ||
        err?.response?.data?.message ||
        err?.message ||
        "Network error. Please try again.";

      setOtpError(msg);
      setTimeout(() => setOtpError(""), 3000);
    } finally {
      setOtpLoading(false);
    }
  };

  // Handle OTP input with auto-focus
  const handleOtpChange = (index, value) => {
    if (!/^\d*$/.test(value)) return;

    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    if (value && index < 5) {
      setTimeout(() => {
        const nextInput = document.getElementById(`otp-${index + 1}`);
        if (nextInput) {
          nextInput.focus();
        }
      }, 10);
    }
  };

  // Handle OTP paste
  const handleOtpPaste = (e) => {
    e.preventDefault();
    const pastedData = e.clipboardData.getData("text").slice(0, 6);
    if (!/^\d+$/.test(pastedData)) return;

    const newOtp = pastedData.split("").concat(Array(6).fill("")).slice(0, 6);
    setOtp(newOtp);

    const nextEmptyIndex = newOtp.findIndex((digit) => !digit);
    const focusIndex = nextEmptyIndex === -1 ? 5 : nextEmptyIndex;
    setTimeout(() => {
      const input = document.getElementById(`otp-${focusIndex}`);
      if (input) input.focus();
    }, 10);
  };

  // Handle OTP backspace
  const handleOtpKeyDown = (index, e) => {
    if (e.key === "Backspace") {
      if (!otp[index] && index > 0) {
        const newOtp = [...otp];
        newOtp[index - 1] = "";
        setOtp(newOtp);

        setTimeout(() => {
          const prevInput = document.getElementById(`otp-${index - 1}`);
          if (prevInput) prevInput.focus();
        }, 10);
      } else if (otp[index]) {
        const newOtp = [...otp];
        newOtp[index] = "";
        setOtp(newOtp);
      }
    }
  };

  // Form submission with validation
  const handleSaveChanges = async (e) => {
    e.preventDefault();

    if (!amount || amount === "" || amount === "0") {
      return alert("Please enter amount");
    }

    const numAmount = parseFloat(amount);

    if (isNaN(numAmount) || numAmount <= 0) {
      return alert("Please enter a valid amount");
    }

    if (cashHandle === "debit" && !wallet_type) {
      return alert("Please select wallet type");
    }

    if (cashHandle === "debit") {
      if (numAmount > maxamount) {
        return alert(`Amount exceeds limit. Maximum: ${maxamount}`);
      }
      if (numAmount <= 30) {
        return alert("Amount should be greater than 30");
      }
    }

    if (cashHandle === "credit" && numAmount > 10000000000) {
      return alert("Credit amount exceeds maximum limit of 100,000000");
    }

    const confirmed = window.confirm(
      `Are you sure you want to ${cashHandle} ${numAmount} ${cashHandle === "debit"
        ? `from ${name}'s ${wallet_type} wallet`
        : `to ${name}'s account`
      }?`
    );

    if (!confirmed) return;

    const updatedData = {
      amount: numAmount,
      id: userId,
      action: cashHandle,
      wallet_type: cashHandle === "debit" ? wallet_type : "business",
    };

    setPendingData(updatedData);
    await sendOTP();
  };

  const handleBackToForm = () => {
    setStep(1);
    setOtp(["", "", "", "", "", ""]);
    setOtpError("");
    setOtpSuccess("");
    setPendingData(null);
  };

  const getCurrentBalance = () => {
    if (wallet_type === "business") return balance;
    if (wallet_type === "profit") return profitWallet;
    if (wallet_type === "working") return roi;
    return 0;
  };

  return (
    <Dialog
      open={open}
      onClose={loading || otpLoading ? () => { } : HandleCashmodel}
      className="relative z-50 font-sans"
    >
      <DialogBackdrop className="fixed inset-0 bg-[#060a14]/80 backdrop-blur-md transition-opacity" />

      <div className="fixed inset-0 z-50 w-screen overflow-y-auto">
        <div className="flex min-h-full items-center justify-center p-4">
          <DialogPanel className="kx-notepad-host kx-dialog kx-dialog--topup relative w-full max-w-lg rounded-3xl bg-[#070b16] border border-white/10 shadow-[0_0_50px_rgba(0,240,255,0.15)] overflow-hidden text-ink">
<NotepadBinding />

            {/* Top Cyber Accent Line */}
            <div className="h-[2px] w-full bg-gradient-to-r from-bull-light via-gold to-bull-light opacity-80" />

            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-white/10 bg-[#060a14]">
              <div className="flex items-center gap-3.5">
                <div className="w-10 h-10 rounded-2xl bg-bull/15 border border-bull/30 flex items-center justify-center text-bull-light shadow-[0_0_15px_rgba(0,240,255,0.2)] shrink-0">
                  <DollarSign className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg font-heading font-black text-ink uppercase tracking-tight capitalize">
                    {cashHandle} {cashHandle === "debit" ? "From" : "To"} {name}
                  </h3>
                  <p className="text-[10px] font-mono text-muted uppercase tracking-widest mt-0.5">
                    {cashHandle === "debit" ? "Admin Debit Adjustment" : "Admin Credit Disbursal"}
                  </p>
                </div>
              </div>

              <button
                onClick={HandleCashmodel}
                disabled={loading || otpLoading}
                className="w-8 h-8 rounded-full bg-white/5 border border-white/10 hover:border-bull-light flex items-center justify-center text-muted hover:text-ink transition-all cursor-pointer disabled:opacity-50"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Body */}
            <div className="p-6">
              {step === 1 && (
                <form onSubmit={handleSaveChanges} className="space-y-5">
                  <p className="text-xs font-mono text-muted leading-relaxed">
                    {cashHandle === "debit"
                      ? `Debit amount from user's ${wallet_type} wallet`
                      : `Credit amount directly to user's account`
                    }
                  </p>

                  {/* Wallet selector for debit */}
                  {cashHandle === "debit" && (
                    <div className="bg-[#060a14] p-4 border border-white/10 rounded-2xl">
                      <label htmlFor="wallet_type" className="block text-xs font-mono font-extrabold text-muted mb-2 uppercase tracking-widest">
                        Wallet <span className="text-bear">*</span>
                      </label>
                      <select
                        id="wallet_type"
                        name="wallet_type"
                        value={wallet_type}
                        onChange={(e) => setWallet_type(e.target.value)}
                        className="w-full bg-[#070b16] border border-white/10 rounded-2xl px-4 py-3 text-xs font-mono text-ink outline-none focus:border-bull-light transition-all"
                      >
                        <option value="profit">Profit Wallet</option>
                        <option value="business">Active Wallet</option>
                        <option value="working">Trade Wallet</option>
                      </select>
                      <p className="mt-2 text-xs font-mono text-muted">
                        Current Balance: <span className="text-[#4fd8ff] font-bold">${getCurrentBalance()}</span>
                      </p>
                    </div>
                  )}

                  {/* Amount input */}
                  <div className="bg-[#060a14] p-4 border border-white/10 rounded-2xl">
                    <label htmlFor="amount" className="block text-xs font-mono font-extrabold text-muted mb-2 uppercase tracking-widest">
                      Amount <span className="text-bear">*</span>
                    </label>
                    <input
                      id="amount"
                      name="amount"
                      type="number"
                      step="any"
                      min="0"
                      max={cashHandle === "debit" ? maxamount : undefined}
                      value={amount}
                      onChange={(e) => setAmount(e.target.value)}
                      placeholder="Enter amount"
                      required
                      className="w-full bg-[#070b16] border border-white/10 rounded-2xl px-4 py-3 text-lg font-mono font-bold text-[#4fd8ff] placeholder:text-muted/40 outline-none focus:border-bull-light transition-all"
                    />
                    {cashHandle === "debit" && (
                      <p className="mt-2 text-[11px] font-mono text-muted">
                        Max: <span className="text-[#4fd8ff] font-bold">${maxamount}</span> | Min: <span className="text-bull-light font-bold">$31</span>
                      </p>
                    )}
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-3 pt-2">
                    <button
                      type="button"
                      onClick={HandleCashmodel}
                      disabled={otpLoading || loading}
                      className="flex-1 py-3.5 rounded-2xl text-xs font-heading font-black uppercase tracking-wider bg-[#060a14] border border-white/10 hover:border-white/30 text-muted transition-all cursor-pointer disabled:opacity-50"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      disabled={otpLoading || loading}
                      className="flex-1 py-3.5 rounded-2xl text-xs font-heading font-black uppercase tracking-wider bg-gradient-to-r from-bull via-bull-light to-[#2f8bff] text-abyss shadow-lg hover:shadow-[0_0_25px_rgba(0,240,255,0.3)] transition-all cursor-pointer disabled:opacity-50 flex items-center justify-center"
                    >
                      {otpLoading ? <Spinner /> : "Continue →"}
                    </button>
                  </div>
                </form>
              )}

              {step === 2 && (
                <div className="space-y-5">
                  <button
                    onClick={handleBackToForm}
                    disabled={otpLoading || loading}
                    className="text-xs font-mono text-bull-light hover:underline flex items-center gap-1.5 cursor-pointer bg-transparent border-none outline-none"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    Back to form
                  </button>

                  <div className="text-center">
                    <h4 className="text-lg font-heading font-black text-ink uppercase tracking-tight">Verify Email</h4>
                    <p className="text-xs font-mono text-muted mt-1">
                      Enter the 6-digit code sent to <strong className="text-[#4fd8ff]">{admin?.email}</strong>
                    </p>
                  </div>

                  {otpError && (
                    <div className="p-3.5 rounded-2xl bg-bear/15 border border-bear/30 text-xs font-mono text-bear text-center font-bold">
                      {otpError}
                    </div>
                  )}
                  {otpSuccess && (
                    <div className="p-3.5 rounded-2xl bg-emerald-500/15 border border-emerald-500/30 text-xs font-mono text-emerald-400 text-center font-bold">
                      {otpSuccess}
                    </div>
                  )}

                  {/* OTP Input */}
                  <div className="flex justify-center gap-2">
                    {otp.map((digit, index) => (
                      <input
                        key={index}
                        id={`otp-${index}`}
                        type="text"
                        inputMode="numeric"
                        maxLength={1}
                        value={digit}
                        onChange={(e) => handleOtpChange(index, e.target.value)}
                        onKeyDown={(e) => handleOtpKeyDown(index, e)}
                        onPaste={index === 0 ? handleOtpPaste : undefined}
                        disabled={otpLoading || loading}
                        className="w-11 h-14 text-center text-xl font-mono font-black bg-[#060a14] border border-white/10 rounded-2xl text-[#4fd8ff] focus:border-bull-light outline-none transition-all disabled:opacity-50"
                      />
                    ))}
                  </div>

                  {/* Resend OTP */}
                  <div className="text-center text-xs font-mono">
                    {resendTimer > 0 ? (
                      <span className="text-muted">
                        Resend code in <strong className="text-[#4fd8ff]">{resendTimer}s</strong>
                      </span>
                    ) : (
                      <button
                        onClick={sendOTP}
                        disabled={otpLoading || loading}
                        className="text-bull-light hover:underline font-bold bg-transparent border-none cursor-pointer"
                      >
                        Resend OTP
                      </button>
                    )}
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-3 pt-2">
                    <button
                      type="button"
                      onClick={HandleCashmodel}
                      disabled={otpLoading || loading}
                      className="flex-1 py-3.5 rounded-2xl text-xs font-heading font-black uppercase tracking-wider bg-[#060a14] border border-white/10 hover:border-white/30 text-muted transition-all cursor-pointer disabled:opacity-50"
                    >
                      Cancel
                    </button>
                    <button
                      onClick={handleVerifyOTP}
                      disabled={otpLoading || loading || otp.some(d => !d)}
                      className="flex-1 py-3.5 rounded-2xl text-xs font-heading font-black uppercase tracking-wider bg-gradient-to-r from-bull via-bull-light to-[#2f8bff] text-abyss shadow-lg hover:shadow-[0_0_25px_rgba(0,240,255,0.3)] transition-all cursor-pointer disabled:opacity-50 flex items-center justify-center"
                    >
                      {otpLoading || loading ? <Spinner /> : "Verify & Process"}
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Footer */}
            <div className="bg-[#060a14] px-6 py-4 border-t border-white/10 text-[10px] font-mono text-muted text-center flex items-center justify-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>VYRONEX · ADMIN DISBURSAL ENGINE</span>
            </div>
          </DialogPanel>
        </div>
      </div>
    </Dialog>
  );
}