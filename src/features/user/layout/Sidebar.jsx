import { Disclosure } from "@headlessui/react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { ChevronLeft, ChevronDown, LogOut, X } from "lucide-react";
import { userMenus } from "./userMenu";
import { signoutuser } from "../../../redux/authSlice";

const tile = "bg-gradient-to-r from-[#4fd8ff] to-[#2f8bff] text-[#02040a] font-semibold shadow-[0_0_20px_rgba(79,216,255,0.25)]";
const idle = "text-[#9db4d0] hover:bg-[#0e1d3d] hover:text-[#eaf6ff]";

export default function Sidebar({ isSidebarOpen, setIsSidebarOpen, isMobileMenuOpen, setIsMobileMenuOpen }) {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const expanded = isSidebarOpen || isMobileMenuOpen;
  const close = () => setIsMobileMenuOpen(false);
  const row = `flex items-center gap-3 h-11 w-full rounded-2xl text-[13px] cursor-pointer transition-colors ${
    expanded ? "px-3" : "justify-center"
  }`;

  const handleLogout = () => {
    dispatch(signoutuser());
    navigate("/");
  };

  return (
    <aside
      className={`fixed left-3 top-3 bottom-3 z-50 flex flex-col rounded-[28px] bg-[#09132a] border border-[rgba(0,140,255,0.2)] transition-all duration-300 md:translate-x-0 ${
        isMobileMenuOpen ? "translate-x-0 w-64" : "-translate-x-[110%] w-64"
      } ${isSidebarOpen ? "md:w-64" : "md:w-[72px]"}`}
    >
      <button
        type="button"
        onClick={() => setIsSidebarOpen(!isSidebarOpen)}
        aria-label="Toggle sidebar"
        className="hidden md:flex absolute top-7 -right-3.5 w-6 h-6 items-center justify-center rounded-full bg-[#0e1d3d] border border-[rgba(79,216,255,0.35)] text-[#4fd8ff] shadow cursor-pointer hover:bg-[#4fd8ff] hover:text-[#02040a] transition-colors"
      >
        <ChevronLeft className={`w-3.5 h-3.5 ${isSidebarOpen ? "" : "rotate-180"}`} />
      </button>

      <div className="h-20 shrink-0 flex items-center justify-center relative px-2">
        <img src="/logo.png" alt="Kryvex" className="max-h-10 max-w-full object-contain" />
        {isMobileMenuOpen && (
          <button type="button" onClick={close} aria-label="Close menu" className="md:hidden absolute right-3 text-[#9db4d0] hover:text-[#eaf6ff]">
            <X className="w-5 h-5" />
          </button>
        )}
      </div>

      <nav className="flex-1 overflow-y-auto scrollbar-hide px-3 space-y-1.5">
        {userMenus.map((menu) => {
          const Icon = menu.icon;
          const subs = menu.submenu || [];
          const label = expanded && <span className="truncate">{menu.name}</span>;

          if (!subs.length) {
            return (
              <Link key={menu.name} to={menu.to} onClick={close} title={menu.name} aria-label={menu.name}
                className={`${row} ${pathname === menu.to ? `${tile} font-semibold` : idle}`}>
                <Icon className="w-[18px] h-[18px] shrink-0" />
                {label}
              </Link>
            );
          }

          const inside = subs.some((s) => pathname === s.to) || pathname === menu.to;
          return (
            <Disclosure key={menu.name} defaultOpen={inside}>
              {({ open }) => (
                <div>
                  <Disclosure.Button title={menu.name} aria-label={menu.name}
                    onClick={() => !expanded && setIsSidebarOpen(true)}
                    className={`${row} ${inside ? `${tile} font-semibold` : idle}`}>
                    <Icon className="w-[18px] h-[18px] shrink-0" />
                    {label}
                    {expanded && <ChevronDown className={`ml-auto w-4 h-4 ${open ? "rotate-180" : ""}`} />}
                  </Disclosure.Button>
                  {expanded && (
                    <Disclosure.Panel className="mt-1 ml-5 pl-3 border-l border-white/15 space-y-0.5">
                      {subs.map((s) => {
                        const SubIcon = s.icon;
                        return (
                          <Link key={s.name} to={s.to} onClick={close}
                            className={`flex items-center gap-2.5 truncate rounded-xl px-3 py-2 text-xs ${
                              pathname === s.to ? "bg-[#0e1d3d] text-[#4fd8ff] border border-[rgba(79,216,255,0.28)] font-semibold" : idle
                            }`}>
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
        <button type="button" onClick={handleLogout} title="Logout" aria-label="Logout" className={`${row} ${idle}`}>
          <LogOut className="w-[18px] h-[18px] shrink-0" />
          {expanded && <span>Logout</span>}
        </button>
      </div>
    </aside>
  );
}
