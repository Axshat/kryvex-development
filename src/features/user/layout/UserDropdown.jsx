import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { signoutuser } from "@/redux/authSlice";
import { Menu, MenuButton, MenuItems, MenuItem } from "@headlessui/react";
import { User, Settings, LogOut, ChevronDown } from "lucide-react";

const UserDropdown = ({ user }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  /* =======================
     LOGOUT BUTTON
  ======================= */
  const handleLogout = async () => {
    localStorage.clear(); // Clear localStorage
    await dispatch(signoutuser());
    navigate("/login");
  };

  /* =======================
     WINDOW / TAB CLOSE
  ======================= */
  useEffect(() => {
    const handleWindowClose = () => {
      localStorage.clear(); // Clear localStorage on close
    };

    window.addEventListener("beforeunload", handleWindowClose);

    return () => {
      window.removeEventListener("beforeunload", handleWindowClose);
    };
  }, []);

  return (
    <Menu as="div" className="relative inline-block text-left">
      <MenuButton className="flex items-center space-x-3 rounded-xl bg-app-surface border border-app-border px-4 py-2 hover:border-app-border-strong hover:bg-app-surface-2 transition-all duration-300 shadow-sm group focus:outline-none cursor-pointer">
        <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-app-gold-dim border border-app-gold/20 text-app-gold group-hover:brightness-110 transition-all">
          <User className="h-4 w-4" />
        </div>
        <span className="text-sm font-semibold text-app-text group-hover:text-white transition-colors duration-300">
          {user?.username || "User"}
        </span>
        <ChevronDown className="h-4 w-4 text-app-text-muted group-hover:text-app-text transition-colors duration-300" />
      </MenuButton>

      <MenuItems className="absolute right-0 mt-2.5 w-56 origin-top-right rounded-2xl bg-app-surface backdrop-blur-xl shadow-[0_10px_30px_rgba(0,0,0,0.5)] border border-app-border focus:outline-none z-50 overflow-hidden">
        {/* User Info Header */}
        <div className="px-4 py-3 border-b border-app-border bg-app-surface-2">
          <p className="text-sm font-bold truncate text-app-text">
            {user?.username || "User"}
          </p>
          <p className="text-xs truncate text-app-text-muted">
            {user?.email || "user@email.com"}
          </p>
        </div>

        {/* Action Items */}
        <div className="p-1.5 space-y-1 font-mono text-xs">
          <MenuItem>
            {({ active }) => (
              <button
                onClick={() => navigate(user?.id ? `/user/profile/${user.id}` : "/user/profile")}
                className={`${
                  active
                    ? "bg-bull/15 text-bull-light border-bull/30"
                    : "text-muted border-transparent hover:text-ink hover:bg-white/5"
                } flex w-full items-center px-3.5 py-2.5 text-xs font-bold uppercase tracking-wider rounded-xl border transition-all cursor-pointer`}
              >
                <Settings className="mr-2.5 h-4 w-4 text-bull-light" />
                Account Settings
              </button>
            )}
          </MenuItem>

          <MenuItem>
            {({ active }) => (
              <button
                onClick={handleLogout}
                className={`${
                  active
                    ? "bg-bear/15 text-bear border-bear/30"
                    : "text-bear border-transparent hover:bg-bear/10"
                } flex w-full items-center px-3.5 py-2.5 text-xs font-bold uppercase tracking-wider rounded-xl border transition-all cursor-pointer`}
              >
                <LogOut className="mr-2.5 h-4 w-4" />
                Logout
              </button>
            )}
          </MenuItem>
        </div>
      </MenuItems>
    </Menu>
  );
};

export default UserDropdown;