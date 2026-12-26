import React from 'react';
import { FaArrowAltCircleUp, FaArrowAltCircleDown } from 'react-icons/fa';
import ActionButton from './ActionButton';

const WalletActions = ({ balance, onCredit, onDebit }) => {
  const displayBalance = balance ?? 0;

  return (
    <div className="min-w-0 flex-1 flex items-center justify-between gap-2.5">
      <ActionButton
        onClick={onCredit}
        icon={FaArrowAltCircleUp}
        className="shrink-0 bg-emerald-500/20 text-emerald-400 hover:bg-emerald-500/35 border border-emerald-500/40 shadow-[0_0_12px_rgba(52,211,153,0.3)] transition-all duration-200 cursor-pointer p-2 rounded-xl"
      />
      
      <div className="min-w-0 flex-1 break-all text-center text-cyan-300 font-black text-xs font-mono tracking-tight">
        ${displayBalance}
      </div>

      <ActionButton
        onClick={onDebit}
        icon={FaArrowAltCircleDown}
        className="shrink-0 bg-rose-500/20 text-rose-400 hover:bg-rose-500/35 border border-rose-500/40 shadow-[0_0_12px_rgba(244,63,94,0.3)] transition-all duration-200 cursor-pointer p-2 rounded-xl"
      />
    </div>
  );
};

export default WalletActions;
