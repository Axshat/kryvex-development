import { useState } from "react";
import { useDispatch } from "react-redux";
import { Dialog, DialogBackdrop, DialogPanel, DialogTitle } from "@headlessui/react";
import { Trash, X } from "lucide-react";

export default function Confirmation({ isClose, deletefunction, id }) {
  const [open] = useState(true);
  const dispatch = useDispatch();

  const handleDelete = () => {
    dispatch(deletefunction(id));
    isClose();
  };

  return (
    <Dialog open={open} onClose={isClose} className="relative z-55 font-sans">
      <DialogBackdrop
        transition
        className="fixed inset-0 bg-black/80 backdrop-blur-md transition-opacity duration-300 data-[closed]:opacity-0"
      />

      <div className="fixed inset-0 z-55 w-screen overflow-y-auto">
        <div className="flex items-center justify-center min-h-full p-4">
          <DialogPanel
            transition
            className="kx-dialog kx-dialog--confirm relative w-full max-w-md rounded-3xl p-[1.5px] bg-gradient-to-br from-rose-400/75 via-amber-400/50 to-rose-500/75 shadow-[0_0_50px_-10px_rgba(244,63,94,0.45)] transition-all duration-300 ease-out data-[closed]:scale-95 data-[closed]:opacity-0 data-[closed]:translate-y-4"
          >
            <div className="relative overflow-hidden rounded-[22px] bg-[#0d1526] bg-[linear-gradient(to_bottom,transparent_31px,rgba(244,63,94,0.08)_32px)] bg-[length:100%_32px]">
              {/* Notepad Spiral Rings */}
              <div className="relative z-20 flex items-center justify-around px-8 pt-2.5 pb-1.5 bg-slate-950/60 border-b border-rose-400/20">
                {[...Array(7)].map((_, i) => (
                  <div key={i} className="flex flex-col items-center">
                    <span className="w-2 h-4 rounded-full bg-gradient-to-b from-amber-200 via-rose-300 to-slate-400 shadow-[0_0_8px_rgba(244,63,94,0.45)]" />
                    <span className="w-3 h-1 -mt-0.5 rounded-full bg-slate-950 border border-white/20" />
                  </div>
                ))}
              </div>
              <div className="pointer-events-none absolute -top-16 -right-16 h-40 w-40 rounded-full bg-rose-500/20 blur-3xl animate-pulse" />

            {/* Split Header */}
            <div className="flex items-center justify-between px-5 py-4 border-b border-white/[0.08] bg-white/[0.02]">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center bg-rose-500/15 border border-rose-400/30 text-rose-300 shrink-0">
                  <Trash className="w-5 h-5" />
                </div>
                <div>
                  <DialogTitle as="h3" className="text-base font-extrabold text-slate-100 uppercase tracking-tight">
                    Delete item?
                  </DialogTitle>
                  <p className="text-[10px] font-mono font-bold uppercase tracking-widest text-rose-300">
                    Permanent action
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  if (typeof isClose === "function") isClose();
                }}
                className="w-8 h-8 rounded-lg bg-white/[0.04] border border-white/10 hover:border-rose-400/50 flex items-center justify-center text-slate-300 hover:text-white transition-all cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Body */}
            <div className="p-5">
              <div className="p-4 rounded-xl bg-rose-500/10 border border-rose-400/25 text-xs font-mono text-rose-200 leading-relaxed">
                Are you sure you want to delete this item? This action cannot be undone.
              </div>
            </div>

            {/* Footer */}
            <div className="flex items-center justify-end gap-3 px-5 py-4 border-t border-white/[0.08] bg-white/[0.02]">
              <button
                type="button"
                onClick={isClose}
                className="px-4 py-2.5 rounded-xl font-mono font-bold text-xs uppercase tracking-wider bg-white/[0.04] border border-white/10 hover:bg-white/[0.08] text-slate-300 transition-all cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleDelete}
                className="px-5 py-2.5 rounded-xl font-mono font-extrabold text-xs uppercase tracking-wider bg-rose-500/20 border border-rose-400/40 hover:bg-rose-500/30 text-rose-200 transition-all cursor-pointer flex items-center gap-2"
              >
                <Trash className="w-4 h-4" />
                <span>Delete</span>
              </button>
            </div>
            </div>
          </DialogPanel>
        </div>
      </div>
    </Dialog>
  );
}
