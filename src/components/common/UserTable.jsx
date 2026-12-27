import UserTableRow from './UserTableRow';

const UserTable = ({ 
  users, 
  currentPage, 
  itemsPerPage,
  onHandleCash, 
  onHandleSession, 
  onHandleDelete,
  onHandleDisplayBusiness
}) => {
  return (
    <div className="p-3 sm:p-5 font-sans">
      {(!users || users.length === 0) ? (
        <div className="flex flex-col items-center justify-center py-16 text-center">
          <div className="w-12 h-12 rounded-2xl bg-white/[0.04] border border-white/10 flex items-center justify-center text-slate-400 mb-3">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
          </div>
          <p className="text-sm font-bold text-slate-300">No users found</p>
          <p className="text-xs text-slate-500 mt-1 font-mono">Try adjusting your search query or filters.</p>
        </div>
      ) : (
        <div className="space-y-3.5">
          {users.map((user, index) => (
            <UserTableRow
              key={user.id || index}
              user={user}
              index={index}
              currentPage={currentPage}
              itemsPerPage={itemsPerPage}
              onHandleCash={onHandleCash}
              onHandleSession={onHandleSession}
              onHandleDelete={onHandleDelete}
              onHandleDisplayBusiness={onHandleDisplayBusiness}
              variant="card"
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default UserTable;