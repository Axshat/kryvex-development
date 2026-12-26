import { useState, useEffect } from "react";
import {
  Package,
  Users,
  ArrowUpRight,
  ShieldCheck,
  Wallet,
  Sparkles,
} from "lucide-react";
import { motion } from "framer-motion";
import Loader from "../../../components/common/Loader";
import UserPlanConfirmation from "../../../components/modals/UserPlanConfirmation";
import SuccessAlert from "../../../components/common/SuccessAlert";
import ErrorAlert from "../../../components/common/ErrorAlert";
import { getAllPlans } from "../../../redux/planSlice";
import { getMyProfile } from "../../../redux/userSlice";
import { clearErrors, clearMessage } from "../../../redux/depositeSlice";
import { useDispatch, useSelector } from "react-redux";
import { selectUser } from "../../../redux/authSlice";

function YieldDial({ value = 0, size = 104 }) {
  const stroke = 7;
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const pct = Math.min(Math.max(value, 0) / 10, 1);
  const offset = c - pct * c;

  return (
    <div className="relative shrink-0" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          stroke="rgba(255,255,255,0.1)"
          strokeWidth={stroke}
          fill="none"
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          stroke="url(#nwDialGrad)"
          strokeWidth={stroke}
          fill="none"
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={offset}
        />
        <defs>
          <linearGradient id="nwDialGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="var(--nw-accent-primary)" />
            <stop offset="55%" stopColor="var(--nw-accent-secondary)" />
            <stop offset="100%" stopColor="var(--nw-accent-tertiary)" />
          </linearGradient>
        </defs>
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span
          className="text-xl font-mono font-black leading-none"
          style={{ color: "var(--nw-text-primary)" }}
        >
          {value}%
        </span>
        <span
          className="text-[9px] font-mono font-bold uppercase tracking-widest mt-1"
          style={{ color: "var(--nw-accent-primary)" }}
        >
          Daily
        </span>
      </div>
    </div>
  );
}

export default function InvestmentPlans() {
  const dispatch = useDispatch();
  const { plans, loading } = useSelector((state) => state.plans);
  const { error, message, loading: topUpLoading } = useSelector(
    (state) => state.alltopup
  );
  const auth = useSelector(selectUser);

  const visiblePlans = plans || [];

  const [planConfirm, setPlanConfirm] = useState(false);
  const [plan, setPlan] = useState(null);

  useEffect(() => {
    dispatch(getAllPlans());
    dispatch(getMyProfile());
  }, [dispatch]);

  useEffect(() => {
    if (error) {
      const t = setInterval(() => dispatch(clearErrors()), 3000);
      return () => clearInterval(t);
    }
  }, [error, dispatch]);

  useEffect(() => {
    if (message) {
      const t = setInterval(() => dispatch(clearMessage()), 3000);
      return () => clearInterval(t);
    }
  }, [message, dispatch]);

  function handleBuyPlan(p) {
    setPlan(p);
    setPlanConfirm(true);
  }
  function isclose() {
    setPlan(null);
    setPlanConfirm(false);
  }

  if (loading) return <Loader isLoading={true} />;

  return (
    <>
      {message && <SuccessAlert message={message} />}
      {error && <ErrorAlert error={error} />}

      <div className="min-h-screen bg-transparent p-4 md:p-6 relative overflow-x-hidden font-sans pb-16">
        <div className="max-w-[1600px] mx-auto space-y-6 relative z-10">
          {/* ── Top Subscription Hero Banner ── */}
          <div className="nw-glow-border rounded-3xl p-6 sm:p-8 nw-glass flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <div
                className="inline-flex items-center gap-2 px-3 py-1 rounded-full border text-[10px] font-mono font-bold uppercase tracking-widest"
                style={{
                  backgroundColor: "rgba(var(--nw-accent-primary-rgb), 0.1)",
                  borderColor: "rgba(var(--nw-accent-primary-rgb), 0.3)",
                  color: "var(--nw-accent-primary)",
                }}
              >
                <Sparkles className="w-3 h-3" />
                SUBSCRIPTION TIERS
              </div>
              <h1
                className="text-3xl sm:text-4xl font-extrabold tracking-tight"
                style={{
                  fontFamily: "var(--font-display)",
                  color: "var(--nw-text-primary)",
                }}
              >
                Pick Your <span className="nw-text-gradient">Daily ROI Rate</span>
              </h1>
              <p
                className="text-xs sm:text-sm leading-relaxed"
                style={{ color: "var(--nw-text-secondary)" }}
              >
                Each dial below shows the fixed daily return for that tier.
                Activate a plan and it starts crediting your balance
                automatically.
              </p>
            </div>

            <div
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl border text-xs font-mono font-bold self-start md:self-auto"
              style={{
                backgroundColor: "rgba(5,7,14,0.65)",
                borderColor: "var(--nw-border-strong)",
                color: "var(--nw-accent-primary)",
              }}
            >
              <ShieldCheck className="w-4 h-4" />
              <span>256-Bit Encrypted • Instant Settlement</span>
            </div>
          </div>

          {/* ── Full-Width Horizontal Plan Showcase Stack ── */}
          {visiblePlans && visiblePlans.length > 0 ? (
            <div className="flex flex-col gap-5">
              {visiblePlans.map((p, index) => {
                const monthlyPrice = p.monthly_price || 0;
                const isFeatured = index === 0;

                return (
                  <motion.div
                    key={p.id || index}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.08 }}
                    className={`rounded-3xl p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-6 ${
                      isFeatured ? "nw-glow-border nw-glass" : "nw-glass-card"
                    }`}
                  >
                    {/* Left: Icon + Full Name & Description */}
                    <div className="flex items-start sm:items-center gap-4 lg:w-5/12 min-w-0">
                      <div
                        className="w-13 h-13 rounded-2xl flex items-center justify-center border shrink-0"
                        style={{
                          backgroundColor:
                            "rgba(var(--nw-accent-primary-rgb), 0.12)",
                          borderColor:
                            "rgba(var(--nw-accent-primary-rgb), 0.35)",
                          color: "var(--nw-accent-primary)",
                        }}
                      >
                        <Wallet className="w-6 h-6" />
                      </div>
                      <div className="min-w-0">
                        <h3
                          className="text-xl font-extrabold"
                          style={{ color: "var(--nw-text-primary)" }}
                        >
                          {p.name || "Plan"}
                        </h3>
                        <p
                          className="text-xs sm:text-sm mt-1 leading-relaxed"
                          style={{ color: "var(--nw-text-secondary)" }}
                        >
                          {p.description ||
                            "Fixed daily yield, credited automatically to your balance."}
                        </p>
                      </div>
                    </div>

                    {/* Center: Dial + Capital + Sponsor */}
                    <div className="flex flex-wrap items-center justify-between sm:justify-start gap-6 p-4 rounded-2xl border border-white/10 bg-black/30 lg:w-5/12">
                      <YieldDial value={p.ROI_day || 0} size={88} />

                      <div className="flex items-center gap-6">
                        <div>
                          <span
                            className="block text-[10px] font-mono uppercase tracking-widest"
                            style={{ color: "var(--nw-text-muted)" }}
                          >
                            Capital
                          </span>
                          <span className="text-2xl sm:text-3xl font-mono font-black nw-text-gradient">
                            ${monthlyPrice}
                          </span>
                        </div>

                        <div
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-mono"
                          style={{
                            backgroundColor:
                              "rgba(var(--nw-accent-secondary-rgb), 0.12)",
                            borderColor:
                              "rgba(var(--nw-accent-secondary-rgb), 0.3)",
                            color: "var(--nw-accent-secondary)",
                          }}
                        >
                          <Users className="w-3.5 h-3.5" />
                          <span className="font-bold">
                            {p.Sponser_bonus || 0}% Sponsor
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Right: Action Button */}
                    <div className="lg:w-2/12 flex justify-end">
                      <button
                        type="button"
                        onClick={() => handleBuyPlan(p)}
                        disabled={topUpLoading}
                        className="w-full py-3.5 px-5 rounded-xl text-xs font-mono font-bold uppercase tracking-wider flex items-center justify-center gap-2 transition-transform hover:scale-[1.02] disabled:opacity-40 cursor-pointer"
                        style={{
                          background:
                            "linear-gradient(100deg, var(--nw-accent-primary), var(--nw-accent-secondary))",
                          color: "var(--nw-bg-primary)",
                          boxShadow: "var(--nw-shadow-mint)",
                        }}
                      >
                        {topUpLoading ? (
                          <span className="w-4 h-4 rounded-full border-2 border-black border-t-transparent animate-spin" />
                        ) : (
                          <>
                            <span>Choose Plan</span>
                            <ArrowUpRight size={15} />
                          </>
                        )}
                      </button>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          ) : (
            <div className="nw-glass-card rounded-3xl text-center py-16 px-4">
              <div
                className="inline-flex items-center justify-center w-14 h-14 mb-4 rounded-2xl border"
                style={{
                  backgroundColor: "rgba(var(--nw-accent-primary-rgb), 0.1)",
                  borderColor: "rgba(var(--nw-accent-primary-rgb), 0.3)",
                  color: "var(--nw-accent-primary)",
                }}
              >
                <Package className="w-6 h-6" />
              </div>
              <h3
                className="text-lg font-bold mb-1"
                style={{ color: "var(--nw-text-primary)" }}
              >
                No plans available
              </h3>
              <p
                className="text-xs max-w-sm mx-auto"
                style={{ color: "var(--nw-text-secondary)" }}
              >
                Check back shortly for new investment tiers.
              </p>
            </div>
          )}
        </div>
      </div>

      {planConfirm && (
        <UserPlanConfirmation
          isclose={isclose}
          plan={plan}
          user_id={auth?.id}
        />
      )}
    </>
  );
}
