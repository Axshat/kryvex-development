import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  resetPassword,
  clearErrors,
  clearMessage,
} from "../store/forgotSlice";
import { useParams, Link } from "react-router-dom";
import {
  CheckCircle,
  AlertCircle,
  Eye,
  EyeOff,
  Shield,
  Zap,
  Lock,
  ArrowUpRight,
} from "lucide-react";
import { HiOutlineArrowLeft } from "react-icons/hi";

export default function ForgotPassword() {
  const { token } = useParams();
  const dispatch = useDispatch();
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const { message, error, loading } = useSelector((state) => state.forgot);

  const handlePasswordReset = (e) => {
    e.preventDefault();
    if (newPassword !== confirmPassword) {
      alert("Passwords do not match!");
      return;
    }
    dispatch(resetPassword({ newPassword, token }));
  };

  useEffect(() => {
    if (error) {
      const timer = setTimeout(() => dispatch(clearErrors()), 4000);
      return () => clearTimeout(timer);
    }
    if (message) {
      const timer = setTimeout(() => dispatch(clearMessage()), 4000);
      return () => clearTimeout(timer);
    }
  }, [error, message, dispatch]);

  return (
    <div
      className="public-site relative min-h-screen flex flex-col justify-between overflow-x-hidden text-white"
      style={{
        background:
          "linear-gradient(180deg, #000000 0%, #07030e 55%, #000000 100%)",
      }}
    >
      <Link
        to="/"
        className="fixed top-5 left-5 z-30 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-black/70 backdrop-blur-xl border border-purple-400/30 hover:border-[#eaff00]/70 text-xs font-semibold uppercase tracking-[0.14em] text-zinc-200 hover:text-[#eaff00] transition-all duration-300"
      >
        <HiOutlineArrowLeft className="w-3.5 h-3.5" />
        Home
      </Link>

      <div className="relative isolate flex-1 flex items-center justify-center px-4 sm:px-6 py-10 sm:py-16 overflow-hidden">
        {/* Ambient Cosmic Glows & Grid */}
        <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
          <div
            className="absolute inset-0 opacity-20"
            style={{
              backgroundImage:
                "linear-gradient(rgba(168,85,247,0.22) 1px, transparent 1px), linear-gradient(90deg, rgba(168,85,247,0.22) 1px, transparent 1px)",
              backgroundSize: "48px 48px",
              maskImage:
                "radial-gradient(ellipse at center, black 35%, transparent 80%)",
              WebkitMaskImage:
                "radial-gradient(ellipse at center, black 35%, transparent 80%)",
            }}
          />
          <div className="absolute top-16 left-[12%] w-[420px] h-[420px] rounded-full bg-purple-600/20 blur-[140px]" />
          <div className="absolute bottom-10 right-[10%] w-[420px] h-[420px] rounded-full bg-fuchsia-600/18 blur-[140px]" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[320px] h-[320px] rounded-full bg-[#eaff00]/[0.05] blur-[130px]" />
        </div>

        <div className="relative z-10 w-full max-w-md rounded-[2rem] p-7 sm:p-10 bg-[#0a0415]/95 backdrop-blur-2xl border border-purple-500/35 shadow-[0_30px_90px_rgba(0,0,0,0.85)] overflow-hidden">
          <span className="pointer-events-none absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-purple-400/80 to-transparent z-30" />
          <span className="pointer-events-none absolute left-1/2 -translate-x-1/2 top-0 w-48 h-[2px] bg-gradient-to-r from-transparent via-[#eaff00]/85 to-transparent blur-[1px] z-30" />

          {/* Header */}
          <div className="text-center mb-7">
            <div className="inline-flex items-center justify-center w-14 h-14 mx-auto mb-4 rounded-2xl bg-purple-950/60 border border-purple-400/30 relative">
              <Shield className="w-7 h-7 text-purple-400" />
              <Zap className="absolute w-4 h-4 -top-1.5 -right-1.5 animate-pulse text-[#eaff00]" />
            </div>

            <h1 className="font-heading text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
              Password{" "}
              <span className="bg-gradient-to-r from-purple-400 via-fuchsia-400 to-[#eaff00] bg-clip-text text-transparent">
                Reset
              </span>
            </h1>
            <p className="text-zinc-400 text-xs sm:text-sm mt-1.5">
              Secure your vault account with a strong new password
            </p>
          </div>

        {/* Alerts */}
        {error && (
          <div
            className="mb-5 p-3.5 rounded-xl border flex items-center gap-2.5 text-xs sm:text-sm"
            style={{
              backgroundColor: "rgba(244, 63, 94, 0.12)",
              borderColor: "rgba(244, 63, 94, 0.35)",
              color: "#fda4af",
            }}
          >
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span className="font-semibold">{error}</span>
          </div>
        )}

        {message && (
          <div
            className="mb-5 p-3.5 rounded-xl border flex items-center gap-2.5 text-xs sm:text-sm"
            style={{
              backgroundColor: "rgba(var(--nw-accent-primary-rgb), 0.12)",
              borderColor: "rgba(var(--nw-accent-primary-rgb), 0.35)",
              color: "var(--nw-accent-primary)",
            }}
          >
            <CheckCircle className="w-4 h-4 shrink-0" />
            <span className="font-semibold">{message}</span>
          </div>
        )}

        {/* Form */}
        <form onSubmit={handlePasswordReset} className="space-y-4">
          <div>
            <label
              className="block text-[11px] font-mono font-bold uppercase tracking-wider mb-1.5"
              style={{ color: "var(--nw-text-muted)" }}
            >
              New Password
            </label>
            <div
              className="flex items-center gap-3 h-[52px] px-4 rounded-xl border transition-all focus-within:border-[var(--nw-accent-primary)] focus-within:ring-2 focus-within:ring-[rgba(var(--nw-accent-primary-rgb),0.2)]"
              style={{
                backgroundColor: "rgba(15, 21, 38, 0.85)",
                borderColor: "var(--nw-border-strong)",
              }}
            >
              <Lock
                size={17}
                style={{ color: "var(--nw-accent-primary)" }}
                className="shrink-0"
              />
              <input
                type={showNewPassword ? "text" : "password"}
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                placeholder="Create strong password"
                className="flex-1 bg-transparent outline-none text-sm font-medium placeholder:text-slate-500"
                style={{ color: "var(--nw-text-primary)" }}
                required
                autoComplete="new-password"
              />
              <button
                type="button"
                onClick={() => setShowNewPassword(!showNewPassword)}
                className="text-slate-400 hover:text-white transition-colors cursor-pointer bg-transparent border-none"
              >
                {showNewPassword ? (
                  <EyeOff className="w-4 h-4" />
                ) : (
                  <Eye className="w-4 h-4" />
                )}
              </button>
            </div>
          </div>

          <div>
            <label
              className="block text-[11px] font-mono font-bold uppercase tracking-wider mb-1.5"
              style={{ color: "var(--nw-text-muted)" }}
            >
              Confirm Password
            </label>
            <div
              className="flex items-center gap-3 h-[52px] px-4 rounded-xl border transition-all focus-within:border-[var(--nw-accent-primary)] focus-within:ring-2 focus-within:ring-[rgba(var(--nw-accent-primary-rgb),0.2)]"
              style={{
                backgroundColor: "rgba(15, 21, 38, 0.85)",
                borderColor: "var(--nw-border-strong)",
              }}
            >
              <Lock
                size={17}
                style={{ color: "var(--nw-accent-secondary)" }}
                className="shrink-0"
              />
              <input
                type={showConfirmPassword ? "text" : "password"}
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Confirm your password"
                className="flex-1 bg-transparent outline-none text-sm font-medium placeholder:text-slate-500"
                style={{ color: "var(--nw-text-primary)" }}
                required
                autoComplete="new-password"
              />
              <button
                type="button"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                className="text-slate-400 hover:text-white transition-colors cursor-pointer bg-transparent border-none"
              >
                {showConfirmPassword ? (
                  <EyeOff className="w-4 h-4" />
                ) : (
                  <Eye className="w-4 h-4" />
                )}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3.5 mt-2 rounded-xl font-bold text-sm sm:text-base transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer border-none disabled:opacity-50 hover:scale-[1.01]"
            style={{
              background:
                "linear-gradient(100deg, var(--nw-accent-primary), var(--nw-accent-secondary))",
              color: "var(--nw-bg-primary)",
              boxShadow: "var(--nw-shadow-mint)",
            }}
          >
            {loading ? (
              <>
                <div className="w-4 h-4 border-2 border-black/30 border-t-black rounded-full animate-spin" />
                <span>Processing...</span>
              </>
            ) : (
              <>
                <span>Reset Password</span>
                <ArrowUpRight className="w-4 h-4" />
              </>
            )}
          </button>
        </form>

        {/* Footer */}
        <div className="mt-6 pt-5 border-t border-white/10 text-center">
          <p
            className="text-xs"
            style={{ color: "var(--nw-text-muted)" }}
          >
            Remember your password?{" "}
            <Link
              to="/login"
              className="font-bold hover:underline transition-colors"
              style={{ color: "var(--nw-accent-primary)" }}
            >
              Sign In
            </Link>
          </p>
        </div>
        </div>
      </div>
    </div>
  );
}
