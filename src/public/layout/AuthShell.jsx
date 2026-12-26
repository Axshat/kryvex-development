import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Home, Sparkles, ShieldCheck } from "lucide-react";
import Galaxy from "../../components/effects/Galaxy";
import { BRAND_INFO } from "../data/cryptoData";

const GALAXY_FOCAL = [0.5, 0.5];
const GALAXY_ROTATION = [1.0, 0.0];

const AuthBackground = React.memo(function AuthBackground() {
  return (
    <div className="fixed inset-0 pointer-events-none z-0">
      <div className="absolute inset-0 opacity-75">
        <Galaxy
          focal={GALAXY_FOCAL}
          rotation={GALAXY_ROTATION}
          starSpeed={0.45}
          density={1.0}
          hueShift={205}
          speed={0.8}
          mouseInteraction={false}
          glowIntensity={0.4}
          saturation={0.75}
          mouseRepulsion={false}
          repulsionStrength={2.0}
          twinkleIntensity={0.35}
          rotationSpeed={0.06}
          transparent={true}
        />
      </div>
      <div
        className="absolute inset-0 nw-cyber-grid opacity-35"
        style={{
          maskImage:
            "radial-gradient(ellipse 80% 75% at 50% 50%, #000 35%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 80% 75% at 50% 50%, #000 35%, transparent 100%)",
        }}
      />
      <div
        className="absolute -top-36 -left-32 w-[480px] h-[480px] rounded-full blur-[140px] opacity-20"
        style={{ background: "var(--nw-accent-primary)" }}
      />
      <div
        className="absolute -bottom-36 -right-32 w-[520px] h-[520px] rounded-full blur-[150px] opacity-20"
        style={{ background: "var(--nw-accent-secondary)" }}
      />
    </div>
  );
});

/**
 * Shared NWEB dark-crypto wrapper for Login, Registration, AdminLogin & ForgotPassword.
 * Uses --nw-* CSS variables from index.css so all theme colors stay centralized.
 */
export default function AuthShell({
  children,
  maxWidth = "max-w-[1080px]",
}) {
  return (
    <div
      className="nweb-root relative min-h-screen w-full flex items-center justify-center p-4 sm:p-6 lg:p-8 overflow-hidden"
      style={{
        backgroundColor: "var(--nw-bg-primary)",
        color: "var(--nw-text-primary)",
      }}
    >
      {/* Memoized WebGL Galaxy + Cyber Grid Background (never restarts on typing) */}
      <AuthBackground />

      {/* Top Navigation Bar */}
      <div className="fixed top-4 sm:top-6 left-4 sm:left-8 right-4 sm:right-8 z-30 flex items-center justify-between pointer-events-none">
        <Link
          to="/"
          className="pointer-events-auto group inline-flex items-center gap-2.5 px-4 py-2.5 rounded-full text-xs sm:text-sm font-mono font-semibold border nw-glass transition-all duration-300 hover:scale-[1.03]"
          style={{
            borderColor: "var(--nw-border-strong)",
            color: "var(--nw-text-primary)",
          }}
        >
          <Home
            size={15}
            style={{ color: "var(--nw-accent-primary)" }}
            className="transition-transform group-hover:-translate-y-0.5"
          />
          <span>Back to Home</span>
        </Link>

        <div
          className="hidden sm:inline-flex items-center gap-2 px-3.5 py-2 rounded-full text-xs font-mono border nw-glass"
          style={{
            borderColor: "var(--nw-border)",
            color: "var(--nw-text-secondary)",
          }}
        >
          <ShieldCheck
            size={14}
            style={{ color: "var(--nw-accent-primary)" }}
          />
          <span>{BRAND_INFO.name} Encrypted Access</span>
        </div>
      </div>

      {/* Main Content */}
      <motion.div
        initial={{ opacity: 0, y: 20, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className={`relative z-10 w-full ${maxWidth} mt-14 sm:mt-16 mb-6`}
      >
        {children}
      </motion.div>

      {/* Dark Autofill Fix */}
      <style>{`
        .nweb-root input:-webkit-autofill,
        .nweb-root input:-webkit-autofill:hover,
        .nweb-root input:-webkit-autofill:focus,
        .nweb-root input:-webkit-autofill:active {
          -webkit-box-shadow: 0 0 0 30px #0f1526 inset !important;
          -webkit-text-fill-color: #f8fafc !important;
          caret-color: #f8fafc !important;
        }
      `}</style>
    </div>
  );
}

/**
 * Reusable Left Showcase Panel for Split-Screen Login & Registration
 */
export function AuthShowcasePanel({
  badge = "WEB3 INFRASTRUCTURE",
  title,
  highlight,
  subtitle,
  compact = false,
}) {
  const telemetry = [
    { label: "Protocol", val: "BEP-20 / EVM", color: "#22d3ee" },
    { label: "Latency", val: "12 ms Sync", color: "#818cf8" },
    { label: "Security", val: "256-Bit MPC", color: "#f59e0b" },
  ];

  return (
    <div
      className={`flex flex-col justify-between w-full lg:w-[44%] rounded-[1.75rem] ${
        compact ? "p-5 sm:p-7" : "p-7 sm:p-9"
      } relative overflow-hidden border`}
      style={{
        background:
          "linear-gradient(155deg, rgba(11,17,32,0.96) 0%, rgba(5,7,14,0.98) 60%, rgba(99,102,241,0.18) 100%)",
        borderColor: "var(--nw-border)",
      }}
    >
      {/* Ambient glowing orbs */}
      <motion.div
        animate={{ scale: [1, 1.18, 1], opacity: [0.18, 0.3, 0.18] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -top-24 -left-24 w-72 h-72 rounded-full blur-[100px] pointer-events-none"
        style={{ background: "var(--nw-accent-primary)" }}
      />
      <motion.div
        animate={{ scale: [1, 1.15, 1], opacity: [0.12, 0.22, 0.12] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        className="absolute -bottom-24 -right-24 w-72 h-72 rounded-full blur-[110px] pointer-events-none"
        style={{ background: "var(--nw-accent-secondary)" }}
      />

      {/* Top Badge + Title */}
      <div className="relative z-10 space-y-3 text-left">
        <span
          className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-mono uppercase tracking-widest border"
          style={{
            backgroundColor: "rgba(var(--nw-accent-primary-rgb), 0.1)",
            borderColor: "rgba(var(--nw-accent-primary-rgb), 0.3)",
            color: "var(--nw-accent-primary)",
          }}
        >
          <Sparkles className="w-3 h-3" />
          {badge}
        </span>
        <h1
          className="text-2xl sm:text-3xl font-extrabold leading-[1.15]"
          style={{
            fontFamily: "var(--font-display)",
            color: "var(--nw-text-primary)",
          }}
        >
          {title}{" "}
          {highlight && <span className="nw-text-gradient">{highlight}</span>}
        </h1>
        <p
          className="text-xs sm:text-sm leading-relaxed"
          style={{ color: "var(--nw-text-secondary)" }}
        >
          {subtitle}
        </p>
      </div>

      {/* Center: Futuristic Orbital Crypto Core + Live Telemetry Cards */}
      <div className={`relative z-10 ${compact ? "my-4 space-y-3" : "my-6 space-y-4"}`}>
        <div className="relative flex items-center justify-center py-4">
          {/* Outer Rotating Ring */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
            className="w-32 h-32 rounded-full border border-dashed border-cyan-400/35 flex items-center justify-center"
          >
            <div className="w-24 h-24 rounded-full border border-indigo-400/40 flex items-center justify-center">
              <motion.div
                animate={{ scale: [1, 1.08, 1] }}
                transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
                className="w-14 h-14 rounded-2xl flex items-center justify-center shadow-[0_0_30px_rgba(34,211,238,0.35)]"
                style={{
                  background:
                    "linear-gradient(135deg, var(--nw-accent-primary), var(--nw-accent-secondary))",
                  color: "var(--nw-bg-primary)",
                }}
              >
                <ShieldCheck size={28} />
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* 3 Telemetry Mini Pods */}
        <div className="grid grid-cols-3 gap-2.5">
          {telemetry.map((t) => (
            <div
              key={t.label}
              className="rounded-xl p-2.5 border border-white/10 bg-black/40 text-left"
            >
              <p className="text-[9px] font-mono uppercase tracking-wider text-slate-400">
                {t.label}
              </p>
              <p
                className="text-[11px] font-mono font-bold mt-0.5 truncate"
                style={{ color: t.color }}
              >
                {t.val}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Footer Status */}
      <div
        className="relative z-10 w-full pt-4 border-t border-white/10 flex items-center justify-between text-[11px] font-mono"
        style={{ color: "var(--nw-text-muted)" }}
      >
        <span>MPC Multi-Sig</span>
        <span className="inline-flex items-center gap-1.5" style={{ color: "var(--nw-accent-primary)" }}>
          <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-ping" />
          256-Bit Encrypted
        </span>
      </div>
    </div>
  );
}
