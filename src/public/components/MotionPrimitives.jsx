import React, { useRef, useState } from "react";
import { motion, useScroll, useSpring } from "framer-motion";

/**
 * Top scroll progress indicator using global --nw-* accent gradient
 */
export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  return (
    <motion.div
      style={{
        scaleX,
        background:
          "linear-gradient(90deg, var(--nw-accent-primary), var(--nw-accent-secondary), var(--nw-accent-tertiary))",
      }}
      className="fixed top-0 left-0 right-0 h-[3px] origin-left z-[60] pointer-events-none"
    />
  );
}

/**
 * Section reveal wrapper with smooth spring entrance
 */
export function RevealSection({
  children,
  className = "",
  delay = 0,
  y = 28,
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 0.65,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * Mouse-tracking spotlight card with optional rotating conic border beam
 */
export function SpotlightCard({
  children,
  className = "",
  glowBorder = false,
  spotlightColor = "rgba(var(--nw-accent-primary-rgb), 0.14)",
}) {
  const divRef = useRef(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [opacity, setOpacity] = useState(0);

  const handleMouseMove = (e) => {
    if (!divRef.current) return;
    const rect = divRef.current.getBoundingClientRect();
    setPos({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  return (
    <div
      ref={divRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setOpacity(1)}
      onMouseLeave={() => setOpacity(0)}
      className={`relative overflow-hidden rounded-2xl nw-glass-card nw-beam-card ${
        glowBorder ? "nw-glow-border" : ""
      } ${className}`}
    >
      <div
        className="pointer-events-none absolute -inset-px transition-opacity duration-300"
        style={{
          opacity,
          background: `radial-gradient(480px circle at ${pos.x}px ${pos.y}px, ${spotlightColor}, transparent 45%)`,
        }}
      />
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}

/**
 * Reusable Section Eyebrow + Heading
 */
export function SectionHeader({
  eyebrow,
  title,
  highlight,
  description,
  align = "center",
}) {
  const isCenter = align === "center";
  return (
    <RevealSection
      className={`${
        isCenter ? "text-center mx-auto max-w-3xl" : "text-left max-w-2xl"
      } mb-8 lg:mb-10`}
    >
      <div
        className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-mono tracking-widest uppercase mb-5 border`}
        style={{
          backgroundColor: "rgba(var(--nw-accent-primary-rgb), 0.08)",
          borderColor: "rgba(var(--nw-accent-primary-rgb), 0.28)",
          color: "var(--nw-accent-primary)",
        }}
      >
        <span
          className="w-1.5 h-1.5 rounded-full animate-pulse"
          style={{ backgroundColor: "var(--nw-accent-primary)" }}
        />
        {eyebrow}
      </div>
      <h2
        className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight leading-[1.12]"
        style={{ color: "var(--nw-text-primary)" }}
      >
        {title}{" "}
        {highlight && <span className="nw-text-gradient">{highlight}</span>}
      </h2>
      {description && (
        <p
          className="mt-4 text-base sm:text-lg leading-relaxed"
          style={{ color: "var(--nw-text-secondary)" }}
        >
          {description}
        </p>
      )}
    </RevealSection>
  );
}
