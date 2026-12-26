import { useState, useEffect, useRef } from "react";
import { Outlet, useNavigate } from "react-router-dom";
import Sidebar from "./Sidebar";
import {
  Menu,
  User,
  LogOut,
  HomeIcon,
  Bell,
  Settings,
  ChevronDown,
  Shield,
} from "lucide-react";
import { useSelector, useDispatch } from "react-redux";
import { signoutadmin } from "../../../redux/authSlice";

export const Layout = ({ PageName }) => {
  const navigate = useNavigate();
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("Dashboard");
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
    <div
      className="nweb-user-shell flex h-screen font-sans relative overflow-hidden"
      style={{
        backgroundColor: "var(--nw-bg-primary)",
        color: "var(--nw-text-primary)",
      }}
    >
      {/* Ambient Crypto Glows */}
      <div
        className="pointer-events-none fixed -top-40 left-60 w-[440px] h-[440px] rounded-full blur-[150px] opacity-15 z-0"
        style={{ background: "var(--nw-accent-primary)" }}
      />
      <div
        className="pointer-events-none fixed -bottom-40 right-0 w-[440px] h-[440px] rounded-full blur-[160px] opacity-15 z-0"
        style={{ background: "var(--nw-accent-secondary)" }}
      />

      {/* Sidebar */}
      <Sidebar
        isSidebarOpen={isSidebarOpen}
        setIsSidebarOpen={setIsSidebarOpen}
        isMobileMenuOpen={isMobileMenuOpen}
        setIsMobileMenuOpen={setIsMobileMenuOpen}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      />

      {/* Main Content Area */}
      <div
        className={`relative z-10 flex flex-col flex-1 transition-all duration-300 overflow-x-hidden ${
          isSidebarOpen && !isMobileMenuOpen ? "md:ml-64" : "md:ml-20"
        }`}
      >
        {/* Header */}
        <header
          className="sticky top-0 z-30 flex justify-between items-center w-full backdrop-blur-xl border-b px-4 py-2.5"
          style={{
            backgroundColor: "rgba(9, 13, 26, 0.85)",
            borderColor: "var(--nw-border)",
          }}
        >
          {/* Left Section */}
          <nav aria-label="Breadcrumb" className="flex items-center gap-3">
            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2 text-slate-400 hover:text-cyan-300 hover:bg-white/[0.05] rounded-xl transition-all"
            >
              <Menu className="w-5 h-5" />
            </button>

            {/* Breadcrumb */}
            <div className="hidden md:flex items-center gap-2.5 text-xs font-mono font-semibold">
              <div className="p-1.5 rounded-xl bg-cyan-500/10 border border-cyan-400/25 text-cyan-300">
                <HomeIcon className="w-4 h-4" />
              </div>
              <span className="text-slate-400">Admin</span>
              <span className="text-slate-600">/</span>
              <span className="font-bold text-slate-100 uppercase tracking-wider">
                {PageName || "Dashboard"}
              </span>
            </div>
          </nav>

          {/* Right Section */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Notification Bell */}
            <div className="relative" ref={notificationRef}>
              <button
                onClick={() => {
                  setNotificationOpen((prev) => !prev);
                  setProfileOpen(false);
                }}
                className="relative p-2 text-slate-400 hover:text-cyan-300 hover:bg-[#131b33] rounded-xl transition-all cursor-pointer"
              >
                <Bell className="w-5 h-5" />
                <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-cyan-400 animate-ping" />
              </button>

              {/* Notification Dropdown */}
              {notificationOpen && (
                <div className="absolute right-0 mt-2 w-80 bg-[#0b1020] rounded-2xl shadow-2xl border border-cyan-400/20 z-50 overflow-hidden font-sans">
                  <div className="p-4 border-b border-slate-800 bg-[#11182c]">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-slate-100">
                      Notifications
                    </h3>
                  </div>
                  <div className="max-h-96 overflow-y-auto divide-y divide-slate-800/80">
                    {notifications.map((notif) => (
                      <div
                        key={notif.id}
                        className={`p-3.5 hover:bg-[#17213a] transition-colors cursor-pointer ${
                          !notif.read ? "bg-cyan-500/10" : "bg-transparent"
                        }`}
                      >
                        <p className="text-xs font-bold text-slate-100">{notif.title}</p>
                        <p className="text-[10px] text-slate-400 mt-1">{notif.time}</p>
                      </div>
                    ))}
                  </div>
                  <div className="p-3 border-t border-slate-800 bg-[#11182c]">
                    <button
                      onClick={() => {
                        setNotificationOpen(false);
                        navigate("/admin/notification/list");
                      }}
                      className="text-xs font-bold text-cyan-400 hover:text-cyan-300 hover:underline w-full text-center bg-transparent border-none outline-none cursor-pointer"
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
                onClick={() => {
                  setProfileOpen((prev) => !prev);
                  setNotificationOpen(false);
                }}
                className="flex items-center gap-2.5 p-1.5 pr-3 bg-[#11182c] hover:bg-[#17213a] rounded-2xl border border-cyan-400/20 transition-all cursor-pointer outline-none focus:outline-none focus:ring-0"
              >
                <div className="w-8 h-8 rounded-xl bg-[linear-gradient(90deg,#0055FF,#00B4FF,#ED1C24)] flex items-center justify-center text-white font-black text-xs font-heading shadow-md">
                  <User className="w-4 h-4 text-white" />
                </div>
                <div className="hidden sm:block text-left font-sans">
                  <p className="text-xs font-bold text-slate-100 leading-tight">{admin?.fullname || "Admin"}</p>
                  <p className="text-[10px] text-slate-400">Administrator</p>
                </div>
                <ChevronDown className="w-4 h-4 text-slate-400 hidden sm:block" />
              </button>

              {/* Dropdown Menu */}
              {profileOpen && (
                <div className="absolute right-0 mt-2 w-56 bg-[#0b1020] border border-cyan-400/20 rounded-2xl shadow-2xl py-1 z-50 overflow-hidden font-sans">
                  <div className="px-4 py-3 flex items-center gap-3 border-b border-slate-800 bg-[#11182c]">
                    <div className="w-9 h-9 rounded-xl bg-[linear-gradient(90deg,#0055FF,#00B4FF,#ED1C24)] flex items-center justify-center text-white font-black text-xs shadow-sm">
                      {admin?.fullname?.charAt(0) || "A"}
                    </div>
                    <div>
                      <p className="text-xs font-bold text-slate-100 leading-none">{admin?.fullname || "Admin User"}</p>
                      <p className="text-[10px] text-slate-400 mt-1.5 truncate max-w-[130px]">{admin?.email || "admin@example.com"}</p>
                    </div>
                  </div>

                  <button
                    onClick={() => {
                      setProfileOpen(false);
                      navigate("/admin/profile");
                    }}
                    className="flex w-full items-center gap-3 px-4 py-2.5 text-xs text-slate-300 hover:text-slate-100 hover:bg-[#17213a] transition-colors bg-transparent border-none outline-none cursor-pointer"
                  >
                    <User className="w-4 h-4 text-cyan-400" />
                    My Profile
                  </button>

                  <button
                    onClick={() => {
                      setProfileOpen(false);
                      navigate("/admin/settings");
                    }}
                    className="flex w-full items-center gap-3 px-4 py-2.5 text-xs text-slate-300 hover:text-slate-100 hover:bg-[#17213a] transition-colors bg-transparent border-none outline-none cursor-pointer"
                  >
                    <Settings className="w-4 h-4 text-rose-400" />
                    Settings
                  </button>

                  <div className="border-t border-slate-800 my-1"></div>

                  <button
                    onClick={handleLogout}
                    className="flex w-full items-center gap-3 px-4 py-2.5 text-xs text-rose-400 font-bold hover:bg-rose-500/15 transition-colors bg-transparent border-none outline-none cursor-pointer"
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
        <main className="flex-1 overflow-y-auto custom-scrollbar bg-transparent">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default Layout;