import { useState, useEffect, useMemo, useRef, memo } from "react";
import { useSelector, useDispatch } from "react-redux";
import { motion } from "framer-motion";
import { getTreeData } from "../../../../redux/referralSlice";
import TreeLoader from "../../../../components/common/TreeLoader";
import { RefreshCw, Network, Users, DollarSign, Layers, Sparkles } from "lucide-react";

// Helper: Calculate network stats
const getNetworkStats = (node) => {
  if (!node) return { biz: 0, team: 0 };
  let biz = Number(node.active_plan) || 0;
  let team = 0;
  const traverse = (n) => {
    if (!n.referrals) return;
    n.referrals.forEach((ref) => {
      team++;
      biz += Number(ref.active_plan) || 0;
      traverse(ref);
    });
  };
  traverse(node);
  return { biz, team };
};

const TreeNode = memo(({ user, level = 0, expandedNodes, toggleExpand }) => {
  const [showInfo, setShowInfo] = useState(false);
  const isExpanded = !!expandedNodes[user.id];
  const hasChildren = user.referrals && user.referrals.length > 0;
  const stats = useMemo(() => getNetworkStats(user), [user]);

  const clickTimer = useRef(null);
  const lastClickTime = useRef(0);

  const handleTap = (e) => {
    e.stopPropagation();
    const now = Date.now();
    const DOUBLE_TAP_DELAY = 300;

    if (now - lastClickTime.current < DOUBLE_TAP_DELAY) {
      clearTimeout(clickTimer.current);
      if (hasChildren) toggleExpand(user.id);
      lastClickTime.current = 0;
    } else {
      lastClickTime.current = now;
      clickTimer.current = setTimeout(() => {
        setShowInfo((prev) => !prev);
        lastClickTime.current = 0;
      }, DOUBLE_TAP_DELAY);
    }
  };

  const isActive = user.is_active === "active";

  return (
    <li className="tree-li flex flex-col items-center">
      {/* Crypto Network Node Card */}
      <div
        onClick={handleTap}
        onMouseEnter={() => setShowInfo(true)}
        onMouseLeave={() => setShowInfo(false)}
        className="relative z-20 transition-all duration-300 transform cursor-pointer mt-6 mb-4 w-44 md:w-48 hover:-translate-y-1 hover:scale-105"
      >
        <div
          className={`rounded-2xl relative flex flex-col items-center h-full transition-all duration-300 backdrop-blur-xl ${
            isActive
              ? "bg-[#0b1324]/95 border border-cyan-400/40 shadow-[0_12px_28px_-10px_rgba(34,211,238,0.35)]"
              : "bg-[#0a0f1d]/90 border border-white/10 shadow-[0_10px_24px_-10px_rgba(0,0,0,0.6)]"
          }`}
        >
          {/* Floating Avatar */}
          <div
            className={`absolute -top-6 left-1/2 -translate-x-1/2 w-12 h-12 rounded-2xl border-2 flex items-center justify-center shadow-lg z-10 transition-colors duration-300 ${
              isActive
                ? "bg-[#0e1b33] border-cyan-400/60"
                : "bg-[#111827] border-white/15"
            }`}
          >
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill={isActive ? "#22d3ee" : "#64748b"}
              xmlns="http://www.w3.org/2000/svg"
              className="drop-shadow-sm transition-colors duration-300"
            >
              <path d="M12 2C9.243 2 7 4.243 7 7C7 9.757 9.243 12 12 12C14.757 12 17 9.757 17 7C17 4.243 14.757 2 12 2ZM12 10C10.346 10 9 8.654 9 7C9 5.346 10.346 4 12 4C13.654 4 15 5.346 15 7C15 8.654 13.654 10 12 10ZM21 21H20.998C20.923 16.96 17.585 13.729 13.5 13.729H10.5C6.415 13.729 3.077 16.96 3.002 21H3V22H21V21Z" />
            </svg>
            {/* Status Dot */}
            <div
              className={`absolute -bottom-1 -right-1 w-3.5 h-3.5 rounded-full border-2 border-[#0b1324] ${
                isActive ? "bg-cyan-400 animate-pulse" : "bg-slate-600"
              }`}
            />
          </div>

          {/* Body Section */}
          <div className="pt-8 pb-3 px-3 w-full text-center flex-1 flex flex-col justify-center min-h-[68px]">
            <p className="text-slate-100 font-bold text-[13px] truncate px-1 tracking-tight font-mono">
              @{user.username}
            </p>
            <div className="mt-1.5 flex items-center justify-center gap-1.5">
              <span
                className={`inline-flex items-center justify-center px-2.5 py-[2px] rounded-full border text-[8px] font-mono font-black uppercase tracking-widest ${
                  isActive
                    ? "bg-cyan-500/10 border-cyan-400/30 text-cyan-300"
                    : "bg-white/[0.04] border-white/10 text-slate-400"
                }`}
              >
                Level {level}
              </span>
              {hasChildren && (
                <span className="inline-flex items-center justify-center px-2 py-[2px] rounded-full bg-indigo-500/15 border border-indigo-400/30 text-indigo-300 text-[8px] font-mono font-bold">
                  {user.referrals.length}
                </span>
              )}
            </div>
          </div>

          {/* Theme-Matched Footer Block */}
          <div
            className={`w-full rounded-b-[15px] transition-all duration-300 ${
              showInfo ? "py-2.5 px-3" : "h-1.5"
            }`}
            style={{
              background:
                "linear-gradient(90deg, var(--nw-accent-primary), var(--nw-accent-secondary), var(--nw-accent-tertiary))",
            }}
          >
            {showInfo && (
              <div className="flex justify-between items-center text-[#05070e]">
                <div className="text-center w-full">
                  <p className="text-[8px] uppercase font-mono font-extrabold tracking-widest opacity-80">
                    Plan
                  </p>
                  <p className="text-[13px] font-black font-mono leading-none mt-1">
                    ${user.active_plan || 0}
                  </p>
                </div>
                <div className="w-px h-5 bg-[#05070e]/25 mx-1 rounded-full" />
                <div className="text-center w-full">
                  <p className="text-[8px] uppercase font-mono font-extrabold tracking-widest opacity-80">
                    Team
                  </p>
                  <p className="text-[13px] font-black font-mono leading-none mt-1">
                    {stats.team}
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Double tap hint */}
        {showInfo && hasChildren && (
          <p className="text-[9px] font-mono font-bold text-center uppercase tracking-widest text-cyan-300/80 mt-2 absolute -bottom-6 left-0 w-full whitespace-nowrap">
            {isExpanded ? "Double Tap to Collapse" : "Double Tap to Expand"}
          </p>
        )}
      </div>

      {/* Children Nodes */}
      {isExpanded && hasChildren && (
        <ul className="flex justify-center pt-12 relative connector-line">
          {user.referrals.map((child) => (
            <TreeNode
              key={child.id || child.username}
              user={child}
              level={level + 1}
              expandedNodes={expandedNodes}
              toggleExpand={toggleExpand}
            />
          ))}
        </ul>
      )}
    </li>
  );
});

export default function UserReferralTree() {
  const dispatch = useDispatch();
  const { auth } = useSelector((state) => state.auth);
  const { treeData, loading } = useSelector((state) => state.referralTree);
  const [expandedNodes, setExpandedNodes] = useState({});

  useEffect(() => {
    if (auth?.refferal_code) dispatch(getTreeData(auth.refferal_code));
  }, [auth?.refferal_code, dispatch]);

  const rootUser = useMemo(
    () => (auth ? { ...auth, referrals: treeData || [] } : null),
    [auth, treeData]
  );

  const rootStats = useMemo(() => getNetworkStats(rootUser), [rootUser]);

  const toggleExpand = (id) => setExpandedNodes((p) => ({ ...p, [id]: !p[id] }));

  const resetTree = () => {
    setExpandedNodes({});
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  if (loading)
    return (
      <div className="h-screen flex items-center justify-center bg-transparent">
        <TreeLoader isLoading={true} />
      </div>
    );

  return (
    <div className="w-full min-h-screen bg-transparent p-4 md:p-6 font-sans pb-16">
      <div className="max-w-[1600px] mx-auto space-y-6">
        {/* ── 1. TOP BENTO SPLIT: NETWORK HERO + 3 STATS ── */}
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-stretch">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="xl:col-span-5 nw-glow-border rounded-3xl p-6 nw-glass flex flex-col justify-between gap-4 relative overflow-hidden"
          >
            <motion.div
              animate={{ scale: [1, 1.15, 1], opacity: [0.14, 0.26, 0.14] }}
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
                  <Network size={26} />
                </div>
                <div>
                  <span
                    className="inline-flex items-center gap-1.5 text-[10px] font-mono font-bold uppercase tracking-widest"
                    style={{ color: "var(--nw-accent-tertiary)" }}
                  >
                    <Sparkles size={12} /> Node Alpha: @{auth?.username}
                  </span>
                  <h2
                    className="text-2xl sm:text-3xl font-extrabold tracking-tight"
                    style={{
                      fontFamily: "var(--font-display)",
                      color: "var(--nw-text-primary)",
                    }}
                  >
                    Network <span className="nw-text-gradient">Engine</span>
                  </h2>
                </div>
              </div>

              <button
                type="button"
                onClick={resetTree}
                className="flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-mono font-bold uppercase cursor-pointer transition-all hover:opacity-90 active:scale-95 shrink-0"
                style={{
                  background:
                    "linear-gradient(100deg, var(--nw-accent-primary), var(--nw-accent-secondary))",
                  color: "var(--nw-bg-primary)",
                }}
              >
                <RefreshCw size={14} /> Reboot
              </button>
            </div>

            <div className="p-3.5 rounded-2xl border border-white/10 flex items-center justify-between gap-3 relative z-10">
              <span
                className="text-xs font-mono"
                style={{ color: "var(--nw-text-secondary)" }}
              >
                Hover/tap a node for stats • Double-tap to expand branch
              </span>
              <span className="inline-flex items-center gap-1.5 text-[10px] font-mono font-bold text-cyan-400 shrink-0">
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-ping" />
                LIVE
              </span>
            </div>
          </motion.div>

          {/* Right: 3 Network Telemetry KPIs */}
          <div className="xl:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-4">
            {[
              {
                label: "Total Network",
                value: rootStats.team,
                sub: "Connected Nodes",
                icon: Users,
                hex: "#22d3ee",
                chartType: "area",
                points: "0,32 18,22 36,26 54,14 72,18 90,8 108,12 120,4",
              },
              {
                label: "Network Volume",
                value: `$${rootStats.biz.toLocaleString("en-US")}`,
                sub: "Active Tree Stake",
                icon: DollarSign,
                hex: "#818cf8",
                chartType: "ring",
                percent: Math.min(100, Math.max(18, Math.round((rootStats.biz / 10000) * 100) || 68)),
              },
              {
                label: "Direct Branches",
                value: rootUser?.referrals?.length || 0,
                sub: "Level 1 Legs",
                icon: Layers,
                hex: "#f59e0b",
                chartType: "segments",
                segments: [85, 70, 92, 60, 78, 95, 68, 88],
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
                  {s.chartType === "area" && (
                    <svg viewBox="0 0 120 36" className="w-full h-10 overflow-visible">
                      <defs>
                        <linearGradient id={`tree-area-${idx}`} x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor={s.hex} stopOpacity="0.35" />
                          <stop offset="100%" stopColor={s.hex} stopOpacity="0.0" />
                        </linearGradient>
                      </defs>
                      <polygon
                        points={`0,36 ${s.points} 120,36`}
                        fill={`url(#tree-area-${idx})`}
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
                      <circle cx="120" cy="4" r="3" fill={s.hex} />
                    </svg>
                  )}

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
                          <span>Velocity</span>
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

                  {s.chartType === "segments" && (
                    <div className="h-10 flex flex-col justify-end gap-1.5">
                      <div className="grid grid-cols-8 gap-1 items-center h-3">
                        {s.segments.map((val, segIdx) => (
                          <motion.div
                            key={segIdx}
                            initial={{ opacity: 0.2, scaleX: 0.6 }}
                            animate={{ opacity: [0.35, 1, 0.5], scaleX: 1 }}
                            transition={{
                              duration: 1.6,
                              delay: segIdx * 0.1,
                              repeat: Infinity,
                              repeatType: "reverse",
                            }}
                            className="h-2.5 rounded-sm"
                            style={{
                              background: s.hex,
                              opacity: val / 100,
                            }}
                          />
                        ))}
                      </div>
                      <div className="h-[2px] w-full rounded-full bg-white/10" />
                    </div>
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

        {/* ── 2. INTERACTIVE CYBER TREE CANVAS ── */}
        <div
          className="nw-glass-card rounded-3xl overflow-hidden border border-white/10"
          style={{
            backgroundImage:
              "radial-gradient(rgba(34, 211, 238, 0.08) 1px, transparent 1px)",
            backgroundSize: "24px 24px",
          }}
        >
          <div className="flex-1 overflow-x-auto custom-scrollbar cursor-grab active:cursor-grabbing">
            <div className="inline-block min-w-full p-8 md:p-14">
              <ul className="flex justify-center m-0 p-0">
                {rootUser && (
                  <TreeNode
                    user={rootUser}
                    expandedNodes={expandedNodes}
                    toggleExpand={toggleExpand}
                  />
                )}
              </ul>
            </div>
          </div>
        </div>
      </div>

      <style
        dangerouslySetInnerHTML={{
          __html: `
        .tree-li { list-style: none; position: relative; padding: 40px 8px 0 8px; }

        .connector-line::before {
          content: '';
          position: absolute; top: 0; left: 50%;
          border-left: 2px dashed rgba(34, 211, 238, 0.4);
          width: 0; height: 40px;
          z-index: 10;
        }

        .tree-li::before, .tree-li::after {
          content: '';
          position: absolute; top: 0; right: 50%;
          border-top: 2px dashed rgba(34, 211, 238, 0.4);
          width: 50%; height: 40px;
          z-index: 10;
        }
        .tree-li::after { right: auto; left: 50%; border-left: 2px dashed rgba(34, 211, 238, 0.4); }

        .tree-li:only-child::after,
        .tree-li:only-child::before { display: none; }
        .tree-li:only-child { padding-top: 0; }

        .tree-li:first-child::before,
        .tree-li:last-child::after { border: 0 none; }

        .tree-li:last-child::before { border-right: 2px dashed rgba(34, 211, 238, 0.4); border-radius: 0 15px 0 0; }
        .tree-li:first-child::after { border-radius: 15px 0 0 0; }
      `,
        }}
      />
    </div>
  );
}
