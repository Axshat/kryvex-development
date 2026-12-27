import { useState, useEffect, useRef } from "react";
// eslint-disable-next-line no-unused-vars
import { motion, useMotionValue } from "framer-motion";
import { HiStar } from "react-icons/hi";

const testimonials = [
  {
    name: "Rohan Mehta",
    role: "Pro Crypto Trader · +42% ROI",
    avatar: "/images/avatar1.webp",
    text: "The AI breakout signals and automated trailing stop-loss completely changed how I trade BTC and ETH. Zero guesswork, instant execution, and clean risk control.",
    bubbleBg: "from-[#6d28d9] via-[#0047c2] to-[#008cff]",
    tailColor: "#0047c2",
    quoteBg: "bg-[#008cff]",
    glowShadow: "shadow-[0_20px_50px_rgba(147,51,234,0.32)]",
  },
  {
    name: "Ayesha Khan",
    role: "DeFi Portfolio Strategist",
    avatar: "/images/avatar2.webp",
    text: "Sub-12ms order fills and real-time whale flow alerts gave our desk an unfair edge. Managing spot and perpetual positions from one dashboard feels effortless.",
    bubbleBg: "from-[#008cff] via-[#4fb4ff] to-[#4fd8ff]",
    tailColor: "#a829c9",
    quoteBg: "bg-[#4fb4ff]",
    glowShadow: "shadow-[0_24px_60px_rgba(79,216,255,0.42)]",
  },
  {
    name: "Karan Patel",
    role: "Algorithmic Quant Trader",
    avatar: "/images/avatar3.webp",
    text: "I tested four different crypto bots before switching here. The 24/7 volatility guardrails and transparent live PnL tracking make scaling capital stress-free.",
    bubbleBg: "from-[#4c1d95] via-[#5b21b6] to-[#7c3aed]",
    tailColor: "#5b21b6",
    quoteBg: "bg-[#6d28d9]",
    glowShadow: "shadow-[0_20px_50px_rgba(109,40,217,0.32)]",
  },
  {
    name: "Daniel Brooks",
    role: "Institutional Liquidity Lead",
    avatar: "/images/avatar1.webp",
    text: "Smart order splitting cut our slippage dramatically during high-volatility sessions. The live telemetry and automated hedge alerts are genuinely best-in-class.",
    bubbleBg: "from-[#0047c2] via-[#008cff] to-[#4fb4ff]",
    tailColor: "#008cff",
    quoteBg: "bg-[#008cff]",
    glowShadow: "shadow-[0_20px_50px_rgba(0,140,255,0.35)]",
  },
  {
    name: "Fatima Al Suwaidi",
    role: "Crypto Fund Advisor · Dubai",
    avatar: "/images/avatar2.webp",
    text: "Our clients love the clarity of the strategy blueprint and risk ratios. Onboarding took minutes and the 24/7 AI signal engine has been remarkably consistent.",
    bubbleBg: "from-[#581c87] via-[#0047c2] to-[#008cff]",
    tailColor: "#6d28d9",
    quoteBg: "bg-[#0047c2]",
    glowShadow: "shadow-[0_20px_50px_rgba(126,34,206,0.35)]",
  },
  {
    name: "Marcus Chen",
    role: "Perpetuals & Copy Trader",
    avatar: "/images/avatar3.webp",
    text: "Clean UI, lightning-fast fills, and emotionless bot guardrails. Watching live portfolio execution without staring at charts all night is a total game changer.",
    bubbleBg: "from-[#86198f] via-[#a21caf] to-[#4fb4ff]",
    tailColor: "#a21caf",
    quoteBg: "bg-[#4fb4ff]",
    glowShadow: "shadow-[0_22px_55px_rgba(79,216,255,0.38)]",
  },
];

function TestimonialBubble({ item }) {
  return (
    <div className="group flex flex-col w-[320px] sm:w-[370px] lg:w-[410px] shrink-0 mx-3.5 sm:mx-4 select-none">
      {/* Speech Bubble Card */}
      <div
        className={`relative rounded-2xl bg-gradient-to-br ${item.bubbleBg} px-7 sm:px-8 pt-10 pb-9 border border-white/15 ${item.glowShadow} transition-all duration-300 group-hover:-translate-y-2 group-hover:border-[#4fd8ff]/65`}
      >
        {/* Top-Left Overlapping Circular Opening Quote Badge (“) */}
        <span
          aria-hidden="true"
          className={`absolute -top-6 left-6 w-12 h-12 rounded-full ${item.quoteBg} border-2 border-[#4fd8ff]/75 ring-4 ring-[#05020b] flex items-center justify-center shadow-[0_8px_24px_rgba(0,0,0,0.6)] transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6`}
        >
          <svg
            viewBox="0 0 24 24"
            fill="currentColor"
            className="w-5 h-5 text-[#4fd8ff]"
          >
            <path d="M9.983 3v7.391c0 5.704-3.731 9.57-8.983 10.609l-.995-2.151c2.432-.917 3.995-3.638 3.995-5.849h-4v-10h9.983zm14.017 0v7.391c0 5.704-3.748 9.571-9 10.609l-.996-2.151c2.433-.917 3.996-3.638 3.996-5.849h-3.983v-10h9.983z" />
          </svg>
        </span>

        {/* 5-Star Rating Strip */}
        <div className="flex items-center justify-center gap-1 text-[#4fd8ff] mb-3.5">
          {Array.from({ length: 5 }).map((_, starIdx) => (
            <HiStar
              key={starIdx}
              className="w-4 h-4 drop-shadow-[0_0_6px_rgba(79,216,255,0.45)]"
            />
          ))}
        </div>

        {/* Quote Text */}
        <p className="text-center text-xs sm:text-[13.5px] leading-[1.75] text-white/95 font-medium min-h-[92px]">
          {item.text}
        </p>

        {/* Bottom-Right Overlapping Circular Closing Quote Badge (”) */}
        <span
          aria-hidden="true"
          className={`absolute -bottom-6 right-6 w-12 h-12 rounded-full ${item.quoteBg} border-2 border-[#4fd8ff]/75 ring-4 ring-[#05020b] flex items-center justify-center shadow-[0_8px_24px_rgba(0,0,0,0.6)] transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6`}
        >
          <svg
            viewBox="0 0 24 24"
            fill="currentColor"
            className="w-5 h-5 text-[#4fd8ff] rotate-180"
          >
            <path d="M9.983 3v7.391c0 5.704-3.731 9.57-8.983 10.609l-.995-2.151c2.432-.917 3.995-3.638 3.995-5.849h-4v-10h9.983zm14.017 0v7.391c0 5.704-3.748 9.571-9 10.609l-.996-2.151c2.433-.917 3.996-3.638 3.996-5.849h-3.983v-10h9.983z" />
          </svg>
        </span>

        {/* Downward Speech Bubble Tail Pointer (Aligned Over Avatar) */}
        <svg
          viewBox="0 0 28 18"
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-[16px] left-10 w-7 h-[18px]"
        >
          <polygon points="0,0 28,0 14,18" fill={item.tailColor} />
        </svg>
      </div>

      {/* User Avatar & Name Row Directly Below Pointer Tail */}
      <div className="mt-9 pl-4 flex items-center gap-4">
        <div className="relative shrink-0">
          <div className="w-[74px] h-[74px] sm:w-20 sm:h-20 rounded-full p-[2.5px] bg-gradient-to-tr from-blue-500 via-cyan-400 to-[#4fd8ff] shadow-[0_0_24px_rgba(0,140,255,0.35)] transition-transform duration-300 group-hover:scale-105">
            <img
              src={item.avatar}
              alt={item.name}
              className="w-full h-full rounded-full object-cover bg-[#0a0416]"
              draggable={false}
            />
          </div>
        </div>

        <div>
          <h3 className="font-heading text-base sm:text-lg font-bold text-white leading-tight group-hover:text-[#4fd8ff] transition-colors">
            {item.name}
          </h3>
          <p className="text-xs text-sky-200/75 mt-1 font-medium">
            {item.role}
          </p>
        </div>
      </div>
    </div>
  );
}

export default function Testimonials() {
  const [isPaused, setIsPaused] = useState(false);

  const trackRef = useRef(null);
  const x = useMotionValue(0);
  const offsetRef = useRef(0);
  const pausedRef = useRef(isPaused);

  useEffect(() => {
    pausedRef.current = isPaused;
  }, [isPaused]);

  useEffect(() => {
    let rafId;
    let lastTime = performance.now();

    const tick = (now) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      const el = trackRef.current;
      if (el) {
        const halfWidth = el.scrollWidth / 2;
        if (halfWidth > 0 && !pausedRef.current) {
          offsetRef.current -= 48 * dt;
          if (offsetRef.current <= -halfWidth) {
            offsetRef.current += halfWidth;
          }
          x.set(offsetRef.current);
        }
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [x]);

  const loop = [...testimonials, ...testimonials];

  return (
    <section
      id="testimonials"
      style={{
        background:
          "linear-gradient(180deg, #000000 0%, #02040a 50%, #000000 100%)",
      }}
      className="relative isolate py-20 sm:py-28 overflow-hidden text-white"
    >
      {/* Subtle Ambient Cosmic Glows (Hero Palette: Purple + Electric Yellow) */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              "radial-gradient(rgba(0,140,255,0.45) 1px, transparent 1px)",
            backgroundSize: "38px 38px",
            maskImage:
              "radial-gradient(ellipse at center, black 35%, transparent 80%)",
            WebkitMaskImage:
              "radial-gradient(ellipse at center, black 35%, transparent 80%)",
          }}
        />
        <div className="absolute -top-20 left-1/2 -translate-x-1/2 w-[560px] h-[280px] rounded-full bg-blue-600/20 blur-[130px]" />
        <div className="absolute bottom-0 right-[10%] w-[360px] h-[360px] rounded-full bg-cyan-500/14 blur-[140px]" />
        <div className="absolute bottom-10 left-[8%] w-[260px] h-[260px] rounded-full bg-[#4fd8ff]/[0.05] blur-[120px]" />
      </div>

      {/* ================= CENTERED EDITORIAL HEADER ================= */}
      <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65 }}
          className="text-center max-w-2xl mx-auto mb-12 sm:mb-14"
        >
          <div className="inline-flex items-center gap-2 mb-3">
            <span className="w-2 h-2 rotate-45 bg-[#4fd8ff] shadow-[0_0_10px_rgba(79,216,255,0.8)]" />
            <span className="text-[11px] font-mono uppercase tracking-[0.22em] text-sky-200/90">
              Verified Trader Voices
            </span>
          </div>

          <h2 className="font-heading text-4xl sm:text-5xl lg:text-[54px] font-extrabold tracking-tight leading-tight text-white">
            User{" "}
            <span className="bg-gradient-to-r from-sky-400 via-cyan-400 to-[#4fd8ff] bg-clip-text text-transparent">
              Testimonials
            </span>
          </h2>

          <p className="mt-4 text-xs sm:text-sm md:text-[15px] leading-relaxed text-zinc-400 max-w-xl mx-auto">
            Real feedback from active crypto traders, portfolio leads, and
            algorithmic desks scaling their strategies with our AI trading
            ecosystem.
          </p>
        </motion.div>
      </div>

      {/* ================= AUTOMATIC INFINITE MOVING SPEECH-BUBBLE TRACK ================= */}
      <div
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        className="relative w-full overflow-hidden pt-10 pb-4"
      >
        {/* Left & Right Smooth Edge Fade Vignettes */}
        <div className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-28 bg-gradient-to-r from-[#04010a] via-[#04010a]/75 to-transparent z-20" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-28 bg-gradient-to-l from-[#04010a] via-[#04010a]/75 to-transparent z-20" />

        <motion.div
          ref={trackRef}
          style={{ x }}
          className="flex w-max will-change-transform"
        >
          {loop.map((item, idx) => (
            <TestimonialBubble key={`${item.name}-${idx}`} item={item} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
