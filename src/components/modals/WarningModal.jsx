import { useState, useEffect } from "react";
import { AlertTriangle, TrendingUp, X } from "lucide-react";

export default function UsageLimitModal({ totalLimit, usedLimit }) {
  const [showModal, setShowModal] = useState(false);

  const usagePercentage = (usedLimit / totalLimit) * 100;
  const shouldShowWarning = usagePercentage >= 90;

  useEffect(() => {
    if (shouldShowWarning) {
      setShowModal(true);
    }
  }, [shouldShowWarning]);

  const handleUpgrade = () => {
    alert("Redirecting to upgrade page...");
  };

  return (
    <div className="font-sans">
      {showModal && (
        <div className="kx-overlay kx-overlay--warning fixed inset-0 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 z-50">
          <div className="relative w-full max-w-lg rounded-3xl p-[1.5px] bg-gradient-to-br from-amber-400/75 via-cyan-400/55 to-indigo-400/75 shadow-[0_0_55px_-10px_rgba(251,191,36,0.35)]">
            <div className="relative overflow-hidden rounded-[22px] bg-[#0d1526] bg-[linear-gradient(to_bottom,transparent_31px,rgba(251,191,36,0.08)_32px)] bg-[length:100%_32px]">
              {/* Notepad Spiral Rings */}
              <div className="relative z-20 flex items-center justify-around px-8 pt-2.5 pb-1.5 bg-slate-950/60 border-b border-amber-300/20">
                {[...Array(8)].map((_, i) => (
                  <div key={i} className="flex flex-col items-center">
                    <span className="w-2.5 h-5 rounded-full bg-gradient-to-b from-amber-200 via-cyan-300 to-slate-400 shadow-[0_0_8px_rgba(251,191,36,0.5)]" />
                    <span className="w-3.5 h-1.5 -mt-1 rounded-full bg-slate-950 border border-white/20" />
                  </div>
                ))}
              </div>
              <div className="pointer-events-none absolute -top-16 -right-16 h-44 w-44 rounded-full bg-amber-400/20 blur-3xl animate-pulse" />

            {/* Split Header */}
            <div className="flex items-center justify-between px-5 py-4 border-b border-white/[0.08] bg-white/[0.02]">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center bg-amber-500/15 border border-amber-400/30 text-amber-300 shrink-0">
                  <AlertTriangle className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-extrabold text-slate-100 uppercase tracking-tight">
                    Limit Warning
                  </h3>
                  <p className="text-[10px] font-mono font-bold uppercase tracking-widest text-amber-300">
                    Action Required
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  setShowModal(false);
                }}
                className="w-8 h-8 rounded-lg bg-white/[0.04] border border-white/10 hover:border-amber-400/50 flex items-center justify-center text-slate-300 hover:text-white transition-all cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Content */}
            <div className="p-5 space-y-4 font-mono">
              <div className="bg-black/40 rounded-xl p-4 border border-white/10">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                    Usage Status
                  </span>
                  <span className="text-base font-black text-cyan-300">
                    {usagePercentage.toFixed(1)}%
                  </span>
                </div>

                <div className="h-2.5 bg-white/10 rounded-full overflow-hidden mb-2">
                  <div
                    className="h-full rounded-full transition-all duration-500"
                    style={{
                      width: `${Math.min(usagePercentage, 100)}%`,
                      background:
                        "linear-gradient(90deg, var(--nw-accent-primary), var(--nw-accent-secondary), var(--nw-accent-tertiary))",
                    }}
                  />
                </div>

                <div className="flex items-center justify-between text-[11px] text-slate-400">
                  <span>{usedLimit.toLocaleString()} used</span>
                  <span>{totalLimit.toLocaleString()} total</span>
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-amber-500/10 border border-amber-400/25 text-xs text-amber-200 leading-relaxed">
                You've used {usagePercentage.toFixed(1)}% of your plan limit. Upgrade now to ensure uninterrupted service and unlock additional features.
              </div>

              <div className="bg-white/[0.03] rounded-xl p-4 border border-white/10">
                <p className="text-[10px] font-extrabold uppercase tracking-wider text-cyan-300 mb-2">
                  Upgrade Benefits:
                </p>
                <ul className="space-y-1.5 text-[11px] text-slate-300 list-none pl-0 m-0">
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-cyan-400 rounded-full shrink-0" />
                    <span>Higher usage limits</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-indigo-400 rounded-full shrink-0" />
                    <span>Priority support access</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-amber-400 rounded-full shrink-0" />
                    <span>Advanced features unlocked</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Footer */}
            <div className="flex items-center justify-end gap-3 px-5 py-4 border-t border-white/[0.08] bg-white/[0.02]">
              <button
                onClick={() => setShowModal(false)}
                className="px-4 py-2.5 rounded-xl font-mono font-bold text-xs uppercase tracking-wider bg-white/[0.04] border border-white/10 hover:bg-white/[0.08] text-slate-300 transition-all cursor-pointer"
              >
                Maybe Later
              </button>
              <button
                onClick={handleUpgrade}
                className="px-5 py-2.5 rounded-xl font-mono font-extrabold text-xs uppercase tracking-wider hover:opacity-90 active:scale-[0.99] transition-all cursor-pointer flex items-center gap-2"
                style={{
                  background:
                    "linear-gradient(100deg, var(--nw-accent-primary), var(--nw-accent-secondary))",
                  color: "var(--nw-bg-primary)",
                }}
              >
                <TrendingUp className="w-4 h-4" />
                <span>Upgrade Now</span>
              </button>
            </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
