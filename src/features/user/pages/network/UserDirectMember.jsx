import { useState, useEffect, useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";
import { motion } from "framer-motion";
import { Users, UserCheck, DollarSign, Search, Sparkles } from "lucide-react";
import { getReferralTree } from "../../../../redux/referralSlice";
import { selectUser } from "../../../../redux/authSlice";
import Loader from "../../../../components/common/Loader";

export default function UserDirectMember() {
  const [searchQuery, setSearchQuery] = useState("");
  const auth = useSelector(selectUser);

  const dispatch = useDispatch();
  const { loading, referralTree } = useSelector((state) => state.referralTree);
  const [allRefferal, setAllRefferal] = useState([]);

  useEffect(() => {
    if (auth?.refferal_code) {
      dispatch(getReferralTree(auth?.refferal_code));
    }
  }, [dispatch, auth?.refferal_code]);

  useEffect(() => {
    setAllRefferal(referralTree || []);
  }, [referralTree]);

  const handleSearch = (e) => {
    const val = e.target.value;
    setSearchQuery(val);
    if (val === "") {
      setAllRefferal(referralTree);
    } else {
      const filtered = referralTree?.filter((p) =>
        p.username?.toLowerCase().includes(val.toLowerCase())
      );
      setAllRefferal(filtered);
    }
  };

  const activeCount =
    allRefferal?.filter((m) => m?.is_active === "active").length || 0;
  const totalCount = allRefferal?.length || 0;
  const totalPlanVolume = useMemo(
    () =>
      (allRefferal || []).reduce(
        (sum, m) => sum + (Number(m?.active_plan) || 0),
        0
      ),
    [allRefferal]
  );

  return (
    <>
      <Loader isLoading={loading} />

      <div className="min-h-screen p-4 md:p-6 bg-transparent font-sans relative overflow-x-hidden pb-16">
        <div className="max-w-[1600px] mx-auto space-y-6">
          {/* ── 1. TOP BENTO SPLIT: HERO + 3 TELEMETRY KPIs ── */}
          <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-stretch">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="xl:col-span-5 nw-glow-border rounded-3xl p-6 nw-glass flex flex-col justify-between gap-4 relative overflow-hidden"
            >
              <motion.div
                animate={{ scale: [1, 1.15, 1], opacity: [0.14, 0.25, 0.14] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                className="pointer-events-none absolute -top-10 -right-10 w-44 h-44 rounded-full blur-3xl"
                style={{ background: "var(--nw-accent-primary)" }}
              />

              <div className="flex items-start justify-between gap-4 relative z-10">
                <div className="flex items-center gap-4">
                  <div
                    className="w-13 h-13 rounded-2xl flex items-center justify-center shrink-0"
                    style={{
                      background:
                        "linear-gradient(100deg, var(--nw-accent-primary), var(--nw-accent-secondary))",
                      color: "var(--nw-bg-primary)",
                      boxShadow: "0 0 24px rgba(34,211,238,0.28)",
                    }}
                  >
                    <Users size={26} />
                  </div>
                  <div>
                    <span
                      className="inline-flex items-center gap-1.5 text-[10px] font-mono font-bold uppercase tracking-widest"
                      style={{ color: "var(--nw-accent-tertiary)" }}
                    >
                      <Sparkles size={12} /> Kryvex NODE // MATRIX
                    </span>
                    <h3
                      className="text-2xl sm:text-3xl font-extrabold tracking-tight"
                      style={{
                        fontFamily: "var(--font-display)",
                        color: "var(--nw-text-primary)",
                      }}
                    >
                      Direct <span className="nw-text-gradient">Members</span>
                    </h3>
                  </div>
                </div>

                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-mono font-bold uppercase border border-white/10 bg-white/[0.04] text-cyan-300 shrink-0">
                  <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-ping" />
                  Synced
                </span>
              </div>

              {/* Search Input inside Hero */}
              <div className="relative z-10">
                <Search
                  size={15}
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={handleSearch}
                  placeholder="Search username..."
                  className="w-full h-11 pl-10 pr-4 text-xs font-mono font-semibold text-slate-100 border border-white/10 rounded-xl outline-none transition-all duration-200 placeholder:text-slate-500 focus:border-cyan-400/60"
                />
              </div>
            </motion.div>

            {/* Right: 3 KPI Cards */}
            <div className="xl:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-4">
              {[
                {
                  label: "Active Members",
                  value: activeCount,
                  sub: `${totalCount ? Math.round((activeCount / totalCount) * 100) : 0}% Active Rate`,
                  icon: UserCheck,
                  hex: "#22d3ee",
                  chartType: "ring",
                  percent: totalCount ? Math.round((activeCount / totalCount) * 100) : 0,
                },
                {
                  label: "Total Referrals",
                  value: totalCount,
                  sub: "Direct Network",
                  icon: Users,
                  hex: "#818cf8",
                  chartType: "area",
                  points: "0,30 20,24 40,26 60,15 80,19 100,9 120,5",
                },
                {
                  label: "Direct Volume",
                  value: `$${totalPlanVolume.toLocaleString("en-US")}`,
                  sub: "Active Stakes",
                  icon: DollarSign,
                  hex: "#f59e0b",
                  chartType: "pulse",
                  path: "M0,20 L18,20 L26,8 L36,30 L46,12 L56,24 L66,18 L82,18 L90,6 L100,28 L110,14 L120,14",
                },
              ].map((s, idx) => (
                <motion.div
                  key={s.label}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: idx * 0.08 }}
                  whileHover={{ y: -3 }}
                  className="nw-glass-card rounded-2xl p-5 flex flex-col justify-between gap-4 relative overflow-hidden border border-white/10"
                >
                  <div
                    className="pointer-events-none -right-6 -top-6 absolute w-24 h-24 rounded-full blur-2xl opacity-15"
                    style={{ background: s.hex }}
                  />

                  <div className="flex items-start justify-between gap-2 relative z-10">
                    <div>
                      <span
                        className="text-[10px] font-mono uppercase tracking-widest block"
                        style={{ color: "var(--nw-text-muted)" }}
                      >
                        {s.label}
                      </span>
                      <p
                        className="text-2xl sm:text-3xl font-black font-mono leading-none mt-2"
                        style={{ color: "var(--nw-text-primary)" }}
                      >
                        {s.value}
                      </p>
                    </div>
                    <div
                      className="w-9 h-9 rounded-xl flex items-center justify-center border border-white/10 bg-white/[0.04] shrink-0"
                      style={{ color: s.hex }}
                    >
                      <s.icon size={17} />
                    </div>
                  </div>

                  {/* Distinct Chart Visual per KPI */}
                  <div className="relative z-10 pt-1">
                    {s.chartType === "ring" && (
                      <div className="flex items-center gap-3 h-10">
                        <svg viewBox="0 0 40 40" className="w-10 h-10 -rotate-90 shrink-0">
                          <circle
                            cx="20"
                            cy="20"
                            r="15"
                            fill="none"
                            stroke="rgba(255,255,255,0.08)"
                            strokeWidth="4"
                          />
                          <motion.circle
                            cx="20"
                            cy="20"
                            r="15"
                            fill="none"
                            stroke={s.hex}
                            strokeWidth="4"
                            strokeLinecap="round"
                            strokeDasharray={94.25}
                            initial={{ strokeDashoffset: 94.25 }}
                            animate={{ strokeDashoffset: 94.25 * (1 - s.percent / 100) }}
                            transition={{ duration: 1.1, ease: "easeOut" }}
                          />
                        </svg>
                        <div className="flex-1 space-y-1.5">
                          <div className="flex justify-between text-[10px] font-mono text-slate-400">
                            <span>Ratio</span>
                            <span style={{ color: s.hex }}>{s.percent}%</span>
                          </div>
                          <div className="h-1.5 w-full rounded-full bg-white/[0.06] overflow-hidden">
                            <motion.div
                              initial={{ width: 0 }}
                              animate={{ width: `${s.percent}%` }}
                              transition={{ duration: 1, ease: "easeOut" }}
                              className="h-full rounded-full"
                              style={{ background: s.hex }}
                            />
                          </div>
                        </div>
                      </div>
                    )}

                    {s.chartType === "area" && (
                      <svg viewBox="0 0 120 36" className="w-full h-10 overflow-visible">
                        <defs>
                          <linearGradient id={`direct-area-${idx}`} x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor={s.hex} stopOpacity="0.35" />
                            <stop offset="100%" stopColor={s.hex} stopOpacity="0.0" />
                          </linearGradient>
                        </defs>
                        <polygon
                          points={`0,36 ${s.points} 120,36`}
                          fill={`url(#direct-area-${idx})`}
                        />
                        <motion.polyline
                          fill="none"
                          stroke={s.hex}
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          points={s.points}
                          initial={{ pathLength: 0 }}
                          animate={{ pathLength: 1 }}
                          transition={{ duration: 1.2, ease: "easeOut" }}
                        />
                        <circle cx="120" cy="5" r="3" fill={s.hex} />
                      </svg>
                    )}

                    {s.chartType === "pulse" && (
                      <svg viewBox="0 0 120 36" className="w-full h-10 overflow-visible">
                        <motion.path
                          d={s.path}
                          fill="none"
                          stroke={s.hex}
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          initial={{ pathLength: 0 }}
                          animate={{ pathLength: 1 }}
                          transition={{ duration: 1.4, ease: "easeInOut" }}
                        />
                        <circle cx="120" cy="14" r="2.5" fill={s.hex} />
                      </svg>
                    )}
                  </div>

                  <div className="flex items-center justify-between pt-2 border-t border-white/[0.06] relative z-10">
                    <p className="text-[10px] font-mono" style={{ color: s.hex }}>
                      {s.sub}
                    </p>
                    <span
                      className="w-1.5 h-1.5 rounded-full animate-pulse"
                      style={{ background: s.hex }}
                    />
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* ── 2. MEMBERS BENTO LEDGER ── */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.15 }}
            className="nw-glass-card rounded-3xl overflow-hidden border border-white/10"
          >
            <div className="overflow-x-auto">
              <table className="w-full border-separate border-spacing-0 min-w-[740px]">
                <thead>
                  <tr className="bg-white/[0.03]">
                    {[
                      "# ID",
                      "Member Profile",
                      "Status",
                      "E-Mail Account",
                      "Active Plan",
                      "Joined Date",
                    ].map((h) => (
                      <th
                        key={h}
                        className="px-6 py-4 text-[10px] font-mono font-bold tracking-widest uppercase text-slate-400 text-left border-b border-white/10"
                      >
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {allRefferal?.length > 0 ? (
                    allRefferal.map((item, index) => {
                      const isActive = item?.is_active === "active";
                      const initial = item?.username?.[0]?.toUpperCase() || "?";
                      const date = item?.created_at
                        ? new Date(item.created_at).toLocaleDateString("en-IN", {
                            day: "2-digit",
                            month: "short",
                            year: "numeric",
                          })
                        : "N/A";

                      return (
                        <tr
                          key={item?.id || index}
                          className="transition-colors duration-200 hover:bg-white/[0.03]"
                        >
                          <td className="px-6 py-4 border-b border-white/[0.06]">
                            <span className="font-mono text-xs font-bold text-cyan-300 bg-cyan-500/10 px-2.5 py-1 rounded-lg border border-cyan-400/20">
                              {String(index + 1).padStart(2, "0")}
                            </span>
                          </td>

                          <td className="px-6 py-4 border-b border-white/[0.06]">
                            <div className="flex items-center gap-3">
                              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-cyan-500/20 to-indigo-500/20 border border-cyan-400/25 flex items-center justify-center text-xs font-mono font-bold text-cyan-300 uppercase">
                                {initial}
                              </div>
                              <span className="text-xs sm:text-sm font-mono font-bold text-slate-100">
                                @{item?.username}
                              </span>
                            </div>
                          </td>

                          <td className="px-6 py-4 border-b border-white/[0.06]">
                            <span
                              className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full font-mono text-[10px] font-extrabold tracking-wider uppercase border ${
                                isActive
                                  ? "bg-cyan-500/10 text-cyan-300 border-cyan-400/30"
                                  : "bg-amber-500/10 text-amber-300 border-amber-400/30"
                              }`}
                            >
                              <span
                                className={`w-1.5 h-1.5 rounded-full ${
                                  isActive ? "bg-cyan-400 animate-pulse" : "bg-amber-400"
                                }`}
                              />
                              {item?.is_active}
                            </span>
                          </td>

                          <td className="px-6 py-4 border-b border-white/[0.06]">
                            <span className="text-xs font-mono text-slate-300">
                              {item?.email}
                            </span>
                          </td>

                          <td className="px-6 py-4 border-b border-white/[0.06]">
                            <span className="font-mono text-sm font-black nw-text-gradient">
                              ${item?.active_plan || 0}
                            </span>
                          </td>

                          <td className="px-6 py-4 border-b border-white/[0.06]">
                            <span className="text-xs text-slate-400 font-mono">
                              {date}
                            </span>
                          </td>
                        </tr>
                      );
                    })
                  ) : (
                    <tr>
                      <td colSpan="6">
                        <div className="flex flex-col items-center gap-3 py-14 px-6 text-center">
                          <div className="w-12 h-12 rounded-2xl bg-white/[0.04] border border-white/10 flex items-center justify-center text-cyan-400">
                            <Users size={22} />
                          </div>
                          <p className="text-sm text-slate-200 font-bold">
                            No direct members found.
                          </p>
                          <p className="font-mono text-xs text-slate-500">
                            Your referral network will appear here.
                          </p>
                        </div>
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </motion.div>
        </div>
      </div>
    </>
  );
}
