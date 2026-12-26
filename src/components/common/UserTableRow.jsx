// import React from 'react';
// import { Link } from 'react-router-dom';
// import { AiFillDelete } from 'react-icons/ai';
// import { GrView } from 'react-icons/gr';
// import { RiLoginCircleFill } from 'react-icons/ri';
// import StatusIndicator from './StatusIndicator';
// import WalletActions from './WalletActions';

// const UserTableRow = ({ 
//   user, 
//   index, 
//   currentPage, 
//   itemsPerPage, 
//   onHandleCash, 
//   onHandleSession, 
//   onHandleDelete,
//   variant = 'table'
// }) => {
//   const serialNumber = (currentPage - 1) * itemsPerPage + index + 1;

//   const activePlan = user?.active_plan ?? 0;
//   const directIncome = user?.direct_income ?? 0;
//   const roiIncome = user?.roi_income ?? 0;

//   const handleCopyReferralCode = () => {
//     navigator.clipboard.writeText(user?.refferal_code || '');
//     alert('Copied to clipboard!');
//   };

//   // Mobile Card Layout
//   if (variant === 'card') {
//     return (
//       <div className="rounded-2xl bg-[#070b16] border border-white/10 p-4 hover:border-bull/30 transition-all shadow-xl font-mono text-xs">
//         {/* Header: Serial + Email + Referral */}
//         <div className="flex items-start justify-between gap-3 mb-3">
//           <div className="flex-1 min-w-0">
//             <div className="flex items-center gap-2 mb-1">
//               <span className="text-xs text-muted font-bold">#{serialNumber}</span>
//               <button
//                 onClick={handleCopyReferralCode}
//                 className="text-bull-light bg-bull/15 border border-bull/30 hover:bg-bull/25 px-2 py-[1px] rounded-full text-[10px] font-bold transition-all shrink-0 cursor-pointer"
//               >
//                 {user?.refferal_code}
//               </button>
//             </div>
//             <p className="text-xs font-bold text-ink truncate">{user?.email}</p>
//           </div>
//           {/* Actions */}
//           <div className="flex items-center gap-2 shrink-0">
//             <button 
//               onClick={() => onHandleSession(user)}
//               className="text-emerald-400 hover:scale-110 transition-transform p-1 bg-transparent border-none cursor-pointer"
//               title="Login to Session"
//             >
//               <RiLoginCircleFill className="w-5 h-5" />
//             </button>
//             <Link 
//               to={`/admin/check/profile/${user?.id}`}
//               className="text-gold hover:scale-110 transition-transform p-1"
//               title="View Profile Details"
//             >
//               <GrView className="w-4 h-4" />
//             </Link>
//           </div>
//         </div>

//         {/* Wallet Row */}
//         <div className="mb-3 p-2.5 rounded-xl bg-[#060a14] border border-white/10">
//           <WalletActions
//             balance={user?.business}
//             onCredit={() => onHandleCash('credit', user)}
//             onDebit={() => onHandleCash('debit', user)}
//           />
//         </div>

//         {/* Info Grid */}
//         <div className="grid grid-cols-2 gap-x-4 gap-y-2 text-xs">
//           <div>
//             <span className="text-[10px] uppercase tracking-wider text-muted font-bold">Package</span>
//             <p className="text-xs font-black text-gold">${activePlan}</p>
//           </div>
//           <div>
//             <span className="text-[10px] uppercase tracking-wider text-muted font-bold">Direct Income</span>
//             <p className="text-xs font-black text-emerald-400">${directIncome}</p>
//           </div>
//           <div>
//             <span className="text-[10px] uppercase tracking-wider text-muted font-bold">Account</span>
//             <StatusIndicator status={user?.status} activeText="Unblocked" inactiveText="Blocked" />
//           </div>
//           <div>
//             <span className="text-[10px] uppercase tracking-wider text-muted font-bold">ROI</span>
//             <p className="text-xs font-black text-gold">${roiIncome}</p>
//           </div>
//           <div>
//             <span className="text-[10px] uppercase tracking-wider text-muted font-bold">Package Status</span>
//             <StatusIndicator status={user?.is_active} activeText="Activated" inactiveText="Not Activated" />
//           </div>
//           <div>
//             <span className="text-[10px] uppercase tracking-wider text-muted font-bold">Created</span>
//             <p className="text-xs font-bold text-muted">{new Date(user?.created_at).toLocaleDateString()}</p>
//           </div>
//         </div>
//       </div>
//     );
//   }

//   // Desktop Table Row Layout
//   return (
//     <tr className="hover:bg-white/[0.02] bg-[#070b16] border-b border-white/5 transition-colors duration-200 font-mono text-xs">
//       <td className="px-4 py-3.5 text-center whitespace-nowrap border-r border-white/5">
//         <span className="text-xs text-muted font-bold">#{serialNumber}</span>
//       </td>
      
//       <td className="px-4 py-3.5 text-left border-r border-white/5">
//         <div className="flex items-center gap-x-2">
//           <span className="text-xs font-bold text-ink select-all">
//             {user?.email}
//           </span>
//           <button
//             onClick={handleCopyReferralCode}
//             className="focus:outline-none text-bull-light bg-bull/15 border border-bull/30 hover:bg-bull/25 px-2.5 py-[2px] rounded-full text-[10px] font-bold transition-all cursor-pointer"
//           >
//             {user?.refferal_code}
//           </button>
//         </div>
//       </td>

//       <td className="px-4 py-3.5 border-r border-white/5">
//         <WalletActions
//           balance={user?.business}
//           onCredit={() => onHandleCash('credit', user)}
//           onDebit={() => onHandleCash('debit', user)}
//         />
//       </td>

//       <td className="px-4 py-3.5 text-center whitespace-nowrap border-r border-white/5">
//         <span className="text-xs font-black text-gold">${activePlan}</span>
//       </td>

//       <td className="px-4 py-3.5 text-center whitespace-nowrap border-r border-white/5">
//         <div className="flex justify-center">
//           <StatusIndicator
//             status={user?.status}
//             activeText="Unblocked"
//             inactiveText="Blocked"
//           />
//         </div>
//       </td>

//       <td className="px-4 py-3.5 text-center whitespace-nowrap border-r border-white/5">
//         <div className="flex justify-center">
//           <StatusIndicator
//             status={user?.is_active}
//             activeText="Activated"
//             inactiveText="Not Activated"
//           />
//         </div>
//       </td>

//       <td className="px-4 py-3.5 text-center whitespace-nowrap border-r border-white/5">
//         <span className="text-xs font-black text-emerald-400">${directIncome}</span>
//       </td>

//       <td className="px-4 py-3.5 text-center whitespace-nowrap border-r border-white/5">
//         <span className="text-xs font-black text-gold">${roiIncome}</span>
//       </td>

//       <td className="px-4 py-3.5 text-center whitespace-nowrap border-r border-white/5">
//         <span className="text-xs font-bold text-muted">
//           {new Date(user?.created_at).toLocaleDateString()}
//         </span>
//       </td>

//       <td className="px-4 py-3.5 text-center whitespace-nowrap">
//         <div className="flex items-center justify-center gap-3">
//           <button 
//             onClick={() => onHandleSession(user)}
//             className="text-emerald-400 hover:scale-110 transition-transform p-1 bg-transparent border-none cursor-pointer"
//             title="Login to Session"
//           >
//             <RiLoginCircleFill className="w-5 h-5" />
//           </button>
//           <Link 
//             to={`/admin/check/profile/${user?.id}`}
//             className="text-gold hover:scale-110 transition-transform p-1"
//             title="View Profile Details"
//           >
//             <GrView className="w-4 h-4" />
//           </Link>
//         </div>
//       </td>
//     </tr>
//   );
// };

// export default UserTableRow;




import React from 'react';
import { Link } from 'react-router-dom';
import { AiFillDelete, AiOutlinePlusCircle } from 'react-icons/ai'; // ✅ NEW: AiOutlinePlusCircle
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
  return (
    <div className="rounded-2xl bg-[#070b16]/90 border border-white/10 p-4 sm:p-5 hover:border-cyan-400/35 transition-all font-mono text-xs space-y-4">
      {/* Top Row: Identity, Statuses, Date & Actions */}
      <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2.5 min-w-0">
          <span className="px-2.5 py-1 rounded-lg bg-white/[0.04] border border-white/10 text-[11px] font-bold text-slate-400">
            #{serialNumber}
          </span>
          <span className="text-xs sm:text-sm font-bold text-slate-100 select-all truncate">
            {user?.email}
          </span>
          <button
            onClick={handleCopyReferralCode}
            className="text-cyan-300 bg-cyan-500/10 border border-cyan-400/30 hover:bg-cyan-500/20 px-2.5 py-0.5 rounded-lg text-[10px] font-bold transition-all shrink-0 cursor-pointer"
          >
            {user?.refferal_code}
          </button>
        </div>

        <div className="flex flex-wrap items-center justify-between xl:justify-end gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <StatusIndicator status={user?.status} activeText="Unblocked" inactiveText="Blocked" />
            <StatusIndicator status={user?.is_active} activeText="Activated" inactiveText="Not Activated" />
            <span className="px-2.5 py-1 rounded-lg bg-white/[0.03] border border-white/[0.06] text-[10px] font-bold text-slate-400">
              {new Date(user?.created_at).toLocaleDateString()}
            </span>
          </div>

          <div className="flex items-center gap-2 pl-2 border-l border-white/10">
            {onHandleDisplayBusiness && (
              <button
                onClick={() => onHandleDisplayBusiness(user)}
                className="p-2 rounded-xl bg-cyan-500/10 border border-cyan-400/25 text-cyan-400 hover:bg-cyan-500/20 transition-all cursor-pointer"
                title="Add Fund"
              >
                <AiOutlinePlusCircle className="w-4 h-4" />
              </button>
            )}
            <button 
              onClick={() => onHandleSession(user)}
              className="p-2 rounded-xl bg-emerald-500/10 border border-emerald-400/25 text-emerald-400 hover:bg-emerald-500/20 transition-all cursor-pointer"
              title="Login to Session"
            >
              <RiLoginCircleFill className="w-4 h-4" />
            </button>
            <Link 
              to={`/admin/check/profile/${user?.id}`}
              className="p-2 rounded-xl bg-amber-500/10 border border-amber-400/25 text-amber-400 hover:bg-amber-500/20 transition-all"
              title="View Profile Details"
            >
              <GrView className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>

      {/* Bottom Row: Wallet & Metric Cells */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 pt-3 border-t border-white/[0.06]">
        <div className="min-w-0 p-3 rounded-xl bg-black/35 border border-white/[0.07] flex items-center justify-between gap-2">
          <span className="text-[10px] uppercase tracking-wider text-slate-400 font-bold shrink-0">Wallet</span>
          <WalletActions
            balance={user?.business}
            onCredit={() => onHandleCash('credit', user)}
            onDebit={() => onHandleCash('debit', user)}
          />
        </div>

        <div className="p-3 rounded-xl bg-black/35 border border-white/[0.07] flex items-center justify-between gap-2">
          <span className="text-[10px] uppercase tracking-wider text-slate-400 font-bold">Package</span>
          <span className="text-sm font-black text-amber-400">${activePlan}</span>
        </div>

        <div className="p-3 rounded-xl bg-black/35 border border-white/[0.07] flex items-center justify-between gap-2">
          <span className="text-[10px] uppercase tracking-wider text-slate-400 font-bold">Direct Income</span>
          <span className="text-sm font-black text-emerald-400">${directIncome}</span>
        </div>

        <div className="p-3 rounded-xl bg-black/35 border border-white/[0.07] flex items-center justify-between gap-2">
          <span className="text-[10px] uppercase tracking-wider text-slate-400 font-bold">ROI</span>
          <span className="text-sm font-black text-cyan-300">${roiIncome}</span>
        </div>
      </div>
    </div>
  );
};

export default UserTableRow;