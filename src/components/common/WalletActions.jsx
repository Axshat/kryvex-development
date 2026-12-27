import { FaArrowAltCircleUp, FaArrowAltCircleDown } from 'react-icons/fa';
import ActionButton from './ActionButton';

const WalletActions = ({ balance, onCredit, onDebit }) => {
  const displayBalance = balance ?? 0;

  return (
    <div className="min-w-0 flex-1 flex items-center justify-between gap-2 bg-white/[0.03] border border-white/10 rounded-xl px-1.5 py-1">
      <ActionButton
        onClick={onCredit}
        icon={FaArrowAltCircleUp}
        className="shrink-0 bg-emerald-500/15 text-emerald-400 hover:bg-emerald-500/30 border border-emerald-400/30 hover:scale-105 transition-all duration-200 cursor-pointer p-1.5 rounded-lg"
      />

      <div className="min-w-0 flex-1 break-all text-center text-cyan-300 font-black text-xs font-mono tracking-tight tabular-nums">
        ${displayBalance}
      </div>

      <ActionButton
        onClick={onDebit}
        icon={FaArrowAltCircleDown}
        className="shrink-0 bg-rose-500/15 text-rose-400 hover:bg-rose-500/30 border border-rose-400/30 hover:scale-105 transition-all duration-200 cursor-pointer p-1.5 rounded-lg"
      />
    </div>
  );
};

export default WalletActions;
