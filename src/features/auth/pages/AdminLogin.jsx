// import { useState, useEffect } from "react";
// import { FaRegEye, FaRegEyeSlash } from "react-icons/fa";
// import { useNavigate, Link } from "react-router-dom";
// import ErrorAlert from "@/components/common/ErrorAlert";
// import Spinner from "@/components/common/Spinner";
// import { loginAdmin, clearErrors } from "../store/authSlice";
// import { useSelector, useDispatch } from "react-redux";
// import { useFormik } from "formik";
// import * as Yup from "yup";
// import { ShieldAlert, Mail, Lock, ArrowUpRight } from "lucide-react";
// import { HiOutlineArrowLeft } from "react-icons/hi";

// export default function AdminLogin() {
//   const [showPass, setShowPass] = useState(false);
//   const { loading, error, admin } = useSelector((state) => state.auth);
//   const dispatch = useDispatch();
//   const navigate = useNavigate();

//   const initialValues = {
//     email: "",
//     password: "",
//   };

//   const validationSchema = Yup.object().shape({
//     email: Yup.string().email("Incorrect email").required("Email is required"),
//     password: Yup.string().required("Password is required"),
//   });

//   const formik = useFormik({
//     initialValues,
//     validationSchema,
//     onSubmit: async (values) => {
//       dispatch(loginAdmin(values));
//     },
//   });

//   useEffect(() => {
//     if (error) {
//       const timer = setTimeout(() => {
//         dispatch(clearErrors());
//       }, 2000);
//       return () => clearTimeout(timer);
//     }
//     if (admin) {
//       navigate(`/admin/dashboard`);
//     }
//   }, [error, dispatch, admin, navigate]);

//   return (
//     <div
//       className="public-site relative min-h-screen flex flex-col justify-between overflow-x-hidden text-white"
//       style={{
//         background:
//           "linear-gradient(180deg, #040916 0%, #071329 55%, #040916 100%)",
//       }}
//     >
//       <Link
//         to="/"
//         className="fixed top-5 left-5 z-30 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#040916]/80 backdrop-blur-xl border border-[#4fd8ff]/30 hover:border-[#4fd8ff]/70 text-xs font-semibold uppercase tracking-[0.14em] text-zinc-200 hover:text-[#4fd8ff] transition-all duration-300"
//       >
//         <HiOutlineArrowLeft className="w-3.5 h-3.5" />
//         Home
//       </Link>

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

//         <div className="relative z-10 w-full max-w-md rounded-[2rem] p-7 sm:p-10 bg-[#09132a]/95 backdrop-blur-2xl border border-[#2f8bff]/35 shadow-[0_30px_90px_rgba(0,0,0,0.85)] overflow-hidden">
//           <span className="pointer-events-none absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-[#4fd8ff]/80 to-transparent z-30" />
//           <span className="pointer-events-none absolute left-1/2 -translate-x-1/2 top-0 w-48 h-[2px] bg-gradient-to-r from-transparent via-[#4fd8ff]/85 to-transparent blur-[1px] z-30" />

//           {/* Header */}
//           <div className="text-center pb-6 mb-6 border-b border-[#2f8bff]/20">
//             <div className="flex items-center justify-center gap-3 mb-4">
//               <img
//                 src="/logo.png"
//                 alt="Logo"
//                 className="h-10 w-auto object-contain drop-shadow-[0_0_14px_rgba(79,216,255,0.45)]"
//               />
//             </div>
//             <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-mono uppercase tracking-widest bg-[#09132a]/60 border border-[#4fd8ff]/30 text-[#4fd8ff] mb-3">
//               <ShieldAlert className="w-3.5 h-3.5" />
//               Restricted Access
//             </div>
//             <h2 className="font-heading text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
//               Admin{" "}
//               <span className="bg-gradient-to-r from-[#4fd8ff] via-[#2f8bff] to-[#4fd8ff] bg-clip-text text-transparent">
//                 Portal
//               </span>
//             </h2>
//             <p className="text-zinc-400 text-xs sm:text-sm mt-1.5">
//               Authenticate to access administrative controls
//             </p>
//           </div>

//         <form className="space-y-4" onSubmit={formik.handleSubmit}>
//           {/* Email */}
//           <div>
//             <label
//               htmlFor="email"
//               className="block text-[11px] font-mono font-bold uppercase tracking-wider mb-1.5"
//               style={{ color: "var(--nw-text-muted)" }}
//             >
//               Email Address
//             </label>
//             <div
//               className="flex items-center gap-3 h-[52px] px-4 rounded-xl border transition-all focus-within:border-[var(--nw-accent-primary)] focus-within:ring-2 focus-within:ring-[rgba(var(--nw-accent-primary-rgb),0.2)]"
//               style={{
//                 backgroundColor: "rgba(15, 21, 38, 0.85)",
//                 borderColor: "var(--nw-border-strong)",
//               }}
//             >
//               <Mail
//                 size={17}
//                 style={{ color: "var(--nw-accent-primary)" }}
//                 className="shrink-0"
//               />
//               <input
//                 id="email"
//                 name="email"
//                 value={formik.values.email}
//                 onChange={formik.handleChange}
//                 onBlur={formik.handleBlur}
//                 type="email"
//                 placeholder="admin@example.com"
//                 className="flex-1 bg-transparent outline-none text-sm font-medium placeholder:text-slate-500"
//                 style={{ color: "var(--nw-text-primary)" }}
//               />
//             </div>
//             {formik.touched.email && formik.errors.email && (
//               <p className="mt-1.5 text-xs font-semibold text-rose-400">
//                 {formik.errors.email}
//               </p>
//             )}
//           </div>

//           {/* Password */}
//           <div>
//             <label
//               htmlFor="password"
//               className="block text-[11px] font-mono font-bold uppercase tracking-wider mb-1.5"
//               style={{ color: "var(--nw-text-muted)" }}
//             >
//               Password
//             </label>
//             <div
//               className="flex items-center gap-3 h-[52px] px-4 rounded-xl border transition-all focus-within:border-[var(--nw-accent-primary)] focus-within:ring-2 focus-within:ring-[rgba(var(--nw-accent-primary-rgb),0.2)]"
//               style={{
//                 backgroundColor: "rgba(15, 21, 38, 0.85)",
//                 borderColor: "var(--nw-border-strong)",
//               }}
//             >
//               <Lock
//                 size={17}
//                 style={{ color: "var(--nw-accent-secondary)" }}
//                 className="shrink-0"
//               />
//               <input
//                 id="password"
//                 name="password"
//                 value={formik.values.password}
//                 onChange={formik.handleChange}
//                 onBlur={formik.handleBlur}
//                 type={showPass ? "text" : "password"}
//                 placeholder="Enter your password"
//                 className="flex-1 bg-transparent outline-none text-sm font-medium placeholder:text-slate-500"
//                 style={{ color: "var(--nw-text-primary)" }}
//               />
//               <button
//                 type="button"
//                 onClick={() => setShowPass(!showPass)}
//                 className="text-slate-400 hover:text-white transition-colors cursor-pointer bg-transparent border-none"
//               >
//                 {showPass ? (
//                   <FaRegEyeSlash className="h-4 w-4" />
//                 ) : (
//                   <FaRegEye className="h-4 w-4" />
//                 )}
//               </button>
//             </div>
//             {formik.touched.password && formik.errors.password && (
//               <p className="mt-1.5 text-xs font-semibold text-rose-400">
//                 {formik.errors.password}
//               </p>
//             )}
//           </div>

//           {error && <ErrorAlert error={error} />}

//           {/* Submit Button */}
//           <button
//             type="submit"
//             disabled={loading}
//             className="w-full py-3.5 mt-2 rounded-xl font-bold text-xs sm:text-sm uppercase tracking-wider transition-all duration-200 border-none flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed hover:scale-[1.01]"
//             style={{
//               background:
//                 "linear-gradient(100deg, var(--nw-accent-primary), var(--nw-accent-secondary))",
//               color: "var(--nw-bg-primary)",
//               boxShadow: "var(--nw-shadow-mint)",
//             }}
//           >
//             {loading ? (
//               <Spinner />
//             ) : (
//               <>
//                 <span>Login to Admin Dashboard</span>
//                 <ArrowUpRight className="w-4 h-4" />
//               </>
//             )}
//           </button>
//         </form>

//         <p
//           className="mt-6 pt-5 border-t border-white/10 text-center text-xs"
//           style={{ color: "var(--nw-text-muted)" }}
//         >
//           Not an admin?{" "}
//           <Link
//             to="/"
//             className="font-bold hover:underline transition-colors"
//             style={{ color: "var(--nw-accent-primary)" }}
//           >
//             Back to Home
//           </Link>
//         </p>
//         </div>
//       </div>
//     </div>
//   );
// }





import { useState, useEffect } from "react";
import { FaRegEye, FaRegEyeSlash } from "react-icons/fa";
import { useNavigate, Link } from "react-router-dom";
import ErrorAlert from "@/components/common/ErrorAlert";
import Spinner from "@/components/common/Spinner";
import { loginAdmin, clearErrors } from "../store/authSlice";
import { useSelector, useDispatch } from "react-redux";
import { useFormik } from "formik";
import * as Yup from "yup";
import { ShieldAlert, Mail, Lock, ArrowUpRight } from "lucide-react";
import { HiOutlineArrowLeft } from "react-icons/hi";
import { AdminWalletLoginButton } from "../components/WalletButtons";

export default function AdminLogin() {
  const [showPass, setShowPass] = useState(false);
  const [walletMode, setWalletMode] = useState(false); // false = email/password
  const { loading, error, admin } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const initialValues = {
    email: "",
    password: "",
  };

  const validationSchema = Yup.object().shape({
    email: Yup.string().email("Incorrect email").required("Email is required"),
    password: Yup.string().required("Password is required"),
  });

  const formik = useFormik({
    initialValues,
    validationSchema,
    onSubmit: async (values) => {
      dispatch(loginAdmin(values));
    },
  });

  useEffect(() => {
    if (error) {
      const timer = setTimeout(() => {
        dispatch(clearErrors());
      }, 2000);
      return () => clearTimeout(timer);
    }
    if (admin) {
      navigate(`/admin/dashboard`);
    }
  }, [error, dispatch, admin, navigate]);

  return (
    <div
      className="public-site relative min-h-screen flex flex-col justify-between overflow-x-hidden text-white"
      style={{
        background:
          "linear-gradient(180deg, #040916 0%, #071329 55%, #040916 100%)",
      }}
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

        <div className="relative z-10 w-full max-w-md rounded-[2rem] p-7 sm:p-10 bg-[#09132a]/95 backdrop-blur-2xl border border-[#2f8bff]/35 shadow-[0_30px_90px_rgba(0,0,0,0.85)] overflow-hidden">
          <span className="pointer-events-none absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-[#4fd8ff]/80 to-transparent z-30" />
          <span className="pointer-events-none absolute left-1/2 -translate-x-1/2 top-0 w-48 h-[2px] bg-gradient-to-r from-transparent via-[#4fd8ff]/85 to-transparent blur-[1px] z-30" />

          {/* Header */}
          <div className="text-center pb-6 mb-6 border-b border-[#2f8bff]/20">
            <div className="flex items-center justify-center gap-3 mb-4">
              <img
                src="/logo.png"
                alt="Logo"
                className="h-10 w-auto object-contain drop-shadow-[0_0_14px_rgba(79,216,255,0.45)]"
              />
            </div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-mono uppercase tracking-widest bg-[#09132a]/60 border border-[#4fd8ff]/30 text-[#4fd8ff] mb-3">
              <ShieldAlert className="w-3.5 h-3.5" />
              Restricted Access
            </div>
            <h2 className="font-heading text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
              Admin{" "}
              <span className="bg-gradient-to-r from-[#4fd8ff] via-[#2f8bff] to-[#4fd8ff] bg-clip-text text-transparent">
                Portal
              </span>
            </h2>
            <p className="text-zinc-400 text-xs sm:text-sm mt-1.5">
              Authenticate to access administrative controls
            </p>
          </div>

          {/* Toggle: band = email/password, on = wallet */}
          <div className="flex items-center justify-between mb-5">
            <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#b9eaff]/80">
              Login with Wallet
            </span>
            <button
              type="button"
              role="switch"
              aria-checked={walletMode}
              aria-label="Login with Wallet"
              onClick={() => {
                setWalletMode(!walletMode);
                dispatch(clearErrors());
              }}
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

          {walletMode ? (
            <div className="space-y-3">
              <AdminWalletLoginButton />
              {error && <ErrorAlert error={error} />}
            </div>
          ) : (
            <form className="space-y-4" onSubmit={formik.handleSubmit}>
              {/* Email */}
              <div>
                <label
                  htmlFor="email"
                  className="block text-[11px] font-mono font-bold uppercase tracking-wider mb-1.5"
                  style={{ color: "var(--nw-text-muted)" }}
                >
                  Email Address
                </label>
                <div
                  className="flex items-center gap-3 h-[52px] px-4 rounded-xl border transition-all focus-within:border-[var(--nw-accent-primary)] focus-within:ring-2 focus-within:ring-[rgba(var(--nw-accent-primary-rgb),0.2)]"
                  style={{
                    backgroundColor: "rgba(15, 21, 38, 0.85)",
                    borderColor: "var(--nw-border-strong)",
                  }}
                >
                  <Mail
                    size={17}
                    style={{ color: "var(--nw-accent-primary)" }}
                    className="shrink-0"
                  />
                  <input
                    id="email"
                    name="email"
                    value={formik.values.email}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    type="email"
                    placeholder="admin@example.com"
                    className="flex-1 bg-transparent outline-none text-sm font-medium placeholder:text-slate-500"
                    style={{ color: "var(--nw-text-primary)" }}
                  />
                </div>
                {formik.touched.email && formik.errors.email && (
                  <p className="mt-1.5 text-xs font-semibold text-rose-400">
                    {formik.errors.email}
                  </p>
                )}
              </div>

              {/* Password */}
              <div>
                <label
                  htmlFor="password"
                  className="block text-[11px] font-mono font-bold uppercase tracking-wider mb-1.5"
                  style={{ color: "var(--nw-text-muted)" }}
                >
                  Password
                </label>
                <div
                  className="flex items-center gap-3 h-[52px] px-4 rounded-xl border transition-all focus-within:border-[var(--nw-accent-primary)] focus-within:ring-2 focus-within:ring-[rgba(var(--nw-accent-primary-rgb),0.2)]"
                  style={{
                    backgroundColor: "rgba(15, 21, 38, 0.85)",
                    borderColor: "var(--nw-border-strong)",
                  }}
                >
                  <Lock
                    size={17}
                    style={{ color: "var(--nw-accent-secondary)" }}
                    className="shrink-0"
                  />
                  <input
                    id="password"
                    name="password"
                    value={formik.values.password}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    type={showPass ? "text" : "password"}
                    placeholder="Enter your password"
                    className="flex-1 bg-transparent outline-none text-sm font-medium placeholder:text-slate-500"
                    style={{ color: "var(--nw-text-primary)" }}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPass(!showPass)}
                    className="text-slate-400 hover:text-white transition-colors cursor-pointer bg-transparent border-none"
                  >
                    {showPass ? (
                      <FaRegEyeSlash className="h-4 w-4" />
                    ) : (
                      <FaRegEye className="h-4 w-4" />
                    )}
                  </button>
                </div>
                {formik.touched.password && formik.errors.password && (
                  <p className="mt-1.5 text-xs font-semibold text-rose-400">
                    {formik.errors.password}
                  </p>
                )}
              </div>

              {error && <ErrorAlert error={error} />}

              {/* Submit Button */}
              <button
                type="submit"
                disabled={loading}
                className="w-full py-3.5 mt-2 rounded-xl font-bold text-xs sm:text-sm uppercase tracking-wider transition-all duration-200 border-none flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed hover:scale-[1.01]"
                style={{
                  background:
                    "linear-gradient(100deg, var(--nw-accent-primary), var(--nw-accent-secondary))",
                  color: "var(--nw-bg-primary)",
                  boxShadow: "var(--nw-shadow-mint)",
                }}
              >
                {loading ? (
                  <Spinner />
                ) : (
                  <>
                    <span>Login to Admin Dashboard</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>
          )}

          <p
            className="mt-6 pt-5 border-t border-white/10 text-center text-xs"
            style={{ color: "var(--nw-text-muted)" }}
          >
            Not an admin?{" "}
            <Link
              to="/"
              className="font-bold hover:underline transition-colors"
              style={{ color: "var(--nw-accent-primary)" }}
            >
              Back to Home
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
