import React from "react";
import { motion } from "framer-motion";

export default function Loader({ isLoading = true }) {
  if (!isLoading) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#05070e]/75 backdrop-blur-md">
      <div className="relative flex flex-col items-center gap-3">
        <div className="relative w-16 h-16 flex items-center justify-center">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 1.6, repeat: Infinity, ease: "linear" }}
            className="absolute inset-0 rounded-full border-2 border-transparent border-t-cyan-400 border-r-indigo-400 shadow-[0_0_20px_rgba(34,211,238,0.35)]"
          />
          <motion.div
            animate={{ rotate: -360 }}
            transition={{ duration: 2.8, repeat: Infinity, ease: "linear" }}
            className="absolute inset-1.5 rounded-full border border-dashed border-amber-400/50"
          />
          <img
            src="/logo.png"
            alt="TOKNIX"
            className="w-8 h-8 object-contain"
          />
        </div>
        <span className="text-[10px] font-mono font-bold uppercase tracking-[0.25em] text-cyan-300">
          TOKNIX
        </span>
      </div>
    </div>
  );
}
