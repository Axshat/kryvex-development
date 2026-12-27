import React, { useEffect, useState } from "react";
import axios from "@/services/api/axiosInstance";
import { useSelector, useDispatch } from "react-redux";
import { makeTrade, resetState } from "../../../../../redux/tradeSlice";
import { Zap, Clock, ArrowUpRight, Activity, ShieldCheck } from "lucide-react";

const TradeNow = () => {
  const dispatch = useDispatch();
  const [latestDate, setLatestDate] = useState(null);
  const [isFetched, setIsFetched] = useState(false);
  const [countdown, setCountdown] = useState("");
  const [showSuccessMessage, setShowSuccessMessage] = useState(false);

  const { loading, message, error } = useSelector((state) => state.trade);

  const pairs = [
    { name: "EUR/USD", market: "FX Major", tag: "LIQUID" },
    { name: "BTC/USD", market: "Crypto Spot", tag: "HIGH VOL" },
    { name: "USD/XUD", market: "Bullion Index", tag: "STABLE" },
    { name: "JPY/USD", market: "FX Cross", tag: "ACTIVE" },
    { name: "NZD/USD", market: "FX Pacific", tag: "OPEN" },
  ];

  useEffect(() => {
    const fetchLatestRoiDate = async () => {
      try {
        const res = await axios.get(`/referral/admin/latest-roi`);
        if (res.data?.latestRoiDate) {
          setLatestDate(new Date(res.data.latestRoiDate));
        }
      } catch (err) {
        if (err.response?.status === 404) {
          setLatestDate(null);
        } else {
          console.error("Error fetching ROI date:", err);
        }
      } finally {
        setIsFetched(true);
      }
    };
    fetchLatestRoiDate();
  }, []);

  useEffect(() => {
    if (!latestDate) return;

    const timer = setInterval(() => {
      const now = new Date();
      const nextRoiTime = new Date(latestDate.getTime() + 24 * 60 * 60 * 1000);
      const diff = nextRoiTime - now;

      if (diff <= 0) {
        setCountdown("");
        clearInterval(timer);
      } else {
        const h = Math.floor(diff / 3600000);
        const m = Math.floor((diff % 3600000) / 60000);
        const s = Math.floor((diff % 60000) / 1000);
        setCountdown(
          `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}:${String(
            s
          ).padStart(2, "0")}`
        );
      }
    }, 1000);

    return () => clearInterval(timer);
  }, [latestDate]);

  useEffect(() => {
    if (message) {
      setShowSuccessMessage(true);
      const timer = setTimeout(() => {
        setShowSuccessMessage(false);
        dispatch(resetState());
        window.location.reload();
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, [message, dispatch]);

  function handleTrade(pair) {
    dispatch(makeTrade({ pair }));
  }

  function isDateToday(date) {
    if (!date) return false;
    const today = new Date();
    return (
      date.getUTCFullYear() === today.getUTCFullYear() &&
      date.getUTCMonth() === today.getUTCMonth() &&
      date.getUTCDate() === today.getUTCDate()
    );
  }

  const alreadyTradedToday = isDateToday(latestDate);

  return (
    <div className="w-full h-full flex flex-col justify-between gap-4">
      {/* Header */}
      <div className="flex items-center justify-between gap-3 pb-3 border-b border-white/10">
        <div className="flex items-center gap-2.5">
          <div
            className="w-9 h-9 rounded-xl flex items-center justify-center border"
            style={{
              backgroundColor: "rgba(var(--nw-accent-primary-rgb), 0.12)",
              borderColor: "rgba(var(--nw-accent-primary-rgb), 0.3)",
              color: "var(--nw-accent-primary)",
            }}
          >
            <Zap className="w-4 h-4" />
          </div>
          <div>
            <h3
              className="text-sm sm:text-base font-extrabold tracking-tight"
              style={{
                fontFamily: "var(--font-display)",
                color: "var(--nw-text-primary)",
              }}
            >
              Daily Trade Terminal
            </h3>
            <p
              className="text-[11px] font-mono"
              style={{ color: "var(--nw-text-muted)" }}
            >
              Select pair to execute daily ROI
            </p>
          </div>
        </div>

        <span
          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-mono font-bold border"
          style={{
            backgroundColor: "rgba(var(--nw-accent-primary-rgb), 0.1)",
            borderColor: "rgba(var(--nw-accent-primary-rgb), 0.28)",
            color: "var(--nw-accent-primary)",
          }}
        >
          <span
            className="w-1.5 h-1.5 rounded-full animate-pulse"
            style={{ backgroundColor: "var(--nw-accent-primary)" }}
          />
          {alreadyTradedToday ? "COOLDOWN" : "READY"}
        </span>
      </div>

      {/* Status Alerts */}
      {error && (
        <div className="p-3 text-xs font-semibold rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-center">
          {error}
        </div>
      )}
      {showSuccessMessage && (
        <div
          className="p-3 text-xs font-semibold rounded-xl border text-center"
          style={{
            backgroundColor: "rgba(var(--nw-accent-primary-rgb), 0.12)",
            borderColor: "rgba(var(--nw-accent-primary-rgb), 0.35)",
            color: "var(--nw-accent-primary)",
          }}
        >
          {message}
        </div>
      )}

      {/* Body */}
      {!isFetched ? (
        <div className="flex-1 flex justify-center items-center py-8">
          <div className="flex space-x-2 animate-pulse">
            <div
              className="w-2.5 h-2.5 rounded-full"
              style={{ backgroundColor: "var(--nw-accent-primary)" }}
            />
            <div
              className="w-2.5 h-2.5 rounded-full"
              style={{ backgroundColor: "var(--nw-accent-secondary)" }}
            />
            <div
              className="w-2.5 h-2.5 rounded-full"
              style={{ backgroundColor: "var(--nw-accent-tertiary)" }}
            />
          </div>
        </div>
      ) : alreadyTradedToday ? (
        <div
          className="flex-1 flex flex-col items-center justify-center text-center p-6 rounded-2xl border space-y-3"
          style={{
            backgroundColor: "rgba(5, 7, 14, 0.55)",
            borderColor: "var(--nw-border)",
          }}
        >
          <div
            className="w-12 h-12 rounded-2xl flex items-center justify-center nw-glow-border"
            style={{ backgroundColor: "var(--nw-bg-elevated)" }}
          >
            <Clock
              className="w-6 h-6"
              style={{ color: "var(--nw-accent-primary)" }}
            />
          </div>
          <div>
            <p
              className="text-[11px] font-mono uppercase tracking-widest"
              style={{ color: "var(--nw-text-muted)" }}
            >
              Next Trade Window In
            </p>
            <p className="text-2xl sm:text-3xl font-black font-mono nw-text-gradient mt-1">
              {countdown || "Complete for Today"}
            </p>
          </div>
        </div>
      ) : (
        <div className="flex-1 space-y-2">
          {pairs.map(({ name, market, tag }) => (
            <button
              key={name}
              onClick={() => handleTrade(name)}
              disabled={loading}
              className="group relative w-full rounded-xl px-3.5 py-2.5 border flex items-center justify-between transition-all duration-200 hover:translate-x-1 active:scale-[0.99] disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
              style={{
                backgroundColor: "rgba(5, 7, 14, 0.58)",
                borderColor: "var(--nw-border-strong)",
              }}
            >
              <div className="flex items-center gap-3">
                <div
                  className="w-8 h-8 rounded-lg flex items-center justify-center border shrink-0"
                  style={{
                    backgroundColor: "rgba(var(--nw-accent-primary-rgb), 0.1)",
                    borderColor: "rgba(var(--nw-accent-primary-rgb), 0.25)",
                    color: "var(--nw-accent-primary)",
                  }}
                >
                  <Activity className="w-4 h-4" />
                </div>
                <div className="text-left">
                  <p
                    className="text-xs sm:text-sm font-extrabold font-mono tracking-wide"
                    style={{ color: "var(--nw-text-primary)" }}
                  >
                    {name}
                  </p>
                  <p
                    className="text-[10px] font-mono"
                    style={{ color: "var(--nw-text-muted)" }}
                  >
                    {market}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <span
                  className="hidden sm:inline-block text-[10px] font-mono px-2 py-0.5 rounded-full border"
                  style={{
                    borderColor: "var(--nw-border)",
                    color: "var(--nw-accent-tertiary)",
                  }}
                >
                  {tag}
                </span>
                <span
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-mono font-bold transition-colors"
                  style={{
                    background:
                      "linear-gradient(90deg, var(--nw-accent-primary), var(--nw-accent-secondary))",
                    color: "var(--nw-bg-primary)",
                  }}
                >
                  Trade
                  <ArrowUpRight className="w-3 h-3" />
                </span>
              </div>

              {loading && (
                <div className="absolute inset-0 bg-black/70 rounded-xl flex items-center justify-center">
                  <svg
                    className="animate-spin h-4 w-4"
                    style={{ color: "var(--nw-accent-primary)" }}
                    fill="none"
                    viewBox="0 0 24 24"
                  >
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                    />
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                    />
                  </svg>
                </div>
              )}
            </button>
          ))}
        </div>
      )}

      {/* Footer Strip */}
      <div className="pt-2.5 border-t border-white/10 flex items-center justify-between text-[11px] font-mono">
        <span
          className="flex items-center gap-1.5"
          style={{ color: "var(--nw-text-muted)" }}
        >
          <ShieldCheck
            className="w-3.5 h-3.5"
            style={{ color: "var(--nw-accent-primary)" }}
          />
          MEV-Protected Execution
        </span>
        <span style={{ color: "var(--nw-accent-primary)" }}>Instant ROI</span>
      </div>
    </div>
  );
};

export default TradeNow;
