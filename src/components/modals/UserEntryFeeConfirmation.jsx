import {
  Dialog,
  DialogBackdrop,
  DialogPanel,
  DialogTitle,
} from "@headlessui/react";
import { Check, X, ShieldCheck } from "lucide-react";
import {
  entryPlanActivation,
  clearErrors,
  clearMessage,
} from "../../redux/topupSlice";
import { getMyProfile } from "../../redux/userSlice";
import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";

export default function UserEntryFeeConfirmation({ isclose, user_id, amount }) {
  const [open, setOpen] = useState(true);
  const dispatch = useDispatch();
  const { error, message } = useSelector((state) => state.alltopup);

  useEffect(() => {
    if (error) {
      const errorInterval = setInterval(() => {
        dispatch(clearErrors());
      }, 3000);
      return () => clearInterval(errorInterval);
    }
    if (message) {
      const messageInterval = setInterval(() => {
        dispatch(clearMessage());
      }, 3000);
      return () => clearInterval(messageInterval);
    }
  }, [dispatch, error, message, clearErrors, clearMessage]);

  const handleSaveChanges = async () => {
    const result = await dispatch(entryPlanActivation({ amount }));
    if (entryPlanActivation.fulfilled.match(result)) {
      dispatch(getMyProfile());
    }
    isclose();
  };

  return (
    <Dialog open={open} onClose={isclose} className="relative z-50 font-sans">
      <DialogBackdrop className="fixed inset-0 bg-black/80 backdrop-blur-md transition-opacity duration-300" />

      <div className="fixed inset-0 z-10 overflow-y-auto flex items-center justify-center p-4">
        <DialogPanel className="relative w-full max-w-md nw-glow-border rounded-2xl bg-[#070b16] border border-white/10 overflow-hidden shadow-2xl transition-all">
          <div className="h-[2px] w-full bg-gradient-to-r from-cyan-400 via-indigo-400 to-amber-400" />

          {/* Split Header */}
          <div className="flex items-center justify-between px-5 py-4 border-b border-white/[0.08] bg-white/[0.02]">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center bg-cyan-500/15 border border-cyan-400/30 text-cyan-300 shrink-0">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-base font-extrabold text-slate-100 uppercase tracking-tight">
                  Purchase Agreement
                </h3>
                <p className="text-[10px] font-mono font-bold uppercase tracking-widest text-cyan-300">
                  Bot Entry Activation Protocol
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
            <p className="text-xs font-mono text-slate-300 leading-relaxed">
              Are you sure you want to start this agreement?
            </p>

            {amount != null && (
              <div className="p-4 rounded-xl bg-black/40 border border-cyan-400/25 flex items-center justify-between">
                <span className="text-xs font-mono font-bold uppercase tracking-wider text-slate-400">
                  Entry Bot Amount
                </span>
                <span className="text-2xl font-mono font-black nw-text-gradient">
                  ${amount}
                </span>
              </div>
            )}
          </div>

          {/* Footer */}
          <div className="flex items-center justify-between gap-3 px-5 py-4 border-t border-white/[0.08] bg-white/[0.02]">
            <span className="text-[10px] font-mono text-slate-400 flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-cyan-400" />
              <span>TOKNIX Protocol</span>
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
                type="button"
                onClick={handleSaveChanges}
                className="px-5 py-2.5 rounded-xl font-mono font-extrabold text-xs uppercase tracking-wider transition-all cursor-pointer flex items-center gap-2 hover:opacity-90 active:scale-[0.99]"
                style={{
                  background:
                    "linear-gradient(100deg, var(--nw-accent-primary), var(--nw-accent-secondary))",
                  color: "var(--nw-bg-primary)",
                }}
              >
                <Check className="w-4 h-4" />
                <span>Buy Now</span>
              </button>
            </div>
          </div>
        </DialogPanel>
      </div>
    </Dialog>
  );
}