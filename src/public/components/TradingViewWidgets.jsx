import { useEffect, useRef } from "react";

/**
 * TradingView Crypto Ticker Tape
 */
export function CryptoTickerTape({ className = "" }) {
  const containerRef = useRef(null);

  useEffect(() => {
    if (!containerRef.current) return;
    containerRef.current.innerHTML = "";

    const widgetDiv = document.createElement("div");
    widgetDiv.className = "tradingview-widget-container__widget";
    containerRef.current.appendChild(widgetDiv);

    const script = document.createElement("script");
    script.src =
      "https://s3.tradingview.com/external-embedding/embed-widget-ticker-tape.js";
    script.type = "text/javascript";
    script.async = true;
    script.innerHTML = JSON.stringify({
      symbols: [
        { proName: "BINANCE:BTCUSDT", title: "BTC / USDT" },
        { proName: "BINANCE:ETHUSDT", title: "ETH / USDT" },
        { proName: "BINANCE:SOLUSDT", title: "SOL / USDT" },
        { proName: "BINANCE:BNBUSDT", title: "BNB / USDT" },
        { proName: "BINANCE:XRPUSDT", title: "XRP / USDT" },
        { proName: "BINANCE:AVAXUSDT", title: "AVAX / USDT" },
        { proName: "BINANCE:LINKUSDT", title: "LINK / USDT" },
        { proName: "BINANCE:ARBUSDT", title: "ARB / USDT" },
      ],
      showSymbolLogo: true,
      colorTheme: "dark",
      isTransparent: true,
      displayMode: "adaptive",
      locale: "en",
    });

    containerRef.current.appendChild(script);
  }, []);

  return (
    <div
      className={`tradingview-widget-container border-y overflow-hidden ${className}`}
      style={{
        backgroundColor: "rgba(9, 13, 26, 0.88)",
        borderColor: "var(--nw-border)",
        backdropFilter: "blur(14px)",
      }}
    >
      <div ref={containerRef} />
    </div>
  );
}

/**
 * TradingView Single Ticker Card
 */
export function CryptoSingleTicker({
  symbol = "BINANCE:BTCUSDT",
  className = "",
  transparent = false,
}) {
  const containerRef = useRef(null);

  useEffect(() => {
    if (!containerRef.current) return;
    containerRef.current.innerHTML = "";

    const widgetDiv = document.createElement("div");
    widgetDiv.className = "tradingview-widget-container__widget";
    containerRef.current.appendChild(widgetDiv);

    const script = document.createElement("script");
    script.src =
      "https://s3.tradingview.com/external-embedding/embed-widget-single-quote.js";
    script.type = "text/javascript";
    script.async = true;
    script.innerHTML = JSON.stringify({
      symbol,
      width: "100%",
      colorTheme: "dark",
      isTransparent: true,
      locale: "en",
    });

    containerRef.current.appendChild(script);
  }, [symbol]);

  if (transparent) {
    return (
      <div className={`tradingview-widget-container ${className}`}>
        <div ref={containerRef} />
      </div>
    );
  }

  return (
    <div
      className={`tradingview-widget-container rounded-2xl p-3 nw-glass-card nw-beam-card ${className}`}
    >
      <div ref={containerRef} />
    </div>
  );
}

/**
 * TradingView Advanced Real-Time Crypto Chart
 */
export function CryptoAdvancedChart({
  symbol = "BINANCE:BTCUSDT",
  height = 500,
  className = "",
  showHeader = true,
}) {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    container.innerHTML = "";

    const script = document.createElement("script");
    script.src =
      "https://s3.tradingview.com/external-embedding/embed-widget-advanced-chart.js";
    script.type = "text/javascript";
    script.async = true;
    script.innerHTML = JSON.stringify({
      autosize: true,
      symbol,
      interval: "60",
      timezone: "Etc/UTC",
      theme: "dark",
      style: "1",
      locale: "en",
      backgroundColor: showHeader ? "rgba(5, 7, 14, 0.0)" : "#0b1526",
      gridColor: "rgba(255, 255, 255, 0.04)",
      ...(!showHeader && {
        overrides: {
          "paneProperties.background": "#0b1526",
          "paneProperties.backgroundType": "solid",
          "paneProperties.vertGridProperties.color": "#192b42",
          "paneProperties.horzGridProperties.color": "#192b42",
          "mainSeriesProperties.candleStyle.upColor": "#35c9c3",
          "mainSeriesProperties.candleStyle.downColor": "#f36b83",
          "mainSeriesProperties.candleStyle.borderUpColor": "#35c9c3",
          "mainSeriesProperties.candleStyle.borderDownColor": "#f36b83",
          "mainSeriesProperties.candleStyle.wickUpColor": "#35c9c3",
          "mainSeriesProperties.candleStyle.wickDownColor": "#f36b83",
        },
      }),
      hide_top_toolbar: false,
      hide_legend: false,
      allow_symbol_change: true,
      save_image: false,
      calendar: false,
      hide_volume: false,
      support_host: "https://www.tradingview.com",
    });

    container.appendChild(script);

    return () => {
      container.innerHTML = "";
    };
  }, [symbol, showHeader]);

  return (
    <div
      className={`tradingview-widget-container overflow-hidden ${showHeader ? "nw-glow-border rounded-3xl" : ""} ${className}`}
      style={{
        height: `${height}px`,
        backgroundColor: "var(--nw-bg-card)",
      }}
    >
      {showHeader && <div
        className="flex items-center justify-between px-5 py-3 border-b"
        style={{
          borderColor: "var(--nw-border)",
          backgroundColor: "rgba(5, 7, 14, 0.7)",
        }}
      >
        <span
          className="text-[11px] font-mono font-bold tracking-[0.16em] uppercase"
          style={{ color: "var(--nw-text-secondary)" }}
        >
          TRADINGVIEW CRYPTO TERMINAL • {symbol}
        </span>
        <span
          className="text-[10px] font-mono font-bold tracking-widest uppercase px-3 py-1 rounded-full border"
          style={{
            borderColor: "rgba(var(--nw-accent-primary-rgb), 0.35)",
            backgroundColor: "rgba(var(--nw-accent-primary-rgb), 0.1)",
            color: "var(--nw-accent-primary)",
          }}
        >
          LIVE STREAM
        </span>
      </div>}
      <div
        ref={containerRef}
        className="w-full"
        style={{ height: `${height - (showHeader ? 44 : 0)}px` }}
      />
    </div>
  );
}

/**
 * TradingView Live Crypto News Feed
 */
export function CryptoNewsWidget({ height = "100%", className = "" }) {
  const containerRef = useRef(null);

  useEffect(() => {
    if (!containerRef.current) return;
    containerRef.current.innerHTML = "";

    const script = document.createElement("script");
    script.src =
      "https://s3.tradingview.com/external-embedding/embed-widget-timeline.js";
    script.type = "text/javascript";
    script.async = true;
    script.innerHTML = JSON.stringify({
      feedMode: "market",
      market: "crypto",
      isTransparent: true,
      displayMode: "regular",
      width: "100%",
      height: "100%",
      colorTheme: "dark",
      locale: "en",
    });

    containerRef.current.appendChild(script);
  }, [height]);

  return (
    <div
      className={`tradingview-widget-container nw-glow-border rounded-3xl overflow-hidden h-full min-h-[580px] ${className}`}
      style={{
        height: typeof height === "number" ? `${height}px` : height,
        backgroundColor: "var(--nw-bg-card)",
      }}
    >
      <div ref={containerRef} className="w-full h-full" />
    </div>
  );
}
