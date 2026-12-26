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
    <div className="p-3 sm:p-4 font-sans">
      <div className="space-y-3">
        {users?.map((user, index) => (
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
    </div>
  );
};

export default UserTable;