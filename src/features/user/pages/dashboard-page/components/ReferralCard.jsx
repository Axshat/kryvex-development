import { useEffect, useRef, useState } from "react";
import { Check, Copy, UserPlus } from "lucide-react";

export default function ReferralCard({ user }) {
  const [copyStatus, setCopyStatus] = useState("idle");
  const resetTimer = useRef(null);
  const linkInput = useRef(null);
  const registerUrl = `https://Kryvex.live/registration?refferral=${user?.refferal_code || ""}`;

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

  return (
    <div className="w-full space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#4fd8ff]/25 bg-[#14314a] text-[#65ddff]">
            <UserPlus className="dashboard-icon h-5 w-5" aria-hidden="true" />
          </span>
          <div>
            <h2 className="text-lg font-semibold text-[#eef6ff]">Invite members</h2>
            <p className="text-xs text-[#9db4d0]">Share your personal referral link</p>
          </div>
        </div>
        <span className="rounded-full border border-[#294762] bg-[#0a182d] px-3 py-1.5 text-xs text-[#9db4d0]">
          Referral ID <b className="text-[#65ddff]">{user?.refferal_code || "N/A"}</b>
        </span>
      </div>
      <div className="flex flex-col gap-2 sm:flex-row">
        <input ref={linkInput} readOnly value={registerUrl} aria-label="Referral link"
          className="min-w-0 flex-1 rounded-xl border border-[#38d6ff]/25 px-3 py-3 text-sm text-[#a9bdd6]" />
        <button type="button" onClick={handleCopy} disabled={!user?.refferal_code}
          className="dashboard-action flex cursor-pointer items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#38d6ff] to-[#0a6cff] px-5 py-3 text-sm font-semibold text-white disabled:cursor-not-allowed disabled:opacity-50">
          {copyStatus === "copied" ? <Check className="dashboard-icon" size={16} /> : <Copy className="dashboard-icon" size={16} />}
          {copyStatus === "copied" ? "Copied" : "Copy link"}
        </button>
      </div>
      <p role="status" className="text-xs text-[#9db4d0]">
        {copyStatus === "error" ? "Copy the selected link manually." : copyStatus === "copied" ? "Referral link copied." : ""}
      </p>
    </div>
  );
}
