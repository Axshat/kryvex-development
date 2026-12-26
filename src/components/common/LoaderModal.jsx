import React from "react";
import { motion } from "framer-motion";

export default function LoaderModal({ isLoading }) {
  if (!isLoading) return null;

  return (
    <div
      className="fixed inset-0 z-[9999] flex flex-col items-center justify-center overflow-hidden select-none"
      style={{ backgroundColor: "var(--nw-bg-primary, #05070e)" }}
    >
      {/* Subtle Cyber Grid & Ambient Glows */}
      <div className="absolute inset-0 nw-cyber-grid opacity-30 pointer-events-none" />
      <motion.div
        animate={{ scale: [1, 1.2, 1], opacity: [0.16, 0.28, 0.16] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute -top-24 -left-24 w-96 h-96 rounded-full blur-[120px]"
        style={{ background: "var(--nw-accent-primary, #22d3ee)" }}
      />
      <motion.div
        animate={{ scale: [1, 1.15, 1], opacity: [0.14, 0.24, 0.14] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 0.8 }}
        className="pointer-events-none absolute -bottom-24 -right-24 w-96 h-96 rounded-full blur-[130px]"
        style={{ background: "var(--nw-accent-secondary, #6366f1)" }}
      />

      {/* Orbital Logo Core */}
      <div className="relative z-10 flex flex-col items-center gap-6">
        <div className="relative w-32 h-32 flex items-center justify-center">
          {/* Outer Rotating Dashed Ring */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
            className="absolute inset-0 rounded-full border-2 border-dashed border-cyan-400/45"
          />
          {/* Inner Counter-Rotating Arc */}
          <motion.div
            animate={{ rotate: -360 }}
            transition={{ duration: 3.5, repeat: Infinity, ease: "linear" }}
            className="absolute inset-2.5 rounded-full border-2 border-transparent border-t-cyan-400 border-r-indigo-400 shadow-[0_0_25px_rgba(34,211,238,0.35)]"
          />
          {/* Glowing TOKNIX Logo */}
          <motion.div
            animate={{ scale: [0.95, 1.04, 0.95] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
            className="w-20 h-20 rounded-2xl bg-[#0b1120]/90 border border-white/10 flex items-center justify-center p-2.5 shadow-[0_0_30px_rgba(34,211,238,0.28)]"
          >
            <img
              src="/logo.png"
              alt="TOKNIX"
              className="w-full h-full object-contain"
            />
          </motion.div>
        </div>

        {/* Brand & Shimmer Progress Bar */}
        <div className="flex flex-col items-center gap-2.5">
          <h2
            className="text-2xl sm:text-3xl font-black tracking-[0.28em] nw-text-gradient uppercase"
            style={{ fontFamily: "var(--font-display, sans-serif)" }}
          >
            TOKNIX
          </h2>
          <div className="w-44 h-1 rounded-full bg-white/10 overflow-hidden relative">
            <motion.div
              animate={{ x: ["-100%", "200%"] }}
              transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute inset-y-0 w-1/2 rounded-full"
              style={{
                background:
                  "linear-gradient(90deg, var(--nw-accent-primary, #22d3ee), var(--nw-accent-secondary, #6366f1), var(--nw-accent-tertiary, #f59e0b))",
              }}
            />
          </div>
          <p className="text-[10px] font-mono uppercase tracking-[0.3em] text-slate-400">
            Syncing Web3 Protocol
          </p>
        </div>
      </div>
    </div>
  );
}
