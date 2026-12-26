import { useState } from "react";
import { Check, Copy } from "lucide-react";

export default function ReferralCard({ user }) {
  const [isCopied, setIsCopied] = useState(false);

  const registerUrl = `https://toknix.live/registration?refferral=${user?.refferal_code || ""}`;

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
          className="flex-1 min-w-0 rounded-xl border border-[#38d6ff]/25 bg-black px-3 py-3 text-sm !text-[#a9bdd6] outline-none" />
        <button type="button" onClick={handleCopy}
          className="flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#38d6ff] to-[#0a6cff] px-5 py-3 text-sm font-semibold !text-white cursor-pointer">
          {isCopied ? <Check size={16} /> : <Copy size={16} />}
          {isCopied ? "Copied" : "Copy link"}
        </button>
      </div>
    </div>
  );
}


// import { useState } from "react";
// import { Check, Copy, User, Sparkles, Link as LinkIcon } from "lucide-react";

// export default function ReferralCard({ user }) {
//   const [isCopied, setIsCopied] = useState(false);

//   const registerUrl = `https://toknix.live/registration?refferral=${user?.refferal_code || ""}`;

//   const handleCopy = () => {
//     navigator.clipboard
//       .writeText(registerUrl)
//       .then(() => {
//         setIsCopied(true);
//         setTimeout(() => setIsCopied(false), 2000);
//       })
//       .catch((err) => {
//         console.error("Failed to copy referral link: ", err);
//       });
//   };

//   return (
//     <div className="relative w-full h-full group flex flex-col justify-center transition-all duration-500">
//       <div className="relative z-10 flex flex-col gap-6 w-full">
//         {/* Top: Icon & Info */}
//         <div className="flex items-center justify-between w-full">
//           <div className="flex items-center gap-4">
//             <div className="relative">
//               <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#0055FF]/10 to-[#ED1C24]/10 border border-[#0055FF]/20 flex items-center justify-center text-[#0055FF] group-hover:rotate-12 transition-transform duration-300 shadow-sm">
//                 <User size={24} />
//               </div>
//               <div className="absolute -bottom-1.5 -right-1.5 w-5 h-5 bg-white rounded-full flex items-center justify-center shadow-md">
//                 <Sparkles className="w-3 h-3 text-[#0055FF] animate-pulse" />
//               </div>
//             </div>
//             <div>
//               <h3 className="text-lg font-heading font-black text-slate-800 tracking-tight flex items-center gap-2">
//                 Invite & Earn
//               </h3>
//               <p className="text-xs text-slate-500 font-medium leading-relaxed mt-0.5">
//                 Share and grow your network
//               </p>
//             </div>
//           </div>
//         </div>

//         <div className="flex flex-col gap-3">
//           <div className="flex items-end justify-between gap-4">
//             <span className="text-xs text-slate-400 font-bold uppercase tracking-widest">Referral links</span>
//             <div className="flex flex-col items-end gap-1">
//               <span className="text-[10px] text-slate-400 font-mono font-bold uppercase tracking-widest">
//                 Referral ID
//               </span>
//               <span className="text-sm font-black font-mono tracking-widest text-[#ED1C24] bg-slate-50 px-3 py-1 rounded-lg border border-slate-200">
//                 {user?.refferal_code || "N/A"}
//               </span>
//             </div>
//           </div>

//           {/* Bottom: Input & Button */}
//           <div className="relative w-full">
//             <div className="flex w-full bg-slate-50 border border-slate-200 rounded-xl p-1 shadow-inner group-hover:border-[#0055FF]/30 transition-colors focus-within:border-[#0055FF]/50 focus-within:ring-2 focus-within:ring-[#0055FF]/10">
//               <div className="flex items-center pl-3 pr-2 shrink-0">
//                 <LinkIcon size={16} className="text-[#0055FF]" />
//               </div>
//               <input
//                 type="text"
//                 readOnly
//                 value={registerUrl}
//                 className="flex-1 bg-transparent text-sm font-mono font-semibold text-slate-600 outline-none cursor-text select-all min-w-0 px-2"
//               />
//               <button
//                 type="button"
//                 onClick={handleCopy}
//                 className={`flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-xs font-heading font-bold uppercase tracking-wider transition-all duration-300 shrink-0 shadow-sm ${
//                   isCopied
//                     ? "bg-emerald-500 text-white shadow-emerald-500/30"
//                     : "bg-[linear-gradient(90deg,#0055FF,#00B4FF,#ED1C24)] text-white hover:shadow-[#0055FF]/30 hover:opacity-90 active:scale-95"
//                 }`}
//               >
//                 {isCopied ? (
//                   <>
//                     <Check size={14} className="animate-in zoom-in duration-200" />
//                     <span>Copied</span>
//                   </>
//                 ) : (
//                   <>
//                     <Copy size={14} />
//                     <span>Copy</span>
//                   </>
//                 )}
//               </button>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }