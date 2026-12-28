import NotepadBinding from "./NotepadBinding";
import { motion, AnimatePresence } from "framer-motion";
import { useId } from "react";
import { createPortal } from "react-dom";
import FogCloudBackdrop from "./FogCloudBackdrop";

export default function LoaderModal({
  isLoading = true,
  logoSrc = "/logo.png",
}) {
  const instanceId = useId().replaceAll(":", "");

  return createPortal(
    <AnimatePresence initial={false}>
      {isLoading && (
        <motion.div
          initial={{ opacity: 1 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.15 }}
          className="kx-loader fixed inset-0 z-[9999] flex flex-col items-center justify-center overflow-hidden select-none bg-[#02050c]/95 backdrop-blur-xl"
        >
          {/* 3D Volumetric Fog & Cloud Illustration Backdrop */}
          <FogCloudBackdrop />

          {/* Orbital Logo Core */}
          <div className="relative z-10 flex flex-col items-center">
            <NotepadBinding />
            <div
              className="relative flex h-44 w-44 items-center justify-center sm:h-52 sm:w-52"
              style={{ perspective: "700px" }}
            >
              {/* Outer Segmented Telemetry Ring */}
              <motion.svg
                viewBox="0 0 200 200"
                animate={{ rotate: 360 }}
                transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                className="absolute inset-0 h-full w-full drop-shadow-[0_0_12px_rgba(34,211,238,0.65)]"
              >
                <defs>
                  <linearGradient id={`kryvexModalRingOuter-${instanceId}`} x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#00e5ff" />
                    <stop offset="50%" stopColor="#38bdf8" stopOpacity="0.4" />
                    <stop offset="100%" stopColor="#e2e8f0" />
                  </linearGradient>
                </defs>
                <circle
                  cx="100"
                  cy="100"
                  r="90"
                  fill="none"
                  stroke={`url(#kryvexModalRingOuter-${instanceId})`}
                  strokeWidth="2"
                  strokeDasharray="16 10 4 10"
                  strokeLinecap="round"
                />
              </motion.svg>

              {/* 3D Tilted Gyroscope Orbit */}
              <motion.div
                animate={{ rotateZ: 360 }}
                transition={{ duration: 4.5, repeat: Infinity, ease: "linear" }}
                style={{ transform: "rotateX(64deg) rotateY(-18deg)" }}
                className="absolute inset-2 rounded-full border-2 border-cyan-300/60 shadow-[0_0_18px_rgba(34,211,238,0.45)]"
              >
                <span className="absolute -top-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rounded-full bg-white shadow-[0_0_14px_4px_rgba(0,229,255,0.95)]" />
              </motion.div>

              {/* Counter-Rotating Inner Precision Ring */}
              <motion.div
                animate={{ rotate: -360 }}
                transition={{ duration: 5.5, repeat: Infinity, ease: "linear" }}
                className="absolute inset-5 rounded-full border border-dashed border-sky-400/50"
              >
                <span className="absolute -bottom-1 left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-cyan-300 shadow-[0_0_10px_3px_rgba(34,211,238,0.9)]" />
              </motion.div>

              {/* Subtle Inner Brushed Halo */}
              <div className="absolute inset-7 rounded-full border border-slate-300/20 bg-gradient-to-b from-cyan-500/10 to-transparent shadow-[inset_0_0_24px_rgba(14,165,233,0.22)]" />

              {/* Glowing Kryvex Logo */}
              <motion.img
                src={logoSrc}
                alt="Kryvex"
                animate={{ scale: [0.96, 1.04, 0.96], opacity: [0.9, 1, 0.9] }}
                transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
                className="relative z-10 h-24 w-24 rounded-full object-contain drop-shadow-[0_0_22px_rgba(0,229,255,0.5)] sm:h-28 sm:w-28"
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

            </div>
          </div>

          {/* Bottom Full-Width Horizon Energy Line */}
          <div className="pointer-events-none absolute bottom-10 left-0 right-0 flex justify-center">
            <div className="h-[1px] w-4/5 max-w-3xl bg-gradient-to-r from-transparent via-cyan-400/80 to-transparent shadow-[0_0_20px_3px_rgba(34,211,238,0.5)]" />
          </div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}
