import { useState } from "react";
import { Check, Copy } from "lucide-react";

export default function ReferralCard({ user }) {
  const [isCopied, setIsCopied] = useState(false);

  const registerUrl = `https://Kryvex.live/registration?refferral=${user?.refferal_code || ""}`;

  const handleCopy = () => {
    navigator.clipboard
      .writeText(registerUrl)
      .then(() => {
        setIsCopied(true);
        setTimeout(() => setIsCopied(false), 2000);
      })
      .catch((err) => {
        console.error("Failed to copy referral link: ", err);
      });
  };

  return (
    <div className="w-full space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3 className="text-lg font-semibold !text-[#eef6ff]">Invite and earn</h3>
        <span className="text-sm !text-[#8ea6c4]">
          Referral ID <b className="!text-[#38d6ff]">{user?.refferal_code || "N/A"}</b>
        </span>
      </div>
      <div className="flex flex-col sm:flex-row gap-2">
        <input readOnly value={registerUrl} aria-label="Referral link"
          className="flex-1 min-w-0 rounded-xl border border-[#38d6ff]/25 px-3 py-3 text-sm !text-[#a9bdd6] outline-none" />
        <button type="button" onClick={handleCopy}
          className="flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#38d6ff] to-[#0a6cff] px-5 py-3 text-sm font-semibold !text-white cursor-pointer">
          {isCopied ? <Check size={16} /> : <Copy size={16} />}
          {isCopied ? "Copied" : "Copy link"}
        </button>
      </div>
    </div>
  );
}