import { useState } from "react";
// eslint-disable-next-line no-unused-vars
import { motion, useMotionValue, useMotionTemplate } from "framer-motion";
import { Link } from "react-router-dom";
import { HiOutlineArrowRight } from "react-icons/hi";

const services = [
  {
    id: "01",
    title: "Market\nIntelligence",
    tag: "Live Price & Flow",
    href: "#about",
    icon: (
      <svg viewBox="0 0 48 48" fill="none" className="w-8 h-8 sm:w-9 sm:h-9">
        <path
          d="M14 14V34M14 18H11V28H14M14 18H17V28H14"
          stroke="#c026d3"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        <path
          d="M24 10V36M24 15H21V29H24M24 15H27V29H24"
          stroke="#eaff00"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        <path
          d="M34 16V38M34 21H31V32H34M34 21H37V32H34"
          stroke="#a855f7"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        <path
          d="M8 40H40"
          stroke="#a855f7"
          strokeWidth="2"
          strokeLinecap="round"
          opacity="0.6"
        />
      </svg>
    ),
  },
  {
    id: "02",
    title: "AI Trading\nSignals",
    tag: "24/7 Neural Alerts",
    href: "#process",
    icon: (
      <svg viewBox="0 0 48 48" fill="none" className="w-8 h-8 sm:w-9 sm:h-9">
        <rect
          x="8"
          y="10"
          width="32"
          height="28"
          rx="6"
          stroke="#c026d3"
          strokeWidth="2.4"
        />
        <path
          d="M12 26H17L20.5 17L25.5 31L29 22H36"
          stroke="#eaff00"
          strokeWidth="2.3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="34.5" cy="15.5" r="2" fill="#eaff00" />
      </svg>
    ),
  },
  {
    id: "03",
    title: "Spot &\nFutures Desk",
    tag: "Fast Execution",
    href: "#roadmap",
    icon: (
      <svg viewBox="0 0 48 48" fill="none" className="w-8 h-8 sm:w-9 sm:h-9">
        <rect
          x="7"
          y="10"
          width="34"
          height="23"
          rx="3.5"
          stroke="#c026d3"
          strokeWidth="2.4"
        />
        <path
          d="M14 25L20.5 19L25.5 23L34 15M34 15H28.5M34 15V20.5"
          stroke="#eaff00"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M24 33V39M17 39H31"
          stroke="#a855f7"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    id: "04",
    title: "On-Chain\nAnalytics",
    tag: "Whale & Liquidity",
    href: "#process",
    icon: (
      <svg viewBox="0 0 48 48" fill="none" className="w-8 h-8 sm:w-9 sm:h-9">
        <circle cx="24" cy="24" r="14" stroke="#c026d3" strokeWidth="2.3" />
        <circle cx="24" cy="24" r="7.5" stroke="#a855f7" strokeWidth="1.9" opacity="0.7" />
        <path
          d="M24 24L33 15"
          stroke="#eaff00"
          strokeWidth="2.3"
          strokeLinecap="round"
        />
        <circle cx="24" cy="24" r="2.6" fill="#eaff00" />
        <circle cx="33" cy="15" r="2" fill="#eaff00" />
      </svg>
    ),
  },
  {
    id: "05",
    title: "Risk & Bot\nAutomation",
    tag: "24/7 Protection",
    href: "#process",
    icon: (
      <svg viewBox="0 0 48 48" fill="none" className="w-8 h-8 sm:w-9 sm:h-9">
        <path
          d="M24 7L37 12.5V23.5C37 31.8 31.4 38.4 24 41C16.6 38.4 11 31.8 11 23.5V12.5L24 7Z"
          stroke="#c026d3"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        <path
          d="M18.5 24L22.2 27.8L29.8 19.8"
          stroke="#eaff00"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    id: "06",
    title: "Portfolio\nInsights",
    tag: "Asset Tracking",
    href: "#about",
    icon: (
      <svg viewBox="0 0 48 48" fill="none" className="w-8 h-8 sm:w-9 sm:h-9">
        <path
          d="M24 8L38 16V32L24 40L10 32V16L24 8Z"
          stroke="#c026d3"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        <path
          d="M10 16L24 24L38 16M24 24V40"
          stroke="#a855f7"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        <path
          d="M17 12L31 20"
          stroke="#eaff00"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <circle cx="24" cy="24" r="2.2" fill="#eaff00" />
      </svg>
    ),
  },
];

export default function Hero() {
  const [activeIndex, setActiveIndex] = useState(0);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);

  const spotlight = useMotionTemplate`radial-gradient(620px circle at ${mx}px ${my}px, rgba(192, 38, 211, 0.14), rgba(234, 255, 0, 0.04) 38%, transparent 70%)`;

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mx.set(e.clientX - rect.left);
    my.set(e.clientY - rect.top);
  };

  return (
    <section
      id="home"
      onMouseMove={handleMouseMove}
      style={{ background: "#000000" }}
      className="relative isolate min-h-[700px] sm:h-screen sm:min-h-[650px] sm:max-h-[960px] flex flex-col justify-between pt-24 sm:pt-28 pb-3 sm:pb-5 overflow-hidden text-white"
    >
      {/* Full-Width 16:9 Widescreen Background Image (Desktop & Tablet — zero sidebars/blur borders) */}
      <div
        className="pointer-events-none hidden sm:block absolute inset-x-0 top-10 md:top-12 bottom-0 -z-20 bg-cover bg-[position:center_22%] bg-no-repeat"
        style={{ backgroundImage: "url('/images/baner-image-wide.jpg')" }}
      />

      {/* Mobile Portrait Background Image */}
      <div
        className="pointer-events-none sm:hidden absolute inset-x-0 top-14 bottom-0 -z-20 bg-cover bg-top bg-no-repeat"
        style={{ backgroundImage: "url('/images/baner-image.png')" }}
      />

      {/* Subtle Top & Bottom Depth Vignettes */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-16 -z-10 bg-gradient-to-b from-black/85 via-black/35 to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 sm:h-44 -z-10 bg-gradient-to-t from-black via-black/70 to-transparent" />

      {/* Interactive Neon Mouse Spotlight */}
      <motion.div
        style={{ background: spotlight }}
        className="pointer-events-none absolute inset-0 z-0"
      />

      {/* Top-Right Corner Editorial Tagline + Single CTA Button — below fixed Navbar */}
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.7, delay: 0.2 }}
        className="absolute top-[88px] sm:top-[100px] right-4 sm:right-6 lg:right-8 z-20 flex flex-col items-end text-right"
      >
        <p className="font-heading text-[11px] sm:text-xs font-bold tracking-[0.32em] uppercase leading-[1.45] text-white [text-shadow:0_2px_14px_rgba(0,0,0,0.95),0_0_24px_rgba(0,0,0,0.85)]">
          SMART
          <br />
          CRYPTO
          <br />
          <span className="text-[#eaff00] [text-shadow:0_2px_14px_rgba(0,0,0,0.95),0_0_16px_rgba(234,255,0,0.55)]">
            TRADING
          </span>
        </p>

        <div className="mt-1.5 flex items-center justify-end gap-1.5">
          <span className="block w-1.5 h-1.5 rotate-45 bg-[#eaff00]" />
          <span className="block w-9 h-[2px] bg-gradient-to-l from-[#eaff00] via-purple-400 to-transparent" />
        </div>

        <Link
          to="/registration"
          className="mt-2 group inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-[10px] font-semibold uppercase tracking-[0.14em] bg-gradient-to-r from-purple-600 via-fuchsia-600 to-purple-600 text-white shadow-[0_0_20px_rgba(192,38,211,0.55)] hover:shadow-[0_0_26px_rgba(234,255,0,0.5)] hover:scale-[1.03] transition-all duration-300 whitespace-nowrap"
        >
          Start Trading
          <HiOutlineArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
        </Link>
      </motion.div>

      {/* Main Content With "Kryvex" Brand Title (flush left with bottom grid, zero extra left gap) */}
      <div className="relative z-20 w-full px-4 sm:px-6 lg:px-8 my-auto pt-20 pb-5 sm:pt-0 sm:pb-4">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.25 }}
          className="max-w-[460px] lg:max-w-[520px] text-center sm:text-left mx-auto sm:mx-0"
        >
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.15 }}
            className="mb-4 sm:mb-5 flex justify-center sm:justify-start"
          >
            <img
              src="/images/kryvex-wordmark.png"
              alt="Kryvex"
              className="w-[260px] sm:w-[350px] md:w-[400px] lg:w-[450px] xl:w-[490px] h-auto object-contain object-center sm:object-left mix-blend-screen select-none"
            />
          </motion.div>

          <h1 className="font-heading text-lg sm:text-xl lg:text-[26px] font-bold leading-[1.18] tracking-tight text-white drop-shadow-[0_2px_16px_rgba(0,0,0,0.95)]">
            Intelligent Crypto Trading &amp;{" "}
            <span className="bg-gradient-to-r from-purple-400 via-fuchsia-400 to-[#eaff00] bg-clip-text text-transparent">
              Market Insights
            </span>
          </h1>

          <p className="mt-2 text-[11px] sm:text-xs lg:text-[13px] leading-relaxed text-zinc-300/90 max-w-[430px] mx-auto sm:mx-0">
            Real-time market data, AI-powered trading signals, spot &amp; futures intelligence, and automated risk tools built for informed crypto traders.
          </p>
        </motion.div>
      </div>

      {/* Bottom Unique 6-Column Neon Service Grid */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.75, delay: 0.3 }}
        className="relative z-20 w-full px-4 sm:px-6 lg:px-8"
      >
        <div className="relative rounded-2xl bg-[#07030e]/75 backdrop-blur-xl border border-purple-500/25 shadow-[0_-18px_55px_rgba(168,85,247,0.22)] overflow-hidden">
          {/* Glowing Top Hairline Accent */}
          <div className="pointer-events-none absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-purple-400/75 to-transparent" />
          <div className="pointer-events-none absolute left-1/2 -translate-x-1/2 top-0 w-44 h-[2px] bg-gradient-to-r from-transparent via-[#eaff00]/80 to-transparent blur-[1px]" />

          {/* 6-Item Responsive Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6">
            {services.map((service, index) => {
              const isActive = activeIndex === index;
              return (
                <motion.a
                  key={service.id}
                  href={service.href}
                  onMouseEnter={() => setActiveIndex(index)}
                  onFocus={() => setActiveIndex(index)}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: 0.35 + index * 0.05 }}
                  className="group relative flex flex-col items-center justify-center text-center px-3 py-3.5 sm:py-4 cursor-pointer transition-colors duration-300 border-b border-r border-white/[0.06] lg:border-b-0 lg:border-r-0"
                >
                  {/* Desktop Crisp Glowing Vertical Divider */}
                  {index !== 0 && (
                    <span className="hidden lg:block pointer-events-none absolute left-0 top-1/2 -translate-y-1/2 h-14 w-[1px] bg-gradient-to-b from-transparent via-white/35 to-transparent group-hover:via-purple-400/90 transition-colors duration-300" />
                  )}

                  {/* Active / Hover Top Laser Bar */}
                  {isActive && (
                    <motion.span
                      layoutId="heroServiceBeam"
                      transition={{ type: "spring", stiffness: 360, damping: 30 }}
                      className="pointer-events-none absolute inset-x-4 top-0 h-[2px] rounded-full bg-gradient-to-r from-purple-500 via-fuchsia-400 to-[#eaff00] shadow-[0_0_14px_rgba(234,255,0,0.65)]"
                    />
                  )}

                  {/* Active / Hover Ambient Cell Glow */}
                  <div
                    className={`pointer-events-none absolute inset-0 transition-opacity duration-300 ${
                      isActive ? "opacity-100" : "opacity-0 group-hover:opacity-100"
                    }`}
                    style={{
                      background:
                        "radial-gradient(circle at 50% 35%, rgba(192,38,211,0.2) 0%, rgba(234,255,0,0.05) 45%, transparent 75%)",
                    }}
                  />

                  {/* Corner Cyber Ticks */}
                  <span
                    className={`pointer-events-none absolute top-2 left-2 w-2 h-2 border-t border-l transition-all duration-300 ${
                      isActive
                        ? "border-[#eaff00]/85 opacity-100"
                        : "border-purple-400/40 opacity-0 group-hover:opacity-100"
                    }`}
                  />
                  <span
                    className={`pointer-events-none absolute bottom-2 right-2 w-2 h-2 border-b border-r transition-all duration-300 ${
                      isActive
                        ? "border-purple-400/85 opacity-100"
                        : "border-purple-400/40 opacity-0 group-hover:opacity-100"
                    }`}
                  />

                  {/* Index Number Badge */}
                  <span
                    className={`absolute top-2 right-2.5 text-[9px] font-mono tracking-widest transition-colors duration-300 ${
                      isActive
                        ? "text-[#eaff00]"
                        : "text-zinc-500 group-hover:text-purple-300"
                    }`}
                  >
                    {service.id}
                  </span>

                  {/* Neon Duotone Icon */}
                  <div
                    className={`relative z-10 mb-2 transition-all duration-300 ${
                      isActive
                        ? "-translate-y-1 scale-110 drop-shadow-[0_0_14px_rgba(192,38,211,0.9)]"
                        : "group-hover:-translate-y-1 group-hover:scale-110 drop-shadow-[0_0_8px_rgba(168,85,247,0.5)]"
                    }`}
                  >
                    {service.icon}
                  </div>

                  {/* Uppercase Tracked Service Label */}
                  <h3 className="relative z-10 font-heading text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.14em] leading-snug text-zinc-100 whitespace-pre-line group-hover:text-white transition-colors">
                    {service.title}
                  </h3>

                  {/* Micro Tag */}
                  <span
                    className={`relative z-10 mt-1 text-[9px] tracking-[0.12em] uppercase transition-all duration-300 ${
                      isActive
                        ? "text-[#eaff00]/90 opacity-100"
                        : "text-purple-300/65 opacity-75 group-hover:opacity-100"
                    }`}
                  >
                    {service.tag}
                  </span>
                </motion.a>
              );
            })}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
