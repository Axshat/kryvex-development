import { motion, AnimatePresence } from "framer-motion";

export default function Loader({
  isLoading = true,
  logoSrc = "/logo.jpg", // Point to your transparent logo or logo.jpg
  statusText = "INITIALIZING",
}) {
  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35 }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden bg-[#02050c]/95 backdrop-blur-xl"
        >
          {/* Ambient Electric-Blue Cosmic Nebula Glow */}
          <div className="pointer-events-none absolute inset-0">
            <motion.div
              animate={{ opacity: [0.35, 0.6, 0.35], scale: [1, 1.08, 1] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute left-1/2 top-1/2 h-[380px] w-[380px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-500/15 blur-[100px]"
            />
            <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-sky-600/20 blur-[120px]" />
            <div className="absolute -bottom-24 -left-20 h-72 w-72 rounded-full bg-blue-600/20 blur-[120px]" />
          </div>

          {/* Main Emblem & Orbital Ring Assembly */}
          <div className="relative flex flex-col items-center">
            <div className="relative flex h-44 w-44 items-center justify-center sm:h-52 sm:w-52">
              {/* Outer Segmented Neon Cyan Arc */}
              <motion.svg
                viewBox="0 0 200 200"
                animate={{ rotate: 360 }}
                transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
                className="absolute inset-0 h-full w-full drop-shadow-[0_0_14px_rgba(34,211,238,0.85)]"
              >
                <defs>
                  <linearGradient id="kryvexArcGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#00e5ff" />
                    <stop offset="50%" stopColor="#e2e8f0" />
                    <stop offset="100%" stopColor="#0284c7" stopOpacity="0.1" />
                  </linearGradient>
                </defs>
                {/* Upper Main Arc */}
                <path
                  d="M 28 70 A 78 78 0 0 1 174 78"
                  fill="none"
                  stroke="url(#kryvexArcGrad)"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                />
                {/* Lower Counter Arc */}
                <path
                  d="M 168 135 A 78 78 0 0 1 32 132"
                  fill="none"
                  stroke="#38bdf8"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeDasharray="110 300"
                />
              </motion.svg>

              {/* Inner Counter-Rotating Electron Orbit */}
              <motion.div
                animate={{ rotate: -360 }}
                transition={{ duration: 3.2, repeat: Infinity, ease: "linear" }}
                className="absolute inset-3.5 rounded-full border border-cyan-400/35"
              >
                {/* Glowing Orbiting Node (matching the sphere in your logo) */}
                <span className="absolute -right-1.5 top-1/2 h-3 w-3 -translate-y-1/2 rounded-full bg-cyan-300 shadow-[0_0_14px_4px_rgba(34,211,238,0.9)]" />
              </motion.div>

              {/* Subtle Inner Brushed Ring */}
              <div className="absolute inset-6 rounded-full border border-slate-400/20 bg-gradient-to-b from-cyan-500/5 to-transparent shadow-[inset_0_0_24px_rgba(14,165,233,0.18)]" />

              {/* Center Logo Image */}
              <motion.img
                src={logoSrc}
                alt="KRYVEX Logo"
                initial={{ scale: 0.92, opacity: 0.85 }}
                animate={{ scale: [0.96, 1.03, 0.96], opacity: [0.9, 1, 0.9] }}
                transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
                className="relative z-10 h-28 w-28 rounded-full object-contain drop-shadow-[0_0_22px_rgba(0,229,255,0.45)] sm:h-32 sm:w-32"
              />
            </div>

            {/* Metallic Brand Wordmark */}
            <div className="mt-4 flex flex-col items-center">
              <h2 className="bg-gradient-to-r from-slate-100 via-cyan-200 to-sky-400 bg-clip-text font-sans text-xl font-bold tracking-[0.42em] text-transparent drop-shadow-[0_0_12px_rgba(56,189,248,0.5)]">
                KRYVEX
              </h2>

              {/* Laser Underline Flare (matching your logo art) */}
              <div className="relative mt-2 h-[1.5px] w-44 overflow-hidden bg-gradient-to-r from-transparent via-cyan-400 to-transparent">
                <motion.div
                  animate={{ x: ["-100%", "100%"] }}
                  transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
                  className="h-full w-1/2 bg-gradient-to-r from-transparent via-white to-transparent"
                />
              </div>

              {/* Subtle Status Indicator */}
              <motion.span
                animate={{ opacity: [0.45, 1, 0.45] }}
                transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
                className="mt-3 font-mono text-[10px] uppercase tracking-[0.32em] text-cyan-300/80"
              >
                {statusText}
              </motion.span>
            </div>
          </div>

          {/* Bottom Full-Width Horizon Energy Line */}
          <div className="pointer-events-none absolute bottom-10 left-0 right-0 flex justify-center">
            <div className="h-[1px] w-4/5 max-w-2xl bg-gradient-to-r from-transparent via-cyan-400/70 to-transparent shadow-[0_0_18px_3px_rgba(34,211,238,0.45)]" />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

// import React from "react";
// import { motion } from "framer-motion";

// export default function Loader({ isLoading = true }) {
//   if (!isLoading) return null;

//   return (
//     <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#05070e]/75 backdrop-blur-md">
//       <div className="relative flex flex-col items-center gap-3">
//         <div className="relative w-16 h-16 flex items-center justify-center">
//           <motion.div
//             animate={{ rotate: 360 }}
//             transition={{ duration: 1.6, repeat: Infinity, ease: "linear" }}
//             className="absolute inset-0 rounded-full border-2 border-transparent border-t-cyan-400 border-r-indigo-400 shadow-[0_0_20px_rgba(34,211,238,0.35)]"
//           />
//           <motion.div
//             animate={{ rotate: -360 }}
//             transition={{ duration: 2.8, repeat: Infinity, ease: "linear" }}
//             className="absolute inset-1.5 rounded-full border border-dashed border-amber-400/50"
//           />
//           <img
//             src="/logo.png"
//             alt="kryvex-logo"
//             className="w-8 h-8 object-contain"
//           />
//         </div>
//         <span className="text-[10px] font-mono font-bold uppercase tracking-[0.25em] text-cyan-300">
//           Kryvex  
//         </span>
//       </div>
//     </div>
//   );
// }
