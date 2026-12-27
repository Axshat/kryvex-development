import { useState } from "react";
import { Dialog, DialogBackdrop, DialogPanel } from "@headlessui/react";
import { TriangleAlert, X } from "lucide-react";

export default function BebModal({ handleBebClose }) {
  const [open] = useState(true);

  return (
    <Dialog open={open} onClose={handleBebClose} className="relative z-50 font-sans">
      <DialogBackdrop
        transition
        className="fixed inset-0 bg-black/80 backdrop-blur-md transition-opacity duration-300 data-[closed]:opacity-0"
      />

      <div className="fixed inset-0 z-50 w-screen overflow-y-auto">
        <div className="flex min-h-full items-center justify-center p-4">
          <DialogPanel
            transition
            className="relative w-full max-w-md nw-glow-border rounded-2xl bg-[#070b16] border border-white/10 overflow-hidden shadow-2xl transition-all data-[closed]:scale-95 data-[closed]:opacity-0"
          >
            <div className="h-[2px] w-full bg-gradient-to-r from-amber-400 via-rose-500 to-amber-400" />

            {/* Split Header */}
            <div className="flex items-center justify-between px-5 py-4 border-b border-white/[0.08] bg-white/[0.02]">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center bg-rose-500/15 border border-rose-400/30 text-rose-300 shrink-0">
                  <TriangleAlert className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-extrabold text-slate-100 uppercase tracking-tight">
                    Something Went Wrong!
                  </h3>
                  <p className="text-[10px] font-mono font-bold uppercase tracking-widest text-amber-300">
                    Missing Address Warning
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  if (typeof handleBebClose === "function") handleBebClose();
                }}
                className="w-8 h-8 rounded-lg bg-white/[0.04] border border-white/10 hover:border-rose-400/50 flex items-center justify-center text-slate-300 hover:text-white transition-all cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Content */}
            <div className="p-5">
              <div className="p-4 rounded-xl bg-rose-500/10 border border-rose-400/25 text-xs font-mono text-rose-200 leading-relaxed">
                Please Add Your Bep 20 USDT Address First ! In Your Profile Setting
              </div>
            </div>

            {/* Footer */}
            <div className="flex justify-end px-5 py-4 border-t border-white/[0.08] bg-white/[0.02]">
              <button
                type="button"
                onClick={handleBebClose}
                className="px-5 py-2.5 rounded-xl font-mono font-extrabold text-xs uppercase tracking-wider transition-all cursor-pointer flex items-center gap-2 hover:opacity-90 active:scale-[0.99]"
                style={{
                  background:
                    "linear-gradient(100deg, var(--nw-accent-primary), var(--nw-accent-secondary))",
                  color: "var(--nw-bg-primary)",
                }}
              >
                <TriangleAlert className="w-4 h-4" />
                <span>Cancel</span>
              </button>
            </div>
          </DialogPanel>
        </div>
      </div>
    </Dialog>
  );
}
