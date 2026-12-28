import NotepadBinding from "./NotepadBinding";


import { useState, useEffect } from 'react'
import { AlertTriangle, X, RefreshCw, Zap } from 'lucide-react'

export default function ErrorAlert({error}) {
  const [open, setOpen] = useState(true)
  const [isAnimating, setIsAnimating] = useState(false)
  const [pulseKey, setPulseKey] = useState(0)

  const handleRetry = () => {
    setIsAnimating(true)
    setTimeout(() => {
      setIsAnimating(false)
      setOpen(false)
    }, 1500)
  }

  useEffect(() => {
    const interval = setInterval(() => {
      setPulseKey(prev => prev + 1)
    }, 2000)

    return () => clearInterval(interval)
  }, [])

  if (!open) return null

  return (
    <div className="kx-overlay kx-overlay--error fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/75 backdrop-blur-md transition-opacity duration-300"
        onClick={() => setOpen(false)}
      />

      {/* Modal */}
      <div className="relative w-full max-w-lg transform transition-all duration-300">
        <div className="kx-notepad-host nw-glow-border relative overflow-hidden rounded-3xl bg-[#0b101d] shadow-[0_24px_60px_rgba(0,0,0,0.75)] border border-rose-500/30">
<NotepadBinding />
          {/* Ambient glow */}
          <div className="pointer-events-none absolute -top-16 -right-16 w-48 h-48 rounded-full blur-3xl bg-rose-500/20" />
          <div className="pointer-events-none absolute -bottom-16 -left-16 w-48 h-48 rounded-full blur-3xl bg-amber-500/10" />

          {/* Header */}
          <div className="relative px-6 sm:px-8 pt-6 pb-4 border-b border-white/10">
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="relative shrink-0">
                  <div
                    key={pulseKey}
                    className="absolute inset-0 rounded-2xl border border-rose-400/50 animate-ping"
                  />
                  <div className="relative bg-gradient-to-br from-rose-500 to-amber-500 p-3.5 rounded-2xl shadow-[0_0_20px_rgba(244,63,94,0.35)]">
                    <AlertTriangle className="w-6 h-6 text-white" />
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-black text-slate-100 uppercase tracking-tight">
                    System Alert
                  </h3>
                  <div className="flex items-center gap-2 mt-0.5">
                    <span className="w-2 h-2 bg-rose-400 rounded-full animate-pulse" />
                    <p className="text-xs font-mono font-bold text-rose-400 uppercase tracking-wider">
                      Critical Error Detected
                    </p>
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close error alert"
                className="p-2.5 text-slate-400 hover:text-white transition-all bg-white/[0.04] hover:bg-white/10 rounded-xl border border-white/10 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Content Area */}
          <div className="relative px-6 sm:px-8 py-6">
            <div className="rounded-2xl p-5 bg-[#070b16] border border-white/10">
              <div className="flex items-center gap-2.5 mb-3">
                <Zap className="w-4 h-4 text-amber-400 animate-pulse shrink-0" />
                <h4 className="text-base font-bold text-slate-100">
                  Oops! Something went wrong
                </h4>
              </div>

              <div className="bg-rose-500/10 border border-rose-400/30 rounded-xl p-4">
                <p className="text-rose-200 text-sm font-mono leading-relaxed break-words">
                  {error || "An unexpected error occurred. Our systems are working to resolve this issue. Please try again in a few moments."}
                </p>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="relative px-6 sm:px-8 pb-6">
            <div className="flex gap-3 justify-end">
              <button
                type="button"
                onClick={handleRetry}
                disabled={isAnimating}
                className="flex items-center gap-2 px-5 py-3 text-xs font-mono font-black uppercase tracking-wider text-white bg-gradient-to-r from-rose-500 to-amber-500 rounded-2xl hover:opacity-95 active:scale-[0.98] transition-all disabled:opacity-50 cursor-pointer border-none shadow-[0_0_20px_rgba(244,63,94,0.28)]"
              >
                <RefreshCw className={`w-4 h-4 ${isAnimating ? 'animate-spin' : ''}`} />
                <span>{isAnimating ? 'Retrying...' : 'Try Again'}</span>
              </button>

              <button
                type="button"
                onClick={() => setOpen(false)}
                className="px-5 py-3 text-xs font-mono font-bold uppercase tracking-wider text-slate-300 bg-white/[0.05] border border-white/10 rounded-2xl hover:bg-white/10 hover:text-white active:scale-[0.98] transition-all cursor-pointer"
              >
                Dismiss
              </button>
            </div>
          </div>
          <div className="h-px bg-gradient-to-r from-transparent via-rose-500/50 to-transparent" />
        </div>
      </div>
    </div>
  )
}  
