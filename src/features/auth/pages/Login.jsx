// import { useState, useEffect, useRef } from "react";
// import { Link, useNavigate } from "react-router-dom";
// import { useSelector, useDispatch } from "react-redux";
// import { useFormik } from "formik";
// import * as Yup from "yup";
// // eslint-disable-next-line no-unused-vars
// import { motion } from "framer-motion";
// import { User, Lock, Eye, EyeClosed, ArrowUpRight } from "lucide-react";
// import { HiOutlineArrowLeft, HiOutlineSparkles } from "react-icons/hi";
// import { sendForgotLink } from "../store/forgotSlice";
// import { useAuth } from "../hooks/useAuth";
// import Spinner from "@/components/common/Spinner";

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
//       className={`flex items-center gap-3 border border-white/15 hover:border-[#4fd8ff]/40 focus-within:border-[#4fd8ff]/80 focus-within:ring-2 focus-within:ring-[#2f8bff]/25 rounded-xl px-3.5 py-3 bg-[#040916]/60 transition-all cursor-text ${className}`}
//     >
//       {children}
//     </div>
//   );
// };

// export default function Login() {
//   const { loading, auth, error, resetError, resetMessage, userLogin } = useAuth();
//   const [showPass, setShowPass] = useState(false);

//   // Sliding panel state: smoothly alternates "right" <-> "left" automatically until user actively fills form
//   const [panelSide, setPanelSide] = useState("right");
//   const [isFormFocused, setIsFormFocused] = useState(false);
//   const [hasUserTyped, setHasUserTyped] = useState(false);
//   const hasInteractedRef = useRef(false);

//   const { loading: load, message, error: Err } = useSelector((state) => state.forgot);

//   const dispatch = useDispatch();
//   const navigate = useNavigate();

//   const formik = useFormik({
//     initialValues: { email: "", password: "" },
//     validationSchema: Yup.object().shape({
//       email: Yup.string().required("Email or username is required"),
//       password: Yup.string().required("Password is required"),
//     }),
//     onSubmit: async (values) => {
//       userLogin(values);
//     },
//   });

//   useEffect(() => {
//     if (error) {
//       const t = setTimeout(() => resetError(), 2000);
//       return () => clearTimeout(t);
//     }
//     if (Err) {
//       const t = setTimeout(() => resetError(), 2000);
//       return () => clearTimeout(t);
//     }
//     if (message) {
//       const t = setTimeout(() => resetMessage(), 2000);
//       return () => clearTimeout(t);
//     }
//     if (auth) {
//       navigate(`/${auth?.role}/dashboard`);
//     }
//   }, [error, auth, message, Err, navigate]);

//   const isSlideLocked = isFormFocused || hasUserTyped;
//   const isHelloLeft = panelSide === "left";

//   useEffect(() => {
//     if (isSlideLocked) return;
//     const interval = setInterval(() => {
//       if (!hasInteractedRef.current) {
//         setPanelSide((prev) => (prev === "right" ? "left" : "right"));
//       }
//     }, 5500);
//     return () => clearInterval(interval);
//   }, [isSlideLocked]);

//   const handleFieldInput = (e) => {
//     hasInteractedRef.current = true;
//     setHasUserTyped(true);
//     formik.handleChange(e);
//   };

//   const handleForgotPass = () => {
//     if (!formik.values.email) {
//       alert("Please enter your email");
//       return;
//     }
//     dispatch(sendForgotLink({ email: formik.values.email, role: "user" }));
//   };

//   return (
//     <div
//       className="public-site relative min-h-screen flex flex-col justify-between overflow-x-hidden text-white"
//       style={{
//         background:
//           "linear-gradient(180deg, #040916 0%, #071329 55%, #040916 100%)",
//       }}
//     >
//       {/* Back to Home Pill */}
//       <Link
//         to="/"
//         className="fixed top-5 left-5 z-30 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#040916]/80 backdrop-blur-xl border border-[#4fd8ff]/30 hover:border-[#4fd8ff]/70 text-xs font-semibold uppercase tracking-[0.14em] text-zinc-200 hover:text-[#4fd8ff] transition-all duration-300"
//       >
//         <HiOutlineArrowLeft className="w-3.5 h-3.5" />
//         Home
//       </Link>

//       {/* Main Auth Stage */}
//       <div className="relative isolate flex-1 flex items-center justify-center px-4 sm:px-6 py-10 sm:py-16 overflow-hidden">
//         {/* Ambient Cosmic Glows & Grid */}
//         <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
//           <div
//             className="absolute inset-0 opacity-20"
//             style={{
//               backgroundImage:
//                 "linear-gradient(rgba(79,216,255,0.12) 1px, transparent 1px), linear-gradient(90deg, rgba(79,216,255,0.12) 1px, transparent 1px)",
//               backgroundSize: "48px 48px",
//               maskImage:
//                 "radial-gradient(ellipse at center, black 35%, transparent 80%)",
//               WebkitMaskImage:
//                 "radial-gradient(ellipse at center, black 35%, transparent 80%)",
//             }}
//           />
//           <div className="absolute top-16 left-[12%] w-[420px] h-[420px] rounded-full bg-[#2f8bff]/20 blur-[140px]" />
//           <div className="absolute bottom-10 right-[10%] w-[420px] h-[420px] rounded-full bg-[#2f8bff]/18 blur-[140px]" />
//           <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[320px] h-[320px] rounded-full bg-[#4fd8ff]/[0.05] blur-[130px]" />
//         </div>

//         {/* ================= DOUBLE-PANEL MORPHING SLIDER AUTH CARD ================= */}
//         <div className="relative z-10 w-full max-w-[960px] md:min-h-[600px] rounded-[2rem] bg-[#09132a]/95 backdrop-blur-2xl border border-[#2f8bff]/35 shadow-[0_30px_90px_rgba(0,0,0,0.85)] overflow-hidden flex flex-col md:block">
//           {/* Top Neon Laser Accent */}
//           <span className="pointer-events-none absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-[#4fd8ff]/80 to-transparent z-30" />
//           <span className="pointer-events-none absolute left-1/2 -translate-x-1/2 top-0 w-48 h-[2px] bg-gradient-to-r from-transparent via-[#4fd8ff]/85 to-transparent blur-[1px] z-30" />

//           {/* ================= SLIDING FORM PANEL (Smoothly Swaps Left <-> Right) ================= */}
//           <motion.div
//             animate={{
//               x: isHelloLeft ? "100%" : "0%",
//             }}
//             transition={{
//               duration: 0.9,
//               ease: [0.65, 0, 0.35, 1],
//             }}
//             onPointerDownCapture={() => setIsFormFocused(true)}
//             onFocusCapture={() => setIsFormFocused(true)}
//             onBlurCapture={(e) => {
//               if (!e.currentTarget.contains(e.relatedTarget)) {
//                 setIsFormFocused(false);
//               }
//             }}
//             className="w-full md:w-1/2 md:absolute md:inset-y-0 md:left-0 z-10 p-6 sm:p-10 flex flex-col justify-center bg-[#09132a] max-md:!transform-none"
//           >
//             {/* Header */}
//             <div className="text-center mb-6">
//               <div className="flex justify-center mb-4">
//                 <img
//                   src="/logo.png"
//                   alt="Logo"
//                   className="h-11 w-auto object-contain drop-shadow-[0_0_14px_rgba(79,216,255,0.45)]"
//                 />
//               </div>
//               <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#09132a]/60 border border-[#4fd8ff]/30 text-[10px] font-mono uppercase tracking-[0.18em] text-[#4fd8ff] mb-3">
//                 <span className="w-1.5 h-1.5 rounded-full bg-[#4fd8ff] animate-pulse" />
//                 {isSlideLocked ? "Locked · Filling Form" : "Member Access"}
//               </div>
//               <h2 className="font-heading font-extrabold text-2xl sm:text-3xl text-white tracking-tight">
//                 Welcome{" "}
//                 <span className="bg-gradient-to-r from-[#4fd8ff] via-[#2f8bff] to-[#4fd8ff] bg-clip-text text-transparent">
//                   Back
//                 </span>
//               </h2>
//               <p className="text-zinc-400 text-xs sm:text-sm mt-1">
//                 Sign in to access your crypto dashboard
//               </p>
//             </div>

//             {/* Status Alerts */}
//             {(error || Err) && (
//               <div className="mb-4 p-3 bg-red-500/15 border border-red-500/40 rounded-xl flex items-center gap-2.5">
//                 <span className="h-2 w-2 rounded-full bg-rose-500 animate-pulse shrink-0" />
//                 <p className="text-red-400 text-xs sm:text-sm font-medium">
//                   {error || Err}
//                 </p>
//               </div>
//             )}

//             {message && (
//               <div className="mb-4 p-3 bg-emerald-500/15 border border-emerald-500/40 rounded-xl flex items-center gap-2.5">
//                 <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse shrink-0" />
//                 <p className="text-emerald-300 text-xs sm:text-sm font-medium">
//                   {message}
//                 </p>
//               </div>
//             )}

//             {/* Form */}
//             <form className="space-y-4" onSubmit={formik.handleSubmit}>
//               <div>
//                 <label
//                   htmlFor="email"
//                   className="block text-[10px] font-mono font-bold text-[#b9eaff]/80 mb-1.5 uppercase tracking-[0.18em]"
//                 >
//                   Email or Username
//                 </label>
//                 <InputWrap>
//                   <User size={16} className="text-[#4fd8ff] shrink-0" />
//                   <input
//                     id="email"
//                     name="email"
//                     value={formik.values.email}
//                     onChange={handleFieldInput}
//                     onBlur={formik.handleBlur}
//                     type="text"
//                     placeholder="Email or Username"
//                     className="flex-1 bg-transparent outline-none text-white placeholder-zinc-500 text-xs sm:text-sm min-w-0"
//                   />
//                 </InputWrap>
//                 {formik.touched.email && formik.errors.email && (
//                   <p className="text-rose-400 text-xs mt-1">
//                     {formik.errors.email}
//                   </p>
//                 )}
//               </div>

//               <div>
//                 <div className="flex items-center justify-between mb-1.5">
//                   <label
//                     htmlFor="password"
//                     className="block text-[10px] font-mono font-bold text-[#b9eaff]/80 uppercase tracking-[0.18em]"
//                   >
//                     Password
//                   </label>
//                   <button
//                     type="button"
//                     onClick={handleForgotPass}
//                     className="text-xs font-mono font-semibold text-[#4fd8ff] hover:underline transition-colors cursor-pointer bg-transparent border-none"
//                   >
//                     Forgot Password?
//                   </button>
//                 </div>
//                 <InputWrap>
//                   <Lock size={16} className="text-[#4fd8ff] shrink-0" />
//                   <input
//                     id="password"
//                     name="password"
//                     value={formik.values.password}
//                     onChange={handleFieldInput}
//                     onBlur={formik.handleBlur}
//                     type={showPass ? "text" : "password"}
//                     placeholder="Enter your password"
//                     className="flex-1 bg-transparent outline-none text-white placeholder-zinc-500 text-xs sm:text-sm min-w-0"
//                   />
//                   <button
//                     type="button"
//                     onClick={() => setShowPass(!showPass)}
//                     className="text-zinc-400 hover:text-[#4fd8ff] transition-colors cursor-pointer shrink-0 bg-transparent border-none"
//                   >
//                     {showPass ? <Eye size={16} /> : <EyeClosed size={16} />}
//                   </button>
//                 </InputWrap>
//                 {formik.touched.password && formik.errors.password && (
//                   <p className="text-rose-400 text-xs mt-1">
//                     {formik.errors.password}
//                   </p>
//                 )}
//               </div>

//               <button
//                 type="submit"
//                 disabled={loading || load}
//                 className="w-full mt-2 py-3.5 rounded-xl font-bold text-xs sm:text-sm uppercase tracking-wider bg-gradient-to-r from-[#4fd8ff] via-[#2f8bff] to-[#4fd8ff] text-black shadow-[0_0_25px_rgba(79,216,255,0.3)] hover:shadow-[0_0_35px_rgba(79,216,255,0.5)] hover:scale-[1.01] active:scale-[0.98] transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer border-none disabled:opacity-60"
//               >
//                 {loading || load ? (
//                   <Spinner />
//                 ) : (
//                   <>
//                     <span>Sign In to Terminal</span>
//                     <ArrowUpRight className="w-4 h-4" />
//                   </>
//                 )}
//               </button>
//             </form>

//             {/* Footer Link */}
//             <div className="text-center mt-7 pt-5 border-t border-[#2f8bff]/20">
//               <p className="text-zinc-400 text-xs sm:text-sm">
//                 New to the protocol?{" "}
//                 <Link
//                   to="/registration"
//                   className="font-bold text-[#4fd8ff] hover:underline transition-colors"
//                 >
//                   Create Account
//                 </Link>
//               </p>
//             </div>
//           </motion.div>

//           {/* ================= SLIDING SHOWCASE PANEL (Desktop) ================= */}
//           <motion.div
//             animate={{
//               x: isHelloLeft ? "0%" : "100%",
//             }}
//             transition={{
//               duration: 0.9,
//               ease: [0.65, 0, 0.35, 1],
//             }}
//             className="hidden md:flex md:w-1/2 md:absolute md:inset-y-0 md:left-0 z-20 flex-col justify-between p-9 bg-black border-l border-[#2f8bff]/25 overflow-hidden"
//           >
//             <div
//               className="pointer-events-none absolute inset-0 bg-cover bg-center opacity-50"
//               style={{ backgroundImage: "url('/images/baner-image.png')" }}
//             />
//             <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/80 via-black/45 to-[#040916]/95" />

//             <div className="relative z-10 inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#09132a]/70 border border-[#4fd8ff]/30 w-fit text-[10px] font-mono uppercase tracking-[0.18em] text-[#4fd8ff]">
//               <HiOutlineSparkles className="w-3.5 h-3.5" />
//               Institutional Terminal
//             </div>

//             <div className="relative z-10 my-auto">
//               <h3 className="font-heading font-extrabold text-3xl leading-tight text-white mb-3">
//                 Access Your{" "}
//                 <span className="bg-gradient-to-r from-[#4fd8ff] via-[#2f8bff] to-[#4fd8ff] bg-clip-text text-transparent">
//                   Crypto Vault
//                 </span>
//               </h3>
//               <p className="text-zinc-300 text-sm leading-relaxed">
//                 Simplify your on-chain trading, portfolio tracking, and automated
//                 yield management from one unified terminal.
//               </p>
//             </div>

//             <div className="relative z-10 flex items-center justify-between pt-4 border-t border-[#2f8bff]/20 text-[11px] font-mono text-zinc-400">
//               <span>AES-256 Encrypted</span>
//               <span className="text-[#4fd8ff]">Sub-12ms Execution</span>
//             </div>
//           </motion.div>
//         </div>
//       </div>
//     </div>
//   );
// }






import { useState, useEffect, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { useFormik } from "formik";
import * as Yup from "yup";
// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";
import { User, Lock, Eye, EyeClosed, ArrowUpRight } from "lucide-react";
import { HiOutlineArrowLeft, HiOutlineSparkles } from "react-icons/hi";
import { sendForgotLink } from "../store/forgotSlice";
import { useAuth } from "../hooks/useAuth";
import Spinner from "@/components/common/Spinner";
import { WalletLoginButton } from "../components/WalletButtons";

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
      className={`flex items-center gap-3 border border-white/15 hover:border-[#4fd8ff]/40 focus-within:border-[#4fd8ff]/80 focus-within:ring-2 focus-within:ring-[#2f8bff]/25 rounded-xl px-3.5 py-3 bg-[#040916]/60 transition-all cursor-text ${className}`}
    >
      {children}
    </div>
  );
};

export default function Login() {
  const { loading, auth, error, resetError, resetMessage, userLogin } = useAuth();
  const [showPass, setShowPass] = useState(false);
  const [walletMode, setWalletMode] = useState(false); // false = username/password

  // Sliding panel state: smoothly alternates "right" <-> "left" automatically until user actively fills form
  const [panelSide, setPanelSide] = useState("right");
  const [isFormFocused, setIsFormFocused] = useState(false);
  const [hasUserTyped, setHasUserTyped] = useState(false);
  const hasInteractedRef = useRef(false);

  const { loading: load, message, error: Err } = useSelector((state) => state.forgot);

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const formik = useFormik({
    // field ka naam "email" hi hai, backend isme username leta hai
    initialValues: { email: "", password: "" },
    validationSchema: Yup.object().shape({
      email: Yup.string().required("Username is required"),
      password: Yup.string().required("Password is required"),
    }),
    onSubmit: async (values) => {
      userLogin(values);
    },
  });

  useEffect(() => {
    if (error) {
      const t = setTimeout(() => resetError(), 2000);
      return () => clearTimeout(t);
    }
    if (Err) {
      const t = setTimeout(() => resetError(), 2000);
      return () => clearTimeout(t);
    }
    if (message) {
      const t = setTimeout(() => resetMessage(), 2000);
      return () => clearTimeout(t);
    }
    if (auth) {
      navigate(`/${auth?.role}/dashboard`);
    }
  }, [error, auth, message, Err, navigate]);

  const isSlideLocked = isFormFocused || hasUserTyped;
  const isHelloLeft = panelSide === "left";

  useEffect(() => {
    if (isSlideLocked) return;
    const interval = setInterval(() => {
      if (!hasInteractedRef.current) {
        setPanelSide((prev) => (prev === "right" ? "left" : "right"));
      }
    }, 5500);
    return () => clearInterval(interval);
  }, [isSlideLocked]);

  const handleFieldInput = (e) => {
    hasInteractedRef.current = true;
    setHasUserTyped(true);
    formik.handleChange(e);
  };

  const handleForgotPass = () => {
    // login field mein username hota hai, isliye email alag se poochte hain
    const email = window.prompt("Apna registered email daalo");
    if (!email) return;
    dispatch(sendForgotLink({ email: email.trim(), role: "user" }));
  };

  return (
    <div
      className="public-site relative min-h-screen flex flex-col justify-between overflow-x-hidden text-white"
      style={{
        background:
          "linear-gradient(180deg, #040916 0%, #071329 55%, #040916 100%)",
      }}
    >
      {/* Back to Home Pill */}
      <Link
        to="/"
        className="fixed top-5 left-5 z-30 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#040916]/80 backdrop-blur-xl border border-[#4fd8ff]/30 hover:border-[#4fd8ff]/70 text-xs font-semibold uppercase tracking-[0.14em] text-zinc-200 hover:text-[#4fd8ff] transition-all duration-300"
      >
        <HiOutlineArrowLeft className="w-3.5 h-3.5" />
        Home
      </Link>

      {/* Main Auth Stage */}
      <div className="relative isolate flex-1 flex items-center justify-center px-4 sm:px-6 py-10 sm:py-16 overflow-hidden">
        {/* Ambient Cosmic Glows & Grid */}
        <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
          <div
            className="absolute inset-0 opacity-20"
            style={{
              backgroundImage:
                "linear-gradient(rgba(79,216,255,0.12) 1px, transparent 1px), linear-gradient(90deg, rgba(79,216,255,0.12) 1px, transparent 1px)",
              backgroundSize: "48px 48px",
              maskImage:
                "radial-gradient(ellipse at center, black 35%, transparent 80%)",
              WebkitMaskImage:
                "radial-gradient(ellipse at center, black 35%, transparent 80%)",
            }}
          />
          <div className="absolute top-16 left-[12%] w-[420px] h-[420px] rounded-full bg-[#2f8bff]/20 blur-[140px]" />
          <div className="absolute bottom-10 right-[10%] w-[420px] h-[420px] rounded-full bg-[#2f8bff]/18 blur-[140px]" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[320px] h-[320px] rounded-full bg-[#4fd8ff]/[0.05] blur-[130px]" />
        </div>

        {/* ================= DOUBLE-PANEL MORPHING SLIDER AUTH CARD ================= */}
        <div className="relative z-10 w-full max-w-[960px] md:min-h-[600px] rounded-[2rem] bg-[#09132a]/95 backdrop-blur-2xl border border-[#2f8bff]/35 shadow-[0_30px_90px_rgba(0,0,0,0.85)] overflow-hidden flex flex-col md:block">
          {/* Top Neon Laser Accent */}
          <span className="pointer-events-none absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-[#4fd8ff]/80 to-transparent z-30" />
          <span className="pointer-events-none absolute left-1/2 -translate-x-1/2 top-0 w-48 h-[2px] bg-gradient-to-r from-transparent via-[#4fd8ff]/85 to-transparent blur-[1px] z-30" />

          {/* ================= SLIDING FORM PANEL (Smoothly Swaps Left <-> Right) ================= */}
          <motion.div
            animate={{
              x: isHelloLeft ? "100%" : "0%",
            }}
            transition={{
              duration: 0.9,
              ease: [0.65, 0, 0.35, 1],
            }}
            onPointerDownCapture={() => setIsFormFocused(true)}
            onFocusCapture={() => setIsFormFocused(true)}
            onBlurCapture={(e) => {
              if (!e.currentTarget.contains(e.relatedTarget)) {
                setIsFormFocused(false);
              }
            }}
            className="w-full md:w-1/2 md:absolute md:inset-y-0 md:left-0 z-10 p-6 sm:p-10 flex flex-col justify-center bg-[#09132a] max-md:!transform-none"
          >
            {/* Header */}
            <div className="text-center mb-6">
              <div className="flex justify-center mb-4">
                <img
                  src="/logo.png"
                  alt="Logo"
                  className="h-11 w-auto object-contain drop-shadow-[0_0_14px_rgba(79,216,255,0.45)]"
                />
              </div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#09132a]/60 border border-[#4fd8ff]/30 text-[10px] font-mono uppercase tracking-[0.18em] text-[#4fd8ff] mb-3">
                <span className="w-1.5 h-1.5 rounded-full bg-[#4fd8ff] animate-pulse" />
                {isSlideLocked ? "Locked · Filling Form" : "Member Access"}
              </div>
              <h2 className="font-heading font-extrabold text-2xl sm:text-3xl text-white tracking-tight">
                Welcome{" "}
                <span className="bg-gradient-to-r from-[#4fd8ff] via-[#2f8bff] to-[#4fd8ff] bg-clip-text text-transparent">
                  Back
                </span>
              </h2>
              <p className="text-zinc-400 text-xs sm:text-sm mt-1">
                Sign in to access your crypto dashboard
              </p>
            </div>

            {/* Toggle: band = username/password, on = wallet */}
            <div className="flex items-center justify-between mb-4">
              <span className="text-[10px] font-mono font-bold text-[#b9eaff]/80 uppercase tracking-[0.18em]">
                Login with Wallet
              </span>
              <button
                type="button"
                role="switch"
                aria-checked={walletMode}
                aria-label="Login with Wallet"
                onClick={() => setWalletMode(!walletMode)}
                className={`relative w-11 h-6 rounded-full border-none cursor-pointer transition-colors ${
                  walletMode ? "bg-[#4fd8ff]" : "bg-white/20"
                }`}
              >
                <span
                  className={`absolute top-1 left-1 w-4 h-4 rounded-full bg-white transition-transform ${
                    walletMode ? "translate-x-5" : ""
                  }`}
                />
              </button>
            </div>

            {/* Status Alerts */}
            {(error || Err) && (
              <div className="mb-4 p-3 bg-red-500/15 border border-red-500/40 rounded-xl flex items-center gap-2.5">
                <span className="h-2 w-2 rounded-full bg-rose-500 animate-pulse shrink-0" />
                <p className="text-red-400 text-xs sm:text-sm font-medium">
                  {error || Err}
                </p>
              </div>
            )}

            {message && (
              <div className="mb-4 p-3 bg-emerald-500/15 border border-emerald-500/40 rounded-xl flex items-center gap-2.5">
                <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse shrink-0" />
                <p className="text-emerald-300 text-xs sm:text-sm font-medium">
                  {message}
                </p>
              </div>
            )}

            {walletMode ? (
              <WalletLoginButton />
            ) : (
              <form className="space-y-4" onSubmit={formik.handleSubmit}>
                <div>
                  <label
                    htmlFor="email"
                    className="block text-[10px] font-mono font-bold text-[#b9eaff]/80 mb-1.5 uppercase tracking-[0.18em]"
                  >
                    Username
                  </label>
                  <InputWrap>
                    <User size={16} className="text-[#4fd8ff] shrink-0" />
                    <input
                      id="email"
                      name="email"
                      value={formik.values.email}
                      onChange={handleFieldInput}
                      onBlur={formik.handleBlur}
                      type="text"
                      placeholder="KYX123456"
                      className="flex-1 bg-transparent outline-none text-white placeholder-zinc-500 text-xs sm:text-sm min-w-0"
                    />
                  </InputWrap>
                  {formik.touched.email && formik.errors.email && (
                    <p className="text-rose-400 text-xs mt-1">
                      {formik.errors.email}
                    </p>
                  )}
                </div>

                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <label
                      htmlFor="password"
                      className="block text-[10px] font-mono font-bold text-[#b9eaff]/80 uppercase tracking-[0.18em]"
                    >
                      Password
                    </label>
                    <button
                      type="button"
                      onClick={handleForgotPass}
                      className="text-xs font-mono font-semibold text-[#4fd8ff] hover:underline transition-colors cursor-pointer bg-transparent border-none"
                    >
                      Forgot Password?
                    </button>
                  </div>
                  <InputWrap>
                    <Lock size={16} className="text-[#4fd8ff] shrink-0" />
                    <input
                      id="password"
                      name="password"
                      value={formik.values.password}
                      onChange={handleFieldInput}
                      onBlur={formik.handleBlur}
                      type={showPass ? "text" : "password"}
                      placeholder="Enter your password"
                      className="flex-1 bg-transparent outline-none text-white placeholder-zinc-500 text-xs sm:text-sm min-w-0"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPass(!showPass)}
                      className="text-zinc-400 hover:text-[#4fd8ff] transition-colors cursor-pointer shrink-0 bg-transparent border-none"
                    >
                      {showPass ? <Eye size={16} /> : <EyeClosed size={16} />}
                    </button>
                  </InputWrap>
                  {formik.touched.password && formik.errors.password && (
                    <p className="text-rose-400 text-xs mt-1">
                      {formik.errors.password}
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={loading || load}
                  className="w-full mt-2 py-3.5 rounded-xl font-bold text-xs sm:text-sm uppercase tracking-wider bg-gradient-to-r from-[#4fd8ff] via-[#2f8bff] to-[#4fd8ff] text-black shadow-[0_0_25px_rgba(79,216,255,0.3)] hover:shadow-[0_0_35px_rgba(79,216,255,0.5)] hover:scale-[1.01] active:scale-[0.98] transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer border-none disabled:opacity-60"
                >
                  {loading || load ? (
                    <Spinner />
                  ) : (
                    <>
                      <span>Sign In to Terminal</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              </form>
            )}

            {/* Footer Link */}
            <div className="text-center mt-7 pt-5 border-t border-[#2f8bff]/20">
              <p className="text-zinc-400 text-xs sm:text-sm">
                New to the protocol?{" "}
                <Link
                  to="/registration"
                  className="font-bold text-[#4fd8ff] hover:underline transition-colors"
                >
                  Create Account
                </Link>
              </p>
            </div>
          </motion.div>

          {/* ================= SLIDING SHOWCASE PANEL (Desktop) ================= */}
          <motion.div
            animate={{
              x: isHelloLeft ? "0%" : "100%",
            }}
            transition={{
              duration: 0.9,
              ease: [0.65, 0, 0.35, 1],
            }}
            className="hidden md:flex md:w-1/2 md:absolute md:inset-y-0 md:left-0 z-20 flex-col justify-between p-9 bg-black border-l border-[#2f8bff]/25 overflow-hidden"
          >
            <div
              className="pointer-events-none absolute inset-0 bg-cover bg-center opacity-50"
              style={{ backgroundImage: "url('/images/baner-image.png')" }}
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/80 via-black/45 to-[#040916]/95" />

            <div className="relative z-10 inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#09132a]/70 border border-[#4fd8ff]/30 w-fit text-[10px] font-mono uppercase tracking-[0.18em] text-[#4fd8ff]">
              <HiOutlineSparkles className="w-3.5 h-3.5" />
              Institutional Terminal
            </div>

            <div className="relative z-10 my-auto">
              <h3 className="font-heading font-extrabold text-3xl leading-tight text-white mb-3">
                Access Your{" "}
                <span className="bg-gradient-to-r from-[#4fd8ff] via-[#2f8bff] to-[#4fd8ff] bg-clip-text text-transparent">
                  Crypto Vault
                </span>
              </h3>
              <p className="text-zinc-300 text-sm leading-relaxed">
                Simplify your on-chain trading, portfolio tracking, and automated
                yield management from one unified terminal.
              </p>
            </div>

            <div className="relative z-10 flex items-center justify-between pt-4 border-t border-[#2f8bff]/20 text-[11px] font-mono text-zinc-400">
              <span>AES-256 Encrypted</span>
              <span className="text-[#4fd8ff]">Sub-12ms Execution</span>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}