import { useState, useEffect } from "react";
import { Lock, ArrowLeft } from "lucide-react";
const Unauthorized = () => {
  const [glitchEffect, setGlitchEffect] = useState(false);
  const [isAnimating, setIsAnimating] = useState(true);
  useEffect(() => {
    const interval = setInterval(() => {
      setGlitchEffect(true);
      setTimeout(() => setGlitchEffect(false), 200);
    }, 3000);
    const animationTimer = setTimeout(() => setIsAnimating(false), 500);
    return () => clearInterval(interval);
    clearTimeout(animationTimer);
  }, []);

  return (
    <div className="min-h-screen bg-[#02040a] text-[#eaf6ff] flex items-center justify-center relative overflow-hidden px-4 py-12">
      {/* Grid pattern overlay */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(244, 63, 94, 0.25) 1px, transparent 1px),
            linear-gradient(90deg, rgba(244, 63, 94, 0.25) 1px, transparent 1px)
          `,
          backgroundSize: "48px 48px",
        }}
      />

      {/* Ambient radial glows */}
      <div className="pointer-events-none absolute -top-32 -left-32 w-96 h-96 rounded-full bg-rose-500/10 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-32 -right-32 w-96 h-96 rounded-full bg-[#2f8bff]/10 blur-3xl" />

      {/* Subtle warning hairlines */}
      <div className="pointer-events-none absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-rose-500/60 to-transparent" />
      <div className="pointer-events-none absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-rose-500/40 to-transparent" />

      <div
        className={`relative z-10 w-full max-w-lg rounded-2xl border border-rose-500/20 bg-[#09132a]/75 backdrop-blur-xl p-8 sm:p-10 text-center shadow-[0_25px_50px_-12px_rgba(0,0,0,0.78)] transform transition-all duration-500 ${
          isAnimating ? "scale-95 opacity-0" : "scale-100 opacity-100"
        }`}
      >
        {/* Top accent line */}
        <div className="mx-auto mb-6 h-1 w-16 rounded-full bg-gradient-to-r from-rose-500 to-orange-400" />

        {/* Lock icon */}
        <div className="mb-6 flex justify-center">
          <div className="relative flex h-16 w-16 items-center justify-center rounded-2xl border border-rose-500/30 bg-rose-500/10 shadow-[0_0_30px_-5px_rgba(244,63,94,0.35)]">
            <Lock className="h-8 w-8 text-rose-400" />
          </div>
        </div>

        {/* 401 Text with glitch effect */}
        <div className="relative mb-3 select-none">
          <h1
            className={`font-display text-7xl sm:text-8xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-rose-400 via-orange-300 to-rose-500 transition-all duration-200 ${
              glitchEffect ? "animate-pulse filter blur-[1px]" : ""
            }`}
          >
            401
          </h1>
          {glitchEffect && (
            <>
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 font-display text-7xl sm:text-8xl font-extrabold tracking-tight text-rose-500/60 transform translate-x-1 translate-y-0.5"
              >
                401
              </div>
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 font-display text-7xl sm:text-8xl font-extrabold tracking-tight text-[#4fd8ff]/60 transform -translate-x-1 -translate-y-0.5"
              >
                401
              </div>
            </>
          )}
        </div>

        {/* Message */}
        <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#eaf6ff] mb-3">
          Access Denied
        </h2>
        <p className="text-sm sm:text-base text-[#9db4d0] mb-8 max-w-md mx-auto leading-relaxed">
          You don&apos;t have permission to access this resource. Please check
          your credentials or contact an administrator.
        </p>

        {/* Action buttons */}
        <div className="flex flex-col sm:flex-row gap-3 justify-center items-center">
          <button
            type="button"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 rounded-xl bg-gradient-to-r from-rose-500 to-orange-500 px-6 py-3 text-sm font-semibold text-white shadow-[0_10px_30px_-10px_rgba(244,63,94,0.5)] transition-all duration-200 hover:brightness-110 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#09132a] cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            Go Back
          </button>
          <button
            type="button"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 rounded-xl border border-[#008cff]/25 bg-[#0e1d3d]/70 px-6 py-3 text-sm font-semibold text-[#eaf6ff] transition-all duration-200 hover:border-rose-400/50 hover:bg-[#0e1d3d] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#09132a] cursor-pointer"
          >
            <Lock className="w-4 h-4 text-rose-400" />
            Sign In
          </button>
        </div>
      </div>
    </div>
  );
};

export default Unauthorized;
