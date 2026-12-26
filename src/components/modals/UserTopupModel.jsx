// import { Dialog, DialogBackdrop, DialogPanel, DialogTitle } from "@headlessui/react";
// import React, { useState, useEffect } from "react";
// import { useSelector, useDispatch } from "react-redux";
// import { getMyProfile } from "../../redux/userSlice";
// import { getAllPlans } from "../../redux/planSlice";
// import { addReTopup, clearErrors, clearMessage } from "../../redux/topupSlice";
// import { AlertCircle, Coins, Info, X, Zap, ChevronDown, Sparkles, ShieldCheck } from "lucide-react";

// export default function UserTopupModel({ openModel, modelClose }) {
//   const dispatch = useDispatch();
//   const { plans } = useSelector((state) => state.plans);
//   const { loading, error, message } = useSelector((state) => state.alltopup);

//   const [amount, setAmount] = useState("");
//   const [plan, setPlan] = useState(null);
//   const [termsAccepted, setTermsAccepted] = useState(false);
//   const [validationError, setValidationError] = useState("");

//   // plans null / undefined ho to crash na ho
//   const planList = Array.isArray(plans) ? plans : [];

//   const minAmount = plan?.min || 0;
//   const maxAmount = plan?.max || 10000;

//   // Modal khulte hi: data fetch + purana state/error/message saaf
//   useEffect(() => {
//     if (!openModel) return;
//     dispatch(getAllPlans());
//     dispatch(getMyProfile());
//     dispatch(clearErrors());
//     dispatch(clearMessage());
//     setPlan(null);
//     setAmount("");
//     setTermsAccepted(false);
//     setValidationError("");
//   }, [dispatch, openModel]);

//   useEffect(() => {
//     if (error) {
//       const t = setTimeout(() => dispatch(clearErrors()), 3000);
//       return () => clearTimeout(t);
//     }
//   }, [dispatch, error]);

//   useEffect(() => {
//     if (message) {
//       const t = setTimeout(() => dispatch(clearMessage()), 3000);
//       return () => clearTimeout(t);
//     }
//   }, [dispatch, message]);

//   const handleClose = () => {
//     if (loading) return; // request chal rahi ho to band mat karo
//     if (typeof modelClose === "function") modelClose();
//   };

//   const handlePlanChange = (e) => {
//     setValidationError("");
//     if (e.target.value === "") {
//       setPlan(null);
//       setAmount("");
//       return;
//     }
//     const selectedPlan = planList.find((p) => p.id === parseInt(e.target.value, 10));
//     setPlan(selectedPlan || null);
//     setAmount(selectedPlan?.monthly_price || "");
//   };

//   const validateAmount = (value) => {
//     const n = parseFloat(value);
//     if (isNaN(n) || value === "") {
//       setValidationError("Please enter a valid number");
//       return false;
//     }
//     if (n < minAmount) {
//       setValidationError(`Minimum amount is $${minAmount}`);
//       return false;
//     }
//     if (n > maxAmount) {
//       setValidationError(`Maximum amount is $${maxAmount}`);
//       return false;
//     }
//     setValidationError("");
//     return true;
//   };

//   const handleAmountChange = (e) => {
//     setAmount(e.target.value);
//     validateAmount(e.target.value);
//   };

//   const handleSaveChanges = async (e) => {
//     e.preventDefault();
//     if (loading) return;
//     setValidationError("");

//     if (!plan) {
//       setValidationError("Please select a plan");
//       return;
//     }
//     if (!termsAccepted) {
//       setValidationError("You must accept the terms and conditions");
//       return;
//     }
//     if (!validateAmount(amount)) return;

//     // RETOPUP: POST /topup/addretopup  -> { id, amount }
//     // (user id backend khud request.user.id se leta hai)
//     const result = await dispatch(
//       addReTopup({
//         values: {
//           id: plan.id,
//           amount: Number(amount),
//         },
//       })
//     );

//     if (addReTopup.fulfilled.match(result)) {
//       dispatch(getMyProfile()); // balance / plan refresh
//       setTimeout(() => {
//         if (typeof modelClose === "function") modelClose();
//       }, 1200); // success message dikhne do
//     } else {
//       // backend ka error (jaise "Activate Bigger Plan") seedha modal me dikhao
//       setValidationError(
//         result.payload?.error || result.error?.message || "Top-up failed"
//       );
//     }
//   };

//   return (
//     <Dialog open={openModel} onClose={handleClose} className="relative z-50 font-sans">
//       <DialogBackdrop className="fixed inset-0 bg-black/80 backdrop-blur-md transition-opacity" />

//       <div className="fixed inset-0 z-10 overflow-y-auto">
//         <div className="flex min-h-full items-center justify-center p-4 text-center">
//           <DialogPanel className="relative w-full max-w-md nw-glow-border rounded-2xl bg-[#070b16] border border-white/10 overflow-hidden text-left shadow-2xl transition-all">
//             <div className="h-[2px] w-full bg-gradient-to-r from-cyan-400 via-indigo-400 to-amber-400" />

//             {/* Split Header */}
//             <div className="flex items-center justify-between px-5 py-4 border-b border-white/[0.08] bg-white/[0.02]">
//               <div className="flex items-center gap-3">
//                 <div
//                   className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
//                   style={{
//                     background:
//                       "linear-gradient(135deg, var(--nw-accent-primary), var(--nw-accent-secondary))",
//                     color: "var(--nw-bg-primary)",
//                   }}
//                 >
//                   <Sparkles className="w-5 h-5" />
//                 </div>
//                 <div>
//                   <DialogTitle as="h3" className="text-base font-extrabold text-slate-100 uppercase tracking-tight">
//                     Upgrade Your <span className="nw-text-gradient">Plan</span>
//                   </DialogTitle>
//                   <p className="text-[10px] font-mono font-bold uppercase tracking-widest text-slate-400">
//                     Account Funding Engine
//                   </p>
//                 </div>
//               </div>
//               <button
//                 type="button"
//                 onClick={handleClose}
//                 className="w-8 h-8 rounded-lg bg-white/[0.04] border border-white/10 hover:border-cyan-400/50 flex items-center justify-center text-slate-300 hover:text-white transition-all cursor-pointer"
//               >
//                 <X className="w-4 h-4" />
//               </button>
//             </div>

//             {/* Body */}
//             <div className="p-5 space-y-4">
//               {validationError && (
//                 <div className="p-3.5 rounded-xl bg-rose-500/10 border border-rose-400/30 text-xs font-mono font-bold text-rose-300 flex items-center gap-2">
//                   <AlertCircle className="w-4 h-4 shrink-0" />
//                   <span>{validationError}</span>
//                 </div>
//               )}

//               {error && error !== validationError && (
//                 <div className="p-3.5 rounded-xl bg-rose-500/10 border border-rose-400/30 text-xs font-mono font-bold text-rose-300 flex items-center gap-2">
//                   <AlertCircle className="w-4 h-4 shrink-0" />
//                   <span>{error}</span>
//                 </div>
//               )}
//               {message && (
//                 <div className="p-3.5 rounded-xl bg-cyan-500/10 border border-cyan-400/30 text-xs font-mono font-bold text-cyan-300 flex items-center gap-2">
//                   {message}
//                 </div>
//               )}

//               <div className="space-y-3">
//                 <div className="bg-black/35 border border-white/10 rounded-2xl p-4 focus-within:border-cyan-400 transition-all">
//                   <label
//                     htmlFor="retopup-plan"
//                     className="flex items-center gap-2 text-[10px] font-mono font-bold uppercase tracking-widest text-slate-400 mb-2"
//                   >
//                     <Info className="w-3.5 h-3.5 text-cyan-400" />
//                     Select Upgrade Plan
//                   </label>
//                   <div className="relative">
//                     <select
//                       id="retopup-plan"
//                       className="w-full bg-transparent text-sm font-mono font-bold text-slate-100 outline-none appearance-none cursor-pointer"
//                       onChange={handlePlanChange}
//                       value={plan?.id || ""}
//                       disabled={loading}
//                     >
//                       <option value="">Choose a plan...</option>
//                       {planList
//                         .filter(
//                           (p) =>
//                             p.id !== 4 &&
//                             !p.name?.trim().toLowerCase().includes("entry bot")
//                         )
//                         .map((p) => (
//                           <option key={p.id} value={p.id}>
//                             {p.name} — ${p.monthly_price} Activation
//                           </option>
//                         ))}
//                     </select>
//                     <ChevronDown className="absolute right-0 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
//                   </div>
//                 </div>

//                 <div className="bg-black/35 border border-white/10 rounded-2xl p-4 focus-within:border-cyan-400 transition-all">
//                   <label
//                     htmlFor="retopup-amount"
//                     className="flex items-center gap-2 text-[10px] font-mono font-bold uppercase tracking-widest text-slate-400 mb-2"
//                   >
//                     <Coins className="w-3.5 h-3.5 text-amber-400" />
//                     Enter Amount ($)
//                   </label>
//                   <div className="relative flex items-center">
//                     <span className="text-slate-400 font-mono font-bold mr-1">$</span>
//                     <input
//                       id="retopup-amount"
//                       type="number"
//                       value={amount}
//                       onChange={handleAmountChange}
//                       placeholder={minAmount ? `${minAmount}` : "0"}
//                       className="w-full bg-transparent text-lg font-mono font-bold text-slate-100 outline-none placeholder:text-slate-500"
//                       disabled={!plan || loading}
//                     />
//                     <span className="text-[10px] font-mono font-black text-slate-400 uppercase tracking-widest ml-2">
//                       USD
//                     </span>
//                   </div>
//                 </div>
//               </div>

//               {plan && (
//                 <div className="flex justify-between items-center px-3 py-2 text-[11px] font-mono font-bold text-slate-400 bg-black/30 rounded-xl border border-white/10">
//                   <span>Min: <strong className="text-cyan-300">${minAmount}</strong></span>
//                   <span className="w-px h-3 bg-white/10" />
//                   <span>Max: <strong className="text-amber-300">${maxAmount}</strong></span>
//                 </div>
//               )}

//               <div className="flex items-center gap-3 px-1">
//                 <input
//                   id="terms"
//                   type="checkbox"
//                   className="w-4 h-4 rounded border-white/20 cursor-pointer accent-cyan-400"
//                   checked={termsAccepted}
//                   onChange={() => setTermsAccepted((v) => !v)}
//                   disabled={loading}
//                 />
//                 <label htmlFor="terms" className="text-xs font-medium text-slate-300 cursor-pointer select-none">
//                   I accept the <span className="text-cyan-300 underline">Terms and Conditions</span>
//                 </label>
//               </div>

//               <button
//                 type="button"
//                 onClick={handleSaveChanges}
//                 disabled={loading || !termsAccepted || !plan}
//                 className="w-full py-3.5 rounded-2xl font-mono font-extrabold text-xs uppercase tracking-wider transition-all cursor-pointer flex items-center justify-center gap-2 hover:opacity-90 active:scale-[0.99] disabled:opacity-40 disabled:cursor-not-allowed"
//                 style={{
//                   background:
//                     termsAccepted && plan && !loading
//                       ? "linear-gradient(100deg, var(--nw-accent-primary), var(--nw-accent-secondary))"
//                       : "rgba(255,255,255,0.06)",
//                   color: termsAccepted && plan && !loading ? "var(--nw-bg-primary)" : "#94a3b8",
//                 }}
//               >
//                 {loading ? (
//                   <span className="w-5 h-5 rounded-full border-2 border-[#05070e]/30 border-t-[#05070e] animate-spin" />
//                 ) : (
//                   <>
//                     <Zap className="w-4 h-4" />
//                     <span>Confirm Upgrade</span>
//                   </>
//                 )}
//               </button>

//               <div className="pt-2 border-t border-white/10 text-[10px] font-mono text-slate-400 text-center flex items-center justify-center gap-1.5 uppercase tracking-widest">
//                 <ShieldCheck className="w-3.5 h-3.5 text-cyan-400" />
//                 <span>TOKNIX Secure Top-up</span>
//               </div>
//             </div>
//           </DialogPanel>
//         </div>
//       </div>
//     </Dialog>
//   );
// }



import { Dialog, DialogBackdrop, DialogPanel, DialogTitle } from "@headlessui/react";
import React, { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { getMyProfile } from "../../redux/userSlice";
import { getAllPlans } from "../../redux/planSlice";
import { addReTopup, clearErrors, clearMessage } from "../../redux/topupSlice";
import { AlertCircle, Coins, Info, X, Zap, ChevronDown, Sparkles, ShieldCheck, Wallet } from "lucide-react";

// user_plans.business column = the user's fund.
// Searches the state for a "business" key, whether it is top-level
// or nested inside user_plan / user_plans.
const findBusiness = (obj, depth = 0) => {
  if (!obj || typeof obj !== "object" || depth > 4) return null;

  // If it's an array (e.g. user_plans: [{...}]), use the first item
  if (Array.isArray(obj)) return findBusiness(obj[0], depth + 1);

  if (obj.business !== undefined && obj.business !== null && obj.business !== "") {
    const n = Number(obj.business);
    if (!isNaN(n)) return n;
  }

  for (const key of Object.keys(obj)) {
    const val = obj[key];
    if (!val || typeof val !== "object") continue;
    // Only open arrays when the key is plan-related (avoids picking up unrelated user lists)
    if (Array.isArray(val) && !/plan/i.test(key)) continue;
    const found = findBusiness(val, depth + 1);
    if (found !== null) return found;
  }
  return null;
};

export default function UserTopupModel({ openModel, modelClose }) {
  const dispatch = useDispatch();
  const { plans } = useSelector((state) => state.plans);
  const { loading, error, message } = useSelector((state) => state.alltopup);

  // The slice is registered as "users" in store.js
  const userState = useSelector((state) => state.users) || {};
  const fundBalance = findBusiness(userState);

  const [amount, setAmount] = useState("");
  const [plan, setPlan] = useState(null);
  const [termsAccepted, setTermsAccepted] = useState(false);
  const [validationError, setValidationError] = useState("");

  // Prevents a crash if plans is null / undefined
  const planList = Array.isArray(plans) ? plans : [];

  const minAmount = plan?.min || 0;
  const maxAmount = plan?.max || 10000;

  // Whether the amount exceeds the balance (warning only, does not block)
  const amountNum = parseFloat(amount);
  const insufficientBalance =
    fundBalance !== null && !isNaN(amountNum) && amountNum > fundBalance;

  // On open: fetch data and clear old state, errors and messages
  useEffect(() => {
    if (!openModel) return;
    dispatch(getAllPlans());
    dispatch(getMyProfile());
    dispatch(clearErrors());
    dispatch(clearMessage());
    setPlan(null);
    setAmount("");
    setTermsAccepted(false);
    setValidationError("");
  }, [dispatch, openModel]);

  useEffect(() => {
    if (error) {
      const t = setTimeout(() => dispatch(clearErrors()), 3000);
      return () => clearTimeout(t);
    }
  }, [dispatch, error]);

  useEffect(() => {
    if (message) {
      const t = setTimeout(() => dispatch(clearMessage()), 3000);
      return () => clearTimeout(t);
    }
  }, [dispatch, message]);

  const handleClose = () => {
    if (loading) return; // Don't close while a request is in progress
    if (typeof modelClose === "function") modelClose();
  };

  const handlePlanChange = (e) => {
    setValidationError("");
    if (e.target.value === "") {
      setPlan(null);
      setAmount("");
      return;
    }
    const selectedPlan = planList.find((p) => p.id === parseInt(e.target.value, 10));
    setPlan(selectedPlan || null);
    setAmount(selectedPlan?.monthly_price || "");
  };

  const validateAmount = (value) => {
    const n = parseFloat(value);
    if (isNaN(n) || value === "") {
      setValidationError("Please enter a valid number");
      return false;
    }
    if (n < minAmount) {
      setValidationError(`Minimum amount is $${minAmount}`);
      return false;
    }
    if (n > maxAmount) {
      setValidationError(`Maximum amount is $${maxAmount}`);
      return false;
    }
    setValidationError("");
    return true;
  };

  const handleAmountChange = (e) => {
    setAmount(e.target.value);
    validateAmount(e.target.value);
  };

  const handleSaveChanges = async (e) => {
    e.preventDefault();
    if (loading) return;
    setValidationError("");

    if (!plan) {
      setValidationError("Please select a plan");
      return;
    }
    if (!termsAccepted) {
      setValidationError("You must accept the terms and conditions");
      return;
    }
    if (!validateAmount(amount)) return;

    // RETOPUP: POST /topup/addretopup  -> { id, amount }
    // (the backend reads the user id from request.user.id)
    const result = await dispatch(
      addReTopup({
        values: {
          id: plan.id,
          amount: Number(amount),
        },
      })
    );

    if (addReTopup.fulfilled.match(result)) {
      dispatch(getMyProfile()); // Refresh balance / plan
      setTimeout(() => {
        if (typeof modelClose === "function") modelClose();
      }, 1200); // Let the success message show
    } else {
      // Show the backend error (e.g. "Activate Bigger Plan") directly in the modal
      setValidationError(
        result.payload?.error || result.error?.message || "Top-up failed"
      );
    }
  };

  return (
    <Dialog open={openModel} onClose={handleClose} className="relative z-50 font-sans">
      <DialogBackdrop className="fixed inset-0 bg-black/80 backdrop-blur-md transition-opacity" />

      <div className="fixed inset-0 z-10 overflow-y-auto">
        <div className="flex min-h-full items-center justify-center p-4 text-center">
          <DialogPanel className="relative w-full max-w-md nw-glow-border rounded-2xl bg-[#070b16] border border-white/10 overflow-hidden text-left shadow-2xl transition-all">
            <div className="h-[2px] w-full bg-gradient-to-r from-cyan-400 via-indigo-400 to-amber-400" />

            {/* Split Header */}
            <div className="flex items-center justify-between px-5 py-4 border-b border-white/[0.08] bg-white/[0.02]">
              <div className="flex items-center gap-3">
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                  style={{
                    background:
                      "linear-gradient(135deg, var(--nw-accent-primary), var(--nw-accent-secondary))",
                    color: "var(--nw-bg-primary)",
                  }}
                >
                  <Sparkles className="w-5 h-5" />
                </div>
                <div>
                  <DialogTitle as="h3" className="text-base font-extrabold text-slate-100 uppercase tracking-tight">
                    Upgrade Your <span className="nw-text-gradient">Plan</span>
                  </DialogTitle>
                  <p className="text-[10px] font-mono font-bold uppercase tracking-widest text-slate-400">
                    Account Funding Engine
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={handleClose}
                className="w-8 h-8 rounded-lg bg-white/[0.04] border border-white/10 hover:border-cyan-400/50 flex items-center justify-center text-slate-300 hover:text-white transition-all cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Body */}
            <div className="p-5 space-y-4">
              {validationError && (
                <div className="p-3.5 rounded-xl bg-rose-500/10 border border-rose-400/30 text-xs font-mono font-bold text-rose-300 flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{validationError}</span>
                </div>
              )}

              {error && error !== validationError && (
                <div className="p-3.5 rounded-xl bg-rose-500/10 border border-rose-400/30 text-xs font-mono font-bold text-rose-300 flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{error}</span>
                </div>
              )}
              {message && (
                <div className="p-3.5 rounded-xl bg-cyan-500/10 border border-cyan-400/30 text-xs font-mono font-bold text-cyan-300 flex items-center gap-2">
                  {message}
                </div>
              )}

              {/* Available Fund Balance (user_plans.business) */}
              <div className="flex items-center justify-between p-4 rounded-2xl bg-gradient-to-r from-cyan-500/10 to-amber-500/10 border border-white/10">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-white/[0.06] border border-white/10 flex items-center justify-center">
                    <Wallet className="w-4 h-4 text-cyan-300" />
                  </div>
                  <div>
                    <p className="text-[10px] font-mono font-bold uppercase tracking-widest text-slate-400">
                      Available Fund
                    </p>
                    <p className="text-lg font-mono font-extrabold text-slate-100 leading-tight">
                      {fundBalance !== null ? (
                        `$${fundBalance.toLocaleString("en-US", {
                          minimumFractionDigits: 2,
                          maximumFractionDigits: 2,
                        })}`
                      ) : (
                        <span className="text-slate-500 text-sm">Loading...</span>
                      )}
                    </p>
                  </div>
                </div>
                <span className="text-[10px] font-mono font-black text-slate-400 uppercase tracking-widest">
                  USD
                </span>
              </div>

              <div className="space-y-3">
                <div className="bg-black/35 border border-white/10 rounded-2xl p-4 focus-within:border-cyan-400 transition-all">
                  <label
                    htmlFor="retopup-plan"
                    className="flex items-center gap-2 text-[10px] font-mono font-bold uppercase tracking-widest text-slate-400 mb-2"
                  >
                    <Info className="w-3.5 h-3.5 text-cyan-400" />
                    Select Upgrade Plan
                  </label>
                  <div className="relative">
                    <select
                      id="retopup-plan"
                      className="w-full bg-transparent text-sm font-mono font-bold text-slate-100 outline-none appearance-none cursor-pointer"
                      onChange={handlePlanChange}
                      value={plan?.id || ""}
                      disabled={loading}
                    >
                      <option value="">Choose a plan...</option>
                      {planList
                        .filter(
                          (p) =>
                            p.id !== 4 &&
                            !p.name?.trim().toLowerCase().includes("entry bot")
                        )
                        .map((p) => (
                          <option key={p.id} value={p.id}>
                            {p.name} — ${p.monthly_price} Activation
                          </option>
                        ))}
                    </select>
                    <ChevronDown className="absolute right-0 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
                  </div>
                </div>

                <div className="bg-black/35 border border-white/10 rounded-2xl p-4 focus-within:border-cyan-400 transition-all">
                  <label
                    htmlFor="retopup-amount"
                    className="flex items-center gap-2 text-[10px] font-mono font-bold uppercase tracking-widest text-slate-400 mb-2"
                  >
                    <Coins className="w-3.5 h-3.5 text-amber-400" />
                    Enter Amount ($)
                  </label>
                  <div className="relative flex items-center">
                    <span className="text-slate-400 font-mono font-bold mr-1">$</span>
                    <input
                      id="retopup-amount"
                      type="number"
                      value={amount}
                      onChange={handleAmountChange}
                      placeholder={minAmount ? `${minAmount}` : "0"}
                      className="w-full bg-transparent text-lg font-mono font-bold text-slate-100 outline-none placeholder:text-slate-500"
                      disabled={!plan || loading}
                    />
                    <span className="text-[10px] font-mono font-black text-slate-400 uppercase tracking-widest ml-2">
                      USD
                    </span>
                  </div>
                </div>
              </div>

              {plan && (
                <div className="flex justify-between items-center px-3 py-2 text-[11px] font-mono font-bold text-slate-400 bg-black/30 rounded-xl border border-white/10">
                  <span>Min: <strong className="text-cyan-300">${minAmount}</strong></span>
                  <span className="w-px h-3 bg-white/10" />
                  <span>Max: <strong className="text-amber-300">${maxAmount}</strong></span>
                </div>
              )}

              {/* Warning when the amount exceeds the available fund */}
              {insufficientBalance && (
                <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-400/30 text-[11px] font-mono font-bold text-amber-300 flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>Amount exceeds your available fund</span>
                </div>
              )}

              <div className="flex items-center gap-3 px-1">
                <input
                  id="terms"
                  type="checkbox"
                  className="w-4 h-4 rounded border-white/20 cursor-pointer accent-cyan-400"
                  checked={termsAccepted}
                  onChange={() => setTermsAccepted((v) => !v)}
                  disabled={loading}
                />
                <label htmlFor="terms" className="text-xs font-medium text-slate-300 cursor-pointer select-none">
                  I accept the <span className="text-cyan-300 underline">Terms and Conditions</span>
                </label>
              </div>

              <button
                type="button"
                onClick={handleSaveChanges}
                disabled={loading || !termsAccepted || !plan}
                className="w-full py-3.5 rounded-2xl font-mono font-extrabold text-xs uppercase tracking-wider transition-all cursor-pointer flex items-center justify-center gap-2 hover:opacity-90 active:scale-[0.99] disabled:opacity-40 disabled:cursor-not-allowed"
                style={{
                  background:
                    termsAccepted && plan && !loading
                      ? "linear-gradient(100deg, var(--nw-accent-primary), var(--nw-accent-secondary))"
                      : "rgba(255,255,255,0.06)",
                  color: termsAccepted && plan && !loading ? "var(--nw-bg-primary)" : "#94a3b8",
                }}
              >
                {loading ? (
                  <span className="w-5 h-5 rounded-full border-2 border-[#05070e]/30 border-t-[#05070e] animate-spin" />
                ) : (
                  <>
                    <Zap className="w-4 h-4" />
                    <span>Confirm Upgrade</span>
                  </>
                )}
              </button>

              <div className="pt-2 border-t border-white/10 text-[10px] font-mono text-slate-400 text-center flex items-center justify-center gap-1.5 uppercase tracking-widest">
                <ShieldCheck className="w-3.5 h-3.5 text-cyan-400" />
                <span>TOKNIX Secure Top-up</span>
              </div>
            </div>
          </DialogPanel>
        </div>
      </div>
    </Dialog>
  );
}