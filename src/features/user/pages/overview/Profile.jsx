import NotepadBinding from "../../../../components/common/NotepadBinding";
// import { useDispatch, useSelector } from "react-redux";
// import { useEffect, useState } from "react";
// import { motion, AnimatePresence } from "framer-motion";
// import {
//   Mail,
//   Key,
//   User,
//   Check,
//   ShieldCheck,
//   Phone,
//   Wallet,
//   Clock,
//   Calendar,
//   Sparkles,
//   Users,
//   Copy,
//   Lock,
//   Edit3,
//   X,
// } from "lucide-react";
// import {
//   verifyEmailCode,
//   sendUserVerificationEmail,
// } from "../../../redux/authSlice";
// import { getMyProfile, updateMyProfile } from "../../../redux/userSlice";

// const formatDate = (dateString) => {
//   if (!dateString) return "N/A";
//   const date = new Date(dateString);
//   return date.toLocaleString("en-US", {
//     month: "short",
//     day: "numeric",
//     year: "numeric",
//     hour: "2-digit",
//     minute: "2-digit",
//     hour12: true,
//   });
// };

// const Loader = () => (
//   <div className="flex min-h-screen items-center justify-center bg-transparent">
//     <div
//       className="h-12 w-12 animate-spin rounded-full border-4 border-white/10"
//       style={{ borderTopColor: "var(--nw-accent-primary)" }}
//     />
//   </div>
// );

// export default function Profile() {
//   const dispatch = useDispatch();

//   const { myprofile: singleuser, loading: userLoading } = useSelector(
//     (state) => state.users
//   );
//   const { loading: authLoading } = useSelector((state) => state.auth);

//   const [editUser, setEditUser] = useState({});
//   const [verificationStep, setVerificationStep] = useState("initial");
//   const [otpCode, setOtpCode] = useState("");
//   const [pendingUpdates, setPendingUpdates] = useState({});
//   const [verificationError, setVerificationError] = useState("");
//   const [isEditing, setIsEditing] = useState(false);
//   const [updateSuccess, setUpdateSuccess] = useState(false);

//   const { auth } = useSelector((state) => state.auth);

//   useEffect(() => {
//     dispatch(getMyProfile());
//   }, [dispatch]);

//   useEffect(() => {
//     if (singleuser) {
//       setEditUser({
//         email: singleuser.email || "",
//         phone: singleuser.phone || "",
//         bep20: singleuser.bep20 || "",
//       });
//     }
//   }, [singleuser]);

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setEditUser((prev) => ({ ...prev, [name]: value }));
//   };

//   const handleSaveChanges = async () => {
//     const hasChanges =
//       editUser.email !== singleuser?.email ||
//       editUser.phone !== singleuser?.phone ||
//       editUser.bep20 !== singleuser?.bep20;

//     if (!hasChanges) {
//       alert("No changes detected");
//       return;
//     }

//     const updatedData = {
//       email: editUser.email,
//       phone: editUser.phone,
//       bep20: editUser.bep20,
//       updated_at: new Date().toISOString(),
//     };
//     setPendingUpdates(updatedData);
//     await sendVerificationCode();
//     setVerificationStep("otp");
//   };

//   const sendVerificationCode = async () => {
//     try {
//       const result = await dispatch(
//         sendUserVerificationEmail({ email: singleuser?.email })
//       );
//       if (result.type.includes("fulfilled")) {
//         setVerificationError("");
//       } else {
//         setVerificationError("Failed to send verification email");
//       }
//     } catch {
//       setVerificationError("Failed to send verification email");
//     }
//   };

//   const handleOtpVerification = async () => {
//     try {
//       const result = await dispatch(
//         verifyEmailCode({
//           email: singleuser?.email,
//           otp: otpCode,
//           userId: auth?.id,
//         })
//       );
//       if (result.type.includes("fulfilled")) {
//         setVerificationStep("updating");
//         await performUpdate();
//       } else {
//         setVerificationError("Invalid verification code");
//       }
//     } catch {
//       setVerificationError("Verification failed");
//     }
//   };

//   const performUpdate = async () => {
//     try {
//       const result = await dispatch(updateMyProfile(pendingUpdates));
//       if (result.type.includes("fulfilled")) {
//         setUpdateSuccess(true);
//         setTimeout(() => {
//           window.location.reload();
//         }, 2000);
//       } else {
//         throw new Error(result.error?.message || "Update failed");
//       }
//     } catch (error) {
//       setVerificationError(
//         error.message || "Update failed. Please try again."
//       );
//       setVerificationStep("otp");
//     }
//   };

//   const resetVerification = () => {
//     setVerificationStep("initial");
//     setOtpCode("");
//     setPendingUpdates({});
//     setVerificationError("");
//     setUpdateSuccess(false);
//   };

//   const toggleEditMode = () => {
//     setIsEditing(!isEditing);
//     setEditUser({
//       email: singleuser?.email || "",
//       phone: singleuser?.phone || "",
//       bep20: singleuser?.bep20 || "",
//     });
//   };

//   const cancelEdit = () => {
//     setIsEditing(false);
//     setEditUser({
//       email: singleuser?.email || "",
//       phone: singleuser?.phone || "",
//       bep20: singleuser?.bep20 || "",
//     });
//   };

//   const renderVerificationModal = () => {
//     if (verificationStep === "initial") return null;

//     return (
//       <AnimatePresence>
//         <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-[100] p-4 font-sans">
//           <motion.div
//             initial={{ opacity: 0, scale: 0.9, y: 20 }}
//             animate={{ opacity: 1, scale: 1, y: 0 }}
//             className="nw-glow-border rounded-3xl w-full max-w-[400px] nw-glass flex flex-col max-h-[90vh] overflow-hidden relative"
//           >
//             <div className="p-7 overflow-y-auto space-y-5">
//               <div className="text-center shrink-0">
//                 <div
//                   className="w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg"
//                   style={{
//                     background:
//                       "linear-gradient(100deg, var(--nw-accent-primary), var(--nw-accent-secondary))",
//                     color: "var(--nw-bg-primary)",
//                   }}
//                 >
//                   {verificationStep === "otp" && <Key className="w-6 h-6" />}
//                   {verificationStep === "updating" && !updateSuccess && (
//                     <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-black" />
//                   )}
//                   {verificationStep === "updating" && updateSuccess && (
//                     <Check className="w-7 h-7" />
//                   )}
//                 </div>

//                 <h3
//                   className="text-xl font-extrabold uppercase tracking-tight"
//                   style={{ color: "var(--nw-text-primary)" }}
//                 >
//                   {verificationStep === "otp" && "Verify Identity"}
//                   {verificationStep === "updating" &&
//                     !updateSuccess &&
//                     "Updating Records..."}
//                   {verificationStep === "updating" &&
//                     updateSuccess &&
//                     "Sync Complete!"}
//                 </h3>
//                 <p
//                   className="text-xs leading-relaxed mt-1.5"
//                   style={{ color: "var(--nw-text-secondary)" }}
//                 >
//                   {verificationStep === "otp" &&
//                     `6-digit security code dispatched to ${singleuser?.email}`}
//                   {verificationStep === "updating" &&
//                     !updateSuccess &&
//                     "Encrypting profile modifications..."}
//                   {verificationStep === "updating" &&
//                     updateSuccess &&
//                     "Profile updated successfully."}
//                 </p>
//               </div>

//               {verificationStep === "otp" && (
//                 <div className="space-y-4">
//                   {verificationError && (
//                     <div className="bg-rose-500/15 border border-rose-500/35 rounded-xl p-3 text-center">
//                       <p className="text-rose-300 text-xs font-bold">
//                         {verificationError}
//                       </p>
//                     </div>
//                   )}

//                   <div>
//                     <label
//                       className="block text-[10px] font-mono font-bold mb-2 uppercase tracking-widest text-center"
//                       style={{ color: "var(--nw-text-muted)" }}
//                     >
//                       ENTER 6-DIGIT OTP
//                     </label>
//                     <input
//                       type="text"
//                       value={otpCode}
//                       onChange={(e) =>
//                         setOtpCode(e.target.value.replace(/\D/g, ""))
//                       }
//                       className="w-full px-4 py-3.5 rounded-2xl border outline-none text-center text-2xl tracking-[0.4em] font-mono font-black"
//                       placeholder="000000"
//                       maxLength={6}
//                     />
//                   </div>

//                   <div className="flex flex-col gap-2.5 pt-2">
//                     <button
//                       type="button"
//                       onClick={handleOtpVerification}
//                       disabled={otpCode.length !== 6 || authLoading}
//                       className="w-full py-3.5 rounded-xl font-mono font-bold text-xs uppercase tracking-wider disabled:opacity-50 cursor-pointer"
//                       style={{
//                         background:
//                           "linear-gradient(100deg, var(--nw-accent-primary), var(--nw-accent-secondary))",
//                         color: "var(--nw-bg-primary)",
//                       }}
//                     >
//                       Confirm &amp; Save
//                     </button>
//                     <button
//                       type="button"
//                       onClick={resetVerification}
//                       className="w-full py-3 rounded-xl border border-white/10 text-xs font-mono font-bold uppercase text-slate-400 hover:text-white cursor-pointer"
//                     >
//                       Cancel
//                     </button>
//                   </div>
//                 </div>
//               )}
//             </div>
//           </motion.div>
//         </div>
//       </AnimatePresence>
//     );
//   };

//   if (userLoading) return <Loader />;

//   return (
//     <div className="min-h-screen bg-transparent p-4 md:p-6 font-sans relative overflow-x-hidden pb-16">
//       <div className="mx-auto max-w-[1600px] relative z-10 space-y-6">
//         {/* ── 1. TOP IDENTITY STRIP ── */}
//         <div className="nw-glow-border rounded-3xl p-6 nw-glass flex flex-col lg:flex-row lg:items-center justify-between gap-6">
//           <div className="flex items-center gap-4">
//             <div className="relative shrink-0">
//               <div
//                 className="w-16 h-16 rounded-2xl flex items-center justify-center border"
//                 style={{
//                   backgroundColor: "rgba(var(--nw-accent-primary-rgb), 0.12)",
//                   borderColor: "rgba(var(--nw-accent-primary-rgb), 0.35)",
//                   color: "var(--nw-accent-primary)",
//                 }}
//               >
//                 <User className="w-8 h-8" />
//               </div>
//               <span
//                 className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full flex items-center justify-center border-2 border-[#05070e]"
//                 style={{
//                   backgroundColor: "var(--nw-accent-primary)",
//                   color: "#05070e",
//                 }}
//               >
//                 <Check size={12} strokeWidth={3} />
//               </span>
//             </div>

//             <div>
//               <div className="flex flex-wrap items-center gap-2.5">
//                 <h1
//                   className="text-2xl sm:text-3xl font-extrabold tracking-tight"
//                   style={{
//                     fontFamily: "var(--font-display)",
//                     color: "var(--nw-text-primary)",
//                   }}
//                 >
//                   {singleuser?.username || "Trader"}
//                 </h1>
//                 <span
//                   className="inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[10px] font-mono font-bold uppercase tracking-wider"
//                   style={{
//                     borderColor: singleuser?.active_plan
//                       ? "rgba(var(--nw-accent-primary-rgb), 0.35)"
//                       : "rgba(244, 63, 94, 0.35)",
//                     backgroundColor: singleuser?.active_plan
//                       ? "rgba(var(--nw-accent-primary-rgb), 0.12)"
//                       : "rgba(244, 63, 94, 0.12)",
//                     color: singleuser?.active_plan
//                       ? "var(--nw-accent-primary)"
//                       : "#fda4af",
//                   }}
//                 >
//                   <ShieldCheck className="w-3.5 h-3.5" />
//                   {singleuser?.active_plan
//                     ? "Active Subscription"
//                     : "Inactive Subscription"}
//                 </span>
//               </div>
//               <p
//                 className="text-xs font-mono mt-1"
//                 style={{ color: "var(--nw-text-secondary)" }}
//               >
//                 Manage personal credentials, security keys &amp; BEP-20 payout
//                 address
//               </p>
//             </div>
//           </div>

//           {/* Quick Identity Specs + Edit CTA */}
//           <div className="flex flex-wrap items-center gap-3">
//             <div className="px-4 py-2.5 rounded-2xl border border-white/10">
//               <p
//                 className="text-[10px] font-mono uppercase"
//                 style={{ color: "var(--nw-text-muted)" }}
//               >
//                 Direct Team
//               </p>
//               <p
//                 className="text-sm font-black font-mono flex items-center gap-1.5"
//                 style={{ color: "var(--nw-text-primary)" }}
//               >
//                 <Users className="w-3.5 h-3.5 text-[#22d3ee]" />
//                 {singleuser?.total_team || 0}
//               </p>
//             </div>

//             <div className="px-4 py-2.5 rounded-2xl border border-white/10">
//               <p
//                 className="text-[10px] font-mono uppercase"
//                 style={{ color: "var(--nw-text-muted)" }}
//               >
//                 Referral Code
//               </p>
//               <p
//                 className="text-sm font-black font-mono flex items-center gap-1.5"
//                 style={{ color: "var(--nw-accent-primary)" }}
//               >
//                 <Copy className="w-3.5 h-3.5" />
//                 {singleuser?.active_plan == 0
//                   ? "Inactive"
//                   : singleuser?.refferal_code}
//               </p>
//             </div>

//             {isEditing && (
//               <button
//                 type="button"
//                 onClick={cancelEdit}
//                 className="px-4 py-3 rounded-xl border border-white/15 text-xs font-mono font-bold uppercase text-slate-300 hover:bg-white/5 flex items-center gap-1.5 cursor-pointer"
//               >
//                 <X className="w-4 h-4" /> Cancel
//               </button>
//             )}

//             <button
//               type="button"
//               onClick={isEditing ? handleSaveChanges : toggleEditMode}
//               disabled={authLoading}
//               className="px-5 py-3 rounded-xl font-mono font-bold text-xs uppercase tracking-wider flex items-center gap-2 cursor-pointer transition-transform hover:scale-[1.02] disabled:opacity-50"
//               style={{
//                 background:
//                   "linear-gradient(100deg, var(--nw-accent-primary), var(--nw-accent-secondary))",
//                 color: "var(--nw-bg-primary)",
//                 boxShadow: "var(--nw-shadow-mint)",
//               }}
//             >
//               <Edit3 className="w-4 h-4" />
//               <span>{isEditing ? "Verify & Update" : "Edit Profile"}</span>
//             </button>
//           </div>
//         </div>

//         {/* ── 2. TWO-COLUMN BENTO WORKSPACE ── */}
//         <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
//           {/* Left: Security & Account Details Form */}
//           <div className="lg:col-span-7 nw-glass-card rounded-3xl p-6 sm:p-7 space-y-6">
//             <div className="flex items-center justify-between pb-4 border-b border-white/10">
//               <div className="flex items-center gap-3">
//                 <div
//                   className="w-10 h-10 rounded-xl flex items-center justify-center border"
//                   style={{
//                     backgroundColor: "rgba(var(--nw-accent-primary-rgb), 0.12)",
//                     borderColor: "rgba(var(--nw-accent-primary-rgb), 0.3)",
//                     color: "var(--nw-accent-primary)",
//                   }}
//                 >
//                   <Lock className="w-5 h-5" />
//                 </div>
//                 <div>
//                   <h2
//                     className="text-lg font-bold"
//                     style={{ color: "var(--nw-text-primary)" }}
//                   >
//                     Security &amp; Account Details
//                   </h2>
//                   <p
//                     className="text-[11px] font-mono"
//                     style={{ color: "var(--nw-text-muted)" }}
//                   >
//                     Upline: {singleuser?.reffer_by || "Direct Network"}
//                   </p>
//                 </div>
//               </div>

//               {isEditing && (
//                 <span className="text-[10px] font-mono font-bold uppercase px-3 py-1 rounded-full bg-amber-500/15 border border-amber-500/35 text-amber-400 animate-pulse">
//                   Edit Mode Active
//                 </span>
//               )}
//             </div>

//             {isEditing && (
//               <div
//                 className="rounded-2xl p-4 border flex items-center gap-3 text-xs font-medium"
//                 style={{
//                   backgroundColor: "rgba(var(--nw-accent-primary-rgb), 0.08)",
//                   borderColor: "rgba(var(--nw-accent-primary-rgb), 0.25)",
//                   color: "var(--nw-accent-primary)",
//                 }}
//               >
//                 <Mail className="w-5 h-5 shrink-0" />
//                 <span>
//                   A 6-digit security verification code will be sent to your
//                   registered email before updates are saved.
//                 </span>
//               </div>
//             )}

//             <div className="grid gap-5 sm:grid-cols-2">
//               <div className="space-y-2">
//                 <label
//                   className="text-[11px] font-mono uppercase tracking-wider flex items-center gap-2"
//                   style={{ color: "var(--nw-text-muted)" }}
//                 >
//                   <Mail className="w-3.5 h-3.5 text-[#22d3ee]" /> Registered
//                   Email
//                 </label>
//                 <input
//                   name="email"
//                   type="email"
//                   value={editUser.email || ""}
//                   onChange={handleChange}
//                   disabled={!isEditing}
//                   className={`h-12 w-full rounded-xl border px-4 text-sm font-medium outline-none ${
//                     !isEditing && "opacity-75 cursor-not-allowed"
//                   }`}
//                 />
//               </div>

//               <div className="space-y-2">
//                 <label
//                   className="text-[11px] font-mono uppercase tracking-wider flex items-center gap-2"
//                   style={{ color: "var(--nw-text-muted)" }}
//                 >
//                   <Phone className="w-3.5 h-3.5 text-[#6366f1]" /> Phone
//                   Number
//                 </label>
//                 <input
//                   name="phone"
//                   type="tel"
//                   value={editUser.phone || ""}
//                   onChange={handleChange}
//                   disabled={!isEditing}
//                   className={`h-12 w-full rounded-xl border px-4 text-sm font-medium outline-none ${
//                     !isEditing && "opacity-75 cursor-not-allowed"
//                   }`}
//                 />
//               </div>
//             </div>

//             <div className="space-y-2">
//               <label
//                 className="text-[11px] font-mono uppercase tracking-wider flex items-center gap-2"
//                 style={{ color: "var(--nw-text-muted)" }}
//               >
//                 <Wallet className="w-3.5 h-3.5 text-[#f59e0b]" /> BEP-20 Crypto
//                 Wallet Address
//               </label>
//               <input
//                 name="bep20"
//                 value={editUser.bep20 || ""}
//                 onChange={handleChange}
//                 disabled={!isEditing || !!singleuser?.bep20}
//                 className={`h-12 w-full rounded-xl border px-4 text-sm font-mono font-semibold outline-none ${
//                   (!isEditing || !!singleuser?.bep20) &&
//                   "opacity-75 cursor-not-allowed"
//                 }`}
//               />
//               {singleuser?.bep20 && (
//                 <p className="text-[11px] text-amber-400 font-mono mt-1">
//                   Linked wallet address is permanently bound to this account.
//                 </p>
//               )}
//             </div>
//           </div>

//           {/* Right: Account Ledger Timeline */}
//           <div className="lg:col-span-5 nw-glass-card rounded-3xl p-6 sm:p-7 flex flex-col justify-between gap-5">
//             <div className="flex items-center justify-between pb-4 border-b border-white/10">
//               <div className="flex items-center gap-3">
//                 <div
//                   className="w-10 h-10 rounded-xl flex items-center justify-center border"
//                   style={{
//                     backgroundColor:
//                       "rgba(var(--nw-accent-secondary-rgb), 0.12)",
//                     borderColor: "rgba(var(--nw-accent-secondary-rgb), 0.3)",
//                     color: "var(--nw-accent-secondary)",
//                   }}
//                 >
//                   <Clock className="w-5 h-5" />
//                 </div>
//                 <h2
//                   className="text-lg font-bold"
//                   style={{ color: "var(--nw-text-primary)" }}
//                 >
//                   Account Ledger Timeline
//                 </h2>
//               </div>
//               <span
//                 className="text-[10px] font-mono font-bold uppercase px-2.5 py-1 rounded-full border"
//                 style={{
//                   borderColor: "rgba(var(--nw-accent-primary-rgb), 0.3)",
//                   color: "var(--nw-accent-primary)",
//                 }}
//               >
//                 LIVE SYNCED
//               </span>
//             </div>

//             <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 flex-1">
//               {[
//                 {
//                   label: "Last Login Node",
//                   val: formatDate(singleuser?.last_login),
//                   icon: Clock,
//                   accent: "var(--nw-accent-primary)",
//                 },
//                 {
//                   label: "Created Block",
//                   val: formatDate(singleuser?.created_at),
//                   icon: Calendar,
//                   accent: "var(--nw-accent-tertiary)",
//                 },
//                 {
//                   label: "Activation Node",
//                   val: formatDate(singleuser?.activation_date),
//                   icon: ShieldCheck,
//                   accent: "var(--nw-accent-primary)",
//                 },
//                 {
//                   label: "Modified Sync",
//                   val: formatDate(singleuser?.updated_at),
//                   icon: Sparkles,
//                   accent: "var(--nw-accent-secondary)",
//                 },
//               ].map((item) => {
//                 const IconComp = item.icon;
//                 return (
//                   <div
//                     key={item.label}
//                     className="rounded-2xl border border-white/10 p-4 flex flex-col justify-between gap-3"
//                   >
//                     <div className="flex items-center justify-between">
//                       <span
//                         className="text-[10px] font-mono uppercase tracking-wider"
//                         style={{ color: "var(--nw-text-muted)" }}
//                       >
//                         {item.label}
//                       </span>
//                       <IconComp
//                         className="w-4 h-4"
//                         style={{ color: item.accent }}
//                       />
//                     </div>
//                     <p
//                       className="text-xs font-mono font-bold"
//                       style={{ color: "var(--nw-text-primary)" }}
//                     >
//                       {item.val}
//                     </p>
//                   </div>
//                 );
//               })}
//             </div>
//           </div>
//         </div>
//       </div>
//       {renderVerificationModal()}
//     </div>
//   );
// }




import { useDispatch, useSelector } from "react-redux";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Mail,
  Key,
  User,
  Check,
  ShieldCheck,
  Phone,
  Wallet,
  Clock,
  Calendar,
  Sparkles,
  Users,
  Copy,
  Lock,
  Edit3,
  X,
  Layers,
  Zap,
  TrendingUp,
  Network,
} from "lucide-react";
import {
  verifyEmailCode,
  sendUserVerificationEmail,
} from "../../../../redux/authSlice";
import { getMyProfile, updateMyProfile } from "../../../../redux/userSlice";

// ── Booster config (backend CornJobController / topupController se same) ──
const ROI_BONUS_WINDOW_DAYS = 14;
const ROI_BONUS_FIRST_DIRECTS = 3;
const ROI_BONUS_FIRST_SLAB = 4;
const ROI_BONUS_PER_EXTRA_DIRECT = 1;

const getDirectBonusMonthly = (directBonusCount = 0) => {
  const count = Math.max(Number(directBonusCount) || 0, 0);
  if (count < ROI_BONUS_FIRST_DIRECTS) return 0;
  return ROI_BONUS_FIRST_SLAB + (count - ROI_BONUS_FIRST_DIRECTS) * ROI_BONUS_PER_EXTRA_DIRECT;
};

const formatDate = (dateString) => {
  if (!dateString) return "N/A";
  const date = new Date(dateString);
  if (Number.isNaN(date.getTime())) return "N/A";
  return date.toLocaleString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  });
};

// Paise/amount: kam se kam 2, zyada se zyada 3 decimal
const formatMoney = (v) =>
  `$${Number(v || 0).toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 3,
  })}`;

const show = (v) => (v === null || v === undefined || v === "" ? "N/A" : v);

const Loader = () => (
  <div className="flex min-h-screen items-center justify-center bg-transparent">
    <div
      className="h-12 w-12 animate-spin rounded-full border-4 border-white/10"
      style={{ borderTopColor: "var(--nw-accent-primary)" }}
    />
  </div>
);

// ── Chhota reusable tile: label + value ──
function InfoTile({ label, value, icon: Icon, accent = "var(--nw-accent-primary)", mono = true }) {
  return (
    <div className="rounded-2xl border border-white/10 p-4 flex flex-col justify-between gap-3">
      <div className="flex items-center justify-between gap-2">
        <span
          className="text-[10px] font-mono uppercase tracking-wider"
          style={{ color: "var(--nw-text-muted)" }}
        >
          {label}
        </span>
        {Icon && <Icon className="w-4 h-4 shrink-0" style={{ color: accent }} />}
      </div>
      <p
        className={`text-sm font-bold break-all ${mono ? "font-mono" : ""}`}
        style={{ color: "var(--nw-text-primary)" }}
      >
        {value}
      </p>
    </div>
  );
}

// ── Section card wrapper ──
function SectionCard({ title, subtitle, icon: Icon, accentRgb = "var(--nw-accent-primary-rgb)", accent = "var(--nw-accent-primary)", children }) {
  return (
    <div className="nw-glass-card rounded-3xl p-6 sm:p-7 space-y-5">
      <div className="flex items-center gap-3 pb-4 border-b border-white/10">
        <div
          className="w-10 h-10 rounded-xl flex items-center justify-center border"
          style={{
            backgroundColor: `rgba(${accentRgb}, 0.12)`,
            borderColor: `rgba(${accentRgb}, 0.3)`,
            color: accent,
          }}
        >
          <Icon className="w-5 h-5" />
        </div>
        <div>
          <h2 className="text-lg font-bold" style={{ color: "var(--nw-text-primary)" }}>
            {title}
          </h2>
          {subtitle && (
            <p className="text-[11px] font-mono" style={{ color: "var(--nw-text-muted)" }}>
              {subtitle}
            </p>
          )}
        </div>
      </div>
      {children}
    </div>
  );
}

export default function Profile() {
  const dispatch = useDispatch();

  const { myprofile: singleuser, loading: userLoading } = useSelector(
    (state) => state.users
  );
  const { loading: authLoading } = useSelector((state) => state.auth);

  const [editUser, setEditUser] = useState({});
  const [verificationStep, setVerificationStep] = useState("initial");
  const [otpCode, setOtpCode] = useState("");
  const [pendingUpdates, setPendingUpdates] = useState({});
  const [verificationError, setVerificationError] = useState("");
  const [isEditing, setIsEditing] = useState(false);
  const [updateSuccess, setUpdateSuccess] = useState(false);

  const { auth } = useSelector((state) => state.auth);

  useEffect(() => {
    dispatch(getMyProfile());
  }, [dispatch]);

  useEffect(() => {
    if (singleuser) {
      setEditUser({
        email: singleuser.email || "",
        phone: singleuser.phone || "",
        bep20: (singleuser.bep20_address ?? singleuser.bep20) || "",
      });
    }
  }, [singleuser]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setEditUser((prev) => ({ ...prev, [name]: value }));
  };

  const handleSaveChanges = async () => {
    const hasChanges =
      editUser.email !== singleuser?.email ||
      editUser.phone !== singleuser?.phone ||
      editUser.bep20 !== (singleuser?.bep20_address ?? singleuser?.bep20);

    if (!hasChanges) {
      alert("No changes detected");
      return;
    }

    const updatedData = {
      email: editUser.email,
      phone: editUser.phone,
      bep20: editUser.bep20,
      updated_at: new Date().toISOString(),
    };
    setPendingUpdates(updatedData);
    await sendVerificationCode();
    setVerificationStep("otp");
  };

  const sendVerificationCode = async () => {
    try {
      const result = await dispatch(
        sendUserVerificationEmail({ email: singleuser?.email })
      );
      if (result.type.includes("fulfilled")) {
        setVerificationError("");
      } else {
        setVerificationError("Failed to send verification email");
      }
    } catch {
      setVerificationError("Failed to send verification email");
    }
  };

  const handleOtpVerification = async () => {
    try {
      const result = await dispatch(
        verifyEmailCode({
          email: singleuser?.email,
          otp: otpCode,
          userId: auth?.id,
        })
      );
      if (result.type.includes("fulfilled")) {
        setVerificationStep("updating");
        await performUpdate();
      } else {
        setVerificationError("Invalid verification code");
      }
    } catch {
      setVerificationError("Verification failed");
    }
  };

  const performUpdate = async () => {
    try {
      const result = await dispatch(updateMyProfile(pendingUpdates));
      if (result.type.includes("fulfilled")) {
        setUpdateSuccess(true);
        setTimeout(() => {
          window.location.reload();
        }, 2000);
      } else {
        throw new Error(result.error?.message || "Update failed");
      }
    } catch (error) {
      setVerificationError(
        error.message || "Update failed. Please try again."
      );
      setVerificationStep("otp");
    }
  };

  const resetVerification = () => {
    setVerificationStep("initial");
    setOtpCode("");
    setPendingUpdates({});
    setVerificationError("");
    setUpdateSuccess(false);
  };

  const toggleEditMode = () => {
    setIsEditing(!isEditing);
    setEditUser({
      email: singleuser?.email || "",
      phone: singleuser?.phone || "",
      bep20: (singleuser?.bep20_address ?? singleuser?.bep20) || "",
    });
  };

  const cancelEdit = () => {
    setIsEditing(false);
    setEditUser({
      email: singleuser?.email || "",
      phone: singleuser?.phone || "",
      bep20: (singleuser?.bep20_address ?? singleuser?.bep20) || "",
    });
  };

  const renderVerificationModal = () => {
    if (verificationStep === "initial") return null;

    return (
      <AnimatePresence>
        <div className="kx-overlay kx-overlay--verify fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-[100] p-4 font-sans">
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            className="kx-notepad-host nw-glow-border rounded-3xl w-full max-w-[400px] nw-glass flex flex-col max-h-[90vh] overflow-hidden relative"
          >
<NotepadBinding />
            <div className="p-7 overflow-y-auto space-y-5">
              <div className="text-center shrink-0">
                <div
                  className="w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg"
                  style={{
                    background:
                      "linear-gradient(100deg, var(--nw-accent-primary), var(--nw-accent-secondary))",
                    color: "var(--nw-bg-primary)",
                  }}
                >
                  {verificationStep === "otp" && <Key className="w-6 h-6" />}
                  {verificationStep === "updating" && !updateSuccess && (
                    <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-black" />
                  )}
                  {verificationStep === "updating" && updateSuccess && (
                    <Check className="w-7 h-7" />
                  )}
                </div>

                <h3
                  className="text-xl font-extrabold uppercase tracking-tight"
                  style={{ color: "var(--nw-text-primary)" }}
                >
                  {verificationStep === "otp" && "Verify Identity"}
                  {verificationStep === "updating" &&
                    !updateSuccess &&
                    "Updating Records..."}
                  {verificationStep === "updating" &&
                    updateSuccess &&
                    "Sync Complete!"}
                </h3>
                <p
                  className="text-xs leading-relaxed mt-1.5"
                  style={{ color: "var(--nw-text-secondary)" }}
                >
                  {verificationStep === "otp" &&
                    `6-digit security code dispatched to ${singleuser?.email}`}
                  {verificationStep === "updating" &&
                    !updateSuccess &&
                    "Encrypting profile modifications..."}
                  {verificationStep === "updating" &&
                    updateSuccess &&
                    "Profile updated successfully."}
                </p>
              </div>

              {verificationStep === "otp" && (
                <div className="space-y-4">
                  {verificationError && (
                    <div className="bg-rose-500/15 border border-rose-500/35 rounded-xl p-3 text-center">
                      <p className="text-rose-300 text-xs font-bold">
                        {verificationError}
                      </p>
                    </div>
                  )}

                  <div>
                    <label
                      className="block text-[10px] font-mono font-bold mb-2 uppercase tracking-widest text-center"
                      style={{ color: "var(--nw-text-muted)" }}
                    >
                      ENTER 6-DIGIT OTP
                    </label>
                    <input
                      type="text"
                      value={otpCode}
                      onChange={(e) =>
                        setOtpCode(e.target.value.replace(/\D/g, ""))
                      }
                      className="w-full px-4 py-3.5 rounded-2xl border outline-none text-center text-2xl tracking-[0.4em] font-mono font-black"
                      placeholder="000000"
                      maxLength={6}
                    />
                  </div>

                  <div className="flex flex-col gap-2.5 pt-2">
                    <button
                      type="button"
                      onClick={handleOtpVerification}
                      disabled={otpCode.length !== 6 || authLoading}
                      className="w-full py-3.5 rounded-xl font-mono font-bold text-xs uppercase tracking-wider disabled:opacity-50 cursor-pointer"
                      style={{
                        background:
                          "linear-gradient(100deg, var(--nw-accent-primary), var(--nw-accent-secondary))",
                        color: "var(--nw-bg-primary)",
                      }}
                    >
                      Confirm &amp; Save
                    </button>
                    <button
                      type="button"
                      onClick={resetVerification}
                      className="w-full py-3 rounded-xl border border-white/10 text-xs font-mono font-bold uppercase text-slate-400 hover:text-white cursor-pointer"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      </AnimatePresence>
    );
  };

  if (userLoading) return <Loader />;

  // ── Derived values (naye sections ke liye) ──
  const directBonusCount = Math.max(Number(singleuser?.direct_bonus_count) || 0, 0);
  const bonusPercent = getDirectBonusMonthly(directBonusCount);
  const activationMs = singleuser?.activation_date
    ? new Date(singleuser.activation_date).getTime()
    : NaN;
  const windowEndMs = !Number.isNaN(activationMs)
    ? activationMs + ROI_BONUS_WINDOW_DAYS * 24 * 60 * 60 * 1000
    : null;
  const windowRunning = windowEndMs !== null && windowEndMs > Date.now();
  const isBlocked = singleuser?.status === "block";
  const isActive = singleuser?.is_active === "active" || Number(singleuser?.active_plan) > 0;

  const retopupAmount = Number(singleuser?.retopup_amount) || 0;
  const activePlan = Number(singleuser?.active_plan) || 0;
  const basePlan = Math.max(activePlan - retopupAmount, 0);

  return (
    <div className="min-h-screen bg-transparent p-4 md:p-6 font-sans relative overflow-x-hidden pb-16">
      <div className="mx-auto max-w-[1600px] relative z-10 space-y-6">
        {/* ── 1. TOP IDENTITY STRIP ── */}
        <div className="nw-glow-border rounded-3xl p-6 nw-glass flex flex-col lg:flex-row lg:items-center justify-between gap-6 relative overflow-hidden">
          {/* Subtle Lunar & Orbital Identity Illustration */}
          <svg
            viewBox="0 0 220 160"
            fill="none"
            aria-hidden="true"
            className="pointer-events-none absolute -right-4 -top-4 w-48 h-36 opacity-20 select-none"
          >
            <circle cx="150" cy="70" r="52" stroke="#22d3ee" strokeOpacity="0.3" strokeWidth="1" strokeDasharray="4 5" />
            <circle cx="150" cy="70" r="32" stroke="#818cf8" strokeOpacity="0.35" strokeWidth="1" />
            <path
              d="M158 46C144 46 132 58 132 72C132 86 144 98 158 98C164 98 169 96 174 93C164 91 157 82 157 72C157 62 164 53 174 51C169 48 164 46 158 46Z"
              fill="#22d3ee"
              fillOpacity="0.55"
            />
            <circle cx="92" cy="40" r="1.5" fill="#22d3ee" />
            <circle cx="195" cy="112" r="1.8" fill="#f59e0b" />
          </svg>
          <div className="flex items-center gap-4">
            <div className="relative shrink-0">
              <div
                className="w-14 h-14 rounded-2xl flex items-center justify-center shrink-0"
                style={{
                  background:
                    "linear-gradient(135deg, var(--nw-accent-primary), var(--nw-accent-secondary))",
                  color: "var(--nw-bg-primary)",
                  boxShadow: "0 0 24px rgba(34,211,238,0.25)",
                }}
              >
                <User className="w-7 h-7" />
              </div>
              <span
                className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full flex items-center justify-center border-2 border-[#05070e]"
                style={{
                  backgroundColor: "var(--nw-accent-primary)",
                  color: "#05070e",
                }}
              >
                <Check size={12} strokeWidth={3} />
              </span>
            </div>

            <div>
              <div className="flex flex-wrap items-center gap-2.5">
                <h1
                  className="text-2xl sm:text-3xl font-extrabold tracking-tight"
                  style={{
                    fontFamily: "var(--font-display)",
                    color: "var(--nw-text-primary)",
                  }}
                >
                  {singleuser?.fullname || singleuser?.username || "Trader"}
                </h1>
                <span
                  className="inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[10px] font-mono font-bold uppercase tracking-wider"
                  style={{
                    borderColor: singleuser?.active_plan
                      ? "rgba(var(--nw-accent-primary-rgb), 0.35)"
                      : "rgba(244, 63, 94, 0.35)",
                    backgroundColor: singleuser?.active_plan
                      ? "rgba(var(--nw-accent-primary-rgb), 0.12)"
                      : "rgba(244, 63, 94, 0.12)",
                    color: singleuser?.active_plan
                      ? "var(--nw-accent-primary)"
                      : "#fda4af",
                  }}
                >
                  <ShieldCheck className="w-3.5 h-3.5" />
                  {singleuser?.active_plan
                    ? "Active Subscription"
                    : "Inactive Subscription"}
                </span>
                {isBlocked && (
                  <span className="inline-flex items-center rounded-full border border-rose-500/35 bg-rose-500/12 px-3 py-1 text-[10px] font-mono font-bold uppercase tracking-wider text-rose-300">
                    Blocked
                  </span>
                )}
              </div>
              <p
                className="text-xs font-mono mt-1"
                style={{ color: "var(--nw-text-secondary)" }}
              >
                {singleuser?.username ? `@${singleuser.username} \u2022 ` : ""}
                Manage personal credentials, security keys &amp; BEP-20 payout
                address
              </p>
            </div>
          </div>

          {/* Quick Identity Specs + Edit CTA */}
          <div className="flex flex-wrap items-center gap-3">
            <div className="px-4 py-2.5 rounded-2xl border border-white/10">
              <p
                className="text-[10px] font-mono uppercase"
                style={{ color: "var(--nw-text-muted)" }}
              >
                Direct Team
              </p>
              <p
                className="text-sm font-black font-mono flex items-center gap-1.5"
                style={{ color: "var(--nw-text-primary)" }}
              >
                <Users className="w-3.5 h-3.5 text-[#22d3ee]" />
                {singleuser?.total_team || 0}
              </p>
            </div>

            <div className="px-4 py-2.5 rounded-2xl border border-white/10">
              <p
                className="text-[10px] font-mono uppercase"
                style={{ color: "var(--nw-text-muted)" }}
              >
                Referral Code
              </p>
              <p
                className="text-sm font-black font-mono flex items-center gap-1.5"
                style={{ color: "var(--nw-accent-primary)" }}
              >
                <Copy className="w-3.5 h-3.5" />
                {singleuser?.active_plan == 0
                  ? "Inactive"
                  : singleuser?.refferal_code}
              </p>
            </div>

            {isEditing && (
              <button
                type="button"
                onClick={cancelEdit}
                className="px-4 py-3 rounded-xl border border-white/15 text-xs font-mono font-bold uppercase text-slate-300 hover:bg-white/5 flex items-center gap-1.5 cursor-pointer"
              >
                <X className="w-4 h-4" /> Cancel
              </button>
            )}

            <button
              type="button"
              onClick={isEditing ? handleSaveChanges : toggleEditMode}
              disabled={authLoading}
              className="px-5 py-3 rounded-xl font-mono font-bold text-xs uppercase tracking-wider flex items-center gap-2 cursor-pointer transition-transform hover:scale-[1.02] disabled:opacity-50"
              style={{
                background:
                  "linear-gradient(100deg, var(--nw-accent-primary), var(--nw-accent-secondary))",
                color: "var(--nw-bg-primary)",
                boxShadow: "var(--nw-shadow-mint)",
              }}
            >
              <Edit3 className="w-4 h-4" />
              <span>{isEditing ? "Verify & Update" : "Edit Profile"}</span>
            </button>
          </div>
        </div>

        {/* ── 2. WALLET SUMMARY ── */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <InfoTile label="Live Wallet" value={formatMoney(singleuser?.business)} icon={Wallet} accent="#22d3ee" />
          <InfoTile label="ROI Wallet" value={formatMoney(singleuser?.non_working)} icon={TrendingUp} accent="#6366f1" />
          <InfoTile label="Income Wallet" value={formatMoney(singleuser?.working)} icon={Layers} accent="#10b981" />
        </div>

        {/* ── 3. TWO-COLUMN BENTO WORKSPACE ── */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left: Security & Account Details Form */}
          <div className="lg:col-span-7 nw-glass-card rounded-tl-[2.5rem] rounded-br-[2.5rem] rounded-tr-2xl rounded-bl-2xl p-6 sm:p-7 space-y-6 relative overflow-hidden">
            <div className="pointer-events-none absolute top-0 left-8 right-8 h-[2px] bg-gradient-to-r from-transparent via-cyan-400/50 to-transparent" />
            <div className="flex items-center justify-between pb-4 border-b border-white/10">
              <div className="flex items-center gap-3">
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center border"
                  style={{
                    backgroundColor: "rgba(var(--nw-accent-primary-rgb), 0.12)",
                    borderColor: "rgba(var(--nw-accent-primary-rgb), 0.3)",
                    color: "var(--nw-accent-primary)",
                  }}
                >
                  <Lock className="w-5 h-5" />
                </div>
                <div>
                  <h2
                    className="text-lg font-bold"
                    style={{ color: "var(--nw-text-primary)" }}
                  >
                    Security &amp; Account Details
                  </h2>
                  <p
                    className="text-[11px] font-mono"
                    style={{ color: "var(--nw-text-muted)" }}
                  >
                    Upline: {singleuser?.reffer_by || "Direct Network"}
                  </p>
                </div>
              </div>

              {isEditing && (
                <span className="text-[10px] font-mono font-bold uppercase px-3 py-1 rounded-full bg-amber-500/15 border border-amber-500/35 text-amber-400 animate-pulse">
                  Edit Mode Active
                </span>
              )}
            </div>

            {isEditing && (
              <div
                className="rounded-2xl p-4 border flex items-center gap-3 text-xs font-medium"
                style={{
                  backgroundColor: "rgba(var(--nw-accent-primary-rgb), 0.08)",
                  borderColor: "rgba(var(--nw-accent-primary-rgb), 0.25)",
                  color: "var(--nw-accent-primary)",
                }}
              >
                <Mail className="w-5 h-5 shrink-0" />
                <span>
                  A 6-digit security verification code will be sent to your
                  registered email before updates are saved.
                </span>
              </div>
            )}

            {/* Read-only identity fields */}
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl bg-[#05070e]/70 border border-white/10 p-3.5 space-y-1.5">
                <div className="flex items-center justify-between">
                  <label
                    className="text-[10px] font-mono font-bold uppercase tracking-widest flex items-center gap-2"
                    style={{ color: "var(--nw-text-muted)" }}
                  >
                    <User className="w-3.5 h-3.5 text-[#22d3ee]" /> Full Name
                  </label>
                  <span className="text-[9px] font-mono uppercase tracking-wider px-2 py-0.5 rounded-full bg-white/[0.04] border border-white/10 text-slate-400">
                    Locked
                  </span>
                </div>
                <input
                  value={singleuser?.fullname || ""}
                  readOnly
                  disabled
                  className="w-full bg-transparent text-sm font-bold text-slate-200 outline-none cursor-not-allowed"
                />
              </div>

              <div className="rounded-2xl bg-[#05070e]/70 border border-white/10 p-3.5 space-y-1.5">
                <div className="flex items-center justify-between">
                  <label
                    className="text-[10px] font-mono font-bold uppercase tracking-widest flex items-center gap-2"
                    style={{ color: "var(--nw-text-muted)" }}
                  >
                    <User className="w-3.5 h-3.5 text-[#6366f1]" /> Username
                  </label>
                  <span className="text-[9px] font-mono uppercase tracking-wider px-2 py-0.5 rounded-full bg-white/[0.04] border border-white/10 text-slate-400">
                    Locked
                  </span>
                </div>
                <input
                  value={singleuser?.username || ""}
                  readOnly
                  disabled
                  className="w-full bg-transparent text-sm font-bold font-mono text-slate-200 outline-none cursor-not-allowed"
                />
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div
                className={`rounded-2xl bg-[#05070e]/70 border p-3.5 space-y-1.5 transition-all ${
                  isEditing
                    ? "border-cyan-400/40 focus-within:border-cyan-400 focus-within:ring-2 focus-within:ring-cyan-400/15"
                    : "border-white/10"
                }`}
              >
                <div className="flex items-center justify-between">
                  <label
                    className="text-[10px] font-mono font-bold uppercase tracking-widest flex items-center gap-2"
                    style={{ color: "var(--nw-text-muted)" }}
                  >
                    <Mail className="w-3.5 h-3.5 text-[#22d3ee]" /> Registered
                    Email
                  </label>
                  {isEditing && (
                    <span className="text-[9px] font-mono uppercase tracking-wider px-2 py-0.5 rounded-full bg-cyan-500/15 border border-cyan-400/30 text-cyan-300">
                      Editable
                    </span>
                  )}
                </div>
                <input
                  name="email"
                  type="email"
                  value={editUser.email || ""}
                  onChange={handleChange}
                  disabled={!isEditing}
                  className={`w-full bg-transparent text-sm font-bold text-slate-100 outline-none ${
                    !isEditing && "opacity-75 cursor-not-allowed"
                  }`}
                />
              </div>

              <div
                className={`rounded-2xl bg-[#05070e]/70 border p-3.5 space-y-1.5 transition-all ${
                  isEditing
                    ? "border-cyan-400/40 focus-within:border-cyan-400 focus-within:ring-2 focus-within:ring-cyan-400/15"
                    : "border-white/10"
                }`}
              >
                <div className="flex items-center justify-between">
                  <label
                    className="text-[10px] font-mono font-bold uppercase tracking-widest flex items-center gap-2"
                    style={{ color: "var(--nw-text-muted)" }}
                  >
                    <Phone className="w-3.5 h-3.5 text-[#6366f1]" /> Phone
                    Number
                  </label>
                  {isEditing && (
                    <span className="text-[9px] font-mono uppercase tracking-wider px-2 py-0.5 rounded-full bg-cyan-500/15 border border-cyan-400/30 text-cyan-300">
                      Editable
                    </span>
                  )}
                </div>
                <input
                  name="phone"
                  type="tel"
                  value={editUser.phone || ""}
                  onChange={handleChange}
                  disabled={!isEditing}
                  className={`w-full bg-transparent text-sm font-bold font-mono text-slate-100 outline-none ${
                    !isEditing && "opacity-75 cursor-not-allowed"
                  }`}
                />
              </div>
            </div>

            <div className="space-y-2">
              <label
                className="text-[11px] font-mono uppercase tracking-wider flex items-center gap-2"
                style={{ color: "var(--nw-text-muted)" }}
              >
                <Wallet className="w-3.5 h-3.5 text-[#f59e0b]" /> BEP-20 Crypto
                Wallet Address
              </label>
              <input
                name="bep20"
                value={editUser.bep20 || ""}
                onChange={handleChange}
                placeholder={!(singleuser?.bep20_address ?? singleuser?.bep20) ? "No wallet address linked yet" : ""}
                disabled={!isEditing || !!(singleuser?.bep20_address ?? singleuser?.bep20)}
                className={`h-12 w-full rounded-xl border px-4 text-sm font-mono font-semibold outline-none ${
                  (!isEditing || !!(singleuser?.bep20_address ?? singleuser?.bep20)) &&
                  "opacity-75 cursor-not-allowed"
                }`}
              />
              {(singleuser?.bep20_address ?? singleuser?.bep20) && (
                <p className="text-[11px] text-amber-400 font-mono mt-1">
                  Linked wallet address is permanently bound to this account.
                </p>
              )}
            </div>
          </div>

          {/* Right: Account Ledger Timeline */}
          <div className="lg:col-span-5 nw-glass-card rounded-3xl p-6 sm:p-7 flex flex-col justify-between gap-5">
            <div className="flex items-center justify-between pb-4 border-b border-white/10">
              <div className="flex items-center gap-3">
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center border"
                  style={{
                    backgroundColor:
                      "rgba(var(--nw-accent-secondary-rgb), 0.12)",
                    borderColor: "rgba(var(--nw-accent-secondary-rgb), 0.3)",
                    color: "var(--nw-accent-secondary)",
                  }}
                >
                  <Clock className="w-5 h-5" />
                </div>
                <h2
                  className="text-lg font-bold"
                  style={{ color: "var(--nw-text-primary)" }}
                >
                  Account Ledger Timeline
                </h2>
              </div>
              <span
                className="text-[10px] font-mono font-bold uppercase px-2.5 py-1 rounded-full border"
                style={{
                  borderColor: "rgba(var(--nw-accent-primary-rgb), 0.3)",
                  color: "var(--nw-accent-primary)",
                }}
              >
                LIVE SYNCED
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 flex-1">
              {[
                {
                  label: "Last Login Node",
                  val: formatDate(singleuser?.last_login),
                  icon: Clock,
                  accent: "var(--nw-accent-primary)",
                },
                {
                  label: "Created Block",
                  val: formatDate(singleuser?.created_at),
                  icon: Calendar,
                  accent: "var(--nw-accent-tertiary)",
                },
                {
                  label: "Activation Node",
                  val: formatDate(singleuser?.activation_date),
                  icon: ShieldCheck,
                  accent: "var(--nw-accent-primary)",
                },
                {
                  label: "Modified Sync",
                  val: formatDate(singleuser?.updated_at),
                  icon: Sparkles,
                  accent: "var(--nw-accent-secondary)",
                },
                {
                  label: "Last Retopup",
                  val: formatDate(singleuser?.retopup_date),
                  icon: TrendingUp,
                  accent: "#f59e0b",
                },
                {
                  label: "Booster Window Ends",
                  val: windowEndMs ? formatDate(windowEndMs) : "N/A",
                  icon: Zap,
                  accent: "#f59e0b",
                },
              ].map((item) => {
                const IconComp = item.icon;
                return (
                  <div
                    key={item.label}
                    className="rounded-2xl border border-white/10 p-4 flex flex-col justify-between gap-3"
                  >
                    <div className="flex items-center justify-between">
                      <span
                        className="text-[10px] font-mono uppercase tracking-wider"
                        style={{ color: "var(--nw-text-muted)" }}
                      >
                        {item.label}
                      </span>
                      <IconComp
                        className="w-4 h-4"
                        style={{ color: item.accent }}
                      />
                    </div>
                    <p
                      className="text-xs font-mono font-bold"
                      style={{ color: "var(--nw-text-primary)" }}
                    >
                      {item.val}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* ── 4. PLAN & LIMITS  |  NETWORK & BOOSTER ── */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
          <SectionCard
            title="Plan & Limits"
            subtitle="Investment plan and remaining earning limits"
            icon={Layers}
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <InfoTile label="Total Active Plan" value={formatMoney(activePlan)} icon={Layers} />
              <InfoTile label="Base Topup" value={formatMoney(basePlan)} icon={Layers} accent="#22d3ee" />
              <InfoTile label="Retopup Amount" value={formatMoney(retopupAmount)} icon={TrendingUp} accent="#f59e0b" />
              <InfoTile label="Total Limit (Plan)" value={formatMoney(singleuser?.limit_plan)} icon={ShieldCheck} accent="#6366f1" />
              <InfoTile label="Working Limit Left (10x)" value={formatMoney(singleuser?.working_limit)} icon={Users} accent="#10b981" />
              <InfoTile label="ROI Limit Left (2x)" value={formatMoney(singleuser?.non_working_limit)} icon={TrendingUp} accent="#6366f1" />
            </div>
          </SectionCard>

          <SectionCard
            title="Network & Booster"
            subtitle="Referral network and direct ROI bonus"
            icon={Network}
            accentRgb="var(--nw-accent-secondary-rgb)"
            accent="var(--nw-accent-secondary)"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <InfoTile label="Direct Team" value={show(singleuser?.total_team ?? 0)} icon={Users} accent="#22d3ee" />
              <InfoTile label="Booster Directs (14 days)" value={directBonusCount} icon={Zap} accent="#f59e0b" />
              <InfoTile label="Booster Bonus" value={`+${bonusPercent}% monthly ROI`} icon={Zap} accent="#f59e0b" />
              <InfoTile
                label="Booster Status"
                value={windowRunning ? "Window running" : "Window closed"}
                icon={Clock}
                accent={windowRunning ? "#22d3ee" : "#94a3b8"}
                mono={false}
              />
              <InfoTile label="Referral Code" value={show(singleuser?.refferal_code)} icon={Copy} />
              <InfoTile label="Upline / Sponsor" value={show(singleuser?.reffer_by || "Direct Network")} icon={Network} accent="#6366f1" />
              <InfoTile
                label="Account Status"
                value={isBlocked ? "Blocked" : isActive ? "Active" : "Inactive"}
                icon={ShieldCheck}
                accent={isBlocked ? "#f43f5e" : isActive ? "#10b981" : "#94a3b8"}
                mono={false}
              />
            </div>
          </SectionCard>
        </div>
      </div>
      {renderVerificationModal()}
    </div>
  );
}