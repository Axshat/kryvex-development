import NotepadBinding from "./NotepadBinding";
import { useState, useEffect } from "react";
import { Check, X, Zap } from "lucide-react";

const Z = {
  primary: "#22d3ee",
  primaryGlow: "rgba(34, 211, 238, 0.14)",
  primaryBorder: "rgba(34, 211, 238, 0.35)",
  accent: "#f59e0b",
  accentGlow: "rgba(245, 158, 11, 0.14)",
  accentBorder: "rgba(245, 158, 11, 0.3)",
  surface: "#0b101d",
  surfaceDeep: "#070b16",
  line: "rgba(255, 255, 255, 0.12)",
  muted: "#94a3b8",
  text: "#f1f5f9",
};

const GlobalStyle = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Rajdhani:wght@600;700&family=Exo+2:wght@400;500;600&display=swap');
    .zyn-sa * { box-sizing: border-box; font-family: 'Exo 2', sans-serif; }

    .zyn-sa-panel {
      animation: saIn 0.4s cubic-bezier(0.34,1.56,0.64,1) both;
    }
    @keyframes saIn {
      from { opacity:0; transform: scale(0.88) translateY(16px); }
      to   { opacity:1; transform: scale(1)    translateY(0);    }
    }
    .zyn-sa-out {
      animation: saOut 0.3s ease both;
    }
    @keyframes saOut {
      to { opacity:0; transform: scale(0.92) translateY(10px); }
    }

    /* Ripple */
    .zyn-sa-ripple {
      position: absolute; inset: 0; border-radius: 50%;
      animation: saRipple 2.2s ease-out infinite;
    }
    .zyn-sa-ripple:nth-child(2) { animation-delay: 0.7s; }
    @keyframes saRipple {
      0%   { transform: scale(1);    opacity: 0.4; }
      100% { transform: scale(2.4);  opacity: 0;   }
    }

    /* Check pop */
    .zyn-sa-check {
      animation: checkPop 0.45s cubic-bezier(0.34,1.56,0.64,1) 0.25s both;
    }
    @keyframes checkPop {
      from { transform: scale(0.3) rotate(-20deg); opacity:0; }
      to   { transform: scale(1)   rotate(0deg);   opacity:1; }
    }

    /* Progress bar */
    .zyn-sa-bar {
      animation: barDrain 5s linear both;
    }
    @keyframes barDrain {
      from { width: 100%; }
      to   { width: 0%;   }
    }

    /* Close btn */
    .zyn-sa-close { transition: all 0.2s ease; }
    .zyn-sa-close:hover { background: rgba(148,197,255,0.1) !important; color: #F1F6FF !important; }

    /* Continue btn */
    .zyn-sa-btn {
      position: relative; overflow: hidden;
      transition: all 0.25s ease;
      font-family: 'Rajdhani', sans-serif;
      letter-spacing: 0.06em;
    }
    .zyn-sa-btn::after {
      content:'';
      position: absolute; inset: 0;
      background: linear-gradient(90deg, transparent, rgba(255,255,255,0.35), transparent);
      transform: translateX(-100%);
      transition: transform 0.5s ease;
    }
    .zyn-sa-btn:hover::after  { transform: translateX(100%); }
    .zyn-sa-btn:hover         { box-shadow: 0 0 28px rgba(34, 211, 238, 0.45); }
    .zyn-sa-btn:active        { transform: scale(0.97); }

    /* Timer badge pulse */
    .zyn-sa-timer { animation: timerPulse 1s ease-in-out infinite; }
    @keyframes timerPulse {
      0%,100% { opacity: 1; }
      50%      { opacity: 0.6; }
    }

    /* Grid texture on panel */
    .zyn-sa-grid {
      background-image:
        linear-gradient(rgba(148,197,255,0.05) 1px, transparent 1px),
        linear-gradient(90deg, rgba(148,197,255,0.05) 1px, transparent 1px);
      background-size: 24px 24px;
    }
  `}</style>
);

export default function SuccessAlert({ message }) {
  const [open, setOpen] = useState(true);
  const [isAnimating, setIsAnimating] = useState(false);
  const [isClosing, setIsClosing] = useState(false);
  const [timeLeft, setTimeLeft] = useState(5);

  useEffect(() => {
    setTimeout(() => setIsAnimating(true), 80);
  }, []);

  useEffect(() => {
    if (timeLeft > 0) {
      const t = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
      return () => clearTimeout(t);
    } else {
      handleCloseAndReload();
    }
  }, [timeLeft]);

  const handleCloseAndReload = () => {
    setIsClosing(true);
    setIsAnimating(false);
    setTimeout(() => {
      setOpen(false);
      setTimeout(() => window.location.reload(), 500);
    }, 300);
  };

  if (!open) return null;

  return (
    <div className="zyn-sa kx-overlay kx-overlay--success fixed inset-0 z-50 flex items-center justify-center p-4">
      <GlobalStyle />

      {/* Backdrop */}
      <div
        className="absolute inset-0"
        style={{
          background: "rgba(0, 0, 0, 0.75)",
          backdropFilter: "blur(12px)",
          opacity: isAnimating ? 1 : 0,
          transition: "opacity 0.4s ease",
        }}
        onClick={handleCloseAndReload}
      />

      {/* Panel */}
      <div
        className={`kx-notepad-host zyn-sa-panel zyn-sa-grid relative w-full max-w-sm rounded-3xl overflow-hidden ${isClosing ? "zyn-sa-out" : ""}`}
        style={{
          background: `linear-gradient(180deg, ${Z.surface} 0%, ${Z.surfaceDeep} 100%)`,
          border: `1px solid ${Z.line}`,
          boxShadow: `0 0 60px ${Z.primaryGlow}, 0 0 24px ${Z.accentGlow}, 0 20px 45px rgba(0,0,0,0.5)`,
        }}
      >
<NotepadBinding />
        {/* Top gradient bar */}
        <div className="h-[2px]" style={{ background: `linear-gradient(90deg, ${Z.primary}, ${Z.accent})` }} />

        {/* Timer badge */}
        <div className="absolute top-4 left-4 z-10">
          <div
            className="zyn-sa-timer flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest"
            style={{ background: Z.primaryGlow, border: `1px solid ${Z.primaryBorder}`, color: Z.primary }}
          >
            <span className="w-1.5 h-1.5 rounded-full inline-block" style={{ background: Z.primary }} />
            Auto-close {timeLeft}s
          </div>
        </div>

        {/* Close btn */}
        <button
          onClick={handleCloseAndReload}
          aria-label="Close success alert"
          className="zyn-sa-close absolute top-4 right-4 z-10 w-8 h-8 rounded-xl flex items-center justify-center border border-white/10 cursor-pointer"
          style={{ background: "rgba(148,197,255,0.06)", color: Z.muted }}
        >
          <X className="w-4 h-4" />
        </button>

        {/* Content */}
        <div className="flex flex-col items-center pt-16 pb-6 px-6">

          {/* Check icon with ripples */}
          <div className="relative flex items-center justify-center mb-6" style={{ width: 88, height: 88 }}>
            <div className="zyn-sa-ripple" style={{ border: `1.5px solid ${Z.primary}` }} />
            <div className="zyn-sa-ripple" style={{ border: `1.5px solid ${Z.primary}` }} />
            <div
              className="relative z-10 w-[88px] h-[88px] rounded-full flex items-center justify-center"
              style={{ background: Z.primaryGlow, border: `2px solid ${Z.primaryBorder}` }}
            >
              <Check className="zyn-sa-check w-10 h-10" style={{ color: Z.primary }} strokeWidth={2.5} />
            </div>
          </div>

          {/* Title */}
          <h2
            className="text-3xl font-black mb-2 text-center"
            style={{ fontFamily: "'Rajdhani', sans-serif", color: Z.text, letterSpacing: "0.02em" }}
          >
            Updated <span style={{ color: Z.primary }}>Successfully!</span>
          </h2>

          {/* Divider */}
          <div className="w-14 h-[2px] rounded-full mb-4"
            style={{ background: `linear-gradient(90deg, ${Z.primary}, ${Z.accent})` }} />

          {/* Message */}
          <p className="text-sm text-center leading-relaxed mb-8" style={{ color: Z.muted }}>
            {message}
          </p>

          {/* Continue button */}
          <button
            onClick={handleCloseAndReload}
            className="zyn-sa-btn w-full py-3.5 rounded-2xl font-black flex items-center justify-center gap-2 cursor-pointer border-none"
            style={{ background: "linear-gradient(90deg, #22d3ee, #6366f1, #f59e0b)", color: "#05070e", fontSize: "14px", textTransform: "uppercase" }}
          >
            <Zap className="w-4 h-4" />
            Continue
          </button>
        </div>

        {/* Progress bar (drains over 5s) */}
        <div style={{ background: Z.line, height: "3px" }}>
          <div
            className="zyn-sa-bar h-full rounded-full"
            style={{ background: `linear-gradient(90deg, ${Z.primary}, ${Z.accent})` }}
          />
        </div>
      </div>
    </div>
  );
}