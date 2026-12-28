import { useState, useEffect } from "react";
import { ArrowRight, X, Clock } from "lucide-react";
import { DotLottieReact } from "@lottiefiles/dotlottie-react";

const Confetti = () => {
  const colors = [
    "bg-cyan-400",
    "bg-indigo-400",
    "bg-amber-400",
    "bg-sky-400",
    "bg-cyan-300",
  ];

  const pieces = Array.from({ length: 60 }, (_, i) => ({
    id: i,
    left: `${Math.random() * 100}%`,
    size: Math.floor(Math.random() * 7) + 4,
    color: colors[Math.floor(Math.random() * colors.length)],
    delay: Math.random() * 1.5,
    duration: 1 + Math.random() * 2,
    animation: Math.random() > 0.5 ? "fall" : "float",
  }));

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {pieces.map((piece) => (
        <div
          key={piece.id}
          className={`absolute rounded-sm ${piece.color} ${
            piece.animation === "fall"
              ? "animate-fall-confetti"
              : "animate-float-confetti"
          }`}
          style={{
            left: piece.left,
            top: `-${piece.size}px`,
            width: `${piece.size}px`,
            height: `${piece.size}px`,
            animationDelay: `${piece.delay}s`,
            animationDuration: `${piece.duration}s`,
            opacity: 0.8,
          }}
        />
      ))}
    </div>
  );
};

export default function TradeSuccessModal({
  isOpen,
  onClose,
  message,
}) {
  const [isVisible, setIsVisible] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setIsVisible(true);
      setShowConfetti(true);
      const timer = setTimeout(() => setShowConfetti(false), 3000);
      return () => clearTimeout(timer);
    } else {
      setIsVisible(false);
    }
  }, [isOpen]);

  if (!isVisible) return null;

  const defaultMessage = "Your Mining Reward was executed successfully!";

  return (
    <div className="kx-overlay kx-overlay--success fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md font-sans">
      {showConfetti && <Confetti />}
      <div className="relative w-full max-w-md rounded-3xl p-[1.5px] bg-gradient-to-br from-amber-300/70 via-cyan-400/60 to-emerald-400/70 shadow-[0_0_55px_-10px_rgba(34,211,238,0.4)] text-center">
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
        {/* Header */}
        <div className="px-6 pt-6 pb-2 relative">
          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              if (typeof onClose === "function") onClose();
            }}
            className="absolute right-5 top-5 w-9 h-9 rounded-xl bg-white/[0.04] border border-white/10 hover:border-cyan-400/50 flex items-center justify-center text-slate-300 hover:text-white transition-all cursor-pointer"
          >
            <X size={16} />
          </button>

          <h3 className="text-xl font-extrabold text-slate-100 uppercase tracking-tight">
            Mining Reward!
          </h3>
          <p className="text-[10px] font-mono font-bold uppercase tracking-widest text-cyan-300 mt-1">
            Reward Execution Confirmed
          </p>
        </div>

        {/* Body */}
        <div className="px-6 pb-6 flex flex-col items-center space-y-3">
          <div className="w-36 h-36">
            <DotLottieReact
              src="https://lottie.host/4e10135e-414d-4861-90c3-09ab818ba484/vim8PySSSG.lottie"
              loop
              autoplay
            />
          </div>
          <p className="text-slate-100 text-sm font-mono font-bold">
            {message || defaultMessage}
          </p>

          <div className="flex items-center text-[11px] font-mono text-cyan-300 bg-cyan-500/10 border border-cyan-400/25 px-4 py-2 rounded-full">
            <Clock className="h-3.5 w-3.5 mr-1.5 text-cyan-400" />
            <span>
              Completed At {new Date().toLocaleTimeString()}
            </span>
          </div>

          <button
            onClick={onClose}
            className="w-full py-3.5 rounded-2xl font-mono font-extrabold text-xs uppercase tracking-wider transition-all cursor-pointer flex items-center justify-center gap-2 hover:opacity-90 active:scale-[0.99]"
            style={{
              background:
                "linear-gradient(100deg, var(--nw-accent-primary), var(--nw-accent-secondary))",
              color: "var(--nw-bg-primary)",
            }}
          >
            <span>View Portfolio</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
        </div>
      </div>
    </div>
  );
}
