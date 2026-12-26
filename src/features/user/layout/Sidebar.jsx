import { Fragment } from "react";
import { Disclosure, Menu, Transition } from "@headlessui/react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { userMenus } from "./userMenu";
import {
  ChevronLeft,
  ChevronDown,
  X,
  User,
  LogOut,
  Sparkles,
} from "lucide-react";
import { signoutuser } from "../../../redux/authSlice";

export default function Sidebar({
  isSidebarOpen,
  setIsSidebarOpen,
  isMobileMenuOpen,
  setIsMobileMenuOpen,
  activeTab,
  setActiveTab,
}) {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { auth } = useSelector((state) => state.auth);
  const { myprofile: singleuser } = useSelector((state) => state.users);

  const handleLogout = () => {
    dispatch(signoutuser());
    navigate("/");
  };

  const expanded = isSidebarOpen || isMobileMenuOpen;

  return (
    <aside
      className={`fixed top-0 left-0 h-dvh flex flex-col z-50 border-r transition-all duration-300 backdrop-blur-2xl
        ${isMobileMenuOpen ? "translate-x-0 w-64" : "-translate-x-full w-64"} 
        md:translate-x-0 
        ${isSidebarOpen ? "md:w-64" : "md:w-[72px]"}
      `}
      style={{
        backgroundColor: "rgba(9, 13, 26, 0.94)",
        borderColor: "var(--nw-border-strong)",
        boxShadow: "12px 0 40px -10px rgba(0, 0, 0, 0.75)",
      }}
    >
      {/* Left Neon Edge Accent Line */}
      <div
        className="absolute top-0 left-0 w-[3px] h-full opacity-90"
        style={{
          background:
            "linear-gradient(180deg, var(--nw-accent-primary), var(--nw-accent-secondary), var(--nw-accent-tertiary))",
        }}
      />

      {/* Subtle Cyber Grid */}
      <div className="absolute inset-0 nw-cyber-grid opacity-20 pointer-events-none" />

      {/* Desktop Collapse Toggle */}
      <button
        onClick={() => setIsSidebarOpen(!isSidebarOpen)}
        aria-label="Toggle Sidebar"
        className="absolute top-6 -right-3.5 w-7 h-7 rounded-full border hidden md:flex items-center justify-center transition-all z-50 cursor-pointer hover:scale-110"
        style={{
          backgroundColor: "var(--nw-bg-elevated)",
          borderColor: "var(--nw-border-glow)",
          color: "var(--nw-accent-primary)",
          boxShadow: "var(--nw-shadow-mint)",
        }}
      >
        <ChevronLeft
          className={`w-4 h-4 transition-transform ${
            isSidebarOpen ? "" : "rotate-180"
          }`}
        />
      </button>

      <div className="relative z-10 flex flex-col h-full">
        {/* Brand Header */}
        <div
          className="relative flex items-center justify-center px-3.5 h-24 shrink-0 border-b"
          style={{ borderColor: "var(--nw-border)" }}
        >
          <div className="flex items-center justify-center min-w-0">
            <img
              src="/logo.png"
              className={expanded ? "h-14 w-auto object-contain" : "h-10 w-auto object-contain"}
              alt="TOKNIX Logo"
            />
          </div>

          {expanded && (
            <button
              onClick={() => setIsMobileMenuOpen(false)}
              className="md:hidden absolute right-3 top-1/2 -translate-y-1/2 p-1.5 rounded-lg text-slate-400 hover:text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          )}
        </div>

        {/* Navigation Menu */}
        <div className="flex-1 py-4 px-2.5 overflow-y-auto scrollbar-hide space-y-1.5">
          {userMenus.map((menu, index) => {
            const isActive = activeTab === menu.name;
            const hasSubmenu = menu.submenu && menu.submenu.length > 0;

            return (
              <Disclosure key={index} as="div" className="flex flex-col">
                {({ open }) => (
                  <>
                    {!hasSubmenu ? (
                      <Link
                        to={menu.to}
                        onClick={() => {
                          setActiveTab(menu.name);
                          if (isMobileMenuOpen) setIsMobileMenuOpen(false);
                        }}
                        className={`group relative flex items-center ${
                          expanded ? "gap-3 px-3" : "justify-center px-0"
                        } py-2.5 rounded-xl transition-all duration-200 ${
                          isActive
                            ? "nw-glow-border font-bold"
                            : "hover:bg-white/[0.05]"
                        }`}
                        style={{
                          backgroundColor: isActive
                            ? "rgba(var(--nw-accent-primary-rgb), 0.12)"
                            : "transparent",
                          color: isActive
                            ? "var(--nw-accent-primary)"
                            : "var(--nw-text-secondary)",
                        }}
                      >
                        <div
                          className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0 border transition-colors"
                          style={{
                            backgroundColor: isActive
                              ? "rgba(var(--nw-accent-primary-rgb), 0.15)"
                              : "rgba(255,255,255,0.03)",
                            borderColor: isActive
                              ? "rgba(var(--nw-accent-primary-rgb), 0.4)"
                              : "var(--nw-border)",
                            color: isActive
                              ? "var(--nw-accent-primary)"
                              : "var(--nw-text-secondary)",
                          }}
                        >
                          {menu.icon && <menu.icon className="w-4 h-4" />}
                        </div>

                        {expanded && (
                          <span className="text-[13px] tracking-wide whitespace-nowrap truncate">
                            {menu.name}
                          </span>
                        )}
                      </Link>
                    ) : (
                      <Disclosure.Button
                        onClick={() => {
                          setActiveTab(menu.name);
                          if (!expanded) setIsSidebarOpen(true);
                        }}
                        className={`group relative flex items-center ${
                          expanded ? "justify-between gap-3 px-3" : "justify-center px-0"
                        } py-2.5 rounded-xl transition-all duration-200 cursor-pointer w-full ${
                          isActive || open
                            ? "nw-glow-border font-bold"
                            : "hover:bg-white/[0.05]"
                        }`}
                        style={{
                          backgroundColor:
                            isActive || open
                              ? "rgba(var(--nw-accent-primary-rgb), 0.1)"
                              : "transparent",
                          color:
                            isActive || open
                              ? "var(--nw-accent-primary)"
                              : "var(--nw-text-secondary)",
                        }}
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <div
                            className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0 border"
                            style={{
                              backgroundColor:
                                isActive || open
                                  ? "rgba(var(--nw-accent-primary-rgb), 0.15)"
                                  : "rgba(255,255,255,0.03)",
                              borderColor:
                                isActive || open
                                  ? "rgba(var(--nw-accent-primary-rgb), 0.4)"
                                  : "var(--nw-border)",
                              color:
                                isActive || open
                                  ? "var(--nw-accent-primary)"
                                  : "var(--nw-text-secondary)",
                            }}
                          >
                            {menu.icon && <menu.icon className="w-4 h-4" />}
                          </div>

                          {expanded && (
                            <span className="text-[13px] tracking-wide whitespace-nowrap truncate">
                              {menu.name}
                            </span>
                          )}
                        </div>

                        {expanded && (
                          <ChevronDown
                            className={`w-4 h-4 shrink-0 transition-transform ${
                              open ? "rotate-180" : ""
                            }`}
                          />
                        )}
                      </Disclosure.Button>
                    )}

                    {/* Submenu Tree */}
                    {hasSubmenu && open && expanded && (
                      <Disclosure.Panel className="mt-1 ml-7 pl-3 border-l border-white/10 space-y-1">
                        {menu.submenu.map((submenu, subIndex) => {
                          const isSubActive = activeTab === submenu.name;
                          return (
                            <Link
                              key={subIndex}
                              to={submenu.to}
                              onClick={() => {
                                setActiveTab(submenu.name);
                                if (isMobileMenuOpen) setIsMobileMenuOpen(false);
                              }}
                              className="flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs transition-all"
                              style={{
                                backgroundColor: isSubActive
                                  ? "rgba(var(--nw-accent-secondary-rgb), 0.18)"
                                  : "transparent",
                                color: isSubActive
                                  ? "var(--nw-accent-primary)"
                                  : "var(--nw-text-muted)",
                                fontWeight: isSubActive ? 700 : 500,
                              }}
                            >
                              {submenu.icon && (
                                <submenu.icon className="w-3.5 h-3.5 shrink-0" />
                              )}
                              <span className="truncate">{submenu.name}</span>
                            </Link>
                          );
                        })}
                      </Disclosure.Panel>
                    )}
                  </>
                )}
              </Disclosure>
            );
          })}
        </div>

        {/* Bottom Profile & Logout Pod */}
        <div
          className="p-3 border-t space-y-2.5"
          style={{ borderColor: "var(--nw-border)" }}
        >
          <Menu as="div" className="relative">
            <Menu.Button
              className={`w-full flex items-center ${
                expanded ? "gap-3 p-2" : "justify-center p-2"
              } rounded-xl border transition-colors hover:bg-white/[0.04] cursor-pointer`}
              style={{
                backgroundColor: "rgba(15, 21, 38, 0.7)",
                borderColor: "var(--nw-border)",
              }}
            >
              <div
                className="relative w-9 h-9 rounded-lg flex items-center justify-center shrink-0 border"
                style={{
                  backgroundColor: "rgba(var(--nw-accent-primary-rgb), 0.12)",
                  borderColor: "rgba(var(--nw-accent-primary-rgb), 0.3)",
                  color: "var(--nw-accent-primary)",
                }}
              >
                <User className="w-4 h-4" />
                <span
                  className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full border-2 border-[#090d1a]"
                  style={{ backgroundColor: "var(--nw-accent-primary)" }}
                />
              </div>

              {expanded && (
                <div className="min-w-0 text-left flex-1">
                  <p
                    className="text-xs font-bold truncate"
                    style={{ color: "var(--nw-text-primary)" }}
                  >
                    {singleuser?.fullname || "User Name"}
                  </p>
                  <p
                    className="text-[10px] font-mono truncate"
                    style={{ color: "var(--nw-text-muted)" }}
                  >
                    Profile & Settings
                  </p>
                </div>
              )}
            </Menu.Button>

            <Transition
              as={Fragment}
              enter="transition duration-200 ease-out"
              enterFrom="transform scale-95 opacity-0 translate-y-2"
              enterTo="transform scale-100 opacity-100 translate-y-0"
              leave="transition duration-150 ease-in"
              leaveFrom="transform scale-100 opacity-100 translate-y-0"
              leaveTo="transform scale-95 opacity-0 translate-y-2"
            >
              <Menu.Items
                className={`absolute z-50 w-56 rounded-2xl nw-glass p-2 focus:outline-none ${
                  expanded ? "bottom-[110%] left-0" : "left-[76px] bottom-0"
                }`}
              >
                <div className="px-3 py-2.5 border-b border-white/10 mb-1">
                  <p
                    className="text-xs font-bold truncate"
                    style={{ color: "var(--nw-text-primary)" }}
                  >
                    {singleuser?.fullname || "User Name"}
                  </p>
                  <p
                    className="text-[10px] font-mono truncate mt-0.5"
                    style={{ color: "var(--nw-text-muted)" }}
                  >
                    {singleuser?.email || "user@vault.xyz"}
                  </p>
                </div>
                <Menu.Item>
                  {({ active }) => (
                    <Link
                      to={
                        auth?.id || singleuser?.id
                          ? `/user/profile/${auth?.id || singleuser?.id}`
                          : "/user/profile"
                      }
                      className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold transition-colors"
                      style={{
                        backgroundColor: active
                          ? "rgba(var(--nw-accent-primary-rgb), 0.14)"
                          : "transparent",
                        color: active
                          ? "var(--nw-accent-primary)"
                          : "var(--nw-text-secondary)",
                      }}
                    >
                      <User className="w-4 h-4" /> Edit Profile
                    </Link>
                  )}
                </Menu.Item>
              </Menu.Items>
            </Transition>
          </Menu>

          <button
            onClick={handleLogout}
            className={`w-full flex items-center ${
              expanded ? "gap-3 px-3" : "justify-center px-0"
            } py-2 rounded-xl text-xs font-mono font-bold transition-colors hover:bg-rose-500/15 text-rose-400 cursor-pointer`}
          >
            <LogOut className="w-4 h-4 shrink-0" />
            {expanded && <span>Disconnect / Logout</span>}
          </button>
        </div>
      </div>
    </aside>
  );
}
