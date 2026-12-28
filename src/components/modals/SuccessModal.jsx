import { Dialog, DialogBackdrop, DialogPanel, DialogTitle } from "@headlessui/react";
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
      <DialogBackdrop transition className="fixed inset-0 bg-slate-950/75 backdrop-blur-lg transition-opacity duration-300 data-[closed]:opacity-0" />

      <div className="fixed inset-0 z-10 overflow-y-auto flex items-center justify-center p-4">
        <DialogPanel
          transition
          className="kx-dialog kx-dialog--success relative w-full max-w-md rounded-3xl p-[1.5px] bg-gradient-to-br from-amber-300/70 via-cyan-400/60 to-emerald-400/70 shadow-[0_0_50px_-10px_rgba(34,211,238,0.4)] transition-all duration-300 ease-out data-[closed]:scale-95 data-[closed]:opacity-0 data-[closed]:translate-y-4"
        >
          <div className="relative overflow-hidden rounded-[22px] bg-[#0d1526] bg-[linear-gradient(to_bottom,transparent_31px,rgba(56,189,248,0.08)_32px)] bg-[length:100%_32px]">
            {/* Notepad Spiral Rings */}
            <div className="relative z-20 flex items-center justify-around px-8 pt-2.5 pb-1.5 bg-slate-950/60 border-b border-amber-300/20">
              {[...Array(7)].map((_, i) => (
                <div key={i} className="flex flex-col items-center">
                  <span className="w-2 h-4 rounded-full bg-gradient-to-b from-amber-200 via-cyan-300 to-slate-400 shadow-[0_0_8px_rgba(34,211,238,0.5)]" />
                  <span className="w-3 h-1 -mt-0.5 rounded-full bg-slate-950 border border-white/20" />
                </div>
              ))}
            </div>
            <div className="pointer-events-none absolute -top-16 -right-16 h-40 w-40 rounded-full bg-cyan-400/20 blur-3xl animate-pulse" />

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
                <DialogTitle as="h3" className="text-base font-extrabold text-slate-100 uppercase tracking-tight">
                  Operation successful
                </DialogTitle>
                <p className="text-[10px] font-mono font-bold uppercase tracking-widest text-cyan-300">
                  Your request has been completed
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
          </div>
        </DialogPanel>
      </div>
    </Dialog>
  );
}
