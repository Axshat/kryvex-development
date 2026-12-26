import React from 'react';

const StatusIndicator = ({ status, activeText, inactiveText }) => {
  const isActive = status === 'active' || status === 'unblock';

  return (
    <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full border border-white/10 bg-white/[0.03]">
      <div className={`h-2 w-2 rounded-full ${isActive ? 'bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.7)]' : 'bg-rose-400 shadow-[0_0_8px_rgba(251,113,133,0.7)]'
        }`} />
      <span className={`text-xs font-semibold ${isActive ? 'text-emerald-300' : 'text-rose-300'
        }`}>
        {isActive ? activeText : inactiveText}
      </span>
    </div>
  );
};

export default StatusIndicator;
