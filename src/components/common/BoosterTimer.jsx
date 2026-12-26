




// import { useEffect, useState } from "react";
// import { Clock, AlertCircle } from "lucide-react";

// export default function BoosterTimer({ activationDate, days }) {
//   const [timeRemaining, setTimeRemaining] = useState({
//     days: 0,
//     hours: 0,
//     minutes: 0,
//     seconds: 0,
//   });
//   const [expired, setExpired] = useState(false);

//   useEffect(() => {
//     if (!activationDate) return;

//     const startDate = new Date(activationDate).getTime();
//     const duration = days * 24 * 60 * 60 * 1000;
//     const endDate = startDate + duration;

//     const updateTime = () => {
//       const now = new Date().getTime();
//       const diff = endDate - now;

//       if (diff <= 0) {
//         setExpired(true);
//         setTimeRemaining({ days: 0, hours: 0, minutes: 0, seconds: 0 });
//         return;
//       }

//       setExpired(false);
//       setTimeRemaining({
//         days: Math.floor(diff / (1000 * 60 * 60 * 24)),
//         hours: Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
//         minutes: Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60)),
//         seconds: Math.floor((diff % (1000 * 60)) / 1000),
//       });
//     };

//     const interval = setInterval(updateTime, 1000);
//     updateTime();
//     return () => clearInterval(interval);
//   }, [activationDate, days]);

//   if (expired) {
//     return (
//       <div className="inline-flex items-center gap-2 px-4 py-2 bg-rose-500/20 rounded-xl border border-rose-500/30">
//         <AlertCircle className="w-5 h-5 text-rose-400" />
//         <span className="text-base font-semibold text-rose-400">Expired</span>
//       </div>
//     );
//   }

//   return (
//     <div className="inline-flex items-center gap-3 px-4 py-2 bg-white/5 backdrop-blur-md rounded-xl border border-blue-500/30">
//       <Clock className="w-5 h-5 text-blue-400" />
//       <div className="flex items-center gap-2">
//         <div className="text-center min-w-[50px]">
//           <div className="text-2xl font-bold text-black">{String(timeRemaining.days).padStart(2, '0')}</div>
//           <div className="text-[9px] text-slate-400 uppercase">Days</div>
//         </div>
//         <span className="text-xl font-bold text-blue-400">:</span>
//         <div className="text-center min-w-[50px]">
//           <div className="text-2xl font-bold text-black">{String(timeRemaining.hours).padStart(2, '0')}</div>
//           <div className="text-[9px] text-slate-400 uppercase">Hrs</div>
//         </div>
//         <span className="text-xl font-bold text-blue-400">:</span>
//         <div className="text-center min-w-[50px]">
//           <div className="text-2xl font-bold text-black">{String(timeRemaining.minutes).padStart(2, '0')}</div>
//           <div className="text-[9px] text-slate-400 uppercase">Mins</div>
//         </div>
//         <span className="text-xl font-bold text-blue-400">:</span>
//         <div className="text-center min-w-[50px]">
//           <div className="text-2xl font-bold text-black">{String(timeRemaining.seconds).padStart(2, '0')}</div>
//           <div className="text-[9px] text-slate-400 uppercase">Secs</div>
//         </div>
//       </div>
//     </div>
//   );
// }





import { useEffect, useState } from "react";
import { Clock, AlertCircle, CheckCircle2, Lock } from "lucide-react";

/**
 * Props:
 *  - activationDate : user ki activation date (backend wali hi date)
 *  - days           : is level ki window (7 / 10 / 15 / 20)
 *  - achieved       : true => is level ki condition poori ho chuki hai
 *  - locked         : true => pichhla level miss/pending hai, is level ka chance nahi
 *  - referralCount  : abhi tak window me kitne direct referrals (optional)
 *  - required       : is level ke liye kitne chahiye (4 / 6 / 8 / 10) (optional)
 */
export default function BoosterTimer({
  activationDate,
  days,
  achieved = false,
  locked = false,
  referralCount,
  required,
}) {
  const [timeRemaining, setTimeRemaining] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });
  const [expired, setExpired] = useState(false);

  useEffect(() => {
    // Achieved ya locked ho to timer chalane ki zarurat nahi
    if (!activationDate || achieved || locked) return;

    const startDate = new Date(activationDate).getTime();
    if (Number.isNaN(startDate)) return;

    const endDate = startDate + Number(days) * 24 * 60 * 60 * 1000;

    const updateTime = () => {
      const diff = endDate - Date.now();

      if (diff <= 0) {
        setExpired(true);
        setTimeRemaining({ days: 0, hours: 0, minutes: 0, seconds: 0 });
        return true;
      }

      setExpired(false);
      setTimeRemaining({
        days: Math.floor(diff / (1000 * 60 * 60 * 24)),
        hours: Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        minutes: Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((diff % (1000 * 60)) / 1000),
      });
      return false;
    };

    // Expire ho gaya to interval band kar do
    if (updateTime()) return;
    const interval = setInterval(() => {
      if (updateTime()) clearInterval(interval);
    }, 1000);

    return () => clearInterval(interval);
  }, [activationDate, days, achieved, locked]);

  const hasProgress = referralCount !== undefined && required !== undefined;
  const progressText = hasProgress ? `${referralCount}/${required} referrals` : null;

  // 1) Level complete
  if (achieved) {
    return (
      <div className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-500/20 rounded-xl border border-emerald-500/30">
        <CheckCircle2 className="w-5 h-5 text-emerald-400" />
        <span className="text-base font-semibold text-emerald-400">Level completed</span>
        {progressText && <span className="text-xs text-emerald-300">{progressText}</span>}
      </div>
    );
  }

  // 2) Pichhla level miss hua, chain band
  if (locked) {
    return (
      <div className="inline-flex items-center gap-2 px-4 py-2 bg-slate-500/20 rounded-xl border border-slate-500/30">
        <Lock className="w-5 h-5 text-slate-400" />
        <span className="text-base font-semibold text-slate-400">Locked</span>
      </div>
    );
  }

  // 3) Window khatam, condition poori nahi hui
  if (expired) {
    return (
      <div className="inline-flex items-center gap-2 px-4 py-2 bg-rose-500/20 rounded-xl border border-rose-500/30">
        <AlertCircle className="w-5 h-5 text-rose-400" />
        <span className="text-base font-semibold text-rose-400">Booster closed</span>
        {progressText && <span className="text-xs text-rose-300">{progressText}</span>}
      </div>
    );
  }

  // 4) Timer chal raha hai
  return (
    <div className="inline-flex flex-col gap-1">
      <div className="inline-flex items-center gap-3 px-4 py-2 bg-white/5 backdrop-blur-md rounded-xl border border-blue-500/30">
        <Clock className="w-5 h-5 text-blue-400" />
        <div className="flex items-center gap-2">
          {[
            ["days", "Days"],
            ["hours", "Hrs"],
            ["minutes", "Mins"],
            ["seconds", "Secs"],
          ].map(([key, label], i) => (
            <div key={key} className="flex items-center gap-2">
              {i > 0 && <span className="text-xl font-bold text-blue-400">:</span>}
              <div className="text-center min-w-[50px]">
                <div className="text-2xl font-bold text-black">
                  {String(timeRemaining[key]).padStart(2, "0")}
                </div>
                <div className="text-[9px] text-slate-400 uppercase">{label}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
      {progressText && (
        <span className="text-xs text-slate-500 px-1">{progressText}</span>
      )}
    </div>
  );
}