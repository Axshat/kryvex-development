import { useState, useEffect, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Outlet, Link, useNavigate } from "react-router-dom";
import {
  ChevronDown,
  Menu as MenuIcon,
  X,
  Wallet,
  User,
  LogOut,
  Zap,
} from "lucide-react";
import { defaulterNotification, getMyProfile } from "../../../redux/userSlice";
import { signoutuser } from "../../../redux/authSlice";
import Sidebar from "./Sidebar";

// ── 7 Din Direct Booster config (backend topupController se same rakhna) ──
// Activation ke 7 din ke andar direct ka pehla Base topup aaye to
// user_plans.direct_boost_count +1.
// Pending direct income roz utne % release hoti hai (kam se kam 1%).
const DIRECT_BOOST_WINDOW_DAYS = 7;
const DIRECT_MIN_RELEASE_PERCENT = 1;

// Wallet amounts: kam se kam 2 decimal, zyada se zyada 3 (ROI 0.258 poora dikhe)
// 100 -> 100.00, 0.258 -> 0.258, 12.5 -> 12.50
const WALLET_MIN_DECIMALS = 2;
const WALLET_MAX_DECIMALS = 3;

export default function UserLayout() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("Dashboard");
  const [walletOpen, setWalletOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [isSubheaderVisible, setIsSubheaderVisible] = useState(true);

  const walletRef = useRef(null);
  const navRef = useRef(null);
  const lastScrollY = useRef(0);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { auth } = useSelector((state) => state.auth);
  const { myprofile: singleuser } = useSelector((state) => state.users);

  useEffect(() => {
    if (auth?.id) {
      dispatch(getMyProfile());
      dispatch(defaulterNotification(auth.id));
    }
  }, [auth?.id, dispatch]);

  useEffect(() => {
    const fn = () => {
      const currentScrollY = window.scrollY;
      setScrolled(currentScrollY > 8);

      if (currentScrollY > lastScrollY.current && currentScrollY > 60) {
        setIsSubheaderVisible(false);
      } else {
        setIsSubheaderVisible(true);
      }
      lastScrollY.current = currentScrollY;
    };

    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);

  useEffect(() => {
    const fn = (e) => {
      if (walletRef.current && !walletRef.current.contains(e.target))
        setWalletOpen(false);
    };
    document.addEventListener("mousedown", fn);
    document.addEventListener("touchstart", fn);
    return () => {
      document.removeEventListener("mousedown", fn);
      document.removeEventListener("touchstart", fn);
    };
  }, []);

  const handleLogout = () => {
    dispatch(signoutuser());
    navigate("/");
  };

  const greeting = () => {
    const h = new Date().getHours();
    return h < 12 ? "Good Morning" : h < 17 ? "Good Afternoon" : "Good Evening";
  };

  const fmt = (v) =>
    Number(v || 0).toLocaleString("en-US", {
      minimumFractionDigits: WALLET_MIN_DECIMALS,
      maximumFractionDigits: WALLET_MAX_DECIMALS,
    });

  return (
    <div
      className="nweb-user-shell flex min-h-screen font-sans relative overflow-x-hidden"
      style={{
        backgroundColor: "var(--nw-bg-primary)",
        color: "var(--nw-text-primary)",
      }}
    >
      {/* ── Lightweight Ambient Background Glow (Zero JS lag on mobile) ── */}
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
        <div
          className="absolute -top-32 -left-32 w-[550px] h-[550px] rounded-full blur-[150px] opacity-20"
          style={{ background: "var(--nw-accent-primary)" }}
        />
        <div
          className="absolute top-1/3 -right-32 w-[500px] h-[500px] rounded-full blur-[160px] opacity-20"
          style={{ background: "var(--nw-accent-secondary)" }}
        />
        <div
          className="absolute bottom-10 left-1/3 w-[600px] h-[600px] rounded-full blur-[180px] opacity-10"
          style={{ background: "var(--nw-accent-tertiary)" }}
        />
      </div>

      {/* ── Background Grid Pattern ── */}
      <div className="pointer-events-none fixed inset-0 z-0 nw-cyber-grid opacity-30" />

      {/* ── Sidebar ── */}
      <Sidebar
        isSidebarOpen={isSidebarOpen}
        setIsSidebarOpen={setIsSidebarOpen}
        isMobileMenuOpen={isMobileMenuOpen}
        setIsMobileMenuOpen={setIsMobileMenuOpen}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      />

      <div
        className={`flex-1 flex flex-col min-h-screen min-w-0 transition-all duration-300 relative z-10 ${isSidebarOpen && !isMobileMenuOpen ? "md:ml-64" : "md:ml-[72px]"
          }`}
      >
        {/* ── Mobile Navbar Header ── */}
        <nav
          ref={navRef}
          className={`fixed top-0 right-0 z-40 transition-all duration-300 lg:hidden ${isSidebarOpen && !isMobileMenuOpen ? "md:left-64 left-0" : "md:left-[72px] left-0"
            } ${scrolled ? "bg-white/95 backdrop-blur-xl border-b border-slate-200 shadow-sm" : "bg-white/90 backdrop-blur-md border-b border-slate-200"}`}
        >
          <div className="w-full h-14 sm:h-16 flex items-center justify-between px-4 sm:px-6">
            <div className="flex items-center gap-2 md:hidden">
              <div className="flex items-center gap-2 cursor-default">
                <img src="/logo.png" alt="TOKNIX Logo" className="h-8 sm:h-9 w-auto object-contain" />
                <span className="font-heading font-black text-sm tracking-wider uppercase text-slate-800">
                  GLOBAL<span className="text-[#ED1C24]">XTX</span>
                </span>
              </div>
            </div>

            <div className="flex items-center justify-end flex-shrink-0 ml-auto gap-2">
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setIsMobileMenuOpen(!isMobileMenuOpen);
                }}
                className="flex items-center justify-center w-9 h-9 rounded-xl bg-slate-50 border border-slate-200 text-slate-600 hover:bg-blue-50 hover:text-blue-600 transition-all cursor-pointer"
                aria-label="Toggle Navigation"
              >
                {isMobileMenuOpen ? <X className="w-5 h-5" /> : <MenuIcon className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </nav>

        {/* ── Header Bar: Greeting + Wallets ── */}
        <div className="pt-14 sm:pt-16 lg:pt-0">
          <header
            className={`sticky top-14 sm:top-16 lg:top-0 z-30 relative w-full transition-transform duration-300 bg-white/90 backdrop-blur-xl border-b border-slate-200 ${isSubheaderVisible ? "translate-y-0" : "-translate-y-full"
              }`}
          >
            {/* Glowing Accent Top Line */}
            <div
              className="absolute top-0 left-0 right-0 h-[2px] opacity-85"
              style={{
                background:
                  "linear-gradient(90deg, transparent, var(--nw-accent-primary), var(--nw-accent-secondary), var(--nw-accent-tertiary), transparent)",
              }}
            />

            <div className="w-full max-w-[1600px] mx-auto px-4 md:px-6 lg:px-8 flex flex-wrap 2xl:flex-nowrap items-center justify-between gap-3 min-h-[64px] relative">
              {/* Greeting */}
              <div className="flex items-center gap-2.5 py-2 2xl:py-3 flex-shrink-0">
                <div
                  className="w-1.5 h-8 rounded-full flex-shrink-0"
                  style={{
                    background:
                      "linear-gradient(180deg, var(--nw-accent-primary), var(--nw-accent-secondary))",
                  }}
                />
                <div className="leading-tight">
                  <p className="text-[11px] sm:text-xs font-medium text-slate-500 whitespace-nowrap">
                    {greeting()},
                  </p>
                  <p className="font-heading font-extrabold text-sm sm:text-base text-slate-800 tracking-tight max-w-[130px] xl:max-w-[180px] truncate">
                    {singleuser?.fullname || "Valued Trader"}
                  </p>
                </div>
              </div>

              {/* Desktop: Booster + Wallet Cards */}
              <div className="hidden lg:flex flex-wrap justify-end items-center gap-3 py-2 2xl:py-3 ml-auto">
                <BoosterCard
                  directs={singleuser?.direct_boost_count}
                  activationDate={singleuser?.activation_date}
                />
                <div className="h-8 w-px bg-slate-200 mx-1"></div>
                <div className="flex items-center gap-2">
                  <WalletCard label="Live Wallet" value={`$${fmt(singleuser?.business)}`} highlight={true} />
                  <WalletCard label="ROI Wallet" value={`$${fmt(singleuser?.non_working)}`} highlight={false} />
                  <WalletCard label="Income Wallet" value={`$${fmt(singleuser?.working)}`} highlight={true} />
                  <WalletCard label="Pending Direct" value={`$${fmt(singleuser?.pending_direct)}`} highlight={false} />
                </div>
              </div>

              {/* Mobile Wallet Toggle Button & Dropdown */}
              <div className="flex lg:hidden gap-2 items-center py-2.5 flex-shrink-0">
                <div ref={walletRef} className="relative z-30">
                  <button
                    type="button"
                    onClick={() => setWalletOpen((p) => !p)}
                    className="flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-bold uppercase tracking-wider bg-slate-50 border border-slate-200 text-slate-600 hover:bg-slate-100 transition-all cursor-pointer"
                  >
                    <Wallet className="w-4 h-4 flex-shrink-0 text-blue-500" />
                    <span>Wallets</span>
                    <ChevronDown
                      className={`w-3.5 h-3.5 transition-transform duration-200 flex-shrink-0 ${walletOpen ? "rotate-180" : ""
                        }`}
                    />
                  </button>

                  {walletOpen && (
                    <div className="absolute right-0 mt-2 w-[calc(100vw-2rem)] sm:w-80 rounded-2xl overflow-hidden z-50 bg-white/95 border border-slate-200 backdrop-blur-2xl shadow-xl space-y-1">
                      <div className="px-4 py-3 border-b border-slate-100">
                        <p className="text-sm font-heading font-bold text-slate-800 truncate">
                          {singleuser?.fullname || "User Profile"}
                        </p>
                        <p className="text-xs font-mono text-slate-500 truncate">
                          {singleuser?.email || "user@TOKNIX.com"}
                        </p>
                      </div>

                      <Link
                        to={auth?.id || singleuser?.id ? `/user/profile/${auth?.id || singleuser?.id}` : "/user/profile"}
                        onClick={() => setWalletOpen(false)}
                        className="flex items-center gap-2 px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-slate-500 hover:text-blue-500 hover:bg-slate-50 transition-colors border-b border-slate-100"
                      >
                        <User className="w-4 h-4" /> Profile & Settings
                      </Link>

                      {/* Mobile Booster */}
                      <div className="px-3 py-2 border-b border-slate-100">
                        <BoosterCard
                          directs={singleuser?.direct_boost_count}
                          activationDate={singleuser?.activation_date}
                          fullWidth
                        />
                      </div>

                      {[
                        { label: "Active Wallet", value: `$${fmt(singleuser?.business)}`, highlight: true },
                        { label: "ROI Wallet", value: `$${fmt(singleuser?.non_working)}`, highlight: false },
                        { label: "Income Wallet", value: `$${fmt(singleuser?.working)}`, highlight: true },
                        { label: "Pending Direct", value: `$${fmt(singleuser?.pending_direct)}`, highlight: false },
                      ].map((item) => (
                        <div
                          key={item.label}
                          className="flex justify-between items-center px-4 py-2.5 text-xs border-b border-slate-100"
                        >
                          <span className="font-semibold text-slate-500">{item.label}</span>
                          <span className={`font-extrabold font-mono ${item.highlight ? "text-transparent bg-clip-text bg-[linear-gradient(90deg,#0055FF,#00B4FF,#ED1C24)]" : "text-slate-800"}`}>
                            {item.value}
                          </span>
                        </div>
                      ))}

                      <button
                        type="button"
                        onClick={handleLogout}
                        className="w-full flex items-center gap-2 px-4 py-3 text-xs font-bold uppercase tracking-wider text-red-500 hover:bg-red-50 transition-colors text-left cursor-pointer"
                      >
                        <LogOut className="w-4 h-4 flex-shrink-0" /> Logout
                      </button>
                    </div>
                  )}
                </div>
              </div>

            </div>
          </header>

          {/* ── Main Content Area ── */}
          <main className="min-h-screen">
            <Outlet />
          </main>
        </div>
      </div>
    </div>
  );
}

// ── 7 Din Direct Booster Card ─────────────────────────────────────
// directs        : user_plans.direct_boost_count (7 din ke andar aaye directs)
// activationDate : user ki activation_date (7 din ki window yahin se shuru)
//
// Rule (backend jaisa):
//   - Release % = directs ki ginti (kam se kam 1%) roz
//   - Window band hone ke baad % fix rehta hai
function BoosterCard({ directs, activationDate, fullWidth = false }) {
  const [now, setNow] = useState(Date.now());

  const count = Math.max(Number(directs) || 0, 0);
  const percent = Math.max(count, DIRECT_MIN_RELEASE_PERCENT);
  const start = activationDate ? new Date(activationDate).getTime() : NaN;
  const end = start + DIRECT_BOOST_WINDOW_DAYS * 24 * 60 * 60 * 1000;
  const running = end > now;

  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, [running]);

  if (Number.isNaN(start)) return null;

  const fmtLeft = (ms) => {
    const s = Math.max(0, Math.floor(ms / 1000));
    const d = Math.floor(s / 86400);
    const h = String(Math.floor((s % 86400) / 3600)).padStart(2, "0");
    const m = String(Math.floor((s % 3600) / 60)).padStart(2, "0");
    const sec = String(s % 60).padStart(2, "0");
    return `${d}d ${h}:${m}:${sec}`;
  };

  const directsText = `${count} direct${count === 1 ? "" : "s"}`;
  const title = running ? "Booster running" : "Booster closed";
  const sub = running
    ? `${directsText} \u2022 ends in ${fmtLeft(end - now)}`
    : `${directsText} \u2022 daily release`;

  return (
    <div
      className={`relative rounded-2xl p-[1.5px] overflow-hidden transition-all duration-300 hover:-translate-y-0.5 ${fullWidth ? "w-full" : "flex-shrink-0"
        } ${running ? "nw-glow-border shadow-lg" : "bg-white/10"}`}
    >
      <div className="flex items-center gap-3 px-3 py-2 bg-[#0f1526] rounded-[14px] h-full relative z-10">
        <div className={`p-1.5 rounded-xl ${running ? "bg-[#22d3ee]/15" : "bg-white/5"}`}>
          <Zap className={`w-4 h-4 flex-shrink-0 ${running ? "text-[#22d3ee]" : "text-slate-400"}`} />
        </div>
        <div className={`min-w-0 ${fullWidth ? "flex-1" : ""}`}>
          <p className={`text-[11px] font-black leading-tight truncate uppercase tracking-wide ${running ? "text-[#22d3ee]" : "text-slate-400"}`}>
            {title}
          </p>
          <p className="text-[10px] font-mono font-medium text-slate-500 leading-tight whitespace-nowrap mt-0.5">{sub}</p>
        </div>
        <span
          className="flex-shrink-0 ml-4 px-2 py-1 rounded-lg text-[10px] font-mono font-black border text-[#f59e0b] bg-[#f59e0b]/10 border-[#f59e0b]/30"
          aria-label={`Daily release ${percent} percent`}
        >
          {percent}%/day
        </span>
      </div>
    </div>
  );
}

// ── Wallet Card Component ─────────────────────────────────────────
function WalletCard({ label, value, highlight }) {
  return (
    <div className={`relative rounded-2xl p-[1.5px] overflow-hidden group transition-all duration-300 min-w-[100px] ${highlight
      ? "nw-glow-border shadow-lg hover:-translate-y-0.5"
      : "bg-white/10 hover:bg-white/20 transition-colors hover:-translate-y-0.5"
      }`}>
      <div className="relative px-2.5 py-2 rounded-[14px] text-center bg-[#0f1526] h-full w-full z-10 flex flex-col justify-center">
        <div className="flex items-center justify-center gap-1.5 mb-1">
          {highlight && <span className="w-1.5 h-1.5 rounded-full animate-pulse bg-[#22d3ee]" />}
          <p className="text-[9px] font-bold uppercase tracking-wide text-slate-400 whitespace-nowrap">{label}</p>
        </div>
        <p className={`text-xs font-black font-heading tracking-tight ${highlight ? "nw-text-gradient" : "text-white"}`}>
          {value}
        </p>
      </div>
    </div>
  );
}