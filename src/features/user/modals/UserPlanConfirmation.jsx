import {
  Dialog,
  DialogBackdrop,
  DialogPanel,
} from "@headlessui/react";
import { addTopup, clearErrors, clearMessage } from "../../../redux/topupSlice";
import { getMyProfile } from "../../../redux/userSlice";
import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Coins, Calendar, X, Zap, Sparkles, Wallet, AlertCircle } from "lucide-react";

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

export default function UserPlanConfirmation({ isclose, plan, user_id }) {
  const [open, setOpen] = useState(true);
  const [amount, setAmount] = useState(plan?.monthly_price || "");
  const [error, setValidationError] = useState("");
  const [duration, setDuration] = useState(6);
  const dispatch = useDispatch();

  const { error: apiError, message, loading } = useSelector((state) => state.alltopup);

  // The slice is registered as "users" in store.js
  const userState = useSelector((state) => state.users) || {};
  const fundBalance = findBusiness(userState);

  const minAmount = plan?.min || 0;
  const maxAmount = plan?.max || 10000;

  // Whether the amount exceeds the balance (warning only, does not block)
  const amountNum = parseFloat(amount);
  const insufficientBalance =
    fundBalance !== null && !isNaN(amountNum) && amountNum > fundBalance;

  // Fetch the latest balance when the modal opens
  useEffect(() => {
    dispatch(getMyProfile());
  }, [dispatch]);

  useEffect(() => {
    if (apiError) {
      const t = setInterval(() => dispatch(clearErrors()), 3000);
      return () => clearInterval(t);
    }
    if (message) {
      const t = setInterval(() => dispatch(clearMessage()), 3000);
      return () => clearInterval(t);
    }
  }, [dispatch, apiError, message]);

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

  const handleAmountChange = (e) => { setAmount(e.target.value); validateAmount(e.target.value); };
  const handleDurationChange = (e) => setDuration(parseInt(e.target.value, 10));

  const handleSaveChanges = (e) => {
    e.preventDefault();
    if (!validateAmount(amount)) return;
    dispatch(addTopup({
      values: {
        id: plan?.id,
        userby_id: user_id,
        userto_id: user_id,
        amount: amount,
        ...(plan?.isCompound && { duration }),
      }
    }));
    isclose();
  };

  return (
    <Dialog open={open} onClose={isclose} className="relative z-50 font-sans">
      <DialogBackdrop className="fixed inset-0 bg-black/80 backdrop-blur-md transition-opacity duration-300" />

      <div className="fixed inset-0 z-10 overflow-y-auto flex items-center justify-center p-4">
        <DialogPanel className="relative w-full max-w-md nw-glow-border rounded-2xl bg-[#070b16] border border-white/10 overflow-hidden text-left shadow-2xl transition-all">
          <div className="h-[2px] w-full bg-gradient-to-r from-cyan-400 via-indigo-400 to-amber-400" />

          {/* Split Header */}
          <div className="flex items-center justify-between px-5 py-4 border-b border-white/[0.08] bg-white/[0.02]">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center bg-cyan-500/15 border border-cyan-400/30 text-cyan-300 shrink-0">
                <Zap className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-base font-extrabold text-slate-100 uppercase tracking-tight">
                  Confirm <span className="nw-text-gradient">Purchase</span>
                </h3>
                <p className="text-[10px] font-mono font-bold uppercase tracking-widest text-cyan-300">
                  PLAN: <strong className="uppercase">{plan?.name}</strong>
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                if (typeof isclose === "function") isclose();
              }}
              className="w-8 h-8 rounded-lg bg-white/[0.04] border border-white/10 hover:border-cyan-400/50 flex items-center justify-center text-slate-300 hover:text-white transition-all cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Body */}
          <div className="p-5 space-y-4">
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

            <div className="space-y-2">
              <label className="block text-[10px] font-mono font-bold uppercase tracking-widest text-slate-400">
                Enter Amount ($)
              </label>
              <div className="relative">
                <Coins className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-cyan-400" />
                <input
                  type="number"
                  value={amount}
                  onChange={handleAmountChange}
                  placeholder={`${minAmount}`}
                  className="w-full bg-black/45 border border-white/10 focus:border-cyan-400 rounded-xl pl-12 pr-10 py-3 text-base font-mono font-bold text-slate-100 placeholder:text-slate-500 outline-none transition-all"
                />
                <span className="absolute right-4 top-1/2 -translate-y-1/2 text-sm font-mono font-bold text-slate-400">
                  $
                </span>
              </div>
              {error && (
                <p className="text-xs font-mono font-bold text-rose-400">{error}</p>
              )}
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="p-3 rounded-xl bg-black/35 border border-white/10 text-xs font-mono text-slate-200">
                <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block mb-0.5">
                  Minimum
                </span>
                <span className="text-sm font-black text-cyan-300">${minAmount}</span>
              </div>
              <div className="p-3 rounded-xl bg-black/35 border border-amber-400/25 text-xs font-mono text-amber-300">
                <span className="text-[10px] text-amber-300/70 font-bold uppercase tracking-wider block mb-0.5">
                  Maximum
                </span>
                <span className="text-sm font-black">${maxAmount}</span>
              </div>
            </div>

            {/* Warning when the amount exceeds the available fund */}
            {insufficientBalance && (
              <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-400/30 text-[11px] font-mono font-bold text-amber-300 flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>Amount exceeds your available fund</span>
              </div>
            )}

            {plan?.isCompound && (
              <div className="space-y-2">
                <label className="block text-[10px] font-mono font-bold uppercase tracking-widest text-slate-400">
                  Select Duration
                </label>
                <div className="relative">
                  <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-indigo-400" />
                  <select
                    value={duration}
                    onChange={handleDurationChange}
                    className="w-full bg-black/45 border border-white/10 rounded-xl pl-12 pr-4 py-3 text-sm font-mono font-bold text-slate-100 outline-none focus:border-cyan-400 transition-all appearance-none cursor-pointer"
                  >
                    <option value={6}>6 Months</option>
                    <option value={12}>12 Months</option>
                    <option value={18}>18 Months</option>
                    <option value={24}>24 Months</option>
                  </select>
                </div>
              </div>
            )}

            {apiError && (
              <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-400/30 text-xs font-mono font-bold text-rose-300">
                {apiError}
              </div>
            )}

            {message && (
              <div className="p-3 rounded-xl bg-cyan-500/10 border border-cyan-400/30 text-xs font-mono font-bold text-cyan-300">
                {message}
              </div>
            )}
          </div>

          {/* Footer */}
          <div className="flex items-center justify-between gap-3 px-5 py-4 border-t border-white/[0.08] bg-white/[0.02]">
            <span className="text-[10px] font-mono text-slate-400 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-amber-300" />
              <span>Kryvex Engine</span>
            </span>
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={isclose}
                className="px-4 py-2.5 rounded-xl font-mono font-bold text-xs uppercase tracking-wider bg-white/[0.04] border border-white/10 hover:bg-white/[0.08] text-slate-300 transition-all cursor-pointer"
              >
                Cancel
              </button>
              <button
                onClick={handleSaveChanges}
                disabled={loading}
                className="px-5 py-2.5 rounded-xl font-mono font-extrabold text-xs uppercase tracking-wider transition-all cursor-pointer flex items-center gap-2 hover:opacity-90 active:scale-[0.99] disabled:opacity-50 disabled:cursor-not-allowed"
                style={{
                  background:
                    "linear-gradient(100deg, var(--nw-accent-primary), var(--nw-accent-secondary))",
                  color: "var(--nw-bg-primary)",
                }}
              >
                {loading ? (
                  <span className="w-4 h-4 rounded-full border-2 border-[#05070e]/30 border-t-[#05070e] animate-spin" />
                ) : (
                  <>
                    <Zap className="w-4 h-4" />
                    <span>Confirm Purchase</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </DialogPanel>
      </div>
    </Dialog>
  );
}