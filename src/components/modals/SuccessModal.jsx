import { Dialog, DialogBackdrop, DialogPanel } from "@headlessui/react";
import { useDispatch } from "react-redux";
import { Check, X } from "lucide-react";

export default function SuccessModal({ open, setOpen, message, reset }) {
  const dispatch = useDispatch();

  const handleClose = () => {
    setOpen(false);
    dispatch(reset());
    window.location.reload();
  };

  return (
    <Dialog open={open} onClose={setOpen} className="relative z-50 font-sans">
      <DialogBackdrop className="fixed inset-0 bg-black/80 backdrop-blur-md transition-opacity duration-300" />

      <div className="fixed inset-0 z-10 overflow-y-auto flex items-center justify-center p-4">
        <DialogPanel className="relative w-full max-w-md nw-glow-border rounded-2xl bg-[#070b16] border border-white/10 overflow-hidden shadow-2xl transition-all">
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
                <Check className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-base font-extrabold text-slate-100 uppercase tracking-tight">
                  Operation Successful
                </h3>
                <p className="text-[10px] font-mono font-bold uppercase tracking-widest text-cyan-300">
                  Execution Confirmed
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                handleClose();
              }}
              className="w-8 h-8 rounded-lg bg-white/[0.04] border border-white/10 hover:border-cyan-400/50 flex items-center justify-center text-slate-300 hover:text-white transition-all cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Body */}
          <div className="p-5">
            <div className="p-4 rounded-xl bg-cyan-500/10 border border-cyan-400/25 text-xs font-mono text-cyan-100 leading-relaxed">
              {message}
            </div>
          </div>

          {/* Footer */}
          <div className="flex justify-end px-5 py-4 border-t border-white/[0.08] bg-white/[0.02]">
            <button
              type="button"
              onClick={handleClose}
              className="px-5 py-2.5 rounded-xl font-mono font-extrabold text-xs uppercase tracking-wider transition-all cursor-pointer flex items-center gap-2 hover:opacity-90 active:scale-[0.99]"
              style={{
                background:
                  "linear-gradient(100deg, var(--nw-accent-primary), var(--nw-accent-secondary))",
                color: "var(--nw-bg-primary)",
              }}
            >
              <Check className="w-4 h-4" />
              <span>Continue</span>
            </button>
          </div>
        </DialogPanel>
      </div>
    </Dialog>
  );
}
