import { Disclosure } from "@headlessui/react";
import { Bell, Menu, ChevronRight, Home } from "lucide-react";
import { useState } from "react";

export const Header = ({ setSidebarOpen, PageName }) => {
  const [notificationOpen, setNotificationOpen] = useState(false);

  // Sample notifications
  const notifications = [
    { id: 1, title: "New user registered", time: "2 min ago", read: false },
    { id: 2, title: "Deposit request pending", time: "15 min ago", read: false },
    { id: 3, title: "Withdrawal completed", time: "1 hour ago", read: true },
  ];

  return (
    <>
      {/* Top Navigation Bar */}
      <Disclosure as="nav" className="bg-[#070b16] border-b border-white/10 font-sans">
        <div className="max-w-full">
          <div className="flex items-center justify-between h-16 px-4 sm:px-6">
            {/* Mobile Menu Button - Left Side */}
            <div className="flex items-center lg:hidden">
              <button
                type="button"
                onClick={() => setSidebarOpen(true)}
                className="p-2 text-muted hover:text-ink hover:bg-white/5 rounded-xl transition-all"
              >
                <span className="sr-only">Open sidebar</span>
                <Menu className="h-6 w-6" />
              </button>
            </div>

            {/* Right Side Icons */}
            <div className="flex items-center gap-3 ml-auto">
              {/* Notification Button */}
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setNotificationOpen(!notificationOpen)}
                  className="relative p-2 text-muted hover:text-ink hover:bg-white/5 rounded-xl transition-all cursor-pointer"
                >
                  <Bell className="w-5 h-5" />
                  <span className="absolute top-1.5 right-1.5 block h-2 w-2 rounded-full bg-bull-light animate-ping" />
                </button>

                {/* Notification Dropdown */}
                {notificationOpen && (
                  <div className="absolute right-0 mt-2 w-80 bg-[#070b16] rounded-2xl shadow-2xl border border-white/10 z-50 overflow-hidden font-mono">
                    <div className="p-4 border-b border-white/10 bg-[#060a14]">
                      <h3 className="text-xs font-bold uppercase tracking-wider text-ink">Notifications</h3>
                    </div>
                    <div className="max-h-96 overflow-y-auto divide-y divide-white/5">
                      {notifications.map((notif) => (
                        <div key={notif.id} className={`p-3.5 hover:bg-white/[0.02] transition-colors cursor-pointer ${!notif.read ? 'bg-bull/10' : ''}`}>
                          <p className="text-xs font-bold text-ink">{notif.title}</p>
                          <p className="text-[10px] text-muted mt-1">{notif.time}</p>
                        </div>
                      ))}
                    </div>
                    <div className="p-3 border-t border-white/10 bg-[#060a14]">
                      <button className="text-xs font-bold text-bull-light hover:underline w-full text-center bg-transparent border-none outline-none cursor-pointer">
                        View all notifications
                      </button>
                    </div>
                  </div>
                )}
              </div>

              {/* User Avatar */}
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-2xl bg-gradient-to-r from-bull via-bull-light to-[#2f8bff] flex items-center justify-center shadow-lg text-abyss font-black text-xs font-heading">
                  A
                </div>
                <div className="hidden sm:block">
                  <p className="text-xs font-mono font-bold text-ink leading-tight">Admin User</p>
                  <p className="text-[10px] font-mono text-muted">Administrator</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Disclosure>

      {/* Breadcrumb Header */}
      <header className="relative bg-[#060a14]/95 backdrop-blur-md border-b border-white/10 font-sans">
        <div className="px-4 py-3 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
          <nav aria-label="Breadcrumb" className="flex items-center text-xs font-mono">
            <ol className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-[#0b101d] border border-white/10">
              <li className="flex items-center gap-1.5 text-slate-400">
                <Home className="w-3.5 h-3.5 text-cyan-400" />
                <span className="font-semibold">Admin</span>
              </li>
              <li aria-hidden="true">
                <ChevronRight className="w-3.5 h-3.5 text-slate-600" />
              </li>
              <li className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 shadow-[0_0_8px_rgba(34,211,238,0.8)]" />
                <span className="text-cyan-300 font-black uppercase tracking-wider">
                  {PageName}
                </span>
              </li>
            </ol>
          </nav>
          <span className="hidden sm:inline-flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-widest text-slate-500">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
            System Online
          </span>
        </div>
      </header>
    </>
  );
};

export const HeaderSimple = ({ setSidebarOpen, PageName }) => {
  return (
    <>
      <Disclosure as="nav" className="bg-[#070b16] border-b border-white/10 font-sans">
        <div className="max-w-full">
          <div className="flex items-center justify-between h-14 px-4 sm:px-6">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="p-2 text-muted hover:text-ink hover:bg-white/5 rounded-xl transition-all lg:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>

            <div className="flex items-center gap-2 lg:hidden">
              <div className="w-6 h-6 rounded-xl bg-gradient-to-r from-bull to-[#2f8bff] flex items-center justify-center text-abyss font-black text-[10px]">
                A
              </div>
              <span className="text-ink text-xs font-mono font-bold">{PageName}</span>
            </div>

            <div className="flex items-center gap-2">
              <button className="relative p-2 text-muted hover:text-ink hover:bg-white/5 rounded-xl transition-all">
                <Bell className="w-4 h-4" />
                <span className="absolute top-1.5 right-1.5 block h-1.5 w-1.5 rounded-full bg-bull-light" />
              </button>

              <div className="w-7 h-7 rounded-xl bg-gradient-to-r from-bull to-[#2f8bff] flex items-center justify-center text-abyss font-bold text-xs">
                AD
              </div>
            </div>
          </div>
        </div>
      </Disclosure>

      <header className="relative bg-[#060a14]/95 backdrop-blur-md border-b border-white/10 font-sans">
        <div className="px-4 py-2.5 sm:px-6">
          <nav aria-label="Breadcrumb" className="flex items-center text-xs font-mono">
            <ol className="flex items-center gap-2 px-3 py-1 rounded-xl bg-[#0b101d] border border-white/10">
              <li className="flex items-center gap-1.5 text-slate-400">
                <Home className="w-3.5 h-3.5 text-cyan-400" />
                <span className="font-semibold">Admin</span>
              </li>
              <li aria-hidden="true">
                <ChevronRight className="w-3.5 h-3.5 text-slate-600" />
              </li>
              <li className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
                <span className="text-cyan-300 font-black uppercase tracking-wider">{PageName}</span>
              </li>
            </ol>
          </nav>
        </div>
      </header>
    </>
  );
};

export default Header;
