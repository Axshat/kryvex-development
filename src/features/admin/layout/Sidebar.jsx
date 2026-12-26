import { Disclosure } from "@headlessui/react";
import { Link } from "react-router-dom";
import { ChevronDown, ChevronLeft, X } from "lucide-react";
import { adminMenu } from "./adminMenu";

export default function Sidebar({
  isSidebarOpen,
  setIsSidebarOpen,
  isMobileMenuOpen,
  setIsMobileMenuOpen,
  activeTab,
  setActiveTab,
}) {
  return (
    <>
      {/* Mobile Overlay */}
      {isMobileMenuOpen && (
        <div
          className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-40 md:hidden"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}

      <aside
        className={`fixed top-0 left-0 h-full border-r backdrop-blur-2xl transition-all duration-300 z-50 font-sans
          ${isMobileMenuOpen ? "w-72" : isSidebarOpen ? "w-64" : "md:w-20"}
          ${isMobileMenuOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"}
        `}
        style={{
          backgroundColor: "rgba(9, 13, 26, 0.94)",
          borderColor: "var(--nw-border)",
          color: "var(--nw-text-primary)",
        }}
      >
        {/* Logo Section */}
        <div
          className="flex items-center justify-between px-4 py-4 border-b"
          style={{ borderColor: "var(--nw-border)" }}
        >
          <Link to="/admin/dashboard" className="flex items-center gap-2">
            <img src="/logo.png" className="w-12 h-12 object-contain" alt="TOKNIX Logo" />

            {(isSidebarOpen || isMobileMenuOpen) && (
              <span className="text-sm font-mono font-black nw-text-gradient uppercase tracking-widest">
                Admin Panel
              </span>
            )}
          </Link>
          <button
            onClick={() => setIsMobileMenuOpen(false)}
            className="md:hidden p-2 text-slate-400 hover:text-white hover:bg-white/[0.05] rounded-xl transition-all cursor-pointer border-none bg-transparent"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Toggle Button */}
        <button
          onClick={() => setIsSidebarOpen(!isSidebarOpen)}
          className="absolute top-24 -right-3.5 p-1.5 rounded-full hidden md:block shadow-lg hover:scale-110 transition-all duration-300 z-50 cursor-pointer border"
          style={{
            background: "linear-gradient(100deg, var(--nw-accent-primary), var(--nw-accent-secondary))",
            color: "var(--nw-bg-primary)",
            borderColor: "var(--nw-bg-primary)",
          }}
        >
          <ChevronLeft
            className={`w-3.5 h-3.5 transition-transform duration-300 ${isSidebarOpen ? "" : "rotate-180"
              }`}
          />
        </button>

        {/* Menu Items - No scrollbar */}
        <div className="flex flex-col h-full overflow-y-auto" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
          <ul className="flex flex-col gap-1 p-3">
            {adminMenu.map((menu, index) => {
              const isActive = activeTab === menu.name;
              const hasSubmenu = menu.submenu && menu.submenu.length > 0;

              return (
                <Disclosure key={index} as="div" defaultOpen={isActive}>
                  {({ open }) => (
                    <>
                      {!hasSubmenu ? (
                        <Link
                          to={menu.to}
                          className={`flex items-center w-full transition-all duration-300 group outline-none focus:outline-none focus:ring-0 ${isSidebarOpen || isMobileMenuOpen ? "px-3.5 py-2.5 rounded-2xl" : "p-2.5 justify-center rounded-2xl"
                            } ${isActive
                              ? "nw-glow-border font-bold"
                              : "hover:bg-white/[0.05] border border-transparent"
                            }`}
                          style={{
                            backgroundColor: isActive ? "rgba(var(--nw-accent-primary-rgb), 0.12)" : "transparent",
                            color: isActive ? "var(--nw-accent-primary)" : "var(--nw-text-secondary)",
                          }}
                          onClick={() => {
                            setActiveTab(menu.name);
                            if (isMobileMenuOpen) setIsMobileMenuOpen(false);
                          }}
                        >
                          <div className={`${isActive ? "text-white" : "text-slate-400 group-hover:text-slate-600"} transition-colors duration-200`}>
                            {menu.icon && <menu.icon className="w-5 h-5" />}
                          </div>
                          {(isSidebarOpen || isMobileMenuOpen) && (
                            <span className={`ml-3 text-[14px] transition-colors duration-200 ${isActive ? "text-white font-semibold" : "text-slate-600 group-hover:text-slate-800 font-medium"
                              }`}>
                              {menu.name}
                            </span>
                          )}
                        </Link>
                      ) : (
                        <>
                          <Disclosure.Button
                            className={`flex items-center w-full transition-all duration-300 group bg-transparent outline-none focus:outline-none focus:ring-0 cursor-pointer text-left ${isSidebarOpen || isMobileMenuOpen ? "px-3.5 py-2.5 rounded-2xl" : "p-2.5 justify-center rounded-2xl"
                              } ${isActive
                                ? "nw-glow-border font-bold"
                                : "hover:bg-white/[0.05] border border-transparent"
                              }`}
                            style={{
                              backgroundColor: isActive ? "rgba(var(--nw-accent-primary-rgb), 0.12)" : "transparent",
                              color: isActive ? "var(--nw-accent-primary)" : "var(--nw-text-secondary)",
                            }}
                            onClick={() => setActiveTab(menu.name)}
                          >
                            <div className={`${isActive ? "text-white" : "text-slate-400 group-hover:text-slate-600"} transition-colors duration-200`}>
                              {menu.icon && <menu.icon className="w-5 h-5" />}
                            </div>
                            {(isSidebarOpen || isMobileMenuOpen) && (
                              <span className={`ml-3 text-[14px] transition-colors duration-200 ${isActive ? "text-white font-semibold" : "text-slate-600 group-hover:text-slate-800 font-medium"
                                }`}>
                                {menu.name}
                              </span>
                            )}
                            {(isSidebarOpen || isMobileMenuOpen) && hasSubmenu && (
                              <ChevronDown
                                className={`w-4 h-4 ml-auto transition-transform duration-300 ${open ? "rotate-180" : ""
                                  } ${isActive ? "text-white" : "text-slate-400"}`}
                              />
                            )}
                          </Disclosure.Button>

                          {hasSubmenu && open && (isSidebarOpen || isMobileMenuOpen) && (
                            <Disclosure.Panel className="ml-6 mt-1 space-y-1">
                              {menu.submenu.map((submenu, subIndex) => (
                                <Link
                                  key={subIndex}
                                  to={submenu.to}
                                  className={`flex items-center gap-3 px-3 py-2 rounded-xl text-[13px] transition-all duration-200 outline-none focus:outline-none focus:ring-0 ${activeTab === submenu.name
                                    ? "bg-[linear-gradient(90deg,#0055FF,#00B4FF,#ED1C24)] text-white font-semibold shadow-sm"
                                    : "text-slate-500 hover:text-slate-800 hover:bg-slate-50 font-medium"
                                    }`}
                                  onClick={() => {
                                    setActiveTab(submenu.name);
                                    if (isMobileMenuOpen) setIsMobileMenuOpen(false);
                                  }}
                                >
                                  {submenu.icon && (
                                    <submenu.icon className="w-4 h-4" />
                                  )}
                                  <span>{submenu.name}</span>
                                </Link>
                              ))}
                            </Disclosure.Panel>
                          )}
                        </>
                      )}
                    </>
                  )}
                </Disclosure>
              );
            })}
          </ul>

          {/* Bottom Section */}
          <div className="mt-auto p-3 border-t" style={{ borderColor: "var(--nw-border)" }}>
            <div className={`flex items-center gap-3 rounded-2xl p-2.5 bg-white/[0.03] border border-white/10 ${isSidebarOpen || isMobileMenuOpen ? "" : "justify-center"}`}>
              <div
                className="w-8 h-8 rounded-xl flex items-center justify-center shadow-md font-black text-xs font-mono shrink-0"
                style={{
                  background: "linear-gradient(100deg, var(--nw-accent-primary), var(--nw-accent-secondary))",
                  color: "var(--nw-bg-primary)",
                }}
              >
                G
              </div>
              {(isSidebarOpen || isMobileMenuOpen) && (
                <div>
                  <p className="text-xs font-extrabold text-slate-100">Version 1.0.0</p>
                  <p className="text-[10px] text-slate-400 font-mono">© 2026 TOKNIX</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}