import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Outlet, Link, useLocation, useNavigate } from "react-router-dom";
import { Bell, Menu as MenuIcon, Search, User, Zap } from "lucide-react";
import { defaulterNotification, getMyProfile } from "../../../redux/userSlice";
import Sidebar from "./Sidebar";
import { userMenus } from "./userMenu";

// Keep the same as backend topupController
const DIRECT_BOOST_WINDOW_DAYS = 7;
const DIRECT_MIN_RELEASE_PERCENT = 1;

const fmt = (v) =>
  Number(v || 0).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 3 });

const pages = userMenus.flatMap((m) => (m.submenu?.length ? m.submenu : [m]));

function MenuSearch() {
  const [q, setQ] = useState("");
  const navigate = useNavigate();
  const term = q.trim().toLowerCase();
  const hits = term ? pages.filter((p) => p.name.toLowerCase().includes(term)).slice(0, 6) : [];
  const go = (to) => { setQ(""); navigate(to); };

  return (
    <div className="relative w-full">
      <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#7089a8]" />
      <input value={q} onChange={(e) => setQ(e.target.value)}
        onKeyDown={(e) => { if (e.key === "Enter" && hits[0]) go(hits[0].to); if (e.key === "Escape") setQ(""); }}
        placeholder="Search pages" aria-label="Search pages"
        className="w-full h-11 rounded-full bg-[#09132a] border border-[rgba(0,140,255,0.22)] pl-11 pr-4 text-sm text-[#eaf6ff] placeholder:text-[#7089a8] outline-none focus:ring-2 focus:ring-[#4fd8ff]/50 focus:border-[#4fd8ff]" />
      {hits.length > 0 && (
        <div className="absolute z-40 mt-2 w-full rounded-2xl bg-[#09132a] border border-[rgba(0,140,255,0.25)] p-1.5 shadow-xl">
          {hits.map((p) => (
            <button key={p.name} type="button" onClick={() => go(p.to)}
              className="block w-full text-left rounded-xl px-3 py-2 text-sm text-[#eaf6ff] hover:bg-[#0e1d3d] hover:text-[#4fd8ff] cursor-pointer">
              {p.name}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

function Booster({ directs, activationDate }) {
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

  const s = Math.max(0, Math.floor((end - now) / 1000));
  const pad = (n) => String(n).padStart(2, "0");
  const left = `${Math.floor(s / 86400)}d ${pad(Math.floor((s % 86400) / 3600))}:${pad(Math.floor((s % 3600) / 60))}:${pad(s % 60)}`;

  return (
    <div className="flex items-center gap-3 rounded-2xl bg-[#09132a] border border-[rgba(0,140,255,0.22)] px-4 py-2.5 text-[#eaf6ff] shrink-0 xl:min-w-[280px]">
      <div className="w-9 h-9 rounded-xl bg-[#4fd8ff]/15 flex items-center justify-center shrink-0">
        <Zap className="w-4 h-4 text-[#4fd8ff]" />
      </div>
      <div className="mr-auto">
        <p className="text-xs font-semibold leading-tight">{running ? "Booster running" : "Booster closed"}</p>
        <p className="text-[11px] text-[#9db4d0] tabular-nums whitespace-nowrap mt-0.5">
          {count} direct{count === 1 ? "" : "s"} · {running ? `ends in ${left}` : "daily release"}
        </p>
      </div>
      <span className="text-xs font-semibold text-[#4fd8ff] bg-[#4fd8ff]/10 px-2.5 py-1 rounded-lg shrink-0">
        {percent}%/day
      </span>
    </div>
  );
}

export default function UserLayout() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const dispatch = useDispatch();
  const { pathname } = useLocation();
  const { auth } = useSelector((state) => state.auth);
  const { myprofile: user } = useSelector((state) => state.users);
  const isDashboard = pathname === "/user/dashboard";
  const id = auth?.id || user?.id;

  useEffect(() => {
    if (auth?.id) {
      dispatch(getMyProfile());
      dispatch(defaulterNotification(auth.id));
    }
  }, [auth?.id, dispatch]);

  const hour = new Date().getHours();
  const greeting = hour < 12 ? "Good morning" : hour < 17 ? "Good afternoon" : "Good evening";
  const wallets = [
    ["Live Wallet", user?.business, "border-[#9fd6e4]"],
    ["ROI Wallet", user?.non_working, "border-[#2f8bff]"],
    ["Income Wallet", user?.working, "border-[#a6ecff]"],
    ["Pending Direct", user?.pending_direct, "border-[#008cff]"],
  ];

  return (
    <div className="nweb-user-shell relative min-h-screen bg-[#040916] font-sans text-[#eaf6ff]">
      {/* White + blue neon fog background */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
        <div className="absolute -top-32 -left-24 h-[520px] w-[520px] rounded-full bg-[radial-gradient(circle,rgba(234,246,255,0.18)_0%,rgba(79,216,255,0.12)_42%,transparent_72%)] blur-3xl" />
        <div className="absolute top-10 -right-28 h-[560px] w-[560px] rounded-full bg-[radial-gradient(circle,rgba(79,216,255,0.2)_0%,rgba(47,139,255,0.11)_45%,transparent_72%)] blur-3xl" />
        <div className="absolute -bottom-36 left-1/3 h-[500px] w-[620px] rounded-full bg-[radial-gradient(circle,rgba(224,242,254,0.12)_0%,rgba(0,140,255,0.1)_45%,transparent_74%)] blur-3xl" />
      </div>

      <Sidebar isSidebarOpen={isSidebarOpen} setIsSidebarOpen={setIsSidebarOpen}
        isMobileMenuOpen={isMobileMenuOpen} setIsMobileMenuOpen={setIsMobileMenuOpen} />
      {isMobileMenuOpen && (
        <button type="button" aria-label="Close navigation overlay" className="fixed inset-0 z-40 bg-black/50 md:hidden" onClick={() => setIsMobileMenuOpen(false)} />
      )}

      <div className={`relative z-10 min-w-0 px-3 sm:px-5 py-3 transition-all duration-300 ${isSidebarOpen ? "md:ml-[17.5rem]" : "md:ml-24"}`}>
        <div className="max-w-[1500px] mx-auto space-y-4">
          <header className="flex flex-wrap items-center gap-3">
            <button type="button" onClick={() => setIsMobileMenuOpen(true)} aria-label="Open menu"
              className="md:hidden w-11 h-11 rounded-2xl bg-[#09132a] border border-[rgba(0,140,255,0.22)] text-[#eaf6ff] flex items-center justify-center">
              <MenuIcon className="w-5 h-5" />
            </button>
            <div className="mr-auto min-w-0 flex-1 lg:flex-none">
              <h1 className="text-xl sm:text-2xl font-semibold text-[#eaf6ff] truncate">
                Hello {user?.fullname || "Valued Trader"}
              </h1>
              <p className="text-xs text-[#9db4d0]">{greeting}</p>
            </div>
            <div className="order-last w-full lg:order-none lg:w-96 lg:ml-auto"><MenuSearch /></div>
            <Link to="/user/notifications" aria-label="Alerts" className="w-11 h-11 rounded-2xl bg-[#09132a] border border-[rgba(0,140,255,0.22)] text-[#4fd8ff] hover:border-[#4fd8ff] flex items-center justify-center transition-colors">
              <Bell className="w-5 h-5" />
            </Link>
            <Link to={id ? `/user/profile/${id}` : "/user/profile"} aria-label="Profile and settings" className="w-11 h-11 rounded-2xl bg-[#09132a] border border-[rgba(0,140,255,0.22)] text-[#eaf6ff] hover:border-[#4fd8ff] flex items-center justify-center transition-colors">
              <User className="w-5 h-5" />
            </Link>
          </header>

          <div className="flex flex-col xl:flex-row xl:items-stretch gap-2.5">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 flex-1">
              {wallets.map(([label, value, color]) => (
                <div key={label} className={`rounded-2xl bg-[#09132a] border border-[rgba(0,140,255,0.18)] border-l-4 ${color} px-4 py-2.5 flex flex-col justify-center`}>
                  <p className="text-[11px] text-[#9db4d0]">{label}</p>
                  <p className="text-sm font-semibold tabular-nums mt-0.5">${fmt(value)}</p>
                </div>
              ))}
            </div>
            <Booster directs={user?.direct_boost_count} activationDate={user?.activation_date} />
          </div>

          {/* Only the dashboard is light. Other pages are still styled for dark. */}
          <main className={isDashboard ? "" : "rounded-3xl overflow-x-auto"}
            style={isDashboard ? undefined : { backgroundColor: "none", color: "var(--nw-text-primary)" }}>
            <Outlet />
          </main>
        </div>
      </div>
    </div>
  );
}
