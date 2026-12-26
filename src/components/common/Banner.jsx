import React, { useState } from 'react';
import { XMarkIcon } from '@heroicons/react/20/solid';

export default function Banner({ text = "The information provided on this website is for general informational and educational purposes only. It does not constitute financial, investment, trading, legal, or tax advice, and should not be relied upon as a basis for any financial decision.!" }) {
  const [isVisible, setIsVisible] = useState(true);

  if (!isVisible) return null;

  return (
    <div className="relative flex items-center justify-between gap-x-6 bg-zinc-950 px-4 py-2.5 border-b border-zinc-800/80 sm:px-6 w-full text-white backdrop-blur-xl transition-all duration-300">
      
      {/* Top Accent Gold Line */}
      <div className="absolute top-0 inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-amber-400/40 to-transparent" />

      {/* Main Content */}
      <div className="flex flex-1 items-center justify-center sm:justify-start">
        <p className="text-xs sm:text-sm leading-6 text-zinc-300 tracking-wide font-normal">
          <a href="#about" className="hover:opacity-90 transition-opacity inline-flex flex-wrap items-center gap-1.5">
            <strong className="font-extrabold text-amber-400 uppercase tracking-wider text-[11px] sm:text-xs">
              Disclaimer :
            </strong>

            <svg viewBox="0 0 2 2" aria-hidden="true" className="mx-1 inline size-1 fill-amber-400/60">
              <circle r={1} cx={1} cy={1} />
            </svg>

            <span className="text-zinc-200">
              {text}
            </span>

            <span aria-hidden="true" className="inline-block hover:translate-x-1 transition-transform text-amber-400 font-bold ml-1">
              &rarr;
            </span>
          </a>
        </p>
      </div>

      {/* Close Button */}
      <div className="flex shrink-0 justify-end">
        <button 
          type="button" 
          onClick={() => setIsVisible(false)}
          className="-m-1.5 p-1.5 rounded-xl text-zinc-400 hover:text-amber-400 hover:bg-zinc-900 active:scale-95 transition-all duration-150 cursor-pointer"
        >
          <span className="sr-only">Dismiss</span>
          <XMarkIcon aria-hidden="true" className="size-5" />
        </button>
      </div>

    </div>
  );
}

// import React, { useState } from 'react';
// import { XMarkIcon } from '@heroicons/react/20/solid';

// export default function Banner({ text = "Welcome to Kuber-FX Ecosystem. Explore automated downline tracking!" }) {
//   const [isVisible, setIsVisible] = useState(true);

//   if (!isVisible) return null;

//   return (
//     <div className="relative flex items-center justify-between gap-x-6 bg-zinc-950 px-4 py-2.5 border-b border-zinc-800/80 sm:px-6 w-full text-white backdrop-blur-xl transition-all duration-300">
      
//       {/* Top Accent Gold Line */}
//       <div className="absolute top-0 inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-amber-400/40 to-transparent" />

//       {/* Main Content */}
//       <div className="flex flex-1 items-center justify-center sm:justify-start">
//         <p className="text-xs sm:text-sm leading-6 text-zinc-300 tracking-wide font-normal">
//           <a href="#about" className="hover:opacity-90 transition-opacity inline-flex flex-wrap items-center gap-1.5">
//             <strong className="font-extrabold text-amber-400 uppercase tracking-wider text-[11px] sm:text-xs">
//               Announcements:
//             </strong>

//             <svg viewBox="0 0 2 2" aria-hidden="true" className="mx-1 inline size-1 fill-amber-400/60">
//               <circle r={1} cx={1} cy={1} />
//             </svg>

//             <span className="text-zinc-200">
//               {text}
//             </span>

//             <span aria-hidden="true" className="inline-block hover:translate-x-1 transition-transform text-amber-400 font-bold ml-1">
//               &rarr;
//             </span>
//           </a>
//         </p>
//       </div>

//       {/* Close Button */}
//       <div className="flex shrink-0 justify-end">
//         <button 
//           type="button" 
//           onClick={() => setIsVisible(false)}
//           className="-m-1.5 p-1.5 rounded-xl text-zinc-400 hover:text-amber-400 hover:bg-zinc-900 active:scale-95 transition-all duration-150 cursor-pointer"
//         >
//           <span className="sr-only">Dismiss</span>
//           <XMarkIcon aria-hidden="true" className="size-5" />
//         </button>
//       </div>

//     </div>
//   );
// }