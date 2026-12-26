// import {
//   addROIWithdrawal,
//   getAllWithdrawalByid,
// } from "../../redux/withdrawalSlice";
// import { Dialog, DialogBackdrop, DialogPanel } from "@headlessui/react";
// import React, { useState, useEffect } from "react";
// import { useSelector, useDispatch } from "react-redux";
// import Spinner from "../common/Spinner";
// import { getMyProfile } from "../../redux/userSlice";
// import {
//   sendOTP,
//   verifyOTP,
//   clearOtpErrors,
//   clearOtpMessage,
//   resetOtpState,
// } from "../../redux/otpSlice";
// import { X, ShieldCheck, Info, AlertTriangle, ArrowRight, ArrowLeft, Mail } from "lucide-react";

// export default function ROIWithdrawalConfirmation({ openModel, modelClose }) {
//   const dispatch = useDispatch();
//   const { auth } = useSelector((state) => state.auth);
//   const { singleWithdrawal } = useSelector((state) => state.allwithdrawal);
//   const { loading, success, error: otpErr, message } = useSelector((state) => state.otp);
//   const { myprofile: singleuser } = useSelector((state) => state.users);

//   const withdrawalState = useSelector(
//     (state) => state.withdrawal || state.allwithdrawal || state.staff || {},
//   );
//   const withdrawalError = withdrawalState.error;
//   const withdrawalLoading = withdrawalState.loading;
//   const withdrawalMessage = withdrawalState.message;

//   const [values, setValues] = useState({});
//   const [isOTPRequested, setIsOTPRequested] = useState(false);
//   const [otp, setOtp] = useState("");
//   const [maxAmount, setMaxAmount] = useState(0);
//   const [agreeToBep20, setAgreeToBep20] = useState(false);
//   const [bep20Address, setBep20Address] = useState("");
//   const [hasPendingWithdrawal, setHasPendingWithdrawal] = useState(false);

//   // Ab sirf Monday ko hi withdrawal allowed hai
//   const today = new Date();
//   const dayOfWeek = today.getDay(); // 0=Sun, 1=Mon, 2=Tue, ...
//   const isAllowedDate = dayOfWeek === 1; // 1 = Monday

//   useEffect(() => {
//     dispatch(getMyProfile());
//     dispatch(getAllWithdrawalByid());
//     if (otpErr) { const t = setTimeout(() => dispatch(clearOtpErrors()), 3000); return () => clearTimeout(t); }
//     if (success) { const t = setTimeout(() => dispatch(clearOtpMessage()), 3000); return () => clearTimeout(t); }
//   }, [dispatch, otpErr, success]);

//   useEffect(() => {
//     if (singleuser) {
//       const nonWorking = parseFloat(singleuser?.non_working) || 0;
//       setMaxAmount(nonWorking);
//       const wa = singleuser?.wallet_address || singleuser?.bep20_address || "";
//       if (wa) setBep20Address(wa);
//     }
//     if (Array.isArray(singleWithdrawal)) {
//       setHasPendingWithdrawal(
//         singleWithdrawal.some(
//           (w) => w.status === "pending" && (w.type === "ROI" || w.type === "working"),
//         ),
//       );
//     }
//   }, [singleuser, singleWithdrawal]);

//   useEffect(() => {
//     if (!openModel) {
//       setIsOTPRequested(false);
//       setOtp("");
//       setValues({});
//       setAgreeToBep20(false);
//       setBep20Address("");
//       dispatch(resetOtpState());
//     }
//   }, [openModel, dispatch]);

//   const isReady =
//     values.amount &&
//     agreeToBep20 &&
//     bep20Address &&
//     parseFloat(values.amount) >= 10 &&
//     parseFloat(values.amount) <= maxAmount &&
//     isAllowedDate &&
//     maxAmount > 0 &&
//     !loading &&
//     !hasPendingWithdrawal;

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setValues((p) => ({ ...p, [name]: value }));
//   };

//   const handleOTPChange = (e) => {
//     const v = e.target.value.replace(/\D/g, "");
//     if (v.length <= 6) setOtp(v);
//   };

//   const requestOTP = async () => {
//     if (hasPendingWithdrawal) { alert("You have a pending withdrawal. Please wait."); return; }
//     if (!isAllowedDate) { alert("Withdrawals are only allowed on Monday."); return; }
//     try {
//       const result = await dispatch(sendOTP({ userId: auth?.id, email: singleuser?.email }));
//       if (result.meta.requestStatus === "fulfilled") setIsOTPRequested(true);
//     } catch (e) { console.error("❌ ROI - Failed to send OTP:", e); }
//   };

//   const verifyAndSubmit = async (e) => {
//     e.preventDefault();
//     try {
//       const result = await dispatch(verifyOTP({ userId: auth?.id, otp }));
//       if (result.meta.requestStatus === "fulfilled") {
//         const allValues = {
//           ...values,
//           bep20usdt: bep20Address,
//           user_id: auth?.id,
//           type: "ROI",
//           income_type: "non_working",
//         };
//         const wr = await dispatch(addROIWithdrawal({ values: allValues }));
//         if (wr.type === "withdrawal/addROI/rejected") return;
//         if (wr.meta.requestStatus === "fulfilled") {
//           modelClose();
//           setOtp("");
//           setIsOTPRequested(false);
//           setValues({});
//           setAgreeToBep20(false);
//           setBep20Address("");
//         }
//       }
//     } catch (e) { console.error("❌ ROI - An error occurred:", e); }
//   };

//   const getButtonLabel = () => {
//     if (loading) return <Spinner />;
//     if (hasPendingWithdrawal) return "Pending Withdrawal Exists";
//     if (maxAmount <= 0) return "No Amount Available";
//     if (!isAllowedDate) return "Only Allowed on Monday";
//     return "Request OTP →";
//   };

//   return (
//     <Dialog open={openModel} onClose={modelClose} className="relative z-50 font-sans">
//       <DialogBackdrop className="fixed inset-0 bg-[#02050c]/90 backdrop-blur-2xl transition-all duration-300" />

//       <div className="fixed inset-0 z-10 w-screen overflow-y-auto">
//         <div className="flex min-h-full items-center justify-center p-3 sm:p-6">
//           {/* Cyber Glass Clip-Path Container with Neon Glow */}
//           <div className="relative w-full max-w-lg filter drop-shadow-[0_0_35px_rgba(0,210,255,0.45)]">
//             <div
//               className="p-[2px] bg-gradient-to-b from-cyan-300 via-cyan-500 to-cyan-400"
//               style={{
//                 clipPath: "polygon(0 20px, 20px 0, calc(50% - 64px) 0, calc(50% - 48px) 12px, calc(50% + 48px) 12px, calc(50% + 64px) 0, calc(100% - 20px) 0, 100% 20px, 100% calc(50% - 36px), calc(100% - 10px) calc(50% - 24px), calc(100% - 10px) calc(50% + 24px), 100% calc(50% + 36px), 100% calc(100% - 20px), calc(100% - 20px) 100%, 20px 100%, 0 calc(100% - 20px), 0 calc(50% + 36px), 10px calc(50% + 24px), 10px calc(50% - 24px), 0 calc(50% - 36px))"
//               }}
//             >
//               <DialogPanel
//                 className="relative w-full bg-[#070d1a]/95 backdrop-blur-2xl text-ink overflow-hidden transition-all"
//                 style={{
//                   clipPath: "polygon(0 20px, 20px 0, calc(50% - 64px) 0, calc(50% - 48px) 12px, calc(50% + 48px) 12px, calc(50% + 64px) 0, calc(100% - 20px) 0, 100% 20px, 100% calc(50% - 36px), calc(100% - 10px) calc(50% - 24px), calc(100% - 10px) calc(50% + 24px), 100% calc(50% + 36px), 100% calc(100% - 20px), calc(100% - 20px) 100%, 20px 100%, 0 calc(100% - 20px), 0 calc(50% + 36px), 10px calc(50% + 24px), 10px calc(50% - 24px), 0 calc(50% - 36px))"
//                 }}
//               >
//                 {/* Glossy Top Bevel Highlight */}
//                 <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-300/80 to-transparent pointer-events-none" />
//                 <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-cyan-400/40 to-transparent pointer-events-none" />

//                 {/* Ambient Background Tech Glows */}
//                 <div className="absolute -top-24 -right-24 w-64 h-64 bg-cyan-500/15 rounded-full blur-3xl pointer-events-none" />
//                 <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-blue-600/15 rounded-full blur-3xl pointer-events-none" />

//                 {/* Top Notch Styling (Image 3 HUD Top) */}
//                 <div className="mx-auto w-32 h-1.5 bg-cyan-400/40 rounded-b-full shadow-[0_0_10px_rgba(0,240,255,0.8)]" />

//                 {/* Header */}
//                 <div className="px-6 pt-5 pb-4 text-center relative z-10">
//                   <button
//                     type="button"
//                     onClick={(e) => {
//                       e.preventDefault();
//                       e.stopPropagation();
//                       if (typeof modelClose === "function") modelClose();
//                     }}
//                     className="absolute right-6 top-5 w-9 h-9 rounded-2xl bg-white/5 border border-white/10 hover:border-cyan-400/60 hover:bg-cyan-500/15 flex items-center justify-center text-slate-300 hover:text-white transition-all cursor-pointer shadow-inner z-50 pointer-events-auto"
//                   >
//                     <X className="w-4 h-4 pointer-events-none" />
//                   </button>

//                   <h3 className="text-2xl font-heading font-black text-white uppercase tracking-tight drop-shadow-[0_0_15px_rgba(0,210,255,0.5)]">
//                     ROI Withdrawal
//                   </h3>
//                   <p className="text-[10px] font-mono font-extrabold uppercase tracking-widest text-slate-400 mt-0.5">
//                     ROI · Secure Transaction Engine
//                   </p>

//                   <div className="inline-flex items-center gap-2 mt-3 px-4 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-400/40 text-cyan-300 font-mono text-xs shadow-[0_0_15px_rgba(0,240,255,0.2)]">
//                     <span className="relative flex h-2 w-2">
//                       <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
//                       <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-400"></span>
//                     </span>
//                     <span>ROI WALLET: <strong className="text-white">${maxAmount}</strong></span>
//                   </div>
//                 </div>

//                 {/* Body */}
//                 <div className="px-6 py-4 space-y-4 relative z-10">
//                   {/* Alerts */}
//                   {message && (
//                     <div className="p-3.5 rounded-2xl bg-emerald-500/15 border border-emerald-500/30 text-xs font-mono font-bold text-emerald-400 backdrop-blur-md shadow-[0_0_20px_rgba(16,185,129,0.15)]">
//                       {message}
//                     </div>
//                   )}
//                   {withdrawalMessage && (
//                     <div className="p-3.5 rounded-2xl bg-emerald-500/15 border border-emerald-500/30 text-xs font-mono font-bold text-emerald-400 backdrop-blur-md shadow-[0_0_20px_rgba(16,185,129,0.15)]">
//                       {withdrawalMessage}
//                     </div>
//                   )}
//                   {otpErr && (
//                     <div className="p-3.5 rounded-2xl bg-rose-500/15 border border-rose-500/30 text-xs font-mono font-bold text-rose-400 backdrop-blur-md">
//                       {otpErr}
//                     </div>
//                   )}
//                   {withdrawalError && (
//                     <div className="p-3.5 rounded-2xl bg-rose-500/15 border border-rose-500/30 text-xs font-mono text-bold text-rose-400 backdrop-blur-md space-y-1">
//                       <p className="font-bold">Withdrawal Error</p>
//                       <p>{withdrawalError}</p>
//                     </div>
//                   )}
//                   {hasPendingWithdrawal && (
//                     <div className="p-3.5 rounded-2xl bg-amber-500/15 border border-amber-500/30 text-xs font-mono text-amber-300 flex items-start gap-3 backdrop-blur-md shadow-[0_0_20px_rgba(245,158,11,0.15)]">
//                       <AlertTriangle className="w-5 h-5 shrink-0 mt-0.5 text-amber-400" />
//                       <div>
//                         <p className="font-bold uppercase tracking-wider">Pending Withdrawal</p>
//                         <p className="text-[11px] text-slate-300 mt-0.5">Please wait for your existing request to be processed.</p>
//                       </div>
//                     </div>
//                   )}

//                   {!isOTPRequested ? (
//                     <div className="space-y-4">
//                       {/* 2-COLUMN BOXES: inputs inside boxes, text content below */}
//                       <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
//                         {/* Terms box → BEP-20 Address */}
//                         <div className="p-3.5 rounded-2xl bg-cyan-950/25 border border-cyan-400/30 text-xs font-mono text-slate-300 flex flex-col gap-2 shadow-[inset_0_0_15px_rgba(0,240,255,0.08)]">
//                           <div className="flex items-center gap-2 text-cyan-400 font-bold">
//                             <Info className="w-4 h-4 shrink-0 text-cyan-400" />
//                           </div>
//                           <label className="block text-[10px] font-mono font-extrabold uppercase tracking-widest text-slate-400">
//                             BEP-20 USDT ADDRESS
//                           </label>
//                           <input
//                             type="text"
//                             name="bep20usdt"
//                             value={bep20Address}
//                             onChange={(e) => setBep20Address(e.target.value)}
//                             disabled={true}
//                             placeholder="0x..."
//                             className="w-full bg-[#03060f]/95 border border-cyan-500/20 rounded-xl px-3 py-2 text-[11px] font-mono text-cyan-300/80 opacity-80 cursor-not-allowed outline-none shadow-inner"
//                           />
//                         </div>

//                         {/* Notice box → Amount Input */}
//                         <div className="p-3.5 rounded-2xl bg-amber-950/25 border border-amber-500/30 text-xs font-mono text-amber-200 flex flex-col gap-2 shadow-[inset_0_0_15px_rgba(245,158,11,0.08)]">
//                           <div className="flex items-center gap-2 text-amber-400 font-bold">
//                             <AlertTriangle className="w-4 h-4 shrink-0 text-amber-400" />
//                           </div>
//                           <label className="block text-[10px] font-mono font-extrabold uppercase tracking-widest text-amber-400/70">
//                             WITHDRAWAL AMOUNT
//                           </label>
//                           <div className="relative">
//                             <input
//                               type="number"
//                               name="amount"
//                               placeholder="0.00"
//                               value={values.amount || ""}
//                               onChange={handleChange}
//                               min={10}
//                               step={1}
//                               max={maxAmount}
//                               disabled={hasPendingWithdrawal || !isAllowedDate || maxAmount <= 0}
//                               className="w-full bg-[#03060f]/95 border border-amber-500/20 focus:border-amber-400 focus:shadow-[0_0_15px_rgba(245,158,11,0.3)] rounded-xl px-3 pr-16 py-2 text-[11px] font-mono font-bold text-white placeholder:text-slate-600 outline-none transition-all disabled:opacity-40"
//                             />
//                             <span className="absolute right-2 top-1/2 -translate-y-1/2 px-2 py-0.5 rounded-lg bg-white/10 border border-white/10 text-[10px] font-mono font-bold text-slate-300 shadow-inner">
//                               MAX: ${maxAmount}
//                             </span>
//                           </div>
//                         </div>
//                       </div>

//                       {/* Box content shifted below */}
//                       <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 font-mono text-xs">
//                         <div className="text-[11px] space-y-1 text-slate-300 px-1">
//                           <span className="uppercase text-[10px] tracking-wider">Terms</span>
//                           <hr />
//                           <p>Min: <strong className="text-cyan-300">$10</strong></p>
//                           <p>Fee: <strong className="text-amber-400">5%</strong></p>
//                           <p>Processing: <strong className="text-indigo-300">24–72 hrs</strong></p>
//                         </div>
//                         <div className="text-[11px] leading-relaxed text-amber-200/80 px-1">
//                           <span className="uppercase text-[10px] tracking-wider font-extrabold">Notice</span>
//                           <hr />
//                           Yield withdrawals are only allowed on <strong className="text-amber-400 underline">Monday</strong>.
//                         </div>
//                       </div>

//                       {/* Confirmation Checkbox */}
//                       <div className="flex items-center gap-3 p-3.5 rounded-2xl bg-white/[0.02] border border-white/10 hover:border-cyan-400/30 transition-all">
//                         <input
//                           id="agreeToBep20ROI"
//                           type="checkbox"
//                           checked={agreeToBep20}
//                           onChange={(e) => setAgreeToBep20(e.target.checked)}
//                           disabled={hasPendingWithdrawal}
//                           className="w-4.5 h-4.5 rounded border-white/20 text-cyan-500 focus:ring-0 cursor-pointer accent-cyan-500"
//                         />

//                         <label htmlFor="agreeToBep20ROI" className="text-xs font-mono font-bold text-slate-200 cursor-pointer select-none">
//                           I confirm my BEP-20 USDT address is correct
//                         </label>
//                       </div>

//                       {/* IMAGE 3 3D ILLUMINATED PUSH BUTTON */}
//                       <div className="pt-2">
//                         <button
//                           type="button"
//                           disabled={!isReady}
//                           onClick={requestOTP}
//                           className={`relative w-full py-4 rounded-2xl font-heading font-black text-sm uppercase tracking-wider transition-all duration-300 cursor-pointer flex items-center justify-center gap-3 overflow-hidden ${isReady
//                             ? "bg-gradient-to-b from-[#18385c] via-[#0f2540] to-[#081526] text-cyan-300 border-2 border-cyan-400 shadow-[0_0_40px_rgba(0,210,255,0.45)] hover:shadow-[0_0_60px_rgba(0,210,255,0.7)] hover:scale-[1.01] active:scale-[0.99]"
//                             : "bg-[#040814] border border-white/10 text-slate-500 opacity-50 cursor-not-allowed"
//                             }`}
//                         >
//                           {/* Pulse Circle Matrix Icon (Image 3 Button Effect) */}
//                           {isReady && (
//                             <div className="w-6 h-6 rounded-full border border-cyan-400/60 flex items-center justify-center bg-cyan-400/20 shadow-[0_0_12px_rgba(0,240,255,0.8)] animate-pulse">
//                               <div className="w-2.5 h-2.5 rounded-full bg-cyan-400" />
//                             </div>
//                           )}
//                           <span>{getButtonLabel()}</span>
//                         </button>
//                       </div>
//                     </div>
//                   ) : (
//                     <div className="space-y-5">
//                       {/* OTP sent card */}
//                       <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 flex items-center gap-3.5 shadow-[0_0_20px_rgba(16,185,129,0.15)]">
//                         <div className="w-10 h-10 rounded-xl bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center text-emerald-400 shrink-0 shadow-[0_0_15px_rgba(16,185,129,0.2)]">
//                           <Mail className="w-5 h-5" />
//                         </div>
//                         <div>
//                           <p className="text-xs font-mono font-bold text-emerald-400 uppercase tracking-wider">OTP Sent Successfully</p>
//                           <p className="text-[11px] font-mono text-slate-400 mt-0.5">Sent to {singleuser?.email}</p>
//                         </div>
//                       </div>

//                       {/* Summary */}
//                       <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/10 font-mono text-xs space-y-2.5">
//                         <div className="flex justify-between items-center">
//                           <span className="text-slate-400">Withdrawal Amount</span>
//                           <span className="text-cyan-400 font-bold text-sm">${values.amount}</span>
//                         </div>
//                         <div className="flex justify-between items-center pt-2 border-t border-white/5">
//                           <span className="text-slate-400">BEP-20 Address</span>
//                           <span className="text-indigo-300 font-bold bg-white/5 px-2.5 py-1 rounded-lg border border-white/10 text-[11px]">
//                             {bep20Address?.substring(0, 8)}...{bep20Address?.substring(bep20Address.length - 6)}
//                           </span>
//                         </div>
//                       </div>

//                       <div>
//                         <label className="block text-xs font-mono font-extrabold uppercase tracking-widest text-slate-400 mb-2.5 text-center">
//                           Enter 6-Digit OTP
//                         </label>
//                         <input
//                           id="otp"
//                           type="text"
//                           placeholder="· · · · · ·"
//                           value={otp}
//                           onChange={handleOTPChange}
//                           maxLength={6}
//                           className="w-full bg-[#03060f]/95 border border-cyan-500/30 focus:border-cyan-400 focus:shadow-[0_0_25px_rgba(0,240,255,0.3)] rounded-2xl py-4 text-center text-3xl font-mono font-black text-cyan-400 tracking-[12px] outline-none transition-all placeholder:text-slate-700"
//                         />

//                         {/* Progress dots */}
//                         <div className="flex justify-center gap-2 mt-3.5">
//                           {[0, 1, 2, 3, 4, 5].map((i) => (
//                             <div
//                               key={i}
//                               className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${i < otp.length ? "bg-cyan-400 shadow-[0_0_12px_rgba(0,240,255,0.8)] scale-110" : "bg-white/10"
//                                 }`}
//                             />
//                           ))}
//                         </div>

//                         <div className="text-center mt-3.5">
//                           <button type="button" onClick={requestOTP} disabled={loading} className="text-xs font-mono text-cyan-400 hover:text-cyan-300 underline underline-offset-4 cursor-pointer transition-colors">
//                             Resend OTP
//                           </button>
//                         </div>
//                       </div>

//                       <div className="pt-2 space-y-2.5">
//                         <button
//                           type="submit"
//                           disabled={otp.length !== 6 || loading || withdrawalLoading}
//                           onClick={verifyAndSubmit}
//                           className={`relative w-full py-4 rounded-2xl font-heading font-black text-sm uppercase tracking-wider transition-all duration-300 cursor-pointer flex items-center justify-center gap-3 overflow-hidden ${otp.length === 6 && !loading && !withdrawalLoading
//                             ? "bg-gradient-to-b from-[#18385c] via-[#0f2540] to-[#081526] text-cyan-300 border-2 border-cyan-400 shadow-[0_0_40px_rgba(0,210,255,0.45)] hover:shadow-[0_0_60px_rgba(0,210,255,0.7)] hover:scale-[1.01] active:scale-[0.99]"
//                             : "bg-[#040814] border border-white/10 text-slate-500 opacity-50 cursor-not-allowed"
//                             }`}
//                         >
//                           {loading || withdrawalLoading ? <Spinner /> : "Submit Withdrawal →"}
//                         </button>

//                         <button
//                           type="button"
//                           onClick={() => { setIsOTPRequested(false); setOtp(""); }}
//                           className="w-full py-3 rounded-2xl font-mono text-xs text-slate-400 hover:text-white cursor-pointer transition-colors bg-white/[0.02] hover:bg-white/[0.05] border border-white/5"
//                         >
//                           ← Back
//                         </button>
//                       </div>
//                     </div>
//                   )}
//                 </div>

//                 {/* Image 3 Centered Cyber Footer Badge */}
//                 <div className="py-4 border-t border-white/10 text-[10px] font-mono text-slate-400 text-center flex items-center justify-center gap-2 relative z-10 bg-white/[0.02]">
//                   <ShieldCheck className="w-4 h-4 text-cyan-400" />
//                   <span className="font-extrabold tracking-widest text-cyan-300/80">VYRONEX · SECURE YIELD WITHDRAWAL ENGINE</span>
//                 </div>
//               </DialogPanel>
//             </div>
//           </div>
//         </div>
//       </div>
//     </Dialog>
//   );
// }




import {
  addROIWithdrawal,
  getAllWithdrawalByid,
} from "../../redux/withdrawalSlice";
import { Dialog, DialogBackdrop, DialogPanel } from "@headlessui/react";
import React, { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import Spinner from "../common/Spinner";
import { getMyProfile } from "../../redux/userSlice";
import {
  sendOTP,
  verifyOTP,
  clearOtpErrors,
  clearOtpMessage,
  resetOtpState,
} from "../../redux/otpSlice";
import { X, ShieldCheck, Info, AlertTriangle, ArrowRight, ArrowLeft, Mail, Lock, Zap } from "lucide-react";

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
                  <Zap className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-2xl font-extrabold text-slate-100 tracking-tight">
                    Withdraw ROI
                  </h3>
                  <p className="text-[10px] font-mono font-bold text-cyan-300 uppercase tracking-widest mt-0.5">
                    Secure Yield Engine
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
                    className="w-full px-4 py-3.5 text-sm font-mono font-bold text-slate-500 rounded-xl bg-slate-100/50 border border-slate-200 outline-none transition-all cursor-not-allowed opacity-80"
                  />
                  <div className="absolute top-[28px] bottom-0 left-0 w-1 bg-slate-200 rounded-l-xl transition-colors" />
                  <div className="text-[10px] text-slate-400 px-1 pt-1 space-y-0.5 flex justify-between">
                    <span>Min: <strong className="text-slate-600">$10</strong></span>
                    <span>Fee: <strong className="text-[#ED1C24]">10%</strong></span>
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
                    className="w-full px-4 py-3.5 text-sm font-mono font-black text-slate-100 rounded-xl bg-[#070b16] border border-white/10 focus:border-cyan-400/50 focus:ring-4 focus:ring-cyan-400/10 outline-none transition-all disabled:opacity-50"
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
              <span className="font-black uppercase tracking-widest text-slate-400">TOKNIX · SECURE YIELD ENGINE</span>
            </div>
          </DialogPanel>
        </div>
      </div>
    </Dialog>
  );
}