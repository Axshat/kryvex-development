import { useId } from "react";
import { motion } from "framer-motion";

/**
 * Shared atmospheric fog and cloud illustration backdrop
 * used by Loader and LoaderModal.
 */
export default function FogCloudBackdrop() {
  const instanceId = useId().replaceAll(":", "");

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {/* Deep Cosmic Core Aura */}
      <motion.div
        animate={{ opacity: [0.35, 0.65, 0.35], scale: [1, 1.12, 1] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
        className="absolute left-1/2 top-1/2 h-[400px] w-[400px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-500/20 blur-[115px]"
      />

      {/* Drifting Cloud Illustrations */}
      <motion.svg
        animate={{
          x: [-24, 32, -24],
          y: [-10, 14, -10],
          opacity: [0.25, 0.48, 0.25],
        }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -left-12 -top-8 h-[56%] w-[60%] mix-blend-screen"
        viewBox="0 0 640 360"
        fill="none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={`cloudGradTL-${instanceId}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.55" />
            <stop offset="55%" stopColor="#0ea5e9" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#1d4ed8" stopOpacity="0.06" />
          </linearGradient>
          <filter id={`cloudBlurTL-${instanceId}`} x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="22" />
          </filter>
        </defs>
        <g filter={`url(#cloudBlurTL-${instanceId})`} fill={`url(#cloudGradTL-${instanceId})`}>
          <ellipse cx="180" cy="145" rx="135" ry="52" />
          <circle cx="135" cy="115" r="56" />
          <circle cx="215" cy="105" r="68" />
          <circle cx="290" cy="135" r="48" />
          <ellipse cx="240" cy="165" rx="150" ry="42" />
        </g>
      </motion.svg>

      <motion.svg
        animate={{
          x: [28, -28, 28],
          y: [12, -14, 12],
          opacity: [0.28, 0.52, 0.28],
        }}
        transition={{ duration: 13, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -bottom-10 -right-10 h-[60%] w-[62%] mix-blend-screen"
        viewBox="0 0 640 360"
        fill="none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={`cloudGradBR-${instanceId}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#00e5ff" stopOpacity="0.52" />
            <stop offset="50%" stopColor="#0284c7" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#38bdf8" stopOpacity="0.08" />
          </linearGradient>
          <filter id={`cloudBlurBR-${instanceId}`} x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="24" />
          </filter>
        </defs>
        <g filter={`url(#cloudBlurBR-${instanceId})`} fill={`url(#cloudGradBR-${instanceId})`}>
          <ellipse cx="420" cy="245" rx="165" ry="56" />
          <circle cx="340" cy="215" r="58" />
          <circle cx="425" cy="195" r="74" />
          <circle cx="505" cy="225" r="52" />
          <ellipse cx="385" cy="268" rx="150" ry="40" />
        </g>
      </motion.svg>
    </div>
  );
}
