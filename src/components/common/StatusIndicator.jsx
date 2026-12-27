const StatusIndicator = ({ status, activeText, inactiveText }) => {
  const isActive = status === 'active' || status === 'unblock';

  return (
    <div
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border font-mono ${
        isActive
          ? 'bg-emerald-500/10 border-emerald-400/25 text-emerald-300'
          : 'bg-rose-500/10 border-rose-400/25 text-rose-300'
      }`}
    >
      <span
        className={`h-1.5 w-1.5 rounded-full ${
          isActive
            ? 'bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.8)]'
            : 'bg-rose-400 shadow-[0_0_8px_rgba(251,113,133,0.8)]'
        }`}
      />
      <span className="text-[10px] font-bold uppercase tracking-wider">
        {isActive ? activeText : inactiveText}
      </span>
    </div>
  );
};

export default StatusIndicator;
