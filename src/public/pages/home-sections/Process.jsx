import { useState, useEffect, useRef } from "react";
// eslint-disable-next-line no-unused-vars
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import { HiOutlineArrowRight } from "react-icons/hi";

const tvSymbols = [
  { label: "BTC/USDT", symbol: "BINANCE:BTCUSDT" },
  { label: "ETH/USDT", symbol: "BINANCE:ETHUSDT" },
  { label: "SOL/USDT", symbol: "BINANCE:SOLUSDT" },
  { label: "XAU/USD", symbol: "OANDA:XAUUSD" },
];

const processPhases = [
  {
    num: "01",
    title: "Capital Blueprint",
    desc: "Spot, futures & risk allocation",
  },
  {
    num: "02",
    title: "AI Signal Scan",
    desc: "24/7 whale & breakout detection",
  },
  {
    num: "03",
    title: "Bot Guardrails",
    desc: "Trailing stop-loss & auto-hedge",
  },
  {
    num: "04",
    title: "12ms Execution",
    desc: "Zero-slippage smart order routing",
  },
];

function SegmentedGauge() {
  const cx = 120;
  const cy = 114;
  const r = 80;
  const segments = [
    { start: -112, end: -72, lit: true },
    { start: -66, end: -26, lit: true },
    { start: -20, end: 20, lit: true },
    { start: 26, end: 66, lit: true },
    { start: 72, end: 112, lit: false },
  ];

  const polarToCartesian = (angleDeg, radius) => {
    const rad = ((angleDeg - 90) * Math.PI) / 180;
    return {
      x: cx + radius * Math.cos(rad),
      y: cy + radius * Math.sin(rad),
    };
  };

  const describeArc = (startAngle, endAngle, radius) => {
    const start = polarToCartesian(endAngle, radius);
    const end = polarToCartesian(startAngle, radius);
    const largeArcFlag = endAngle - startAngle <= 180 ? "0" : "1";
    return `M ${start.x} ${start.y} A ${radius} ${radius} 0 ${largeArcFlag} 0 ${end.x} ${end.y}`;
  };

  const dotPos = polarToCartesian(44, r);

  return (
    <div className="relative flex flex-col items-center justify-center">
      {/* Soft localized ambient glow behind arc */}
      <div className="pointer-events-none absolute top-2 w-48 h-32 rounded-full bg-purple-600/20 blur-3xl" />

      <svg
        viewBox="0 0 240 144"
        className="w-60 sm:w-72 h-auto overflow-visible"
        aria-hidden="true"
      >
        <defs>
          <linearGradient
            id="mwArcGrad"
            gradientUnits="userSpaceOnUse"
            x1="40"
            y1="140"
            x2="200"
            y2="40"
          >
            <stop offset="0%" stopColor="#6b21a8" />
            <stop offset="55%" stopColor="#c026d3" />
            <stop offset="100%" stopColor="#eaff00" />
          </linearGradient>
          <filter
            id="mwArcGlow"
            x="-80%"
            y="-80%"
            width="260%"
            height="260%"
          >
            <feGaussianBlur stdDeviation="4" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {segments.map((seg, idx) => (
          <motion.path
            key={idx}
            d={describeArc(seg.start, seg.end, r)}
            fill="none"
            stroke={seg.lit ? "url(#mwArcGrad)" : "rgba(255,255,255,0.08)"}
            strokeWidth="12"
            strokeLinecap="round"
            initial={{ pathLength: 0.2 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true, amount: 0.05 }}
            transition={{ duration: 0.55, delay: idx * 0.08, ease: "easeOut" }}
          />
        ))}

        {/* Glowing indicator dot on active segment */}
        <g transform={`translate(${dotPos.x}, ${dotPos.y})`}>
          <circle
            cx="0"
            cy="0"
            r="9"
            fill="rgba(52, 211, 153, 0.35)"
            filter="url(#mwArcGlow)"
          />
          <circle
            cx="0"
            cy="0"
            r="5"
            fill="#34d399"
            stroke="#ffffff"
            strokeWidth="2"
          />
        </g>
      </svg>

      {/* Center Readout */}
      <div className="-mt-16 text-center relative z-10">
        <p className="font-heading text-3xl sm:text-4xl font-bold tracking-tight text-white">
          30.2K
        </p>
        <p className="mt-1.5 text-[10px] sm:text-[11px] text-zinc-400">
          You captured +1,240 AI signals this week
        </p>
        <p className="mt-0.5 text-[9.5px] text-zinc-500">94.6% precision</p>
      </div>
    </div>
  );
}

function GlossySpiralOrb({ className = "", idPrefix = "orb1" }) {
  return (
    <motion.div
      aria-hidden="true"
      animate={{ y: [0, -8, 0], rotate: [0, 5, 0] }}
      transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      className={`pointer-events-none select-none ${className}`}
    >
      <svg
        viewBox="0 0 200 200"
        className="w-full h-full drop-shadow-[0_20px_45px_rgba(168,85,247,0.4)]"
      >
        <defs>
          <radialGradient id={`${idPrefix}Core`} cx="35%" cy="28%" r="72%">
            <stop offset="0%" stopColor="#f5ff66" />
            <stop offset="25%" stopColor="#d946ef" />
            <stop offset="62%" stopColor="#7e22ce" />
            <stop offset="100%" stopColor="#090212" />
          </radialGradient>
          <linearGradient
            id={`${idPrefix}Ring`}
            x1="0%"
            y1="0%"
            x2="100%"
            y2="100%"
          >
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.85" />
            <stop offset="35%" stopColor="#c084fc" stopOpacity="0.92" />
            <stop offset="75%" stopColor="#9333ea" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#1e0538" stopOpacity="1" />
          </linearGradient>
        </defs>

        <circle cx="100" cy="100" r="76" fill={`url(#${idPrefix}Core)`} />
        <ellipse
          cx="100"
          cy="100"
          rx="70"
          ry="46"
          transform="rotate(-22 100 100)"
          fill="none"
          stroke={`url(#${idPrefix}Ring)`}
          strokeWidth="13"
        />
        <ellipse
          cx="100"
          cy="100"
          rx="52"
          ry="32"
          transform="rotate(26 100 100)"
          fill="none"
          stroke={`url(#${idPrefix}Ring)`}
          strokeWidth="11"
        />
        <ellipse
          cx="100"
          cy="100"
          rx="32"
          ry="18"
          transform="rotate(-14 100 100)"
          fill="none"
          stroke={`url(#${idPrefix}Ring)`}
          strokeWidth="8"
        />
        <circle cx="100" cy="100" r="14" fill="#07020e" />
        <ellipse
          cx="72"
          cy="56"
          rx="18"
          ry="7"
          transform="rotate(-32 72 56)"
          fill="#ffffff"
          opacity="0.35"
        />
      </svg>
    </motion.div>
  );
}

function TradingViewLiveChart({ symbol, chartType }) {
  const containerRef = useRef(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    el.innerHTML = "";

    const widgetDiv = document.createElement("div");
    widgetDiv.className = "tradingview-widget-container__widget";
    widgetDiv.style.height = "100%";
    widgetDiv.style.width = "100%";
    el.appendChild(widgetDiv);

    const script = document.createElement("script");
    script.src =
      "https://s3.tradingview.com/external-embedding/embed-widget-symbol-overview.js";
    script.type = "text/javascript";
    script.async = true;
    script.innerHTML = JSON.stringify({
      symbols: [[symbol.label, `${symbol.symbol}|1D`]],
      chartOnly: false,
      width: "100%",
      height: "100%",
      locale: "en",
      colorTheme: "dark",
      autosize: true,
      showVolume: false,
      showMA: false,
      hideDateRanges: false,
      hideMarketStatus: false,
      hideSymbolLogo: false,
      scalePosition: "right",
      scaleMode: "Normal",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, sans-serif",
      fontSize: "11",
      noTimeScale: false,
      valuesTracking: "1",
      changeMode: "price-and-percent",
      chartType,
      lineWidth: 2,
      lineType: 0,
      lineColor: "#eaff00",
      topColor: "rgba(168, 85, 247, 0.42)",
      bottomColor: "rgba(168, 85, 247, 0.0)",
      upColor: "#eaff00",
      downColor: "#d946ef",
      borderUpColor: "#eaff00",
      borderDownColor: "#d946ef",
      wickUpColor: "#eaff00",
      wickDownColor: "#c084fc",
      backgroundColor: "#07060a",
      widgetFontColor: "#ffffff",
      fontColor: "#94a3b8",
      gridLineColor: "rgba(168, 85, 247, 0.10)",
      isTransparent: true,
      dateRanges: ["1d|1", "1m|30", "3m|60", "12m|1D", "all|1M"],
    });

    el.appendChild(script);

    return () => {
      el.innerHTML = "";
    };
  }, [symbol, chartType]);

  return (
    <div className="relative rounded-xl overflow-hidden border border-purple-500/25 bg-[#07060a] p-2 sm:p-3">
      <div className="pointer-events-none absolute -inset-4 bg-gradient-to-tr from-purple-600/15 via-fuchsia-500/10 to-[#eaff00]/10 blur-2xl" />
      <div
        ref={containerRef}
        className="tradingview-widget-container relative z-10 w-full h-[310px] sm:h-[350px]"
      />
    </div>
  );
}

export default function Process() {
  const [showPhases, setShowPhases] = useState(false);
  const [activeItem, setActiveItem] = useState(tvSymbols[0]);
  const [chartType, setChartType] = useState("area");

  return (
    <section
      id="process"
      style={{ backgroundColor: "#000000" }}
      className="relative isolate py-20 sm:py-28 overflow-hidden text-white"
    >
      {/* Keep #products anchor working smoothly */}
      <span id="products" className="sr-only" aria-hidden="true" />

      {/* Subtle Corner Ambient Glows */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute top-6 -left-24 w-[320px] h-[320px] rounded-full bg-purple-700/20 blur-[130px]" />
        <div className="absolute -bottom-16 -right-20 w-[360px] h-[360px] rounded-full bg-fuchsia-700/20 blur-[140px]" />
      </div>

      {/* Top-Left 3D Glossy Spiral Sphere (matching reference) */}
      <GlossySpiralOrb
        idPrefix="orbTopLeft"
        className="hidden md:block absolute -left-12 lg:-left-8 top-12 w-36 h-36 lg:w-44 lg:h-44 z-10"
      />

      {/* Bottom-Right 3D Glossy Spiral Sphere (matching reference) */}
      <GlossySpiralOrb
        idPrefix="orbBottomRight"
        className="hidden md:block absolute -right-14 lg:-right-12 -bottom-10 w-44 h-44 lg:w-56 lg:h-56 z-0 opacity-90"
      />

      <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 relative z-10">
        {/* ================= CENTERED REFERENCE HEADER ================= */}
        <motion.div
          initial={{ y: 12 }}
          whileInView={{ y: 0 }}
          viewport={{ once: true, amount: 0.05 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          className="text-center max-w-2xl mx-auto mb-12 sm:mb-16"
        >
          <div className="inline-flex items-center justify-center gap-2.5 flex-wrap">
            <h2 className="font-heading text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-[-0.02em] text-white">
              We Will Handle Your Trading
            </h2>
            {/* Mini Dual-Block Accent Icon (matching reference title icon) */}
            <span
              aria-hidden="true"
              className="inline-flex items-end gap-[3px] p-1.5 rounded-md bg-white/[0.06] border border-white/[0.08]"
            >
              <span className="w-2.5 h-3.5 rounded-[2px] bg-purple-500 shadow-[0_0_8px_rgba(168,85,247,0.8)]" />
              <span className="w-2 h-2.5 rounded-[2px] bg-[#eaff00] shadow-[0_0_8px_rgba(234,255,0,0.8)]" />
            </span>
          </div>

          <p className="mt-3 text-xs sm:text-[13px] leading-relaxed text-zinc-400 max-w-md mx-auto">
            Our experienced AI engine will manage your trading process from
            start to finish — here are the shifts you will notice in your
            portfolio.
          </p>
        </motion.div>

        {/* ================= TWO FULL-WIDTH ZIG-ZAG SHOWCASE CARDS ================= */}
        <div className="space-y-8 sm:space-y-10 lg:space-y-12">
          {/* CARD 1: ARC GAUGE LEFT + CENTERED COPY RIGHT */}
          <motion.div
            initial={{ y: 16 }}
            whileInView={{ y: 0 }}
            viewport={{ once: true, amount: 0.05 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
            className="relative w-full rounded-2xl bg-[#07060a] border border-white/[0.07] px-6 py-10 sm:px-12 sm:py-14 lg:px-16 lg:py-16 shadow-[0_24px_70px_rgba(0,0,0,0.9)] overflow-hidden"
          >
            <div className="grid md:grid-cols-12 gap-10 lg:gap-16 items-center">
              {/* Left: Segmented Arc Gauge + Single "Read More" Pill */}
              <div className="md:col-span-6 flex flex-col items-center justify-center">
                <SegmentedGauge />

                <button
                  type="button"
                  onClick={() => setShowPhases((prev) => !prev)}
                  className="mt-5 px-5 py-2 rounded-md bg-white/[0.07] hover:bg-white/[0.14] border border-white/[0.1] text-xs font-medium text-zinc-200 hover:text-[#eaff00] transition-colors cursor-pointer"
                >
                  {showPhases ? "Show Less" : "Read More"}
                </button>
              </div>

              {/* Right: Clean Centered Title + Paragraph */}
              <div className="md:col-span-6 text-center px-2 sm:px-6">
                <h3 className="font-heading text-xl sm:text-2xl lg:text-[26px] font-semibold text-white mb-3.5">
                  Increased AI Signal Precision
                </h3>
                <p className="text-xs sm:text-sm leading-[1.8] text-zinc-400 max-w-md mx-auto">
                  Elevate your trading edge and watch your entry accuracy climb
                  with our neural market scanner. Spot whale inflows early and
                  build a disciplined crypto portfolio around high-conviction
                  setups.
                </p>
              </div>
            </div>

            {/* Expandable 4-Step Breakdown on "Read More" */}
            <AnimatePresence>
              {showPhases && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.28 }}
                  className="overflow-hidden"
                >
                  <div className="mt-7 pt-6 border-t border-white/[0.08] grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
                    {processPhases.map((p) => (
                      <div
                        key={p.num}
                        className="rounded-xl bg-white/[0.03] border border-purple-500/20 px-4 py-3"
                      >
                        <span className="font-mono text-[10px] font-bold text-[#eaff00]">
                          STEP {p.num}
                        </span>
                        <p className="text-sm font-semibold text-white mt-0.5">
                          {p.title}
                        </p>
                        <p className="text-[11px] text-zinc-400 mt-0.5">
                          {p.desc}
                        </p>
                      </div>
                    ))}
                  </div>
                  <div className="mt-4 flex justify-center">
                    <Link
                      to="/registration"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#eaff00] hover:underline"
                    >
                      Launch Your Trading Account
                      <HiOutlineArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>

          {/* CARD 2: CENTERED COPY LEFT + DUAL-TONE BAR CHART RIGHT */}
          <motion.div
            initial={{ y: 16 }}
            whileInView={{ y: 0 }}
            viewport={{ once: true, amount: 0.05 }}
            transition={{ duration: 0.45, delay: 0.06, ease: "easeOut" }}
            className="relative w-full rounded-2xl bg-[#07060a] border border-white/[0.07] px-6 py-10 sm:px-12 sm:py-14 lg:px-16 lg:py-16 shadow-[0_24px_70px_rgba(0,0,0,0.9)] overflow-hidden"
          >
            <div className="grid md:grid-cols-12 gap-10 lg:gap-16 items-center">
              {/* Left: Clean Centered Title + Paragraph */}
              <div className="md:col-span-5 text-center px-2 sm:px-4 order-2 md:order-1">
                <h3 className="font-heading text-xl sm:text-2xl lg:text-[26px] font-semibold text-white mb-3.5">
                  Signals Convert to Profits
                </h3>
                <p className="text-xs sm:text-sm leading-[1.8] text-zinc-400 max-w-md mx-auto">
                  Turn market volatility into consistent execution with
                  automated trailing stop-losses, algorithmic risk guardrails,
                  and sub-12ms liquidity routing built to protect and compound
                  your capital.
                </p>
              </div>

              {/* Right: Real Live TradingView Chart */}
              <div className="md:col-span-7 order-1 md:order-2 relative">
                {/* Pair Switcher Header */}
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <div className="inline-flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-[#eaff00] animate-pulse" />
                    <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-400">
                      Live TradingView Feed
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center gap-1.5">
                    {tvSymbols.map((item) => {
                      const isActive = activeItem.symbol === item.symbol;
                      return (
                        <button
                          key={item.symbol}
                          type="button"
                          onClick={() => setActiveItem(item)}
                          className={`px-2.5 py-1 rounded-md font-mono text-[10px] font-semibold transition-colors cursor-pointer ${
                            isActive
                              ? "bg-[#eaff00] text-[#07030e]"
                              : "bg-white/[0.05] text-zinc-400 hover:text-white border border-white/[0.08]"
                          }`}
                        >
                          {item.label}
                        </button>
                      );
                    })}

                    <span className="mx-1 h-4 w-[1px] bg-white/10" />

                    <button
                      type="button"
                      onClick={() =>
                        setChartType((prev) =>
                          prev === "area" ? "candlesticks" : "area"
                        )
                      }
                      className="px-2.5 py-1 rounded-md font-mono text-[10px] font-semibold bg-purple-500/20 hover:bg-purple-500/35 text-purple-200 border border-purple-400/35 transition-colors cursor-pointer"
                    >
                      {chartType === "area" ? "Candles" : "Area"}
                    </button>
                  </div>
                </div>

                <TradingViewLiveChart symbol={activeItem} chartType={chartType} />

                {/* Subtle Bottom Margin / Earnings Row */}
                <div className="mt-4 pt-2.5 border-t border-white/[0.06] flex items-center justify-between text-[10px] sm:text-[11px]">
                  <span className="text-zinc-500">
                    Real-time chart · avg execution
                  </span>
                  <span className="font-mono text-zinc-400">
                    <span className="text-zinc-200">12 ms</span>
                    <span className="mx-1.5 text-zinc-600">|</span>
                    <span className="text-[#eaff00]">99.98%</span>
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
