import { Disclosure } from "@headlessui/react";
import { Link, useLocation } from "react-router-dom";
import { ChevronDown, ChevronLeft, X } from "lucide-react";
import { adminMenu } from "./adminMenu";

const tile = "bg-gradient-to-br from-[#4fd8ff] to-[#2f8bff] text-[#040916]";
const idle = "text-[#9db4d0] hover:bg-white/5 hover:text-[#eaf6ff]";

export default function Sidebar({
  isSidebarOpen,
  setIsSidebarOpen,
  isMobileMenuOpen,
  setIsMobileMenuOpen,
  activeTab,
  setActiveTab,
}) {
  const { pathname } = useLocation();
  const expanded = isSidebarOpen || isMobileMenuOpen;
  const close = () => setIsMobileMenuOpen(false);
  const row = `flex items-center gap-3 h-11 w-full rounded-2xl text-[13px] cursor-pointer transition-colors ${
    expanded ? "px-3" : "justify-center"
  }`;

  return (
    <>
      {isMobileMenuOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/40 md:hidden"
          onClick={close}
        />
      )}

      <aside
        className={`fixed left-3 top-3 bottom-3 z-50 flex flex-col rounded-[28px] bg-[#09132a] border border-[rgba(0,140,255,0.22)] shadow-[0_20px_60px_rgba(0,0,0,0.45)] transition-all duration-300 md:translate-x-0 ${
          isMobileMenuOpen ? "translate-x-0 w-64" : "-translate-x-[110%] w-64"
        } ${isSidebarOpen ? "md:w-64" : "md:w-[72px]"}`}
      >
        <button
          type="button"
          onClick={() => setIsSidebarOpen(!isSidebarOpen)}
          aria-label="Toggle sidebar"
          className="hidden md:flex absolute top-7 -right-3.5 w-6 h-6 items-center justify-center rounded-full bg-[#0e1d3d] border border-[rgba(0,140,255,0.3)] text-[#4fd8ff] shadow cursor-pointer"
        >
          <ChevronLeft className={`w-3.5 h-3.5 ${isSidebarOpen ? "" : "rotate-180"}`} />
        </button>

        <div className="h-20 shrink-0 flex items-center justify-center relative px-2">
          <Link to="/admin/dashboard" className="flex items-center justify-center">
            <img src="/logo.png" alt="Kryvex" className="max-h-10 max-w-full object-contain" />
          </Link>
          {isMobileMenuOpen && (
            <button
              type="button"
              onClick={close}
              aria-label="Close menu"
              className="md:hidden absolute right-3 text-[#9db4d0] hover:text-[#eaf6ff] cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          )}
        </div>

        <nav className="flex-1 overflow-y-auto scrollbar-hide px-3 space-y-1.5">
          {adminMenu.map((menu) => {
            const Icon = menu.icon;
            const subs = menu.submenu || [];
            const label = expanded && <span className="truncate">{menu.name}</span>;

            if (!subs.length) {
              const isActive = activeTab === menu.name || pathname === menu.to;
              return (
                <Link
                  key={menu.name}
                  to={menu.to}
                  title={menu.name}
                  aria-label={menu.name}
                  onClick={() => {
                    setActiveTab(menu.name);
                    if (isMobileMenuOpen) close();
                  }}
                  className={`${row} ${isActive ? `${tile} font-semibold` : idle}`}
                >
                  {Icon && <Icon className="w-[18px] h-[18px] shrink-0" />}
                  {label}
                </Link>
              );
            }

            const inside =
              activeTab === menu.name ||
              subs.some((s) => activeTab === s.name || pathname === s.to) ||
              pathname === menu.to;

            return (
              <Disclosure key={menu.name} defaultOpen={inside}>
                {({ open }) => (
                  <div>
                    <Disclosure.Button
                      title={menu.name}
                      aria-label={menu.name}
                      onClick={() => {
                        setActiveTab(menu.name);
                        if (!expanded) setIsSidebarOpen(true);
                      }}
                      className={`${row} ${inside ? `${tile} font-semibold` : idle}`}
                    >
                      {Icon && <Icon className="w-[18px] h-[18px] shrink-0" />}
                      {label}
                      {expanded && (
                        <ChevronDown className={`ml-auto w-4 h-4 ${open ? "rotate-180" : ""}`} />
                      )}
                    </Disclosure.Button>
                    {expanded && (
                      <Disclosure.Panel className="mt-1 ml-5 pl-3 border-l border-white/15 space-y-0.5">
                        {subs.map((s) => {
                          const SubIcon = s.icon;
                          const subActive = activeTab === s.name || pathname === s.to;
                          return (
                            <Link
                              key={s.name}
                              to={s.to}
                              onClick={() => {
                                setActiveTab(s.name);
                                if (isMobileMenuOpen) close();
                              }}
                              className={`flex items-center gap-2.5 truncate rounded-xl px-3 py-2 text-xs ${
                                subActive ? "bg-[#4fd8ff]/10 text-[#4fd8ff] font-semibold" : idle
                              }`}
                            >
                              {SubIcon && <SubIcon className="w-3.5 h-3.5 shrink-0" />}
                              <span className="truncate">{s.name}</span>
                            </Link>
                          );
                        })}
                      </Disclosure.Panel>
                    )}
                  </div>
                )}
              </Disclosure>
            );
          })}
        </nav>

        <div className="p-3">
          <div
            className={`flex items-center gap-3 rounded-2xl p-2.5 bg-[#0e1d3d]/70 border border-white/5 ${
              expanded ? "" : "justify-center"
            }`}
          >
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-[#4fd8ff] to-[#2f8bff] text-[#040916] flex items-center justify-center font-bold text-xs shrink-0">
              A
            </div>
            {expanded && (
              <div className="min-w-0">
                <p className="text-xs font-semibold text-white truncate">Version 1.0.0</p>
                <p className="text-[10px] text-[#9db4d0] truncate">© 2026 Kryvex</p>
              </div>
            )}
          </div>
        </div>
      </aside>
    </>
  );
}
