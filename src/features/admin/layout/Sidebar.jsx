import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { ChevronDown, ChevronLeft, LogOut, X } from "lucide-react";
import { adminMenuSections } from "./adminMenu";

const activeRow = "bg-gradient-to-r from-[#4fd8ff] to-[#2f8bff] text-[#02040a] font-semibold shadow-[0_0_18px_rgba(79,216,255,0.2)]";
const idleRow = "text-[#a6bad2] hover:bg-white/5 hover:text-[#eaf6ff]";
const subRow = "flex items-center gap-2.5 rounded-xl px-3 py-2 text-xs transition-colors";

function isCurrentPage(pathname, to) {
  return pathname === to || pathname.startsWith(`${to}/`);
}

export default function Sidebar({
  isSidebarOpen,
  setIsSidebarOpen,
  isMobileMenuOpen,
  setIsMobileMenuOpen,
  onLogout,
}) {
  const { pathname } = useLocation();
  const expanded = isSidebarOpen || isMobileMenuOpen;
  const currentGroup = adminMenuSections.flatMap((section) => section.menus)
    .find((menu) => menu.submenu?.some((item) => isCurrentPage(pathname, item.to)))?.name;
  const [groupState, setGroupState] = useState({ pathname, name: currentGroup });
  const openGroup = groupState.pathname === pathname ? groupState.name : currentGroup;
  const close = () => setIsMobileMenuOpen(false);
  const row = `flex min-h-11 w-full items-center gap-3 rounded-xl text-[13px] transition-colors ${expanded ? "px-3" : "justify-center"}`;

  useEffect(() => {
    if (!isMobileMenuOpen) return;
    const handleKeyDown = (event) => {
      if (event.key === "Escape") setIsMobileMenuOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isMobileMenuOpen, setIsMobileMenuOpen]);

  const handleGroup = (name) => {
    if (!expanded) setIsSidebarOpen(true);
    setGroupState({ pathname, name: expanded && openGroup === name ? null : name });
  };

  return (
    <>
      {isMobileMenuOpen && (
        <button type="button" aria-label="Close navigation overlay"
          className="fixed inset-0 z-40 bg-black/50 md:hidden" onClick={close} />
      )}
      <aside aria-label="Admin sidebar"
        className={`fixed bottom-3 left-3 top-3 z-50 flex flex-col rounded-[26px] border border-[#173153] bg-[#09132a] shadow-[0_20px_60px_rgba(0,0,0,0.4)] transition-[width,transform] duration-300 md:visible md:translate-x-0 ${
          isMobileMenuOpen ? "visible w-64 translate-x-0" : "invisible w-64 -translate-x-[110%]"
        } ${isSidebarOpen ? "md:w-64" : "md:w-[72px]"}`}>
        <button type="button" onClick={() => setIsSidebarOpen(!isSidebarOpen)}
          aria-label={isSidebarOpen ? "Collapse sidebar" : "Expand sidebar"} aria-expanded={isSidebarOpen}
          className="absolute -right-3 top-7 hidden h-6 w-6 cursor-pointer items-center justify-center rounded-full border border-[#285477] bg-[#0e1d3d] text-[#4fd8ff] shadow transition-colors hover:bg-[#4fd8ff] hover:text-[#02040a] md:flex">
          <ChevronLeft className={`h-3.5 w-3.5 transition-transform ${isSidebarOpen ? "" : "rotate-180"}`} />
        </button>

        <div className="relative flex h-20 shrink-0 items-center justify-center border-b border-white/5 px-3">
          <Link to="/admin/dashboard" onClick={close} aria-label="Kryvex admin dashboard"
            className="flex min-w-0 items-center justify-center">
            <img src="/logo.png" alt="Kryvex" className="max-h-10 max-w-full object-contain" />
          </Link>
          {isMobileMenuOpen && (
            <button type="button" onClick={close} aria-label="Close menu"
              className="absolute right-3 text-[#9db4d0] hover:text-white md:hidden">
              <X className="h-5 w-5" />
            </button>
          )}
        </div>

        <nav aria-label="Admin navigation" className="min-h-0 flex-1 overflow-y-auto sidebar-menu-scrollbar px-3 py-3">
          {adminMenuSections.map((section, index) => (
            <div key={section.name} className={`space-y-1 ${index ? "mt-4" : ""}`}>
              {expanded ? (
                <p className="px-3 pb-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#718aa8]">{section.name}</p>
              ) : index > 0 && <div className="mx-2 mb-2 border-t border-white/10" />}
              {section.menus.map((menu) => {
                const Icon = menu.icon;
                const subs = menu.submenu || [];
                if (!subs.length) {
                  const active = isCurrentPage(pathname, menu.to);
                  return (
                    <Link key={menu.name} to={menu.to} onClick={close} title={menu.name}
                      aria-label={menu.name} aria-current={active ? "page" : undefined}
                      className={`${row} ${active ? activeRow : idleRow}`}>
                      <Icon className="h-[18px] w-[18px] shrink-0" />
                      {expanded && <span className="truncate">{menu.name}</span>}
                    </Link>
                  );
                }
                const inside = subs.some((item) => isCurrentPage(pathname, item.to));
                const open = openGroup === menu.name;
                return (
                  <div key={menu.name}>
                    <button type="button" title={menu.name} aria-label={menu.name} aria-expanded={expanded && open}
                      onClick={() => handleGroup(menu.name)}
                      className={`${row} cursor-pointer ${inside ? "bg-[#4fd8ff]/10 font-semibold text-[#4fd8ff]" : idleRow}`}>
                      <Icon className="h-[18px] w-[18px] shrink-0" />
                      {expanded && <><span className="truncate">{menu.name}</span>
                        <ChevronDown className={`ml-auto h-4 w-4 shrink-0 transition-transform ${open ? "rotate-180" : ""}`} /></>}
                    </button>
                    {expanded && open && (
                      <div className="ml-5 mt-1 space-y-0.5 border-l border-[#244362] pl-3">
                        {subs.map((item) => {
                          const SubIcon = item.icon;
                          const active = isCurrentPage(pathname, item.to);
                          return (
                            <Link key={item.name} to={item.to} onClick={close} aria-current={active ? "page" : undefined}
                              className={`${subRow} ${active ? "bg-[#4fd8ff]/10 font-semibold text-[#4fd8ff]" : idleRow}`}>
                              {SubIcon && <SubIcon className="h-3.5 w-3.5 shrink-0" />}
                              <span className="truncate">{item.name}</span>
                            </Link>
                          );
                        })}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          ))}
        </nav>

        <div className="shrink-0 border-t border-white/5 p-3">
          <button type="button" onClick={onLogout} title="Logout" aria-label="Logout"
            className={`${row} cursor-pointer border border-red-500/30 bg-red-500/10 font-semibold text-red-400 hover:bg-red-500 hover:text-white`}>
            <LogOut className="h-[18px] w-[18px] shrink-0" />
            {expanded && <span>Logout</span>}
          </button>
        </div>
      </aside>
    </>
  );
}
