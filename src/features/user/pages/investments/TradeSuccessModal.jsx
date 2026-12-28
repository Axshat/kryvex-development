import NotepadBinding from "../../../../components/common/NotepadBinding";
import { useState, useEffect } from "react";
import { ArrowRight, X } from "lucide-react";
import { FaHome } from "react-icons/fa";
export function TradeSuccessModal({
  isOpen,
  onClose,
  message,
  coinSymbol,
  tradeAmount,
}) {
  const [isVisible, setIsVisible] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setIsVisible(true);
      setShowConfetti(true);

      const timer = setTimeout(() => {
        setShowConfetti(false);
      }, 3000);

      return () => clearTimeout(timer);
    } else {
      setIsVisible(false);
    }
  }, [isOpen]);

  if (!isVisible) return null;

  const defaultMessage = "Congratulations! Your share of the hotel income has been credited!";

  return (
    <div className="kx-overlay kx-overlay--success fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-sm animate-in fade-in duration-200">
      {showConfetti && <Confetti />}

      <div className="kx-notepad-host nw-glow-border relative w-full max-w-md bg-[#0b101d] border border-white/10 rounded-3xl shadow-2xl overflow-hidden">
<NotepadBinding />
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-400 hover:text-white p-1.5 hover:bg-white/10 rounded-xl transition-colors cursor-pointer"
        >
          <X size={20} />
        </button>

        <div className="px-6 pt-8 pb-6 text-center">
          {/* Success icon with animated gradient */}
          <div className="flex justify-center mb-6">
            <div className="relative">
              <div className="absolute inset-0 bg-amber-400/20 rounded-full blur-md opacity-75 animate-pulse"></div>
              <div className="relative rounded-full bg-amber-500/10 border border-amber-400/30 p-4 shadow-lg text-amber-400">
                <FaHome className="h-10 w-10" />
              </div>
            </div>
          </div>

          {/* Heading */}
          <h3 className="text-2xl font-black nw-text-gradient mb-2">
            Roi Collected Successfully!
          </h3>

          {/* Message */}
          <p className="text-slate-300 mb-6 text-sm font-medium leading-relaxed">
            {message || defaultMessage}
          </p>

          {/* Action button */}
          <button
            onClick={onClose}
            className="w-full py-3.5 px-4 bg-gradient-to-r from-[#4fd8ff] to-[#2f8bff] text-[#02040a] font-black text-xs uppercase tracking-widest rounded-xl hover:opacity-95 active:scale-98 transition-all flex items-center justify-center cursor-pointer border-none shadow-[0_0_20px_rgba(79,216,255,0.25)]"
          >
            View Portfolio
            <ArrowRight className="ml-2 h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}

// Confetti component for celebration effect
const Confetti = () => {
  const colors = [
    "bg-cyan-400",
    "bg-indigo-400",
    "bg-amber-400",
    "bg-emerald-400",
    "bg-purple-400",
  ];

  // Generate random confetti pieces
  const pieces = Array.from({ length: 80 }, (_, i) => ({
    id: i,
    left: `${Math.random() * 100}%`,
    top: `${Math.random() * 100}%`,
    size: Math.floor(Math.random() * 8) + 4,
    color: colors[Math.floor(Math.random() * colors.length)],
    delay: Math.random() * 1.5,
    duration: 1 + Math.random() * 2,
    animation: Math.random() > 0.5 ? 'fall' : 'float',
  }));

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {pieces.map((piece) => (
        <div
          key={piece.id}
          className={`absolute rounded-sm ${piece.color} ${
            piece.animation === 'fall' 
              ? 'animate-fall-confetti' 
              : 'animate-float-confetti'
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
