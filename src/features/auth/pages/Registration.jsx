import NotepadBinding from "../../../components/common/NotepadBinding";
// import { useState, useEffect, useRef } from "react";
// import { Link, useLocation, useNavigate } from "react-router-dom";
// import { useFormik } from "formik";
// import * as Yup from "yup";
// import axios from "axios";
// // eslint-disable-next-line no-unused-vars
// import {
//   User,
//   Mail,
//   Phone,
//   Eye,
//   EyeClosed,
//   Check,
//   X,
//   ArrowRightCircle,
//   Wallet,
//   Lock,
//   ArrowUpRight,
// } from "lucide-react";
// import { HiOutlineArrowLeft, HiOutlineSparkles } from "react-icons/hi";

// import Spinner from "@/components/common/Spinner";
// import ErrorAlert from "@/components/common/ErrorAlert";
// import { useAuth } from "../hooks/useAuth";
// import { BASE_URL } from "../../../baseurl";

// const useQuery = () => new URLSearchParams(useLocation().search);

// const InputWrap = ({ children, className = "" }) => {
//   const wrapRef = useRef(null);

//   const handleClick = (e) => {
//     if (e.target.closest("input, select, textarea, button")) return;
//     const input = wrapRef.current?.querySelector("input, select, textarea");
//     if (input) input.focus();
//   };

//   return (
//     <div
//       ref={wrapRef}
//       onClick={handleClick}
//       className={`flex items-center gap-2.5 h-[42px] border border-white/15 hover:border-[#4fd8ff]/40 focus-within:border-[#4fd8ff]/80 focus-within:ring-2 focus-within:ring-[#2f8bff]/25 rounded-xl px-3 bg-[#040916]/60 transition-all cursor-text overflow-hidden ${className}`}
//     >
//       {children}
//     </div>
//   );
// };

// export default function Registration() {
//   const navigate = useNavigate();
//   const query = useQuery();
//   const { loading, error, userSignup } = useAuth();

//   const [registrationSuccess, setRegistrationSuccess] = useState(false);
//   const [registeredUser, setRegisteredUser] = useState(null);
//   const [referralUser, setReferralUser] = useState(null);
//   const [showPass, setShowPass] = useState(false);
//   const [showConfirmPass, setShowConfirmPass] = useState(false);
//   const [termsAgreed, setTermsAgreed] = useState(false);
//   const [formError, setFormError] = useState("");

//   const debounceTimeout = useRef(null);

//   async function getUserByReferralCode(code) {
//     if (!code || code.length < 3) {
//       setReferralUser(null);
//       return;
//     }
//     try {
//       const res = await axios.get(`${BASE_URL}/users/referral/${code}`);
//       setReferralUser(res.data?.user || null);
//     } catch {
//       setReferralUser(null);
//     }
//   }

//   const formik = useFormik({
//     initialValues: {
//       fullname: "",
//       email: "",
//       country_code: "+91",
//       phone: "",
//       password: "",
//       confirmPassword: "",
//       referralBy: "",
//       bep20_address: "",
//     },

//     validationSchema: Yup.object({
//       fullname: Yup.string()
//         .required("Full name is required")
//         .min(2, "Min 2 characters")
//         .max(50, "Too long")
//         .matches(/^[a-zA-Z\s]+$/, "Only letters and spaces"),
//       email: Yup.string()
//         .email("Invalid email address")
//         .required("Email is required"),
//       country_code: Yup.string().required("Country code is required"),
//       phone: Yup.string()
//         .required("Phone number is required")
//         .matches(/^\+?[0-9\s\-()]{7,20}$/, "Enter a valid phone number"),
//       password: Yup.string()
//         .min(8, "Min 8 characters")
//         .matches(
//           /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/,
//           "Uppercase, lowercase & number required"
//         )
//         .required("Password is required"),
//       confirmPassword: Yup.string()
//         .oneOf([Yup.ref("password"), null], "Passwords must match")
//         .required("Confirm password is required"),
//       referralBy: Yup.string()
//         .required("Referral Code is required")
//         .min(3, "Min 3 characters")
//         .max(9, "Too long"),
//       bep20_address: Yup.string()
//         .matches(
//           /^0x[a-fA-F0-9]{40}$/,
//           "Invalid BEP-20 address (must start with 0x, 42 chars)"
//         )
//         .required("BEP-20 wallet address is required"),
//     }),

//     onSubmit: async (values) => {
//       if (!termsAgreed) {
//         setFormError("Please agree to the Terms of Use");
//         return;
//       }
//       setFormError("");

//       try {
//         const plainPassword = values.password;
//         const resultAction = await userSignup(values);

//         if (resultAction.payload?.success) {
//           const userData = resultAction.payload.auth;
//           setRegisteredUser({ ...userData, password: plainPassword });
//           setRegistrationSuccess(true);
//           formik.resetForm();
//           setTermsAgreed(false);
//           setReferralUser(null);
//         } else {
//           setFormError(resultAction.payload?.error || "Registration failed");
//         }
//       } catch {
//         setFormError("Network error. Please try again.");
//       }
//     },
//   });

//   useEffect(() => {
//     const referral = query.get("referral") || query.get("refferral");
//     if (referral) {
//       const up = referral.toUpperCase();
//       formik.setFieldValue("referralBy", up);
//       getUserByReferralCode(up);
//     }
//   }, []);

//   const handleReferralChange = (e) => {
//     const up = e.target.value.toUpperCase();
//     formik.setFieldValue("referralBy", up);
//     clearTimeout(debounceTimeout.current);
//     debounceTimeout.current = setTimeout(() => getUserByReferralCode(up), 500);
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     setFormError("");
//     if (!termsAgreed) {
//       setFormError("Please agree to the Terms of Use");
//       return;
//     }
//     formik.handleSubmit(e);
//   };

//   const handleSuccess = () => {
//     setRegistrationSuccess(false);
//     setRegisteredUser(null);
//     navigate("/login");
//   };

//   const handleSuccessClose = () => {
//     setRegistrationSuccess(false);
//     setRegisteredUser(null);
//   };

//   const FieldError = ({ name }) =>
//     formik.touched[name] && formik.errors[name] ? (
//       <p className="text-rose-400 text-xs font-semibold mt-1 pl-1">
//         {formik.errors[name]}
//       </p>
//     ) : null;

//   return (
//     <>
//       <div
//         className="public-site relative min-h-screen flex flex-col justify-between overflow-x-hidden text-white"
//         style={{
//           background:
//             "linear-gradient(180deg, #040916 0%, #071329 55%, #040916 100%)",
//         }}
//       >
//         <Link
//           to="/"
//           className="fixed top-5 left-5 z-30 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#040916]/80 backdrop-blur-xl border border-[#4fd8ff]/30 hover:border-[#4fd8ff]/70 text-xs font-semibold uppercase tracking-[0.14em] text-zinc-200 hover:text-[#4fd8ff] transition-all duration-300"
//         >
//           <HiOutlineArrowLeft className="w-3.5 h-3.5" />
//           Home
//         </Link>

//         <div className="relative isolate flex-1 flex items-center justify-center px-4 sm:px-6 py-10 sm:py-16 overflow-hidden">
//           {/* Ambient Cosmic Glows & Grid */}
//           <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
//             <div
//               className="absolute inset-0 opacity-20"
//               style={{
//                 backgroundImage:
//                   "linear-gradient(rgba(79,216,255,0.12) 1px, transparent 1px), linear-gradient(90deg, rgba(79,216,255,0.12) 1px, transparent 1px)",
//                 backgroundSize: "48px 48px",
//                 maskImage:
//                   "radial-gradient(ellipse at center, black 35%, transparent 80%)",
//                 WebkitMaskImage:
//                   "radial-gradient(ellipse at center, black 35%, transparent 80%)",
//               }}
//             />
//             <div className="absolute top-16 left-[10%] w-[420px] h-[420px] rounded-full bg-[#2f8bff]/20 blur-[140px]" />
//             <div className="absolute bottom-10 right-[10%] w-[420px] h-[420px] rounded-full bg-[#2f8bff]/18 blur-[140px]" />
//             <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[320px] h-[320px] rounded-full bg-[#4fd8ff]/[0.05] blur-[130px]" />
//           </div>

//           {/* Double-Panel Registration Card */}
//           <div className="relative z-10 w-full max-w-[1080px] rounded-[2rem] bg-[#09132a]/95 backdrop-blur-2xl border border-[#2f8bff]/35 shadow-[0_30px_90px_rgba(0,0,0,0.85)] overflow-hidden flex flex-col lg:flex-row">
//             <span className="pointer-events-none absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-[#4fd8ff]/80 to-transparent z-30" />
//             <span className="pointer-events-none absolute left-1/2 -translate-x-1/2 top-0 w-48 h-[2px] bg-gradient-to-r from-transparent via-[#4fd8ff]/85 to-transparent blur-[1px] z-30" />

//             {/* Left Showcase Panel */}
//             <div className="hidden lg:flex lg:w-[42%] relative flex-col justify-between p-9 bg-black border-r border-[#2f8bff]/25 overflow-hidden">
//               <div
//                 className="pointer-events-none absolute inset-0 bg-cover bg-center opacity-50"
//                 style={{ backgroundImage: "url('/images/baner-image.png')" }}
//               />
//               <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/80 via-black/45 to-[#040916]/95" />

//               <div className="relative z-10 inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#09132a]/70 border border-[#4fd8ff]/30 w-fit text-[10px] font-mono uppercase tracking-[0.18em] text-[#4fd8ff]">
//                 <HiOutlineSparkles className="w-3.5 h-3.5" />
//                 WEB3 ONBOARDING
//               </div>

//               <div className="relative z-10 my-auto">
//                 <h3 className="font-heading font-extrabold text-3xl leading-tight text-white mb-3">
//                   Join the Crypto{" "}
//                   <span className="bg-gradient-to-r from-[#4fd8ff] via-[#2f8bff] to-[#4fd8ff] bg-clip-text text-transparent">
//                     Liquidity Revolution
//                   </span>
//                 </h3>
//                 <p className="text-zinc-300 text-sm leading-relaxed">
//                   Create your encrypted account today and unlock institutional trading tools, BEP-20 settlement, and real-time analytics.
//                 </p>
//               </div>

//               <div className="relative z-10 flex items-center justify-between pt-4 border-t border-[#2f8bff]/20 text-[11px] font-mono text-zinc-400">
//                 <span>AES-256 Encrypted</span>
//                 <span className="text-[#4fd8ff]">60s Onboarding</span>
//               </div>
//             </div>

//             {/* Right Form Panel */}
//             <div className="relative w-full lg:w-[58%] flex flex-col justify-center p-5 sm:p-8 lg:px-10 lg:py-7 bg-[#09132a]">
//               <div className="w-full max-w-[560px] mx-auto">
//                 {/* Header */}
//                 <div className="text-center mb-5">
//                   <div className="flex justify-center mb-2.5">
//                     <img
//                       src="/logo.png"
//                       alt="Logo"
//                       className="h-9 sm:h-10 w-auto object-contain drop-shadow-[0_0_14px_rgba(79,216,255,0.45)]"
//                     />
//                   </div>
//                   <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#09132a]/60 border border-[#4fd8ff]/30 text-[10px] font-mono uppercase tracking-[0.18em] text-[#4fd8ff] mb-2">
//                     <span className="w-1.5 h-1.5 rounded-full bg-[#4fd8ff] animate-pulse" />
//                     New Trader Setup
//                   </div>
//                   <h2 className="font-heading font-extrabold text-2xl sm:text-3xl text-white tracking-tight">
//                     Create{" "}
//                     <span className="bg-gradient-to-r from-[#4fd8ff] via-[#2f8bff] to-[#4fd8ff] bg-clip-text text-transparent">
//                       Account
//                     </span>
//                   </h2>
//                   <p className="text-zinc-400 text-xs mt-1">
//                     Start your on-chain journey in under 60 seconds
//                   </p>
//                 </div>

//               {formError && (
//                 <div
//                   className="p-2.5 rounded-xl border flex items-center gap-2.5 text-xs mb-3"
//                   style={{
//                     backgroundColor: "rgba(244, 63, 94, 0.12)",
//                     borderColor: "rgba(244, 63, 94, 0.35)",
//                     color: "#fda4af",
//                   }}
//                 >
//                   <span className="h-2 w-2 rounded-full bg-rose-500 animate-pulse shrink-0" />
//                   <span className="font-semibold">{formError}</span>
//                 </div>
//               )}

//               <form onSubmit={handleSubmit} className="space-y-2.5">
//                 <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
//                   <div>
//                     <label
//                       className="block text-[11px] font-mono uppercase tracking-wider mb-1.5"
//                       style={{ color: "var(--nw-text-muted)" }}
//                     >
//                       Full Name
//                     </label>
//                     <InputWrap>
//                       <User
//                         size={17}
//                         style={{ color: "var(--nw-accent-primary)" }}
//                         className="shrink-0"
//                       />
//                       <input
//                         type="text"
//                         name="fullname"
//                         value={formik.values.fullname}
//                         onChange={formik.handleChange}
//                         onBlur={formik.handleBlur}
//                         placeholder="John Doe"
//                         className="flex-1 bg-transparent outline-none text-sm font-medium w-full placeholder:text-slate-500"
//                         style={{ color: "var(--nw-text-primary)" }}
//                       />
//                     </InputWrap>
//                     <FieldError name="fullname" />
//                   </div>

//                   <div>
//                     <label
//                       className="block text-[11px] font-mono uppercase tracking-wider mb-1.5"
//                       style={{ color: "var(--nw-text-muted)" }}
//                     >
//                       Email
//                     </label>
//                     <InputWrap>
//                       <Mail
//                         size={17}
//                         style={{ color: "var(--nw-accent-primary)" }}
//                         className="shrink-0"
//                       />
//                       <input
//                         type="email"
//                         name="email"
//                         value={formik.values.email}
//                         onChange={formik.handleChange}
//                         onBlur={formik.handleBlur}
//                         placeholder="john@example.com"
//                         className="flex-1 bg-transparent outline-none text-sm font-medium w-full placeholder:text-slate-500"
//                         style={{ color: "var(--nw-text-primary)" }}
//                       />
//                     </InputWrap>
//                     <FieldError name="email" />
//                   </div>
//                 </div>

//                 <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
//                   <div>
//                     <label
//                       className="block text-[11px] font-mono uppercase tracking-wider mb-1.5"
//                       style={{ color: "var(--nw-text-muted)" }}
//                     >
//                       Phone
//                     </label>
//                     <div className="flex gap-2">
//                       <select
//                         name="country_code"
//                         value={formik.values.country_code}
//                         onChange={formik.handleChange}
//                         onBlur={formik.handleBlur}
//                         className="w-[82px] h-[42px] px-2 rounded-xl border text-xs font-medium focus:outline-none focus:border-[var(--nw-accent-primary)] transition-all"
//                         style={{
//                           backgroundColor: "rgba(15, 21, 38, 0.85)",
//                           borderColor: "var(--nw-border-strong)",
//                           color: "var(--nw-text-primary)",
//                         }}
//                       >
//                         <option value="+91">🇮🇳 +91</option>
//                         <option value="+1">🇺🇸 +1</option>
//                         <option value="+44">🇬🇧 +44</option>
//                         <option value="+971">🇦🇪 +971</option>
//                         <option value="+65">🇸🇬 +65</option>
//                       </select>
//                       <div className="flex-1">
//                         <InputWrap>
//                           <Phone
//                             size={16}
//                             style={{ color: "var(--nw-accent-secondary)" }}
//                             className="shrink-0"
//                           />
//                           <input
//                             type="tel"
//                             name="phone"
//                             value={formik.values.phone}
//                             onChange={formik.handleChange}
//                             onBlur={formik.handleBlur}
//                             placeholder="9876543210"
//                             maxLength="10"
//                             className="flex-1 bg-transparent outline-none text-sm font-medium w-full placeholder:text-slate-500"
//                             style={{ color: "var(--nw-text-primary)" }}
//                           />
//                         </InputWrap>
//                       </div>
//                     </div>
//                     <FieldError name="phone" />
//                   </div>

//                   <div>
//                     <label
//                       className="block text-[11px] font-mono uppercase tracking-wider mb-1.5"
//                       style={{ color: "var(--nw-text-muted)" }}
//                     >
//                       Referral Code
//                     </label>
//                     <InputWrap>
//                       <User
//                         size={17}
//                         style={{ color: "var(--nw-accent-tertiary)" }}
//                         className="shrink-0"
//                       />
//                       <input
//                         type="text"
//                         name="referralBy"
//                         value={formik.values.referralBy}
//                         onChange={handleReferralChange}
//                         onBlur={formik.handleBlur}
//                         placeholder="CODE"
//                         className="flex-1 bg-transparent outline-none text-sm uppercase font-mono font-semibold w-full placeholder:text-slate-500"
//                         style={{ color: "var(--nw-text-primary)" }}
//                       />
//                     </InputWrap>
//                     {referralUser && (
//                       <p
//                         className="text-xs mt-1.5 pl-1 flex items-center gap-1 font-semibold"
//                         style={{ color: "var(--nw-accent-primary)" }}
//                       >
//                         <Check size={12} className="shrink-0" />
//                         Referred by: {referralUser.fullname}
//                       </p>
//                     )}
//                     <FieldError name="referralBy" />
//                   </div>
//                 </div>

//                 <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
//                   <div>
//                     <label
//                       className="block text-[11px] font-mono uppercase tracking-wider mb-1.5"
//                       style={{ color: "var(--nw-text-muted)" }}
//                     >
//                       Password
//                     </label>
//                     <InputWrap>
//                       <Lock
//                         size={16}
//                         style={{ color: "var(--nw-accent-secondary)" }}
//                         className="shrink-0"
//                       />
//                       <input
//                         type={showPass ? "text" : "password"}
//                         name="password"
//                         value={formik.values.password}
//                         onChange={formik.handleChange}
//                         onBlur={formik.handleBlur}
//                         placeholder="••••••••"
//                         className="flex-1 bg-transparent outline-none text-sm font-medium w-full placeholder:text-slate-500"
//                         style={{ color: "var(--nw-text-primary)" }}
//                       />
//                       <button
//                         type="button"
//                         onClick={() => setShowPass(!showPass)}
//                         className="text-slate-400 hover:text-white transition-colors cursor-pointer shrink-0 bg-transparent border-none"
//                       >
//                         {showPass ? <Eye size={17} /> : <EyeClosed size={17} />}
//                       </button>
//                     </InputWrap>
//                     <FieldError name="password" />
//                   </div>

//                   <div>
//                     <label
//                       className="block text-[11px] font-mono uppercase tracking-wider mb-1.5"
//                       style={{ color: "var(--nw-text-muted)" }}
//                     >
//                       Confirm Password
//                     </label>
//                     <InputWrap>
//                       <Lock
//                         size={16}
//                         style={{ color: "var(--nw-accent-secondary)" }}
//                         className="shrink-0"
//                       />
//                       <input
//                         type={showConfirmPass ? "text" : "password"}
//                         name="confirmPassword"
//                         value={formik.values.confirmPassword}
//                         onChange={formik.handleChange}
//                         onBlur={formik.handleBlur}
//                         placeholder="••••••••"
//                         className="flex-1 bg-transparent outline-none text-sm font-medium w-full placeholder:text-slate-500"
//                         style={{ color: "var(--nw-text-primary)" }}
//                       />
//                       <button
//                         type="button"
//                         onClick={() => setShowConfirmPass(!showConfirmPass)}
//                         className="text-slate-400 hover:text-white transition-colors cursor-pointer shrink-0 bg-transparent border-none"
//                       >
//                         {showConfirmPass ? (
//                           <Eye size={17} />
//                         ) : (
//                           <EyeClosed size={17} />
//                         )}
//                       </button>
//                     </InputWrap>
//                     <FieldError name="confirmPassword" />
//                   </div>
//                 </div>

//                 <div>
//                   <label
//                     className="block text-[11px] font-mono uppercase tracking-wider mb-1.5"
//                     style={{ color: "var(--nw-text-muted)" }}
//                   >
//                     BEP-20 Wallet Address
//                   </label>
//                   <InputWrap>
//                     <Wallet
//                       size={17}
//                       style={{ color: "var(--nw-accent-primary)" }}
//                       className="shrink-0"
//                     />
//                     <input
//                       type="text"
//                       name="bep20_address"
//                       value={formik.values.bep20_address}
//                       onChange={formik.handleChange}
//                       onBlur={formik.handleBlur}
//                       placeholder="0x1234..."
//                       className="flex-1 bg-transparent outline-none text-[13px] font-mono tracking-tight w-full placeholder:text-slate-500"
//                       style={{ color: "var(--nw-text-primary)" }}
//                     />
//                   </InputWrap>
//                   <FieldError name="bep20_address" />
//                 </div>

//                 <div className="flex items-start gap-3 pt-1">
//                   <input
//                     type="checkbox"
//                     id="terms"
//                     checked={termsAgreed}
//                     onChange={(e) => setTermsAgreed(e.target.checked)}
//                     className="w-4 h-4 mt-0.5 accent-[#22d3ee] rounded cursor-pointer"
//                   />
//                   <label
//                     htmlFor="terms"
//                     className="text-xs sm:text-sm leading-relaxed cursor-pointer select-none"
//                     style={{ color: "var(--nw-text-secondary)" }}
//                   >
//                     I accept the{" "}
//                     <Link
//                       to="/terms"
//                       className="font-bold hover:underline"
//                       style={{ color: "var(--nw-accent-primary)" }}
//                     >
//                       Terms of Use
//                     </Link>{" "}
//                     and{" "}
//                     <Link
//                       to="/privacy"
//                       className="font-bold hover:underline"
//                       style={{ color: "var(--nw-accent-primary)" }}
//                     >
//                       Privacy Policy
//                     </Link>
//                   </label>
//                 </div>

//                 <button
//                   type="submit"
//                   disabled={loading || !termsAgreed}
//                   className="w-full py-3 rounded-xl font-bold text-sm transition-all duration-300 flex items-center justify-center gap-2 border-none cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed hover:scale-[1.01]"
//                   style={{
//                     background:
//                       "linear-gradient(100deg, var(--nw-accent-primary), var(--nw-accent-secondary))",
//                     color: "var(--nw-bg-primary)",
//                     boxShadow: termsAgreed ? "var(--nw-shadow-mint)" : "none",
//                   }}
//                 >
//                   {loading ? (
//                     <Spinner />
//                   ) : (
//                     <>
//                       <span>Create Account</span>
//                       <ArrowUpRight className="w-4 h-4" />
//                     </>
//                   )}
//                 </button>
//               </form>

//               <div className="text-center mt-4 pt-3.5 border-t border-white/10">
//                 <p
//                   className="text-xs sm:text-sm"
//                   style={{ color: "var(--nw-text-secondary)" }}
//                 >
//                   Already have an account?{" "}
//                   <Link
//                     to="/login"
//                     className="font-bold hover:underline transition-colors"
//                     style={{ color: "var(--nw-accent-primary)" }}
//                   >
//                     Sign In
//                   </Link>
//                 </p>
//               </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Success Modal */}
//       {registrationSuccess && (
//         <div className="kx-overlay kx-overlay--success fixed inset-0 flex items-center justify-center z-50 p-4">
//           <div
//             className="fixed inset-0 bg-[#040916]/80 backdrop-blur-sm transition-opacity"
//             onClick={handleSuccessClose}
//           />

//           <div
//             className="nw-glow-border relative w-full max-w-lg rounded-3xl overflow-hidden nw-glass"
//             style={{
//               backgroundColor: "var(--nw-bg-card)",
//               color: "var(--nw-text-primary)",
//             }}
//           >
//             <div
//               className="h-1.5 w-full"
//               style={{
//                 background:
//                   "linear-gradient(90deg, var(--nw-accent-primary), var(--nw-accent-secondary), var(--nw-accent-tertiary))",
//               }}
//             />

//             <div className="p-6 sm:p-9">
//               <div className="flex items-start justify-between gap-4 mb-6">
//                 <div className="flex-1">
//                   <span
//                     className="inline-block px-3 py-1 rounded-full text-[11px] font-mono font-bold uppercase tracking-wider mb-3 border"
//                     style={{
//                       backgroundColor:
//                         "rgba(var(--nw-accent-primary-rgb), 0.12)",
//                       borderColor: "rgba(var(--nw-accent-primary-rgb), 0.35)",
//                       color: "var(--nw-accent-primary)",
//                     }}
//                   >
//                     Registration Complete
//                   </span>

//                   <div className="flex items-center justify-between gap-4">
//                     <h2
//                       className="text-2xl sm:text-3xl font-extrabold tracking-tight"
//                       style={{ fontFamily: "var(--font-display)" }}
//                     >
//                       Welcome aboard!
//                     </h2>
//                     <img
//                       src="/logo.png"
//                       alt="Logo"
//                       className="w-14 h-14 object-contain shrink-0"
//                     />
//                   </div>
//                 </div>

//                 <button
//                   onClick={handleSuccessClose}
//                   className="rounded-xl p-2 border transition-all cursor-pointer shrink-0 hover:bg-white/10"
//                   style={{
//                     borderColor: "var(--nw-border)",
//                     color: "var(--nw-text-secondary)",
//                   }}
//                 >
//                   <X size={18} />
//                 </button>
//               </div>

//               <div
//                 className="rounded-2xl p-5 mb-7 border divide-y divide-white/10"
//                 style={{
//                   backgroundColor: "rgba(5, 7, 14, 0.65)",
//                   borderColor: "var(--nw-border)",
//                 }}
//               >
//                 {[
//                   ["Name", registeredUser?.fullname],
//                   ["Username", registeredUser?.username],
//                   ["Email", registeredUser?.email],
//                   ["Password", registeredUser?.password],
//                 ].map(([label, val]) => (
//                   <div
//                     key={label}
//                     className="py-3 first:pt-0 last:pb-0 flex items-center justify-between gap-4"
//                   >
//                     <span
//                       className="text-[11px] font-mono font-bold uppercase tracking-wider"
//                       style={{ color: "var(--nw-text-muted)" }}
//                     >
//                       {label}
//                     </span>
//                     <span
//                       className={`text-right truncate ${
//                         label === "Password"
//                           ? "font-mono text-xs px-2.5 py-1 rounded-lg border font-bold"
//                           : "text-sm font-bold"
//                       }`}
//                       style={{
//                         color: "var(--nw-text-primary)",
//                         borderColor: "var(--nw-border-strong)",
//                       }}
//                     >
//                       {val}
//                     </span>
//                   </div>
//                 ))}
//               </div>

//               <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
//                 <button
//                   onClick={handleSuccessClose}
//                   className="w-full border py-3.5 px-4 rounded-xl font-bold transition-all text-sm cursor-pointer order-2 sm:order-1 hover:bg-white/5"
//                   style={{
//                     borderColor: "var(--nw-border-strong)",
//                     color: "var(--nw-text-secondary)",
//                   }}
//                 >
//                   Dismiss
//                 </button>
//                 <button
//                   onClick={handleSuccess}
//                   className="w-full font-bold py-3.5 px-4 rounded-xl flex items-center justify-center gap-2 transition-all hover:scale-[1.02] text-sm cursor-pointer order-1 sm:order-2 border-none"
//                   style={{
//                     background:
//                       "linear-gradient(100deg, var(--nw-accent-primary), var(--nw-accent-secondary))",
//                     color: "var(--nw-bg-primary)",
//                     boxShadow: "var(--nw-shadow-mint)",
//                   }}
//                 >
//                   <span>Login Now</span>
//                   <ArrowRightCircle size={16} />
//                 </button>
//               </div>
//             </div>
//           </div>
//         </div>
//       )}

//       {error && <ErrorAlert error={error} />}
//     </>
//   );
// }












import { useState, useEffect, useRef } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useFormik } from "formik";
import * as Yup from "yup";
import axios from "axios";
import { User, Mail, Eye, EyeClosed, Check, X, ArrowRightCircle, Wallet, Lock, ArrowUpRight } from "lucide-react";
import { HiOutlineArrowLeft, HiOutlineSparkles } from "react-icons/hi";

import Spinner from "@/components/common/Spinner";
import ErrorAlert from "@/components/common/ErrorAlert";
import { useAuth } from "../hooks/useAuth";
import { BASE_URL } from "../../../baseurl";
import { ConnectWalletButton } from "../components/WalletButtons";

const useQuery = () => new URLSearchParams(useLocation().search);

const labelClass = "block text-[11px] font-mono uppercase tracking-wider mb-1.5";
const inputClass = "flex-1 bg-transparent outline-none text-sm font-medium w-full placeholder:text-slate-500";
const eyeClass = "text-slate-400 hover:text-white transition-colors cursor-pointer shrink-0 bg-transparent border-none";
const muted = { color: "var(--nw-text-muted)" };
const textStyle = { color: "var(--nw-text-primary)" };
const secondary = { color: "var(--nw-text-secondary)" };
const primary = { color: "var(--nw-accent-primary)" };
const gradient = "linear-gradient(100deg, var(--nw-accent-primary), var(--nw-accent-secondary))";

const InputWrap = ({ children, className = "" }) => {
  const wrapRef = useRef(null);

  const handleClick = (e) => {
    if (e.target.closest("input, select, textarea, button")) return;
    const input = wrapRef.current?.querySelector("input, select, textarea");
    if (input) input.focus();
  };

  return (
    <div
      ref={wrapRef}
      onClick={handleClick}
      className={`flex items-center gap-2.5 h-[42px] border border-white/15 hover:border-[#4fd8ff]/40 focus-within:border-[#4fd8ff]/80 focus-within:ring-2 focus-within:ring-[#2f8bff]/25 rounded-xl px-3 bg-[#040916]/60 transition-all cursor-text overflow-hidden ${className}`}
    >
      {children}
    </div>
  );
};

export default function Registration() {
  const navigate = useNavigate();
  const query = useQuery();
  const { loading, error, userSignup } = useAuth();

  const [registrationSuccess, setRegistrationSuccess] = useState(false);
  const [registeredUser, setRegisteredUser] = useState(null);
  const [referralUser, setReferralUser] = useState(null);
  const [showPass, setShowPass] = useState(false);
  const [showConfirmPass, setShowConfirmPass] = useState(false);
  const [termsAgreed, setTermsAgreed] = useState(false);
  const [formError, setFormError] = useState("");

  const debounceTimeout = useRef(null);

  async function getUserByReferralCode(code) {
    if (!code || code.length < 3) {
      setReferralUser(null);
      return;
    }
    try {
      const res = await axios.get(`${BASE_URL}/users/referral/${code}`);
      setReferralUser(res.data?.user || null);
    } catch {
      setReferralUser(null);
    }
  }

  const formik = useFormik({
    initialValues: {
      fullname: "",
      email: "",
      password: "",
      confirmPassword: "",
      referralBy: "",
      bep20_address: "",
    },

    validationSchema: Yup.object({
      fullname: Yup.string()
        .required("Full name is required")
        .min(2, "Min 2 characters")
        .max(50, "Too long")
        .matches(/^[a-zA-Z\s]+$/, "Only letters and spaces"),
      email: Yup.string().email("Invalid email address").required("Email is required"),
      password: Yup.string()
        .min(8, "Min 8 characters")
        .matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/, "Uppercase, lowercase & number required")
        .required("Password is required"),
      confirmPassword: Yup.string()
        .oneOf([Yup.ref("password"), null], "Passwords must match")
        .required("Confirm password is required"),
      referralBy: Yup.string()
        .required("Referral Code is required")
        .min(3, "Min 3 characters")
        .max(9, "Too long"),
      bep20_address: Yup.string()
        .matches(/^0x[a-fA-F0-9]{40}$/, "Invalid BEP-20 address (must start with 0x, 42 chars)")
        .required("BEP-20 wallet address is required"),
    }),

    onSubmit: async (values) => {
      if (!termsAgreed) {
        setFormError("Please agree to the Terms of Use");
        return;
      }
      setFormError("");

      try {
        const result = await userSignup(values);
        const data = result?.payload ?? result;
        if (!data?.auth) {
          setFormError(data?.error || (typeof data === "string" ? data : "Registration failed"));
          return;
        }
        setRegisteredUser({ ...data.auth, password: values.password });
        setRegistrationSuccess(true);
        formik.resetForm();
        setTermsAgreed(false);
        setReferralUser(null);
      } catch (err) {
        setFormError(err?.error || err?.message || "Registration failed");
      }
    },
  });

  useEffect(() => {
    const referral = query.get("referral") || query.get("refferral");
    if (referral) {
      const up = referral.toUpperCase();
      formik.setFieldValue("referralBy", up);
      getUserByReferralCode(up);
    }
  }, []);

  const handleReferralChange = (e) => {
    const up = e.target.value.toUpperCase();
    formik.setFieldValue("referralBy", up);
    clearTimeout(debounceTimeout.current);
    debounceTimeout.current = setTimeout(() => getUserByReferralCode(up), 500);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormError("");
    if (!termsAgreed) {
      setFormError("Please agree to the Terms of Use");
      return;
    }
    formik.handleSubmit(e);
  };

  const handleSuccess = () => {
    setRegistrationSuccess(false);
    setRegisteredUser(null);
    navigate("/login");
  };

  const handleSuccessClose = () => {
    setRegistrationSuccess(false);
    setRegisteredUser(null);
  };

  const FieldError = ({ name }) =>
    formik.touched[name] && formik.errors[name] ? (
      <p className="text-rose-400 text-xs font-semibold mt-1 pl-1">{formik.errors[name]}</p>
    ) : null;

  return (
    <>
      <div
        className="public-site relative min-h-screen flex flex-col justify-between overflow-x-hidden text-white"
        style={{ background: "linear-gradient(180deg, #040916 0%, #071329 55%, #040916 100%)" }}
      >
        <Link
          to="/"
          className="fixed top-5 left-5 z-30 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#040916]/80 backdrop-blur-xl border border-[#4fd8ff]/30 hover:border-[#4fd8ff]/70 text-xs font-semibold uppercase tracking-[0.14em] text-zinc-200 hover:text-[#4fd8ff] transition-all duration-300"
        >
          <HiOutlineArrowLeft className="w-3.5 h-3.5" />
          Home
        </Link>

        <div className="relative isolate flex-1 flex items-center justify-center px-4 sm:px-6 py-10 sm:py-16 overflow-hidden">
          {/* Ambient Cosmic Glows & Grid */}
          <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
            <div
              className="absolute inset-0 opacity-20"
              style={{
                backgroundImage:
                  "linear-gradient(rgba(79,216,255,0.12) 1px, transparent 1px), linear-gradient(90deg, rgba(79,216,255,0.12) 1px, transparent 1px)",
                backgroundSize: "48px 48px",
                maskImage: "radial-gradient(ellipse at center, black 35%, transparent 80%)",
                WebkitMaskImage: "radial-gradient(ellipse at center, black 35%, transparent 80%)",
              }}
            />
            <div className="absolute top-16 left-[10%] w-[420px] h-[420px] rounded-full bg-[#2f8bff]/20 blur-[140px]" />
            <div className="absolute bottom-10 right-[10%] w-[420px] h-[420px] rounded-full bg-[#2f8bff]/18 blur-[140px]" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[320px] h-[320px] rounded-full bg-[#4fd8ff]/[0.05] blur-[130px]" />
          </div>

          {/* Double-Panel Registration Card */}
          <div className="relative z-10 w-full max-w-[1080px] rounded-[2rem] bg-[#09132a]/95 backdrop-blur-2xl border border-[#2f8bff]/35 shadow-[0_30px_90px_rgba(0,0,0,0.85)] overflow-hidden flex flex-col lg:flex-row">
            <span className="pointer-events-none absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-[#4fd8ff]/80 to-transparent z-30" />
            <span className="pointer-events-none absolute left-1/2 -translate-x-1/2 top-0 w-48 h-[2px] bg-gradient-to-r from-transparent via-[#4fd8ff]/85 to-transparent blur-[1px] z-30" />

            {/* Left Showcase Panel */}
            <div className="hidden lg:flex lg:w-[42%] relative flex-col justify-between p-9 bg-black border-r border-[#2f8bff]/25 overflow-hidden">
              <div
                className="pointer-events-none absolute inset-0 bg-cover bg-center opacity-50"
                style={{ backgroundImage: "url('/images/baner-image.png')" }}
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/80 via-black/45 to-[#040916]/95" />

              <div className="relative z-10 inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#09132a]/70 border border-[#4fd8ff]/30 w-fit text-[10px] font-mono uppercase tracking-[0.18em] text-[#4fd8ff]">
                <HiOutlineSparkles className="w-3.5 h-3.5" />
                WEB3 ONBOARDING
              </div>

              <div className="relative z-10 my-auto">
                <h3 className="font-heading font-extrabold text-3xl leading-tight text-white mb-3">
                  Join the Crypto{" "}
                  <span className="bg-gradient-to-r from-[#4fd8ff] via-[#2f8bff] to-[#4fd8ff] bg-clip-text text-transparent">
                    Liquidity Revolution
                  </span>
                </h3>
                <p className="text-zinc-300 text-sm leading-relaxed">
                  Create your encrypted account today and unlock institutional trading tools, BEP-20 settlement, and real-time analytics.
                </p>
              </div>

              <div className="relative z-10 flex items-center justify-between pt-4 border-t border-[#2f8bff]/20 text-[11px] font-mono text-zinc-400">
                <span>AES-256 Encrypted</span>
                <span className="text-[#4fd8ff]">60s Onboarding</span>
              </div>
            </div>

            {/* Right Form Panel */}
            <div className="relative w-full lg:w-[58%] flex flex-col justify-center p-5 sm:p-8 lg:px-10 lg:py-7 bg-[#09132a]">
              <div className="w-full max-w-[560px] mx-auto">
                {/* Header */}
                <div className="text-center mb-5">
                  <div className="flex justify-center mb-2.5">
                    <img
                      src="/logo.png"
                      alt="Logo"
                      className="h-9 sm:h-10 w-auto object-contain drop-shadow-[0_0_14px_rgba(79,216,255,0.45)]"
                    />
                  </div>
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#09132a]/60 border border-[#4fd8ff]/30 text-[10px] font-mono uppercase tracking-[0.18em] text-[#4fd8ff] mb-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#4fd8ff] animate-pulse" />
                    New Trader Setup
                  </div>
                  <h2 className="font-heading font-extrabold text-2xl sm:text-3xl text-white tracking-tight">
                    Create{" "}
                    <span className="bg-gradient-to-r from-[#4fd8ff] via-[#2f8bff] to-[#4fd8ff] bg-clip-text text-transparent">
                      Account
                    </span>
                  </h2>
                  <p className="text-zinc-400 text-xs mt-1">Start your on-chain journey in under 60 seconds</p>
                </div>

                {formError && (
                  <div
                    className="p-2.5 rounded-xl border flex items-center gap-2.5 text-xs mb-3"
                    style={{
                      backgroundColor: "rgba(244, 63, 94, 0.12)",
                      borderColor: "rgba(244, 63, 94, 0.35)",
                      color: "#fda4af",
                    }}
                  >
                    <span className="h-2 w-2 rounded-full bg-rose-500 animate-pulse shrink-0" />
                    <span className="font-semibold">{formError}</span>
                  </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-2.5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className={labelClass} style={muted}>Full Name</label>
                      <InputWrap>
                        <User size={17} style={primary} className="shrink-0" />
                        <input
                          type="text"
                          name="fullname"
                          value={formik.values.fullname}
                          onChange={formik.handleChange}
                          onBlur={formik.handleBlur}
                          placeholder="John Doe"
                          className={inputClass}
                          style={textStyle}
                        />
                      </InputWrap>
                      <FieldError name="fullname" />
                    </div>

                    <div>
                      <label className={labelClass} style={muted}>Email</label>
                      <InputWrap>
                        <Mail size={17} style={primary} className="shrink-0" />
                        <input
                          type="email"
                          name="email"
                          value={formik.values.email}
                          onChange={formik.handleChange}
                          onBlur={formik.handleBlur}
                          placeholder="john@example.com"
                          className={inputClass}
                          style={textStyle}
                        />
                      </InputWrap>
                      <FieldError name="email" />
                    </div>
                  </div>

                  <div>
                    <label className={labelClass} style={muted}>Referral Code</label>
                    <InputWrap>
                      <User size={17} style={{ color: "var(--nw-accent-tertiary)" }} className="shrink-0" />
                      <input
                        type="text"
                        name="referralBy"
                        value={formik.values.referralBy}
                        onChange={handleReferralChange}
                        onBlur={formik.handleBlur}
                        placeholder="CODE"
                        className="flex-1 bg-transparent outline-none text-sm uppercase font-mono font-semibold w-full placeholder:text-slate-500"
                        style={textStyle}
                      />
                    </InputWrap>
                    {referralUser && (
                      <p className="text-xs mt-1.5 pl-1 flex items-center gap-1 font-semibold" style={primary}>
                        <Check size={12} className="shrink-0" />
                        Referred by: {referralUser.fullname}
                      </p>
                    )}
                    <FieldError name="referralBy" />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className={labelClass} style={muted}>Password</label>
                      <InputWrap>
                        <Lock size={16} style={{ color: "var(--nw-accent-secondary)" }} className="shrink-0" />
                        <input
                          type={showPass ? "text" : "password"}
                          name="password"
                          value={formik.values.password}
                          onChange={formik.handleChange}
                          onBlur={formik.handleBlur}
                          placeholder="••••••••"
                          className={inputClass}
                          style={textStyle}
                        />
                        <button type="button" onClick={() => setShowPass(!showPass)} className={eyeClass}>
                          {showPass ? <Eye size={17} /> : <EyeClosed size={17} />}
                        </button>
                      </InputWrap>
                      <FieldError name="password" />
                    </div>

                    <div>
                      <label className={labelClass} style={muted}>Confirm Password</label>
                      <InputWrap>
                        <Lock size={16} style={{ color: "var(--nw-accent-secondary)" }} className="shrink-0" />
                        <input
                          type={showConfirmPass ? "text" : "password"}
                          name="confirmPassword"
                          value={formik.values.confirmPassword}
                          onChange={formik.handleChange}
                          onBlur={formik.handleBlur}
                          placeholder="••••••••"
                          className={inputClass}
                          style={textStyle}
                        />
                        <button type="button" onClick={() => setShowConfirmPass(!showConfirmPass)} className={eyeClass}>
                          {showConfirmPass ? <Eye size={17} /> : <EyeClosed size={17} />}
                        </button>
                      </InputWrap>
                      <FieldError name="confirmPassword" />
                    </div>
                  </div>

                  <div>
                    <label className={labelClass} style={muted}>BEP-20 Wallet Address</label>
                    <InputWrap>
                      <Wallet size={17} style={primary} className="shrink-0" />
                      <input
                        type="text"
                        name="bep20_address"
                        value={formik.values.bep20_address}
                        readOnly
                        placeholder="Connect your wallet"
                        className="flex-1 bg-transparent outline-none text-[13px] font-mono tracking-tight w-full placeholder:text-slate-500"
                        style={textStyle}
                      />
                      <ConnectWalletButton onAddress={(a) => formik.setFieldValue("bep20_address", a)} />
                    </InputWrap>
                    <FieldError name="bep20_address" />
                  </div>

                  <div className="flex items-start gap-3 pt-1">
                    <input
                      type="checkbox"
                      id="terms"
                      checked={termsAgreed}
                      onChange={(e) => setTermsAgreed(e.target.checked)}
                      className="w-4 h-4 mt-0.5 accent-[#22d3ee] rounded cursor-pointer"
                    />
                    <label htmlFor="terms" className="text-xs sm:text-sm leading-relaxed cursor-pointer select-none" style={secondary}>
                      I accept the{" "}
                      <Link to="/terms" className="font-bold hover:underline" style={primary}>Terms of Use</Link>{" "}
                      and{" "}
                      <Link to="/privacy" className="font-bold hover:underline" style={primary}>Privacy Policy</Link>
                    </label>
                  </div>

                  <button
                    type="submit"
                    disabled={loading || !termsAgreed}
                    className="w-full py-3 rounded-xl font-bold text-sm transition-all duration-300 flex items-center justify-center gap-2 border-none cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed hover:scale-[1.01]"
                    style={{
                      background: gradient,
                      color: "var(--nw-bg-primary)",
                      boxShadow: termsAgreed ? "var(--nw-shadow-mint)" : "none",
                    }}
                  >
                    {loading ? (
                      <Spinner />
                    ) : (
                      <>
                        <span>Create Account</span>
                        <ArrowUpRight className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </form>

                <div className="text-center mt-4 pt-3.5 border-t border-white/10">
                  <p className="text-xs sm:text-sm" style={secondary}>
                    Already have an account?{" "}
                    <Link to="/login" className="font-bold hover:underline transition-colors" style={primary}>
                      Sign In
                    </Link>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Success Modal */}
      {registrationSuccess && (
        <div className="kx-overlay kx-overlay--success fixed inset-0 flex items-center justify-center z-50 p-4">
          <div className="fixed inset-0 bg-[#040916]/80 backdrop-blur-sm transition-opacity" onClick={handleSuccessClose} />

          <div
            className="kx-notepad-host nw-glow-border relative w-full max-w-lg rounded-3xl overflow-hidden nw-glass"
            style={{ backgroundColor: "var(--nw-bg-card)", color: "var(--nw-text-primary)" }}
          >
<NotepadBinding />
            <div
              className="h-1.5 w-full"
              style={{
                background:
                  "linear-gradient(90deg, var(--nw-accent-primary), var(--nw-accent-secondary), var(--nw-accent-tertiary))",
              }}
            />

            <div className="p-6 sm:p-9">
              <div className="flex items-start justify-between gap-4 mb-6">
                <div className="flex-1">
                  <span
                    className="inline-block px-3 py-1 rounded-full text-[11px] font-mono font-bold uppercase tracking-wider mb-3 border"
                    style={{
                      backgroundColor: "rgba(var(--nw-accent-primary-rgb), 0.12)",
                      borderColor: "rgba(var(--nw-accent-primary-rgb), 0.35)",
                      color: "var(--nw-accent-primary)",
                    }}
                  >
                    Registration Complete
                  </span>

                  <div className="flex items-center justify-between gap-4">
                    <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight" style={{ fontFamily: "var(--font-display)" }}>
                      Welcome aboard!
                    </h2>
                    <img src="/logo.png" alt="Logo" className="w-14 h-14 object-contain shrink-0" />
                  </div>
                </div>

                <button
                  onClick={handleSuccessClose}
                  className="rounded-xl p-2 border transition-all cursor-pointer shrink-0 hover:bg-white/10"
                  style={{ borderColor: "var(--nw-border)", color: "var(--nw-text-secondary)" }}
                >
                  <X size={18} />
                </button>
              </div>

              <div
                className="rounded-2xl p-5 mb-7 border divide-y divide-white/10"
                style={{ backgroundColor: "rgba(5, 7, 14, 0.65)", borderColor: "var(--nw-border)" }}
              >
                {[
                  ["Name", registeredUser?.fullname],
                  ["Username", registeredUser?.username],
                  ["Email", registeredUser?.email],
                  ["Password", registeredUser?.password],
                ].map(([label, val]) => (
                  <div key={label} className="py-3 first:pt-0 last:pb-0 flex items-center justify-between gap-4">
                    <span className="text-[11px] font-mono font-bold uppercase tracking-wider" style={muted}>
                      {label}
                    </span>
                    <span
                      className={`text-right truncate ${
                        label === "Password" ? "font-mono text-xs px-2.5 py-1 rounded-lg border font-bold" : "text-sm font-bold"
                      }`}
                      style={{ color: "var(--nw-text-primary)", borderColor: "var(--nw-border-strong)" }}
                    >
                      {val}
                    </span>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <button
                  onClick={handleSuccessClose}
                  className="w-full border py-3.5 px-4 rounded-xl font-bold transition-all text-sm cursor-pointer order-2 sm:order-1 hover:bg-white/5"
                  style={{ borderColor: "var(--nw-border-strong)", color: "var(--nw-text-secondary)" }}
                >
                  Dismiss
                </button>
                <button
                  onClick={handleSuccess}
                  className="w-full font-bold py-3.5 px-4 rounded-xl flex items-center justify-center gap-2 transition-all hover:scale-[1.02] text-sm cursor-pointer order-1 sm:order-2 border-none"
                  style={{ background: gradient, color: "var(--nw-bg-primary)", boxShadow: "var(--nw-shadow-mint)" }}
                >
                  <span>Login Now</span>
                  <ArrowRightCircle size={16} />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {error && <ErrorAlert error={error} />}
    </>
  );
}