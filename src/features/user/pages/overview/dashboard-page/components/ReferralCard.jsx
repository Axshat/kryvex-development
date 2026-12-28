import { useEffect, useRef, useState } from "react";
import { Check, Copy, UserPlus } from "lucide-react";

export default function ReferralCard({ user, variant = "default" }) {
  const [copyStatus, setCopyStatus] = useState("idle");
  const resetTimer = useRef(null);
  const linkInput = useRef(null);
  const registerUrl = `https://kryvex.info/registration?refferral=${user?.refferal_code || ""}`;

  useEffect(() => () => clearTimeout(resetTimer.current), []);

  const handleCopy = async () => {
    clearTimeout(resetTimer.current);
    try {
      await navigator.clipboard.writeText(registerUrl);
      setCopyStatus("copied");
      resetTimer.current = setTimeout(() => setCopyStatus("idle"), 2000);
    } catch {
      setCopyStatus("error");
      linkInput.current?.focus();
      linkInput.current?.select();
    }
  };

  const isHero = variant === "hero";

  return (
    <div
      className={
        isHero
          ? "w-full space-y-3 rounded-2xl border border-[#4fd8ff]/25 bg-[#07172d]/75 p-4 backdrop-blur-md shadow-[0_8px_32px_rgba(0,9,24,0.45)] sm:p-5"
          : "w-full space-y-3"
      }
    >
      <div className="flex flex-wrap items-center justify-between gap-2.5">
        <div className="flex items-center gap-2.5">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#4fd8ff]/30 bg-[#0b2740]/90 text-[#65ddff]">
            <UserPlus className="dashboard-icon h-4 w-4" aria-hidden="true" />
          </span>
          <div>
            <h2 className="text-sm font-semibold text-[#eef6ff] sm:text-base">Invite members</h2>
            <p className="text-[11px] text-[#9db4d0] sm:text-xs">Share your personal referral link</p>
          </div>
        </div>
        <span className="rounded-full border border-[#4fd8ff]/25 bg-[#0a182d]/90 px-2.5 py-1 text-[11px] text-[#9db4d0]">
          ID <b className="text-[#65ddff]">{user?.refferal_code || "N/A"}</b>
        </span>
      </div>
      <div className="flex flex-col gap-2 sm:flex-row">
        <input
          ref={linkInput}
          readOnly
          value={registerUrl}
          aria-label="Referral link"
          className="min-w-0 flex-1 truncate rounded-xl border border-[#38d6ff]/25 bg-[#061224]/80 px-3 py-2.5 text-xs text-[#c5d7ec] outline-none focus:border-[#4fd8ff]/60 sm:text-sm"
        />
        <button
          type="button"
          onClick={handleCopy}
          disabled={!user?.refferal_code}
          className="dashboard-action flex shrink-0 cursor-pointer items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#38d6ff] to-[#0a6cff] px-4 py-2.5 text-xs font-semibold text-white transition-opacity hover:opacity-95 disabled:cursor-not-allowed disabled:opacity-50 sm:text-sm"
        >
          {copyStatus === "copied" ? <Check className="dashboard-icon" size={15} /> : <Copy className="dashboard-icon" size={15} />}
          {copyStatus === "copied" ? "Copied" : "Copy link"}
        </button>
      </div>
      {copyStatus !== "idle" && (
        <p role="status" className="text-xs text-[#80e5ff]">
          {copyStatus === "error" ? "Copy the selected link manually." : "Referral link copied."}
        </p>
      )}
    </div>
  );
}
