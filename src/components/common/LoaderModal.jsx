import { motion, AnimatePresence } from "motion/react";

export default function LoaderModal({
  isLoading = true,
  statusText = "Syncing Web3 Protocol",
  logoSrc = "/logo.png",
}) {
  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35 }}
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center overflow-hidden select-none bg-[#02050c]/95 backdrop-blur-xl"
        >
          {/* Ambient Electric-Blue Cosmic Nebula & Drifting Neon Clouds */}
          <div className="pointer-events-none absolute inset-0 overflow-hidden">
            {/* Core Aura */}
            <motion.div
              animate={{ opacity: [0.35, 0.65, 0.35], scale: [1, 1.12, 1] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute left-1/2 top-1/2 h-[380px] w-[380px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-500/20 blur-[110px]"
            />

            {/* Drifting Neon Cloud A (Top-Right Electric Cyan) */}
            <motion.div
              animate={{
                x: [0, 45, 0],
                y: [0, -30, 0],
                scale: [1, 1.18, 1],
                rotate: [0, 8, 0],
                opacity: [0.42, 0.78, 0.42],
              }}
              transition={{ duration: 11, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -right-24 -top-24 h-[420px] w-[520px] rounded-full bg-gradient-to-br from-cyan-400/35 via-sky-500/25 to-transparent blur-[110px]"
            />

            {/* Drifting Neon Cloud B (Bottom-Left Deep Electric Blue) */}
            <motion.div
              animate={{
                x: [0, -50, 0],
                y: [0, 35, 0],
                scale: [1.05, 1.22, 1.05],
                rotate: [0, -10, 0],
                opacity: [0.38, 0.72, 0.38],
              }}
              transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -bottom-28 -left-24 h-[440px] w-[560px] rounded-full bg-gradient-to-tr from-blue-600/35 via-cyan-500/25 to-transparent blur-[120px]"
            />

            {/* Horizontal Rolling Cloud Banks */}
            <motion.div
              animate={{
                x: ["-18%", "14%", "-18%"],
                y: ["6%", "-6%", "6%"],
                opacity: [0.28, 0.62, 0.28],
              }}
              transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -left-1/4 bottom-8 h-64 w-[85%] rounded-full bg-gradient-to-r from-transparent via-cyan-500/25 to-transparent blur-[85px]"
            />
            <motion.div
              animate={{
                x: ["16%", "-16%", "16%"],
                y: ["-8%", "8%", "-8%"],
                opacity: [0.24, 0.58, 0.24],
              }}
              transition={{ duration: 19, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -right-1/4 top-10 h-60 w-[80%] rounded-full bg-gradient-to-l from-transparent via-sky-500/25 to-transparent blur-[90px]"
            />

            {/* Textured SVG Nebula Wisps (Bottom-Right) */}
            <motion.svg
              animate={{
                x: [0, 25, 0],
                y: [0, -18, 0],
                opacity: [0.32, 0.5, 0.32],
              }}
              transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -bottom-10 right-0 h-[65%] w-[65%] mix-blend-screen"
              viewBox="0 0 600 400"
              fill="none"
            >
              <defs>
                <filter id="nebulaBlurBR" x="-40%" y="-40%" width="180%" height="180%">
                  <feGaussianBlur stdDeviation="32" />
                </filter>
              </defs>
              <g filter="url(#nebulaBlurBR)">
                <ellipse cx="420" cy="300" rx="180" ry="70" fill="#00e5ff" opacity="0.55" />
                <ellipse cx="320" cy="240" rx="140" ry="55" fill="#0284c7" opacity="0.6" />
                <ellipse cx="500" cy="190" rx="110" ry="45" fill="#38bdf8" opacity="0.45" />
              </g>
            </motion.svg>

            {/* Textured SVG Nebula Wisps (Top-Left) */}
            <motion.svg
              animate={{
                x: [0, -25, 0],
                y: [0, 20, 0],
                opacity: [0.28, 0.45, 0.28],
              }}
              transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -top-10 left-0 h-[60%] w-[60%] mix-blend-screen"
              viewBox="0 0 600 400"
              fill="none"
            >
              <defs>
                <filter id="nebulaBlurTL" x="-40%" y="-40%" width="180%" height="180%">
                  <feGaussianBlur stdDeviation="30" />
                </filter>
              </defs>
              <g filter="url(#nebulaBlurTL)">
                <ellipse cx="160" cy="110" rx="170" ry="65" fill="#0ea5e9" opacity="0.55" />
                <ellipse cx="260" cy="170" rx="130" ry="50" fill="#00e5ff" opacity="0.45" />
                <ellipse cx="110" cy="220" rx="100" ry="40" fill="#2563eb" opacity="0.5" />
              </g>
            </motion.svg>
          </div>

          {/* Orbital Logo Core */}
          <div className="relative z-10 flex flex-col items-center">
            <div className="relative flex h-44 w-44 items-center justify-center sm:h-52 sm:w-52">
              {/* Outer Segmented Neon Cyan Arc */}
              <motion.svg
                viewBox="0 0 200 200"
                animate={{ rotate: 360 }}
                transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
                className="absolute inset-0 h-full w-full drop-shadow-[0_0_16px_rgba(34,211,238,0.85)]"
              >
                <defs>
                  <linearGradient id="kryvexArcGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#00e5ff" />
                    <stop offset="50%" stopColor="#e2e8f0" />
                    <stop offset="100%" stopColor="#0284c7" stopOpacity="0.1" />
                  </linearGradient>
                </defs>
                <path
                  d="M 24 72 A 80 80 0 0 1 178 78"
                  fill="none"
                  stroke="url(#kryvexArcGrad)"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                />
                <path
                  d="M 172 136 A 80 80 0 0 1 30 132"
                  fill="none"
                  stroke="#38bdf8"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeDasharray="115 300"
                />
              </motion.svg>

              {/* Inner Counter-Rotating Electron Orbit with Glowing Node */}
              <motion.div
                animate={{ rotate: -360 }}
                transition={{ duration: 3.2, repeat: Infinity, ease: "linear" }}
                className="absolute inset-3.5 rounded-full border border-cyan-400/35"
              >
                <span className="absolute -right-1.5 top-1/2 h-3 w-3 -translate-y-1/2 rounded-full bg-cyan-300 shadow-[0_0_14px_4px_rgba(34,211,238,0.95)]" />
              </motion.div>

              {/* Subtle Inner Brushed Ring */}
              <div className="absolute inset-6 rounded-full border border-slate-400/20 bg-gradient-to-b from-cyan-500/10 to-transparent shadow-[inset_0_0_28px_rgba(14,165,233,0.2)]" />

              {/* Glowing Kryvex Logo */}
              <motion.img
                src={logoSrc}
                alt="Kryvex"
                animate={{ scale: [0.96, 1.04, 0.96], opacity: [0.9, 1, 0.9] }}
                transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
                className="relative z-10 h-28 w-28 rounded-full object-contain mix-blend-screen drop-shadow-[0_0_22px_rgba(0,229,255,0.45)] sm:h-32 sm:w-32"
              />
            </div>

            {/* Metallic Brand Wordmark & Laser Underline */}
            <div className="mt-4 flex flex-col items-center">
              <h2
                className="bg-gradient-to-r from-slate-100 via-cyan-200 to-sky-400 bg-clip-text text-2xl font-bold uppercase tracking-[0.42em] text-transparent drop-shadow-[0_0_14px_rgba(56,189,248,0.5)] sm:text-3xl"
                style={{ fontFamily: "var(--font-display, sans-serif)" }}
              >
                Kryvex
              </h2>

              {/* Laser Underline Flare */}
              <div className="relative mt-2.5 h-[2px] w-48 overflow-hidden bg-gradient-to-r from-transparent via-cyan-400/70 to-transparent sm:w-56">
                <motion.div
                  animate={{ x: ["-120%", "220%"] }}
                  transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
                  className="h-full w-1/2 bg-gradient-to-r from-transparent via-white to-transparent"
                />
              </div>

              {/* Status Indicator */}
              <motion.p
                animate={{ opacity: [0.45, 1, 0.45] }}
                transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
                className="mt-3.5 font-mono text-[10px] uppercase tracking-[0.34em] text-cyan-300/90"
              >
                {statusText}
              </motion.p>
            </div>
          </div>

          {/* Bottom Full-Width Horizon Energy Line */}
          <div className="pointer-events-none absolute bottom-10 left-0 right-0 flex justify-center">
            <div className="h-[1px] w-4/5 max-w-3xl bg-gradient-to-r from-transparent via-cyan-400/80 to-transparent shadow-[0_0_20px_3px_rgba(34,211,238,0.5)]" />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
