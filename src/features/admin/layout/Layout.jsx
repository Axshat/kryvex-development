import { useState, useEffect, useRef } from "react";
import { Outlet, useNavigate, useLocation } from "react-router-dom";
import Sidebar from "./Sidebar";
import {
  Menu,
  User,
  LogOut,
  Bell,
  Settings,
  ChevronDown,
} from "lucide-react";
import { useSelector, useDispatch } from "react-redux";
import { signoutadmin } from "../../../redux/authSlice";

export const Layout = ({ PageName }) => {
  const navigate = useNavigate();
  const location = useLocation();

  const getPageNameFromPath = (pathname) => {
    const cleanPath = pathname.replace(/^\/admin\/?/, "").replace(/\/+$/, "");
    if (!cleanPath) return "Dashboard";
    if (cleanPath.startsWith("check/profile")) return "User Details";
    if (cleanPath.startsWith("user")) return "Users";
    const segments = cleanPath.split("/").filter(Boolean);
    const lastSegment = [...segments].reverse().find((seg) => !/^\d+$/.test(seg)) || segments[0];
    return lastSegment
      .replace(/[-_]+/g, " ")
      .replace(/\b\w/g, (c) => c.toUpperCase());
  };

  const resolvedPageName = PageName || getPageNameFromPath(location.pathname);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [notificationOpen, setNotificationOpen] = useState(false);
  const notificationRef = useRef(null);
  const profileRef = useRef(null);

  const dispatch = useDispatch();
  const admin = useSelector((state) => state.auth.admin);

  // Close dropdowns on outside click
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (notificationRef.current && !notificationRef.current.contains(e.target)) {
        setNotificationOpen(false);
      }
      if (profileRef.current && !profileRef.current.contains(e.target)) {
        setProfileOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Handle window resize - close mobile menu on larger screens
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setIsMobileMenuOpen(false);
      }
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  /* =======================
     LOGOUT BUTTON
  ======================= */
  const handleLogout = async () => {
    localStorage.clear();
    await dispatch(signoutadmin());
    window.location.href = "/admin-login";
  };

  // Sample notifications
  const notifications = [
    { id: 1, title: "New user registered", time: "2 min ago", read: false },
    { id: 2, title: "Deposit request pending", time: "15 min ago", read: false },
    { id: 3, title: "Withdrawal completed", time: "1 hour ago", read: true },
  ];

  return (
    <div className="nweb-user-shell relative min-h-screen bg-[#040916] font-sans text-[#eaf6ff]">
      {/* White + blue neon fog background */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
        <div className="absolute -top-32 -left-24 h-[520px] w-[520px] rounded-full bg-[radial-gradient(circle,rgba(234,246,255,0.18)_0%,rgba(79,216,255,0.12)_42%,transparent_72%)] blur-3xl animate-pulse" />
        <div className="absolute top-10 -right-28 h-[560px] w-[560px] rounded-full bg-[radial-gradient(circle,rgba(79,216,255,0.2)_0%,rgba(47,139,255,0.11)_45%,transparent_72%)] blur-3xl animate-pulse [animation-delay:1.5s]" />
        <div className="absolute -bottom-36 left-1/3 h-[500px] w-[620px] rounded-full bg-[radial-gradient(circle,rgba(224,242,254,0.12)_0%,rgba(0,140,255,0.1)_45%,transparent_74%)] blur-3xl animate-pulse [animation-delay:3s]" />
      </div>

      {/* Sidebar */}
      <Sidebar
        isSidebarOpen={isSidebarOpen}
        setIsSidebarOpen={setIsSidebarOpen}
        isMobileMenuOpen={isMobileMenuOpen}
        setIsMobileMenuOpen={setIsMobileMenuOpen}
        onLogout={handleLogout}
      />

      {/* Main Content Area */}
      <div
        className={`relative z-10 min-w-0 px-3 sm:px-5 py-3 transition-all duration-300 ${
          isSidebarOpen ? "md:ml-[17.5rem]" : "md:ml-24"
        }`}
      >
        <div className="max-w-[1500px] mx-auto space-y-4">
          {/* Header */}
          <header className="flex flex-wrap items-center gap-3">
            {/* Mobile Menu Button */}
            <button
              type="button"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label="Open menu"
              className="md:hidden w-11 h-11 rounded-2xl bg-[#09132a] border border-[rgba(0,140,255,0.22)] flex items-center justify-center text-[#eaf6ff] cursor-pointer"
            >
              <Menu className="w-5 h-5" />
            </button>

            {/* Title / Breadcrumb */}
            <div className="mr-auto min-w-0 flex-1 lg:flex-none">
              <h1 className="text-xl sm:text-2xl font-semibold text-[#eaf6ff] truncate">
                {resolvedPageName}
              </h1>
              <p className="text-xs font-mono text-[#9db4d0] flex items-center gap-1.5 mt-0.5">
                <span className="text-slate-400">Admin</span>
                <span className="text-slate-600">/</span>
                <span className="text-cyan-300 font-semibold">{resolvedPageName}</span>
              </p>
            </div>

            {/* Right Section */}
            <div className="flex items-center gap-2.5 ml-auto">
              {/* Notification Bell */}
              <div className="relative" ref={notificationRef}>
                <button
                  type="button"
                  onClick={() => {
                    setNotificationOpen((prev) => !prev);
                    setProfileOpen(false);
                  }}
                  aria-label="Notifications"
                  className="relative w-11 h-11 rounded-2xl bg-[#09132a] border border-[rgba(0,140,255,0.22)] text-[#4fd8ff] hover:border-[#4fd8ff] flex items-center justify-center cursor-pointer transition-colors"
                >
                  <Bell className="w-5 h-5" />
                  <span className="absolute top-2.5 right-2.5 h-2 w-2 rounded-full bg-[#4fd8ff]" />
                </button>

                {/* Notification Dropdown */}
                {notificationOpen && (
                  <div className="absolute right-0 mt-2 w-80 bg-[#09132a] rounded-2xl shadow-xl border border-[rgba(0,140,255,0.22)] z-50 overflow-hidden">
                    <div className="px-4 py-3 border-b border-white/10 bg-[#0e1d3d]/70">
                      <h3 className="text-xs font-semibold uppercase tracking-wider text-[#eaf6ff]">
                        Notifications
                      </h3>
                    </div>
                    <div className="max-h-96 overflow-y-auto divide-y divide-white/5">
                      {notifications.map((notif) => (
                        <div
                          key={notif.id}
                          className={`p-3.5 hover:bg-[#0e1d3d] transition-colors cursor-pointer ${
                            !notif.read ? "bg-[#4fd8ff]/[0.06]" : ""
                          }`}
                        >
                          <p className="text-xs font-semibold text-[#eaf6ff]">{notif.title}</p>
                          <p className="text-[11px] text-[#9db4d0] mt-0.5">{notif.time}</p>
                        </div>
                      ))}
                    </div>
                    <div className="p-2.5 border-t border-white/10 bg-[#0e1d3d]/70">
                      <button
                        type="button"
                        onClick={() => {
                          setNotificationOpen(false);
                          navigate("/admin/notification/list");
                        }}
                        className="text-xs font-semibold text-[#4fd8ff] hover:underline w-full text-center cursor-pointer"
                      >
                        View all notifications
                      </button>
                    </div>
                  </div>
                )}
              </div>

              {/* Profile Dropdown */}
              <div className="relative" ref={profileRef}>
                <button
                  type="button"
                  onClick={() => {
                    setProfileOpen((prev) => !prev);
                    setNotificationOpen(false);
                  }}
                  className="flex items-center gap-2.5 p-1.5 pr-3 bg-[#09132a] hover:bg-[#0e1d3d] rounded-2xl border border-[rgba(0,140,255,0.22)] transition-colors cursor-pointer outline-none"
                >
                  <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-[#4fd8ff] to-[#2f8bff] flex items-center justify-center text-[#040916] font-semibold text-xs">
                    <User className="w-4 h-4" />
                  </div>
                  <div className="hidden sm:block text-left">
                    <p className="text-xs font-semibold text-[#eaf6ff] leading-tight">
                      {admin?.fullname || "Admin"}
                    </p>
                    <p className="text-[10px] text-[#9db4d0]">Administrator</p>
                  </div>
                  <ChevronDown className="w-4 h-4 text-[#7089a8] hidden sm:block" />
                </button>

                {/* Dropdown Menu */}
                {profileOpen && (
                  <div className="absolute right-0 mt-2 w-56 bg-[#09132a] border border-[rgba(0,140,255,0.22)] rounded-2xl shadow-xl py-1 z-50 overflow-hidden">
                    <div className="px-4 py-3 flex items-center gap-3 border-b border-white/10 bg-[#0e1d3d]/70">
                      <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#4fd8ff] to-[#2f8bff] flex items-center justify-center text-[#040916] font-semibold text-xs">
                        {admin?.fullname?.charAt(0) || "A"}
                      </div>
                      <div className="min-w-0">
                        <p className="text-xs font-semibold text-[#eaf6ff] leading-none truncate">
                          {admin?.fullname || "Admin User"}
                        </p>
                        <p className="text-[11px] text-[#9db4d0] mt-1 truncate">
                          {admin?.email || "admin@example.com"}
                        </p>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        setProfileOpen(false);
                        navigate("/admin/profile");
                      }}
                      className="flex w-full items-center gap-3 px-4 py-2.5 text-xs text-[#c7d9ee] hover:bg-[#0e1d3d] transition-colors cursor-pointer"
                    >
                      <User className="w-4 h-4 text-[#9db4d0]" />
                      My Profile
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setProfileOpen(false);
                        navigate("/admin/settings");
                      }}
                      className="flex w-full items-center gap-3 px-4 py-2.5 text-xs text-[#c7d9ee] hover:bg-[#0e1d3d] transition-colors cursor-pointer"
                    >
                      <Settings className="w-4 h-4 text-[#9db4d0]" />
                      Settings
                    </button>

                    <div className="border-t border-white/10 my-1" />

                    <button
                      type="button"
                      onClick={handleLogout}
                      className="flex w-full items-center gap-3 px-4 py-2.5 text-xs text-rose-600 font-semibold hover:bg-rose-50 transition-colors cursor-pointer"
                    >
                      <LogOut className="w-4 h-4" />
                      Logout
                    </button>
                  </div>
                )}
              </div>
            </div>
          </header>

          {/* Main Content */}
          <main
            className="rounded-3xl overflow-x-auto bg-transparent"
            style={{ color: "var(--nw-text-primary)" }}
          >
            <Outlet />
          </main>
        </div>
      </div>
    </div>
  );
};

export default Layout;
