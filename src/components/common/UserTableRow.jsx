



import { Link } from 'react-router-dom';
import { AiOutlinePlusCircle } from 'react-icons/ai'; // ✅ NEW: AiOutlinePlusCircle
import { GrView } from 'react-icons/gr';
import { RiLoginCircleFill } from 'react-icons/ri';
import StatusIndicator from './StatusIndicator';
import WalletActions from './WalletActions';

const UserTableRow = ({ 
  user, 
  index, 
  currentPage, 
  itemsPerPage, 
  onHandleCash, 
  onHandleSession, 
  onHandleDelete,
  onHandleDisplayBusiness, // ✅ NEW
  variant = 'table'
}) => {
  const serialNumber = (currentPage - 1) * itemsPerPage + index + 1;

  const activePlan = user?.active_plan ?? 0;
  const directIncome = user?.direct_income ?? 0;
  const roiIncome = user?.roi_income ?? 0;

  const handleCopyReferralCode = () => {
    navigator.clipboard.writeText(user?.refferal_code || '');
    alert('Copied to clipboard!');
  };

  // Unified Floating Obsidian Card Layout
  const initials = (user?.username || user?.email || 'U').slice(0, 2).toUpperCase();

  return (
    <div className="group relative rounded-2xl bg-[#070b16]/90 border border-white/10 p-4 sm:p-5 hover:border-cyan-400/40 hover:bg-[#090f1e]/95 hover:shadow-[0_12px_36px_rgba(0,0,0,0.45)] transition-all duration-300 font-mono text-xs space-y-4 overflow-hidden">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-400/35 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

      {/* Top Row: Identity, Statuses, Date & Actions */}
      <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-3.5">
        <div className="flex flex-wrap items-center gap-3 min-w-0">
          <span className="px-2.5 py-1 rounded-lg bg-white/[0.04] border border-white/10 text-[11px] font-bold text-slate-400 tabular-nums">
            #{serialNumber}
          </span>
          <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-cyan-500/20 to-indigo-500/20 border border-cyan-400/25 flex items-center justify-center text-[11px] font-black text-cyan-300 shrink-0">
            {initials}
          </div>
          <div className="flex flex-col min-w-0">
            <span className="text-xs sm:text-sm font-bold text-slate-100 select-all truncate">
              {user?.email}
            </span>
            {user?.username && (
              <span className="text-[10px] text-slate-400 truncate">
                @{user.username}
              </span>
            )}
          </div>
          <button
            onClick={handleCopyReferralCode}
            className="text-cyan-300 bg-cyan-500/10 border border-cyan-400/30 hover:bg-cyan-500/20 px-2.5 py-1 rounded-lg text-[10px] font-bold transition-all shrink-0 cursor-pointer"
            title="Copy Referral Code"
          >
            {user?.refferal_code}
          </button>
        </div>

        <div className="flex flex-wrap items-center justify-between xl:justify-end gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <StatusIndicator status={user?.status} activeText="Unblocked" inactiveText="Blocked" />
            <StatusIndicator status={user?.is_active} activeText="Activated" inactiveText="Not Activated" />
            <span className="px-2.5 py-1 rounded-lg bg-white/[0.03] border border-white/[0.06] text-[10px] font-bold text-slate-400 tabular-nums">
              {new Date(user?.created_at).toLocaleDateString()}
            </span>
          </div>

          <div className="flex items-center gap-2 pl-2 border-l border-white/10">
            {onHandleDisplayBusiness && (
              <button
                onClick={() => onHandleDisplayBusiness(user)}
                className="p-2 rounded-xl bg-cyan-500/10 border border-cyan-400/25 text-cyan-400 hover:bg-cyan-500/20 hover:scale-105 transition-all cursor-pointer"
                title="Add Fund"
              >
                <AiOutlinePlusCircle className="w-4 h-4" />
              </button>
            )}
            <button 
              onClick={() => onHandleSession(user)}
              className="p-2 rounded-xl bg-emerald-500/10 border border-emerald-400/25 text-emerald-400 hover:bg-emerald-500/20 hover:scale-105 transition-all cursor-pointer"
              title="Login to Session"
            >
              <RiLoginCircleFill className="w-4 h-4" />
            </button>
            <Link 
              to={`/admin/check/profile/${user?.id}`}
              className="p-2 rounded-xl bg-amber-500/10 border border-amber-400/25 text-amber-400 hover:bg-amber-500/20 hover:scale-105 transition-all"
              title="View Profile Details"
            >
              <GrView className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>

      {/* Bottom Row: Wallet & Metric Cells */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 pt-3 border-t border-white/[0.06]">
        <div className="min-w-0 p-3 rounded-xl bg-black/40 border border-white/[0.07] hover:border-white/15 transition-colors flex items-center justify-between gap-2">
          <span className="text-[10px] uppercase tracking-wider text-slate-400 font-bold shrink-0">Wallet</span>
          <WalletActions
            balance={user?.business}
            onCredit={() => onHandleCash('credit', user)}
            onDebit={() => onHandleCash('debit', user)}
          />
        </div>

        <div className="p-3 rounded-xl bg-black/40 border border-white/[0.07] hover:border-amber-400/25 transition-colors flex items-center justify-between gap-2">
          <span className="text-[10px] uppercase tracking-wider text-slate-400 font-bold">Package</span>
          <span className="text-sm font-black text-amber-400 tabular-nums">${activePlan}</span>
        </div>

        <div className="p-3 rounded-xl bg-black/40 border border-white/[0.07] hover:border-emerald-400/25 transition-colors flex items-center justify-between gap-2">
          <span className="text-[10px] uppercase tracking-wider text-slate-400 font-bold">Direct Income</span>
          <span className="text-sm font-black text-emerald-400 tabular-nums">${directIncome}</span>
        </div>

        <div className="p-3 rounded-xl bg-black/40 border border-white/[0.07] hover:border-cyan-400/25 transition-colors flex items-center justify-between gap-2">
          <span className="text-[10px] uppercase tracking-wider text-slate-400 font-bold">ROI</span>
          <span className="text-sm font-black text-cyan-300 tabular-nums">${roiIncome}</span>
        </div>
      </div>
    </div>
  );
};

export default UserTableRow;