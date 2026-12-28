import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getUserNotifications } from "../../../../redux/notificationSlice";
import { selectUser } from "../../../../redux/authSlice";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  Bell,
  Info,
  AlertTriangle,
  AlertCircle,
  CheckCircle,
  Mail,
  Clock,
  Trash2,
  BellRing,
  CheckCheck,
  Sparkles,
} from "lucide-react";

export default function Notifications() {
  const dispatch = useDispatch();
  const { notifications, loading } = useSelector((state) => state.notifications);
  const auth = useSelector(selectUser);
  const [visibleNotifications, setVisibleNotifications] = useState([]);

  useEffect(() => {
    if (auth?.id) {
      dispatch(getUserNotifications(auth.id));
    }
  }, [dispatch, auth?.id]);

  useEffect(() => {
    if (notifications?.length > 0) {
      setVisibleNotifications(
        notifications.filter((item) => item.type === "notification")
      );
    }
  }, [notifications]);

  const getAlertStyle = (type) => {
    switch (type) {
      case "info":
        return {
          accent: "var(--nw-accent-primary)",
          icon: <Info className="w-5 h-5" style={{ color: "var(--nw-accent-primary)" }} />,
        };
      case "warning":
        return {
          accent: "var(--nw-accent-tertiary)",
          icon: <AlertTriangle className="w-5 h-5" style={{ color: "var(--nw-accent-tertiary)" }} />,
        };
      case "danger":
        return {
          accent: "#f43f5e",
          icon: <AlertCircle className="w-5 h-5 text-rose-400" />,
        };
      case "success":
        return {
          accent: "var(--nw-accent-primary)",
          icon: <CheckCircle className="w-5 h-5" style={{ color: "var(--nw-accent-primary)" }} />,
        };
      default:
        return {
          accent: "var(--nw-accent-secondary)",
          icon: <Bell className="w-5 h-5" style={{ color: "var(--nw-accent-secondary)" }} />,
        };
    }
  };

  const removeNotification = (id) => {
    setVisibleNotifications((prev) => prev.filter((notif) => notif.id !== id));
  };

  const clearAllNotifications = () => {
    setVisibleNotifications([]);
  };

  const getTimeAgo = (date) => {
    if (!date) return "Just now";
    const seconds = Math.floor((new Date() - new Date(date)) / 1000);
    const intervals = {
      year: 31536000,
      month: 2592000,
      week: 604800,
      day: 86400,
      hour: 3600,
      minute: 60,
    };
    for (const [unit, secondsInUnit] of Object.entries(intervals)) {
      const interval = Math.floor(seconds / secondsInUnit);
      if (interval >= 1) {
        return `${interval} ${unit}${interval === 1 ? "" : "s"} ago`;
      }
    }
    return "Just now";
  };

  return (
    <div className="min-h-screen bg-transparent p-4 md:p-6 font-sans relative overflow-x-clip pb-16">
      <div className="relative z-10 max-w-[1600px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* ── Left: Inbox Control Pod ── */}
        <div className="lg:col-span-4 lg:sticky lg:top-6 nw-glow-border rounded-3xl p-6 nw-glass space-y-5 relative overflow-hidden">
          <div
            className="absolute top-0 left-0 right-0 h-1"
            style={{
              background:
                "linear-gradient(90deg, var(--nw-accent-primary), var(--nw-accent-secondary))",
            }}
          />
          <div className="flex items-center gap-4">
            <div
              className="w-12 h-12 rounded-2xl flex items-center justify-center border"
              style={{
                backgroundColor: "rgba(var(--nw-accent-primary-rgb), 0.12)",
                borderColor: "rgba(var(--nw-accent-primary-rgb), 0.35)",
                color: "var(--nw-accent-primary)",
              }}
            >
              <BellRing className="w-6 h-6" />
            </div>
            <div>
              <span
                className="inline-flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-widest"
                style={{ color: "var(--nw-accent-primary)" }}
              >
                <Sparkles className="w-3 h-3" /> Live Alerts
              </span>
              <h1
                className="text-2xl font-extrabold tracking-tight"
                style={{
                  fontFamily: "var(--font-display)",
                  color: "var(--nw-text-primary)",
                }}
              >
                Inbox <span className="nw-text-gradient">Alerts</span>
              </h1>
            </div>
          </div>

          <p className="text-xs sm:text-sm" style={{ color: "var(--nw-text-secondary)" }}>
            Real-time account activities, yield settlements, and security notifications.
          </p>

          <div className="grid grid-cols-2 gap-3">
            <div className="p-3.5 rounded-2xl border border-white/10 bg-white/[0.02] transition-colors hover:border-white/20">
              <p className="text-[10px] font-mono uppercase" style={{ color: "var(--nw-text-muted)" }}>
                Active Alerts
              </p>
              <p className="text-2xl font-black font-mono mt-1" style={{ color: "var(--nw-accent-primary)" }}>
                {visibleNotifications.length}
              </p>
            </div>
            <div className="p-3.5 rounded-2xl border border-white/10 bg-white/[0.02] transition-colors hover:border-white/20">
              <p className="text-[10px] font-mono uppercase" style={{ color: "var(--nw-text-muted)" }}>
                Status
              </p>
              <p className="text-sm font-bold font-mono mt-2" style={{ color: "var(--nw-text-primary)" }}>
                {loading ? "Syncing..." : "Synced"}
              </p>
            </div>
          </div>

          {visibleNotifications.length > 0 && (
            <button
              onClick={clearAllNotifications}
              className="w-full flex items-center justify-center gap-2 py-3 rounded-xl border border-rose-500/30 bg-rose-500/10 text-rose-400 hover:bg-rose-500/20 transition-all text-xs font-mono font-bold uppercase tracking-wider cursor-pointer"
            >
              <Trash2 className="w-4 h-4" />
              <span>Clear All Alerts</span>
            </button>
          )}
        </div>

        {/* ── Right: Alerts Feed ── */}
        <div className="lg:col-span-8 space-y-4">
          {loading ? (
            <div className="nw-glass-card rounded-3xl flex flex-col items-center justify-center py-24">
              <div
                className="w-10 h-10 border-4 border-white/10 rounded-full animate-spin mb-4"
                style={{ borderTopColor: "var(--nw-accent-primary)" }}
              />
              <p className="text-xs font-mono uppercase tracking-widest" style={{ color: "var(--nw-text-muted)" }}>
                Syncing Live Alerts...
              </p>
            </div>
          ) : visibleNotifications.length > 0 ? (
            <AnimatePresence>
              {visibleNotifications.map((notification) => {
                const style = getAlertStyle(notification.type);
                return (
                  <motion.div
                    key={notification.id}
                    layout
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, x: 40 }}
                    className="nw-glass-card rounded-2xl p-5 relative overflow-hidden border border-white/10 transition-all duration-200 hover:-translate-y-0.5 hover:border-white/20"
                  >
                    <div
                      className="absolute left-0 top-0 bottom-0 w-1"
                      style={{ backgroundColor: style.accent }}
                    />
                    <div className="flex items-start gap-4 pl-2">
                      <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0 border border-white/10 bg-white/[0.04]">
                        {style.icon}
                      </div>

                      <div className="flex-1 min-w-0">
                        <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                          <h3 className="text-sm sm:text-base font-bold truncate" style={{ color: "var(--nw-text-primary)" }}>
                            {notification.title}
                          </h3>
                          <span className="inline-flex items-center gap-1.5 text-[10px] font-mono px-2.5 py-1 rounded-full border border-white/10" style={{ color: "var(--nw-text-muted)" }}>
                            <Clock className="w-3 h-3" />
                            {getTimeAgo(notification.createdAt)}
                          </span>
                        </div>
                        <p className="text-xs sm:text-sm leading-relaxed" style={{ color: "var(--nw-text-secondary)" }}>
                          {notification.message}
                        </p>

                        <div className="mt-3 flex items-center gap-2">
                          <button
                            onClick={() => removeNotification(notification.id)}
                            className="inline-flex items-center gap-1.5 text-[10px] font-mono font-bold uppercase px-3 py-1.5 rounded-lg border border-white/10 bg-white/5 hover:bg-white/10 transition-colors cursor-pointer"
                            style={{ color: "var(--nw-accent-primary)" }}
                          >
                            <CheckCheck className="w-3.5 h-3.5" /> Mark Read
                          </button>
                        </div>
                      </div>

                      <button
                        onClick={() => removeNotification(notification.id)}
                        aria-label="Dismiss notification"
                        className="p-1.5 rounded-lg text-slate-400 hover:text-rose-400 hover:bg-rose-500/10 transition-colors cursor-pointer"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          ) : (
            <div className="nw-glass-card rounded-3xl flex flex-col items-center justify-center py-20 px-4 text-center">
              <div
                className="w-14 h-14 rounded-2xl flex items-center justify-center mb-4 border"
                style={{
                  backgroundColor: "rgba(var(--nw-accent-primary-rgb), 0.1)",
                  borderColor: "rgba(var(--nw-accent-primary-rgb), 0.3)",
                  color: "var(--nw-accent-primary)",
                }}
              >
                <Mail className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold" style={{ color: "var(--nw-text-primary)" }}>
                All Caught Up!
              </h3>
              <p className="text-xs sm:text-sm mt-1 max-w-sm" style={{ color: "var(--nw-text-secondary)" }}>
                You don&apos;t have any new notifications right now. Check back later for updates.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
