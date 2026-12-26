import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  User,
  Mail,
  Shield,
  Calendar,
  Settings,
  LayoutDashboard,
  CheckCircle2,
  Sparkles,
} from "lucide-react";

export default function AdminProfile() {
  const admin = useSelector((state) => state.auth.admin);

  const initials = (admin?.fullname || "A").charAt(0).toUpperCase();
  const formattedDate = admin?.created_at
    ? new Date(admin.created_at).toLocaleDateString("en-US", {
        year: "numeric",
        month: "short",
        day: "numeric",
      })
    : "Active Session";

  const profileCards = [
    {
      label: "Full Name",
      value: admin?.fullname || "Admin User",
      icon: User,
      accent: "#22d3ee",
    },
    {
      label: "Email Address",
      value: admin?.email || "admin@example.com",
      icon: Mail,
      accent: "#818cf8",
      truncate: true,
    },
    {
      label: "Access Role",
      value: admin?.role || "admin",
      icon: Shield,
      accent: "#f59e0b",
      uppercase: true,
    },
    {
      label: "Account Status",
      value: formattedDate,
      icon: Calendar,
      accent: "#34d399",
    },
  ];

  return (
    <div className="min-h-screen bg-[#05070e] p-4 sm:p-6 lg:p-8 text-slate-200 font-sans">
      <div className="max-w-[1200px] mx-auto space-y-6">
        {/* Header Banner */}
        {/* Asymmetric Split Identity Cockpit */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          {/* Left 5 Cols: Identity Card + Quick Navigation */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="lg:col-span-5 nw-glow-border nw-glass rounded-3xl p-6 sm:p-7 flex flex-col justify-between gap-6 relative overflow-hidden"
          >
            <div className="flex flex-col items-start gap-4 relative z-10">
              <div className="flex items-center justify-between w-full">
                <div
                  className="w-16 h-16 rounded-2xl flex items-center justify-center text-slate-950 font-black text-2xl shadow-[0_0_24px_rgba(34,211,238,0.28)] shrink-0"
                  style={{ background: "linear-gradient(135deg, var(--nw-accent-primary), var(--nw-accent-secondary))" }}
                >
                  {(admin?.fullname || "A").charAt(0).toUpperCase()}
                </div>
                <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-emerald-500/10 border border-emerald-400/30 text-emerald-300 text-xs font-mono font-bold">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  Verified Admin
                </div>
              </div>
              <div>
                <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md bg-cyan-500/10 border border-cyan-400/30 text-[10px] font-mono font-bold uppercase tracking-wider text-cyan-300 mb-2">
                  <Sparkles className="w-3 h-3" />
                  {admin?.role || "Administrator"}
                </div>
                <h1 className="text-2xl sm:text-3xl font-black nw-text-gradient tracking-tight">
                  {admin?.fullname || "Admin User"}
                </h1>
                <p className="text-xs text-slate-400 font-mono mt-1">
                  {admin?.email || "admin@example.com"}
                </p>
              </div>
            </div>

            <div className="pt-5 border-t border-white/10 space-y-3 relative z-10">
              <p className="text-[10px] font-mono font-bold uppercase tracking-widest text-slate-400">
                Quick Navigation
              </p>
              <div className="grid grid-cols-2 gap-3">
                <Link
                  to="/admin/dashboard"
                  className="inline-flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl bg-white/[0.04] border border-white/10 hover:bg-white/10 text-slate-200 text-xs font-mono font-bold transition-colors"
                >
                  <LayoutDashboard className="w-4 h-4 text-cyan-400" />
                  Dashboard
                </Link>
                <Link
                  to="/admin/settings"
                  className="inline-flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl bg-gradient-to-r from-cyan-400 via-indigo-400 to-amber-400 text-slate-950 text-xs font-mono font-black hover:opacity-95 transition-all"
                >
                  <Settings className="w-4 h-4" />
                  Settings
                </Link>
              </div>
            </div>
          </motion.div>

          {/* Right 7 Cols: Account Details Vault */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05 }}
            className="lg:col-span-7 nw-glass-card rounded-3xl border border-white/10 overflow-hidden divide-y divide-white/[0.06] flex flex-col justify-center"
          >
            {profileCards.map((card) => {
              const Icon = card.icon;
              return (
                <div
                  key={card.label}
                  className="p-5 sm:p-6 flex items-center justify-between gap-4 hover:bg-white/[0.02] transition-colors"
                >
                  <div className="flex items-center gap-4 min-w-0">
                    <div
                      className="w-11 h-11 rounded-xl border border-white/10 flex items-center justify-center shrink-0"
                      style={{ background: `${card.accent}18`, color: card.accent }}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <p className="text-xs font-mono font-bold uppercase tracking-wider text-slate-400">
                      {card.label}
                    </p>
                  </div>
                  <p className={`text-sm sm:text-base font-bold text-slate-100 text-right ${card.truncate ? "truncate max-w-[240px]" : ""} ${card.uppercase ? "uppercase" : ""}`}>
                    {card.value}
                  </p>
                </div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </div>
  );
}
