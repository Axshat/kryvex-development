import {
  AlertCircle,
  CheckCircle2,
  Info,
  LoaderCircle,
  X,
} from "lucide-react";
import { toast as toastActions } from "react-hot-toast";

const toastStyles = {
  success: {
    Icon: CheckCircle2,
    accent: "text-emerald-300",
    border: "border-emerald-400/25",
    glow: "shadow-[0_12px_36px_rgba(16,185,129,0.12)]",
  },
  error: {
    Icon: AlertCircle,
    accent: "text-rose-300",
    border: "border-rose-400/25",
    glow: "shadow-[0_12px_36px_rgba(244,63,94,0.12)]",
  },
  loading: {
    Icon: LoaderCircle,
    accent: "text-cyan-300",
    border: "border-cyan-400/25",
    glow: "shadow-[0_12px_36px_rgba(34,211,238,0.12)]",
  },
  blank: {
    Icon: Info,
    accent: "text-sky-300",
    border: "border-sky-400/25",
    glow: "shadow-[0_12px_36px_rgba(56,189,248,0.12)]",
  },
};

export default function Toast({ toast: currentToast }) {
  const { Icon, accent, border, glow } =
    toastStyles[currentToast.type] ?? toastStyles.blank;

  return (
    <div
      role={currentToast.type === "error" ? "alert" : "status"}
      aria-live={currentToast.type === "error" ? "assertive" : "polite"}
      className={`pointer-events-auto relative flex w-[min(92vw,380px)] items-start gap-3 overflow-hidden rounded-xl border bg-[#0b101d]/95 p-4 text-slate-100 backdrop-blur-xl transition-all duration-200 ${border} ${glow} ${
        currentToast.visible
          ? "translate-x-0 opacity-100"
          : "translate-x-3 opacity-0"
      }`}
    >
      <Icon
        aria-hidden="true"
        className={`mt-0.5 h-5 w-5 shrink-0 ${accent} ${
          currentToast.type === "loading" ? "animate-spin" : ""
        }`}
      />
      <div className="min-w-0 flex-1 break-words text-sm leading-5">
        {currentToast.message}
      </div>
      <button
        type="button"
        aria-label="Dismiss notification"
        onClick={() => toastActions.dismiss(currentToast.id)}
        className="shrink-0 rounded-md p-1 text-slate-400 transition-colors hover:bg-white/10 hover:text-white"
      >
        <X aria-hidden="true" className="h-4 w-4" />
      </button>
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-cyan-400/60 to-transparent" />
    </div>
  );
}
