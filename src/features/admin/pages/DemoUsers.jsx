import NotepadBinding from "../../../components/common/NotepadBinding";
// import React, { useEffect, useState } from "react";
// import { useDispatch, useSelector } from "react-redux";

// import {
//   Users,
//   Plus,
//   Trash2,
//   Edit3,
//   X,
//   RefreshCw,
//   UserPlus,
//   CheckCircle,
//   AlertCircle,
// } from "lucide-react";

// // Demo User Redux
// import {
//   createDemoUsers,
//   getDemoUsersByParent,
//   updateDemoUser,
//   deleteDemoUser,
//   clearErrors,
//   clearMessage,
// } from "./redux/demoUserSlice";

// // Normal Users Redux
// import { getAllUsers } from "../../redux/userSlice";

// // =========================================================
// // SMALL UI HELPERS
// // =========================================================

// const STATUS_STYLES = {
//   active: { badge: "bg-green-50 text-green-700 ring-green-600/20", dot: "bg-green-500" },
//   blocked: { badge: "bg-red-50 text-red-700 ring-red-600/20", dot: "bg-red-500" },
//   pending: { badge: "bg-yellow-50 text-yellow-700 ring-yellow-600/20", dot: "bg-yellow-500" },
//   inactive: { badge: "bg-gray-100 text-gray-600 ring-gray-500/20", dot: "bg-gray-400" },
// };

// const StatusBadge = ({ status }) => {
//   const style = STATUS_STYLES[status] || STATUS_STYLES.inactive;

//   return (
//     <span
//       className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium capitalize ring-1 ring-inset ${style.badge}`}
//     >
//       <span className={`h-1.5 w-1.5 rounded-full ${style.dot}`} />
//       {status || "inactive"}
//     </span>
//   );
// };

// const Avatar = ({ name }) => {
//   const initial = (name || "?").trim().charAt(0).toUpperCase();

//   return (
//     <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-indigo-50 text-sm font-semibold text-indigo-700 ring-1 ring-inset ring-indigo-600/10">
//       {initial}
//     </div>
//   );
// };

// const RowActions = ({ onEdit, onDelete }) => (
//   <div className="flex items-center justify-end gap-1">
//     <button
//       type="button"
//       onClick={onEdit}
//       title="Edit"
//       aria-label="Edit demo user"
//       className="rounded-lg p-2 text-gray-500 transition hover:bg-gray-100 hover:text-indigo-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600"
//     >
//       <Edit3 size={16} />
//     </button>

//     <button
//       type="button"
//       onClick={onDelete}
//       title="Delete"
//       aria-label="Delete demo user"
//       className="rounded-lg p-2 text-gray-500 transition hover:bg-red-50 hover:text-red-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-red-500"
//     >
//       <Trash2 size={16} />
//     </button>
//   </div>
// );

// const inputClass =
//   "w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm text-gray-900 placeholder-gray-400 outline-none transition focus:border-indigo-600 focus:ring-2 focus:ring-indigo-600/20 disabled:cursor-not-allowed disabled:bg-gray-100 disabled:text-gray-500";

// const labelClass = "mb-1.5 block text-sm font-medium text-gray-700";

// const DemoUsers = () => {
//   const dispatch = useDispatch();

//   // =========================================================
//   // DEMO USER STATE
//   // =========================================================

//   const {
//     parentList = [],
//     createdUsers = [],
//     loading: demoLoading = false,
//     error,
//     message,
//   } = useSelector((state) => state.demoUsers || {});

//   // =========================================================
//   // NORMAL USERS STATE
//   // =========================================================
//   // state.users.users = all normal users

//   const users = useSelector((state) => state.users?.users || []);

//   const usersLoading = useSelector(
//     (state) => state.users?.loading || false
//   );

//   // =========================================================
//   // LOCAL STATE
//   // =========================================================

//   const [parentUserId, setParentUserId] = useState(() => {
//     try {
//       return sessionStorage.getItem("demoUsersParentId") || "";
//     } catch {
//       return "";
//     }
//   });
//   const [count, setCount] = useState(1);
//   const [formError, setFormError] = useState("");

//   const [editingUser, setEditingUser] = useState(null);

//   const [editForm, setEditForm] = useState({
//     fullname: "",
//     active_plan: 0,
//     status: "inactive",
//   });

//   // =========================================================
//   // LOAD NORMAL USERS
//   // =========================================================

//   useEffect(() => {
//     dispatch(getAllUsers(1));
//   }, [dispatch]);

//   // =========================================================
//   // LOAD DEMO USERS WHEN PARENT SELECTED
//   // =========================================================

//   useEffect(() => {
//     if (parentUserId) {
//       dispatch(getDemoUsersByParent(parentUserId));
//     }
//   }, [parentUserId, dispatch]);

//   // =========================================================
//   // CLOSE MODAL WITH ESC
//   // =========================================================

//   useEffect(() => {
//     if (!editingUser) return;

//     const onKeyDown = (e) => {
//       if (e.key === "Escape") setEditingUser(null);
//     };

//     window.addEventListener("keydown", onKeyDown);
//     return () => window.removeEventListener("keydown", onKeyDown);
//   }, [editingUser]);

//   // =========================================================
//   // CREATE DEMO USERS
//   // =========================================================

//   const handleCreate = async (e) => {
//     e.preventDefault();
//     setFormError("");

//     if (!parentUserId) {
//       setFormError("Select a parent user first.");
//       return;
//     }

//     if (!count || Number(count) < 1) {
//       setFormError("Create at least 1 demo user.");
//       return;
//     }

//     if (Number(count) > 100) {
//       setFormError("You can create a maximum of 100 demo users at once.");
//       return;
//     }

//     const result = await dispatch(
//       createDemoUsers({
//         parent_user_id: Number(parentUserId),
//         count: Number(count),
//       })
//     );

//     if (createDemoUsers.fulfilled.match(result)) {
//       // Refresh selected parent's demo users
//       dispatch(getDemoUsersByParent(parentUserId));

//       // Reset count
//       setCount(1);
//     }
//   };

//   // =========================================================
//   // OPEN EDIT MODAL
//   // =========================================================

//   const handleEdit = (user) => {
//     setEditingUser(user);

//     setEditForm({
//       fullname: user.fullname || "",
//       active_plan: user.active_plan ?? 0,
//       status: user.status || "inactive",
//     });
//   };

//   // =========================================================
//   // UPDATE DEMO USER
//   // =========================================================

//   const handleUpdate = async (e) => {
//     e.preventDefault();

//     if (!editingUser) return;

//     const result = await dispatch(
//       updateDemoUser({
//         id: editingUser.id,
//         data: {
//           fullname: editForm.fullname,
//           active_plan: Number(editForm.active_plan),
//           status: editForm.status,
//         },
//       })
//     );

//     if (updateDemoUser.fulfilled.match(result)) {
//       setEditingUser(null);

//       if (parentUserId) {
//         dispatch(getDemoUsersByParent(parentUserId));
//       }
//     }
//   };

//   // =========================================================
//   // DELETE DEMO USER
//   // =========================================================

//   const handleDelete = async (id, username) => {
//     const confirmed = window.confirm(
//       `Are you sure you want to delete ${username}?`
//     );

//     if (!confirmed) return;

//     const result = await dispatch(deleteDemoUser(id));

//     if (deleteDemoUser.fulfilled.match(result)) {
//       if (parentUserId) {
//         dispatch(getDemoUsersByParent(parentUserId));
//       }
//     }
//   };

//   // =========================================================
//   // REFRESH
//   // =========================================================

//   const handleRefresh = () => {
//     // Normal users refresh
//     dispatch(getAllUsers(1));

//     // Selected parent's demo users refresh
//     if (parentUserId) {
//       dispatch(getDemoUsersByParent(parentUserId));
//     }
//   };

//   // =========================================================
//   // PARENT USER CHANGE
//   // =========================================================

//   const handleParentChange = (e) => {
//     const value = e.target.value;
//     setParentUserId(value);
//     try {
//       sessionStorage.setItem("demoUsersParentId", value);
//     } catch {
//       /* ignore */
//     }
//     setFormError("");
//   };

//   // =========================================================
//   // GET SELECTED PARENT
//   // =========================================================

//   const selectedParent = users.find(
//     (user) => String(user.id) === String(parentUserId)
//   );

//   const isBusy = demoLoading || usersLoading;

//   // Parent username + email of a demo user.
//   // Uses the joined fields from the API, falls back to the loaded users list.
//   const getParentInfo = (user) => {
//     const fromList = users.find(
//       (u) => String(u.id) === String(user.parent_user_id ?? parentUserId)
//     );

//     return {
//       username:
//         user.parent_username || fromList?.username || fromList?.fullname || "",
//       email: user.parent_email || fromList?.email || "",
//     };
//   };

//   const editingParent = editingUser ? getParentInfo(editingUser) : null;
//   const editingParentName = editingParent?.username || "";

//   const activeCount = parentList.filter((u) => u.status === "active").length;

//   // Open edit modal for a "recently created" user (match from loaded list)
//   const handleEditCreated = (created) => {
//     const match = parentList.find(
//       (u) =>
//         (created.id && String(u.id) === String(created.id)) ||
//         u.username === created.username
//     );
//     if (match) handleEdit(match);
//   };

//   // =========================================================
//   // RENDER
//   // =========================================================

//   return (
//     <div className="min-h-screen bg-gray-50 px-4 py-6 md:px-8 md:py-8">
//       <div className="mx-auto max-w-7xl">
//         {/* ===================================================
//             HEADER
//         ==================================================== */}

//         <header className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
//           <div className="flex items-center gap-4">
//             <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-700 text-white shadow-sm">
//               <Users size={22} />
//             </div>

//             <div>
//               <h1 className="text-2xl font-semibold tracking-tight text-gray-900">
//                 Demo users
//               </h1>
//               <p className="text-sm text-gray-500">
//                 Create and manage demo users for the tree.
//               </p>
//             </div>
//           </div>

//           <button
//             type="button"
//             onClick={handleRefresh}
//             disabled={isBusy}
//             className="inline-flex items-center justify-center gap-2 rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm font-medium text-gray-700 shadow-sm transition hover:bg-gray-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 disabled:cursor-not-allowed disabled:opacity-50"
//           >
//             <RefreshCw size={16} className={isBusy ? "animate-spin" : ""} />
//             Refresh
//           </button>
//         </header>

//         {/* ===================================================
//             ALERTS
//         ==================================================== */}

//         {message && (
//           <div
//             role="status"
//             className="mb-4 flex items-start justify-between gap-3 rounded-xl border border-green-200 bg-green-50 px-4 py-3 text-green-800"
//           >
//             <div className="flex items-start gap-2.5">
//               <CheckCircle size={18} className="mt-0.5 shrink-0" />
//               <span className="text-sm font-medium">{message}</span>
//             </div>

//             <button
//               type="button"
//               onClick={() => dispatch(clearMessage())}
//               aria-label="Dismiss message"
//               className="rounded p-0.5 text-green-700/70 transition hover:text-green-900"
//             >
//               <X size={18} />
//             </button>
//           </div>
//         )}

//         {error && (
//           <div
//             role="alert"
//             className="mb-4 flex items-start justify-between gap-3 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-red-800"
//           >
//             <div className="flex items-start gap-2.5">
//               <AlertCircle size={18} className="mt-0.5 shrink-0" />
//               <span className="text-sm font-medium">{error}</span>
//             </div>

//             <button
//               type="button"
//               onClick={() => dispatch(clearErrors())}
//               aria-label="Dismiss error"
//               className="rounded p-0.5 text-red-700/70 transition hover:text-red-900"
//             >
//               <X size={18} />
//             </button>
//           </div>
//         )}

//         {/* ===================================================
//             MAIN GRID
//         ==================================================== */}

//         <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[340px_minmax(0,1fr)]">
//           {/* =================================================
//               LEFT: CREATE FORM
//           ================================================== */}

//           <aside className="rounded-xl border border-gray-200 bg-white shadow-sm lg:sticky lg:top-6">
//             <div className="flex items-center gap-3 border-b border-gray-100 px-5 py-4">
//               <UserPlus size={18} className="text-indigo-700" />
//               <div>
//                 <h2 className="text-sm font-semibold text-gray-900">
//                   Create demo users
//                 </h2>
//                 <p className="text-xs text-gray-500">
//                   They will be added under the selected parent.
//                 </p>
//               </div>
//             </div>

//             <form onSubmit={handleCreate} className="space-y-4 p-5">
//               {/* PARENT USER */}

//               <div>
//                 <label htmlFor="parent-user" className={labelClass}>
//                   Parent user
//                 </label>

//                 <select
//                   id="parent-user"
//                   value={parentUserId}
//                   onChange={handleParentChange}
//                   disabled={usersLoading}
//                   className={inputClass}
//                 >
//                   <option value="">
//                     {usersLoading ? "Loading users..." : "Select parent user"}
//                   </option>

//                   {users.length > 0
//                     ? users.map((user) => (
//                         <option key={user.id} value={user.id}>
//                           {user.username || user.fullname || `User #${user.id}`}
//                           {user.fullname && user.username
//                             ? ` - ${user.fullname}`
//                             : ""}
//                         </option>
//                       ))
//                     : !usersLoading && (
//                         <option value="" disabled>
//                           No users found
//                         </option>
//                       )}
//                 </select>

//                 {selectedParent && (
//                   <div className="mt-2 flex items-center gap-2 text-xs text-gray-500">
//                     <Avatar name={selectedParent.username || selectedParent.fullname} />
//                     <span>
//                       Selected:{" "}
//                       <span className="font-semibold text-gray-800">
//                         {selectedParent.username || selectedParent.fullname}
//                       </span>
//                     </span>
//                   </div>
//                 )}
//               </div>

//               {/* COUNT */}

//               <div>
//                 <label htmlFor="demo-count" className={labelClass}>
//                   Number of demo users
//                 </label>

//                 <input
//                   id="demo-count"
//                   type="number"
//                   min="1"
//                   max="100"
//                   value={count}
//                   onChange={(e) => setCount(e.target.value)}
//                   className={inputClass}
//                 />

//                 <p className="mt-1.5 text-xs text-gray-400">
//                   Maximum 100 at once.
//                 </p>
//               </div>

//               {formError && (
//                 <p
//                   role="alert"
//                   className="flex items-center gap-2 rounded-lg bg-red-50 px-3 py-2 text-xs font-medium text-red-700"
//                 >
//                   <AlertCircle size={14} className="shrink-0" />
//                   {formError}
//                 </p>
//               )}

//               {/* CREATE BUTTON */}

//               <button
//                 type="submit"
//                 disabled={demoLoading || usersLoading || !parentUserId}
//                 className="flex w-full items-center justify-center gap-2 rounded-lg bg-indigo-700 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
//               >
//                 {demoLoading ? (
//                   <>
//                     <RefreshCw size={16} className="animate-spin" />
//                     Creating...
//                   </>
//                 ) : (
//                   <>
//                     <Plus size={16} />
//                     Create demo users
//                   </>
//                 )}
//               </button>
//             </form>
//           </aside>

//           {/* =================================================
//               RIGHT: RESULTS
//           ================================================== */}

//           <section className="min-w-0 space-y-6">
//             {/* SUMMARY */}

//             {parentUserId && (
//               <div className="grid grid-cols-3 gap-3">
//                 {[
//                   { label: "Total demo users", value: parentList.length },
//                   { label: "Active", value: activeCount },
//                   { label: "Not active", value: parentList.length - activeCount },
//                 ].map((item) => (
//                   <div
//                     key={item.label}
//                     className="rounded-xl border border-gray-200 bg-white px-4 py-3 shadow-sm"
//                   >
//                     <p className="text-2xl font-semibold tabular-nums text-gray-900">
//                       {item.value}
//                     </p>
//                     <p className="text-xs text-gray-500">{item.label}</p>
//                   </div>
//                 ))}
//               </div>
//             )}

//             {/* RECENTLY CREATED */}

//             {createdUsers?.length > 0 && (
//               <div className="rounded-xl border border-green-200 bg-green-50/60 p-4">
//                 <h3 className="mb-3 text-sm font-semibold text-green-900">
//                   Recently created ({createdUsers.length})
//                 </h3>

//                 <div className="flex flex-wrap gap-2">
//                   {createdUsers.map((user, index) => (
//                     <button
//                       type="button"
//                       key={`${user.username}-${index}`}
//                       onClick={() => handleEditCreated(user)}
//                       title="Click to edit"
//                       className="rounded-lg border border-green-200 bg-white px-3 py-1.5 text-sm transition hover:border-green-400 hover:bg-green-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-green-600"
//                     >
//                       <span className="font-medium text-gray-900">
//                         {user.username}
//                       </span>
//                       <span className="ml-2 text-gray-500">
//                         {user.fullname}
//                       </span>
//                       <Edit3
//                         size={13}
//                         className="ml-3 inline text-green-700"
//                       />
//                     </button>
//                   ))}
//                 </div>
//               </div>
//             )}

//             {/* DEMO USERS LIST */}

//             <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
//               <div className="flex items-center justify-between gap-3 border-b border-gray-100 px-5 py-4">
//                 <div>
//                   <h2 className="text-sm font-semibold text-gray-900">
//                     Demo users
//                   </h2>

//                   <p className="text-xs text-gray-500">
//                     {parentUserId
//                       ? `${parentList.length} demo user${
//                           parentList.length === 1 ? "" : "s"
//                         } under ${
//                           selectedParent?.username ||
//                           selectedParent?.fullname ||
//                           "selected parent"
//                         }`
//                       : "Select a parent user to see their demo users."}
//                   </p>
//                 </div>
//               </div>

//               {/* LOADING */}

//               {parentUserId && demoLoading ? (
//                 <div className="px-5 py-16 text-center">
//                   <RefreshCw
//                     className="mx-auto mb-3 animate-spin text-indigo-600"
//                     size={28}
//                   />
//                   <p className="text-sm text-gray-500">Loading demo users...</p>
//                 </div>
//               ) : !parentUserId ? (
//                 /* NO PARENT SELECTED */
//                 <div className="px-5 py-16 text-center">
//                   <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-gray-100">
//                     <UserPlus className="h-5 w-5 text-gray-400" />
//                   </div>
//                   <p className="text-sm font-medium text-gray-700">
//                     No parent selected
//                   </p>
//                   <p className="mt-1 text-xs text-gray-500">
//                     {createdUsers?.length > 0
//                       ? "Select the parent user you created these under to edit their status and plan."
//                       : "Choose a parent user from the form to get started."}
//                   </p>
//                 </div>
//               ) : parentList.length === 0 ? (
//                 /* EMPTY */
//                 <div className="px-5 py-16 text-center">
//                   <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-gray-100">
//                     <Users className="h-5 w-5 text-gray-400" />
//                   </div>
//                   <p className="text-sm font-medium text-gray-700">
//                     This user has no demo users yet
//                   </p>
//                   <p className="mt-1 text-xs text-gray-500">
//                     Use the form to create some.
//                   </p>
//                 </div>
//               ) : (
//                 <>
//                   {/* DESKTOP TABLE */}

//                   <div className="overflow-x-auto">
//                     <table className="w-full min-w-[860px] text-left">
//                       <thead className="border-b border-gray-100 bg-gray-50/70">
//                         <tr className="text-xs font-medium text-gray-500">
//                           <th className="w-14 px-5 py-3">#</th>
//                           <th className="px-5 py-3">User</th>
//                           <th className="px-5 py-3">Parent</th>
//                           <th className="px-5 py-3">Active plan</th>
//                           <th className="px-5 py-3">Status</th>
//                           <th className="px-5 py-3 text-right">Actions</th>
//                         </tr>
//                       </thead>

//                       <tbody className="divide-y divide-gray-100">
//                         {parentList.map((user, index) => (
//                           <tr
//                             key={user.id}
//                             className="transition-colors hover:bg-gray-50/70"
//                           >
//                             <td className="px-5 py-3.5 text-sm tabular-nums text-gray-400">
//                               {index + 1}
//                             </td>

//                             <td className="px-5 py-3.5">
//                               <div className="flex items-center gap-3">
//                                 <Avatar name={user.fullname || user.username} />
//                                 <div className="min-w-0">
//                                   <p className="truncate text-sm font-semibold text-gray-900">
//                                     {user.username}
//                                   </p>
//                                   <p className="truncate text-xs text-gray-500">
//                                     {user.fullname}
//                                   </p>
//                                 </div>
//                               </div>
//                             </td>

//                             <td className="px-5 py-3.5">
//                               <p className="truncate text-sm font-medium text-gray-800">
//                                 {getParentInfo(user).username || "-"}
//                               </p>
//                               <p className="truncate text-xs text-gray-500">
//                                 {getParentInfo(user).email || "-"}
//                               </p>
//                             </td>

//                             <td className="px-5 py-3.5">
//                               <span className="inline-flex min-w-[2rem] justify-center rounded-md bg-gray-100 px-2 py-1 text-xs font-semibold tabular-nums text-gray-700">
//                                 {user.active_plan ?? 0}
//                               </span>
//                             </td>

//                             <td className="px-5 py-3.5">
//                               <StatusBadge status={user.status} />
//                             </td>

//                             <td className="px-5 py-3.5">
//                               <RowActions
//                                 onEdit={() => handleEdit(user)}
//                                 onDelete={() =>
//                                   handleDelete(user.id, user.username)
//                                 }
//                               />
//                             </td>
//                           </tr>
//                         ))}
//                       </tbody>
//                     </table>
//                   </div>

                  
//                 </>
//               )}
//             </div>
//           </section>
//         </div>
//       </div>

//       {/* =====================================================
//           EDIT MODAL
//       ====================================================== */}

//       {editingUser && (
//         <div
//           className="fixed inset-0 z-50 flex items-center justify-center bg-gray-900/50 p-4 backdrop-blur-sm"
//           onMouseDown={(e) => {
//             if (e.target === e.currentTarget) setEditingUser(null);
//           }}
//         >
//           <div
//             role="dialog"
//             aria-modal="true"
//             aria-labelledby="edit-demo-user-title"
//             className="w-full max-w-md rounded-2xl bg-white shadow-2xl"
//           >
//             {/* MODAL HEADER */}

//             <div className="flex items-center justify-between border-b border-gray-100 px-5 py-4">
//               <div className="flex items-center gap-3">
//                 <Avatar name={editingUser.fullname || editingUser.username} />
//                 <div>
//                   <h2
//                     id="edit-demo-user-title"
//                     className="text-sm font-semibold text-gray-900"
//                   >
//                     Edit demo user
//                   </h2>
//                   <p className="text-xs text-gray-500">
//                     {editingUser.username}
//                     {editingParentName ? ` Â· under ${editingParentName}` : ""}
//                   </p>
//                 </div>
//               </div>

//               <button
//                 type="button"
//                 onClick={() => setEditingUser(null)}
//                 aria-label="Close"
//                 className="rounded-lg p-2 text-gray-400 transition hover:bg-gray-100 hover:text-gray-600"
//               >
//                 <X size={18} />
//               </button>
//             </div>

//             {/* EDIT FORM */}

//             <form onSubmit={handleUpdate} className="space-y-4 p-5">
//               <div>
//                 <label className={labelClass}>Username</label>
//                 <input
//                   value={editingUser.username || ""}
//                   disabled
//                   className={inputClass}
//                 />
//               </div>

//               <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
//                 <div>
//                   <label className={labelClass}>Parent username</label>
//                   <input
//                     value={editingParent?.username || "-"}
//                     disabled
//                     className={inputClass}
//                   />
//                 </div>

//                 <div>
//                   <label className={labelClass}>Parent email</label>
//                   <input
//                     value={editingParent?.email || "-"}
//                     disabled
//                     className={inputClass}
//                   />
//                 </div>
//               </div>

//               <div>
//                 <label htmlFor="edit-fullname" className={labelClass}>
//                   Full name
//                 </label>
//                 <input
//                   id="edit-fullname"
//                   value={editForm.fullname}
//                   onChange={(e) =>
//                     setEditForm({ ...editForm, fullname: e.target.value })
//                   }
//                   className={inputClass}
//                 />
//               </div>

//               <div className="grid grid-cols-2 gap-4">
//                 <div>
//                   <label htmlFor="edit-plan" className={labelClass}>
//                     Active plan
//                   </label>
//                   <input
//                     id="edit-plan"
//                     type="number"
//                     min="0"
//                     value={editForm.active_plan}
//                     onChange={(e) =>
//                       setEditForm({ ...editForm, active_plan: e.target.value })
//                     }
//                     className={inputClass}
//                   />
//                 </div>

//                 <div>
//                   <label htmlFor="edit-status" className={labelClass}>
//                     Status
//                   </label>
//                   <select
//                     id="edit-status"
//                     value={editForm.status}
//                     onChange={(e) =>
//                       setEditForm({ ...editForm, status: e.target.value })
//                     }
//                     className={inputClass}
//                   >
//                     <option value="inactive">Inactive</option>
//                     <option value="active">Active</option>
//                     <option value="pending">Pending</option>
//                     <option value="blocked">Blocked</option>
//                   </select>
//                 </div>
//               </div>

//               {/* BUTTONS */}

//               <div className="flex gap-3 pt-2">
//                 <button
//                   type="button"
//                   onClick={() => setEditingUser(null)}
//                   className="flex-1 rounded-lg border border-gray-300 px-4 py-2.5 text-sm font-semibold text-gray-700 transition hover:bg-gray-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600"
//                 >
//                   Cancel
//                 </button>

//                 <button
//                   type="submit"
//                   disabled={demoLoading}
//                   className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-indigo-700 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 focus-visible:ring-offset-2 disabled:opacity-50"
//                 >
//                   {demoLoading ? (
//                     <RefreshCw size={16} className="animate-spin" />
//                   ) : (
//                     <CheckCircle size={16} />
//                   )}
//                   Save changes
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default DemoUsers;







// import React, { useEffect, useState } from "react";
// import { useDispatch, useSelector } from "react-redux";

// import {
//   Plus,
//   Trash2,
//   Edit3,
//   X,
//   RefreshCw,
//   CheckCircle,
//   AlertCircle,
//   Search,
// } from "lucide-react";

// // Demo User Redux
// import {
//   createDemoUsers,
//   getDemoUsersByParent,
//   updateDemoUser,
//   deleteDemoUser,
//   clearErrors,
//   clearMessage,
// } from "./redux/demoUserSlice";

// // Normal Users Redux
// import { getAllUsers } from "../../redux/userSlice";

// // =========================================================
// // SMALL UI HELPERS
// // =========================================================

// const STATUS_META = {
//   active: { label: "Activated", dot: "bg-[#22c55e]" },
//   inactive: { label: "Not Activated", dot: "bg-white/40" },
//   pending: { label: "Pending", dot: "bg-[#f59e0b]" },
//   blocked: { label: "Blocked", dot: "bg-[#ef4444]" },
// };

// const StatusText = ({ status }) => {
//   const meta = STATUS_META[status] || STATUS_META.inactive;

//   return (
//     <span className="inline-flex items-center gap-2 font-medium text-white">
//       <span className={`h-2 w-2 rounded-full ${meta.dot}`} />
//       {meta.label}
//     </span>
//   );
// };

// // Teal pill, same as the "VNX..." username badge in Users Management
// const UserBadge = ({ children }) => (
//   <span className="inline-block rounded-full border border-[#14b8a6]/60 bg-[#14b8a6]/10 px-3 py-0.5 text-xs font-medium text-[#5eead4]">
//     {children}
//   </span>
// );

// const formatDate = (value) => {
//   if (!value) return "-";
//   const d = new Date(value);
//   return Number.isNaN(d.getTime()) ? "-" : d.toLocaleDateString("en-US");
// };

// const IconAction = ({ onClick, title, tone = "blue", children }) => {
//   const tones = {
//     blue: "border-[#3b82f6]/70 text-[#3b82f6] hover:bg-[#3b82f6]/15",
//     red: "border-[#ef4444]/70 text-[#ef4444] hover:bg-[#ef4444]/15",
//   };

//   return (
//     <button
//       type="button"
//       onClick={onClick}
//       title={title}
//       aria-label={title}
//       className={`flex h-8 w-8 items-center justify-center rounded-full border transition focus:outline-none focus-visible:ring-2 focus-visible:ring-white/60 ${tones[tone]}`}
//     >
//       {children}
//     </button>
//   );
// };

// const inputClass =
//   "w-full rounded-xl border border-white/15 bg-[#050a14] px-4 py-2.5 text-sm text-white placeholder-white/30 outline-none transition [color-scheme:dark] focus:border-[#38bdf8] focus:ring-2 focus:ring-[#38bdf8]/20 disabled:cursor-not-allowed disabled:bg-white/5 disabled:text-white/50";

// const labelClass = "mb-1.5 block text-sm font-medium text-white/70";

// const thClass =
//   "px-4 py-5 text-center text-xs font-medium uppercase tracking-wider text-white/60";

// const tdClass = "border-l border-white/10 px-4 py-4 text-center text-sm text-white first:border-l-0";

// const DemoUsers = () => {
//   const dispatch = useDispatch();

//   // =========================================================
//   // DEMO USER STATE
//   // =========================================================

//   const {
//     parentList = [],
//     createdUsers = [],
//     loading: demoLoading = false,
//     error,
//     message,
//   } = useSelector((state) => state.demoUsers || {});

//   // =========================================================
//   // NORMAL USERS STATE
//   // =========================================================
//   // state.users.users = all normal users

//   const users = useSelector((state) => state.users?.users || []);

//   const usersLoading = useSelector(
//     (state) => state.users?.loading || false
//   );

//   // =========================================================
//   // LOCAL STATE
//   // =========================================================

//   const [parentUserId, setParentUserId] = useState(() => {
//     try {
//       return sessionStorage.getItem("demoUsersParentId") || "";
//     } catch {
//       return "";
//     }
//   });
//   const [count, setCount] = useState(1);
//   const [formError, setFormError] = useState("");
//   const [search, setSearch] = useState("");

//   const [editingUser, setEditingUser] = useState(null);

//   const [editForm, setEditForm] = useState({
//     fullname: "",
//     active_plan: 0,
//     status: "inactive",
//   });

//   // =========================================================
//   // LOAD NORMAL USERS
//   // =========================================================

//   useEffect(() => {
//     dispatch(getAllUsers(1));
//   }, [dispatch]);

//   // =========================================================
//   // LOAD DEMO USERS WHEN PARENT SELECTED
//   // =========================================================

//   useEffect(() => {
//     if (parentUserId) {
//       dispatch(getDemoUsersByParent(parentUserId));
//     }
//   }, [parentUserId, dispatch]);

//   // =========================================================
//   // CLOSE MODAL WITH ESC
//   // =========================================================

//   useEffect(() => {
//     if (!editingUser) return;

//     const onKeyDown = (e) => {
//       if (e.key === "Escape") setEditingUser(null);
//     };

//     window.addEventListener("keydown", onKeyDown);
//     return () => window.removeEventListener("keydown", onKeyDown);
//   }, [editingUser]);

//   // =========================================================
//   // CREATE DEMO USERS
//   // =========================================================

//   const handleCreate = async (e) => {
//     e.preventDefault();
//     setFormError("");

//     if (!parentUserId) {
//       setFormError("Select a parent user first.");
//       return;
//     }

//     if (!count || Number(count) < 1) {
//       setFormError("Create at least 1 demo user.");
//       return;
//     }

//     if (Number(count) > 100) {
//       setFormError("You can create a maximum of 100 demo users at once.");
//       return;
//     }

//     const result = await dispatch(
//       createDemoUsers({
//         parent_user_id: Number(parentUserId),
//         count: Number(count),
//       })
//     );

//     if (createDemoUsers.fulfilled.match(result)) {
//       // Refresh selected parent's demo users
//       dispatch(getDemoUsersByParent(parentUserId));

//       // Reset count
//       setCount(1);
//     }
//   };

//   // =========================================================
//   // OPEN EDIT MODAL
//   // =========================================================

//   const handleEdit = (user) => {
//     setEditingUser(user);

//     setEditForm({
//       fullname: user.fullname || "",
//       active_plan: user.active_plan ?? 0,
//       status: user.status || "inactive",
//     });
//   };

//   // =========================================================
//   // UPDATE DEMO USER
//   // =========================================================

//   const handleUpdate = async (e) => {
//     e.preventDefault();

//     if (!editingUser) return;

//     const result = await dispatch(
//       updateDemoUser({
//         id: editingUser.id,
//         data: {
//           fullname: editForm.fullname,
//           active_plan: Number(editForm.active_plan),
//           status: editForm.status,
//         },
//       })
//     );

//     if (updateDemoUser.fulfilled.match(result)) {
//       setEditingUser(null);

//       if (parentUserId) {
//         dispatch(getDemoUsersByParent(parentUserId));
//       }
//     }
//   };

//   // =========================================================
//   // DELETE DEMO USER
//   // =========================================================

//   const handleDelete = async (id, username) => {
//     const confirmed = window.confirm(
//       `Are you sure you want to delete ${username}?`
//     );

//     if (!confirmed) return;

//     const result = await dispatch(deleteDemoUser(id));

//     if (deleteDemoUser.fulfilled.match(result)) {
//       if (parentUserId) {
//         dispatch(getDemoUsersByParent(parentUserId));
//       }
//     }
//   };

//   // =========================================================
//   // REFRESH
//   // =========================================================

//   const handleRefresh = () => {
//     // Normal users refresh
//     dispatch(getAllUsers(1));

//     // Selected parent's demo users refresh
//     if (parentUserId) {
//       dispatch(getDemoUsersByParent(parentUserId));
//     }
//   };

//   // =========================================================
//   // PARENT USER CHANGE
//   // =========================================================

//   const handleParentChange = (e) => {
//     const value = e.target.value;
//     setParentUserId(value);
//     setSearch("");
//     try {
//       sessionStorage.setItem("demoUsersParentId", value);
//     } catch {
//       /* ignore */
//     }
//     setFormError("");
//   };

//   // =========================================================
//   // GET SELECTED PARENT
//   // =========================================================

//   const selectedParent = users.find(
//     (user) => String(user.id) === String(parentUserId)
//   );

//   const isBusy = demoLoading || usersLoading;

//   // Parent username + email of a demo user.
//   // Uses the joined fields from the API, falls back to the loaded users list.
//   const getParentInfo = (user) => {
//     const fromList = users.find(
//       (u) => String(u.id) === String(user.parent_user_id ?? parentUserId)
//     );

//     return {
//       username:
//         user.parent_username || fromList?.username || fromList?.fullname || "",
//       email: user.parent_email || fromList?.email || "",
//     };
//   };

//   const editingParent = editingUser ? getParentInfo(editingUser) : null;
//   const editingParentName = editingParent?.username || "";

//   const activeCount = parentList.filter((u) => u.status === "active").length;

//   // Search (client side)
//   const query = search.trim().toLowerCase();

//   const filteredList = !query
//     ? parentList
//     : parentList.filter((u) => {
//         const p = getParentInfo(u);
//         return [u.username, u.fullname, p.username, p.email].some((v) =>
//           String(v || "").toLowerCase().includes(query)
//         );
//       });

//   // Open edit modal for a "recently created" user (match from loaded list)
//   const handleEditCreated = (created) => {
//     const match = parentList.find(
//       (u) =>
//         (created.id && String(u.id) === String(created.id)) ||
//         u.username === created.username
//     );
//     if (match) handleEdit(match);
//   };

//   // =========================================================
//   // RENDER
//   // =========================================================

//   return (
//     <div className="p-4 md:p-7">
//       <div className="mx-auto max-w-[1400px] rounded-[28px] border border-white/10 bg-[#070c18] p-5 md:p-8">
//         {/* ===================================================
//             HEADER
//         ==================================================== */}

//         <div className="flex flex-col gap-4 border-b border-white/10 pb-6 lg:flex-row lg:items-center lg:justify-between">
//           <div className="flex flex-wrap items-center gap-3">
//             <h1 className="text-2xl font-extrabold uppercase tracking-wide text-white md:text-3xl">
//               Demo users management
//             </h1>

//             {parentUserId && (
//               <>
//                 <span className="rounded-full border border-[#14b8a6]/50 bg-[#14b8a6]/10 px-4 py-1.5 text-sm text-[#5eead4]">
//                   {parentList.length} demo user
//                   {parentList.length === 1 ? "" : "s"}
//                 </span>
//                 <span className="rounded-full border border-[#22c55e]/40 bg-[#22c55e]/10 px-4 py-1.5 text-sm text-[#86efac]">
//                   {activeCount} active
//                 </span>
//               </>
//             )}
//           </div>

//           <div className="flex items-center gap-3">
//             <div className="relative w-full lg:w-72">
//               <Search
//                 size={16}
//                 className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-white/40"
//               />
//               <input
//                 type="text"
//                 value={search}
//                 onChange={(e) => setSearch(e.target.value)}
//                 placeholder="search here . . ."
//                 disabled={!parentUserId}
//                 className="w-full rounded-xl border border-white/70 bg-transparent py-3 pl-10 pr-4 text-sm text-white placeholder-white/40 outline-none transition focus:border-[#38bdf8] disabled:cursor-not-allowed disabled:border-white/20"
//               />
//             </div>

//             <button
//               type="button"
//               onClick={handleRefresh}
//               disabled={isBusy}
//               title="Refresh"
//               aria-label="Refresh"
//               className="flex h-[46px] w-[46px] shrink-0 items-center justify-center rounded-xl border border-white/20 text-white/80 transition hover:bg-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/60 disabled:cursor-not-allowed disabled:opacity-50"
//             >
//               <RefreshCw size={17} className={isBusy ? "animate-spin" : ""} />
//             </button>
//           </div>
//         </div>

//         {/* ===================================================
//             ALERTS
//         ==================================================== */}

//         {message && (
//           <div
//             role="status"
//             className="mt-5 flex items-start justify-between gap-3 rounded-xl border border-[#22c55e]/30 bg-[#22c55e]/10 px-4 py-3 text-[#86efac]"
//           >
//             <div className="flex items-start gap-2.5">
//               <CheckCircle size={18} className="mt-0.5 shrink-0" />
//               <span className="text-sm font-medium">{message}</span>
//             </div>

//             <button
//               type="button"
//               onClick={() => dispatch(clearMessage())}
//               aria-label="Dismiss message"
//               className="rounded p-0.5 opacity-70 transition hover:opacity-100"
//             >
//               <X size={18} />
//             </button>
//           </div>
//         )}

//         {error && (
//           <div
//             role="alert"
//             className="mt-5 flex items-start justify-between gap-3 rounded-xl border border-[#ef4444]/30 bg-[#ef4444]/10 px-4 py-3 text-[#fca5a5]"
//           >
//             <div className="flex items-start gap-2.5">
//               <AlertCircle size={18} className="mt-0.5 shrink-0" />
//               <span className="text-sm font-medium">{error}</span>
//             </div>

//             <button
//               type="button"
//               onClick={() => dispatch(clearErrors())}
//               aria-label="Dismiss error"
//               className="rounded p-0.5 opacity-70 transition hover:opacity-100"
//             >
//               <X size={18} />
//             </button>
//           </div>
//         )}

//         {/* ===================================================
//             CREATE BAR
//         ==================================================== */}

//         <form
//           onSubmit={handleCreate}
//           className="mt-6 rounded-2xl border border-white/10 bg-white/[0.02] p-5"
//         >
//           <div className="grid grid-cols-1 items-end gap-4 md:grid-cols-[minmax(0,1fr)_180px_auto]">
//             {/* PARENT USER */}

//             <div>
//               <label htmlFor="parent-user" className={labelClass}>
//                 Parent user
//               </label>

//               <select
//                 id="parent-user"
//                 value={parentUserId}
//                 onChange={handleParentChange}
//                 disabled={usersLoading}
//                 className={inputClass}
//               >
//                 <option value="">
//                   {usersLoading ? "Loading users..." : "Select parent user"}
//                 </option>

//                 {users.length > 0
//                   ? users.map((user) => (
//                       <option key={user.id} value={user.id}>
//                         {user.username || user.fullname || `User #${user.id}`}
//                         {user.fullname && user.username
//                           ? ` - ${user.fullname}`
//                           : ""}
//                       </option>
//                     ))
//                   : !usersLoading && (
//                       <option value="" disabled>
//                         No users found
//                       </option>
//                     )}
//               </select>
//             </div>

//             {/* COUNT */}

//             <div>
//               <label htmlFor="demo-count" className={labelClass}>
//                 Number of demo users
//               </label>

//               <input
//                 id="demo-count"
//                 type="number"
//                 min="1"
//                 max="100"
//                 value={count}
//                 onChange={(e) => setCount(e.target.value)}
//                 className={inputClass}
//               />
//             </div>

//             {/* CREATE BUTTON */}

//             <button
//               type="submit"
//               disabled={demoLoading || usersLoading || !parentUserId}
//               className="flex h-[42px] items-center justify-center gap-2 rounded-xl bg-[#14b8a6] px-6 text-sm font-semibold text-[#04121a] transition hover:bg-[#2dd4bf] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#5eead4] focus-visible:ring-offset-2 focus-visible:ring-offset-[#070c18] disabled:cursor-not-allowed disabled:opacity-40"
//             >
//               {demoLoading ? (
//                 <>
//                   <RefreshCw size={16} className="animate-spin" />
//                   Creating...
//                 </>
//               ) : (
//                 <>
//                   <Plus size={16} />
//                   Create demo users
//                 </>
//               )}
//             </button>
//           </div>

//           <p className="mt-2 text-xs text-white/40">
//             Maximum 100 at once. New users are added under the selected parent.
//           </p>

//           {formError && (
//             <p
//               role="alert"
//               className="mt-3 flex items-center gap-2 text-xs font-medium text-[#fca5a5]"
//             >
//               <AlertCircle size={14} className="shrink-0" />
//               {formError}
//             </p>
//           )}
//         </form>

//         {/* ===================================================
//             RECENTLY CREATED
//         ==================================================== */}

//         {createdUsers?.length > 0 && (
//           <div className="mt-6 rounded-2xl border border-[#22c55e]/25 bg-[#22c55e]/5 p-4">
//             <h3 className="mb-3 text-sm font-semibold text-[#86efac]">
//               Recently created ({createdUsers.length})
//             </h3>

//             <div className="flex flex-wrap gap-2">
//               {createdUsers.map((user, index) => (
//                 <button
//                   type="button"
//                   key={`${user.username}-${index}`}
//                   onClick={() => handleEditCreated(user)}
//                   title="Click to edit"
//                   className="flex items-center gap-2 rounded-lg border border-white/10 bg-[#0b1220] px-3 py-1.5 text-sm transition hover:border-[#22c55e]/50 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#22c55e]"
//                 >
//                   <span className="font-medium text-white">
//                     {user.username}
//                   </span>
//                   <span className="text-white/50">{user.fullname}</span>
//                   <Edit3 size={13} className="text-[#86efac]" />
//                 </button>
//               ))}
//             </div>
//           </div>
//         )}

//         {/* ===================================================
//             TABLE
//         ==================================================== */}

//         <div className="mt-6 overflow-hidden rounded-2xl border border-white/10">
//           {parentUserId && demoLoading ? (
//             <div className="px-5 py-20 text-center">
//               <RefreshCw
//                 className="mx-auto mb-3 animate-spin text-[#5eead4]"
//                 size={28}
//               />
//               <p className="text-sm text-white/50">Loading demo users...</p>
//             </div>
//           ) : !parentUserId ? (
//             <div className="px-5 py-20 text-center">
//               <p className="text-sm font-medium text-white">
//                 No parent selected
//               </p>
//               <p className="mt-1 text-xs text-white/50">
//                 {createdUsers?.length > 0
//                   ? "Select the parent user you created these under to edit their status and plan."
//                   : "Choose a parent user above to see their demo users."}
//               </p>
//             </div>
//           ) : parentList.length === 0 ? (
//             <div className="px-5 py-20 text-center">
//               <p className="text-sm font-medium text-white">
//                 This user has no demo users yet
//               </p>
//               <p className="mt-1 text-xs text-white/50">
//                 Use the form above to create some.
//               </p>
//             </div>
//           ) : filteredList.length === 0 ? (
//             <div className="px-5 py-20 text-center">
//               <p className="text-sm font-medium text-white">
//                 No demo users match your search
//               </p>
//             </div>
//           ) : (
//             <div className="overflow-x-auto">
//               <table className="w-full min-w-[980px]">
//                 <thead>
//                   <tr className="border-b border-white/10">
//                     <th className={thClass}>S.No</th>
//                     <th className={`${thClass} border-l border-white/10`}>
//                       Parent
//                     </th>
//                     <th className={`${thClass} border-l border-white/10`}>
//                       Demo user
//                     </th>
//                     <th className={`${thClass} border-l border-white/10`}>
//                       Package
//                     </th>
//                     <th className={`${thClass} border-l border-white/10`}>
//                       Status
//                     </th>
//                     <th className={`${thClass} border-l border-white/10`}>
//                       Created at
//                     </th>
//                     <th className={`${thClass} border-l border-white/10`}>
//                       Action
//                     </th>
//                   </tr>
//                 </thead>

//                 <tbody>
//                   {filteredList.map((user, index) => {
//                     const parent = getParentInfo(user);

//                     return (
//                       <tr
//                         key={user.id}
//                         className="border-b border-white/10 transition-colors last:border-b-0 hover:bg-white/[0.03]"
//                       >
//                         <td className={`${tdClass} text-white/60`}>
//                           #{index + 1}
//                         </td>

//                         <td className={tdClass}>
//                           <div className="flex flex-wrap items-center justify-center gap-2">
//                             <span className="font-medium">
//                               {parent.email || "-"}
//                             </span>
//                             {parent.username && (
//                               <UserBadge>{parent.username}</UserBadge>
//                             )}
//                           </div>
//                         </td>

//                         <td className={tdClass}>
//                           <div className="flex flex-wrap items-center justify-center gap-2">
//                             <span className="font-medium">
//                               {user.fullname}
//                             </span>
//                             <UserBadge>{user.username}</UserBadge>
//                           </div>
//                         </td>

//                         <td
//                           className={`${tdClass} font-medium tabular-nums text-[#3b82f6]`}
//                         >
//                           {user.active_plan ?? 0}
//                         </td>

//                         <td className={tdClass}>
//                           <StatusText status={user.status} />
//                         </td>

//                         <td className={`${tdClass} tabular-nums`}>
//                           {formatDate(user.created_at)}
//                         </td>

//                         <td className={tdClass}>
//                           <div className="flex items-center justify-center gap-3">
//                             <IconAction
//                               title="Edit"
//                               onClick={() => handleEdit(user)}
//                             >
//                               <Edit3 size={15} />
//                             </IconAction>

//                             <IconAction
//                               title="Delete"
//                               tone="red"
//                               onClick={() =>
//                                 handleDelete(user.id, user.username)
//                               }
//                             >
//                               <Trash2 size={15} />
//                             </IconAction>
//                           </div>
//                         </td>
//                       </tr>
//                     );
//                   })}
//                 </tbody>
//               </table>
//             </div>
//           )}
//         </div>
//       </div>

//       {/* =====================================================
//           EDIT MODAL
//       ====================================================== */}

//       {editingUser && (
//         <div
//           className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
//           onMouseDown={(e) => {
//             if (e.target === e.currentTarget) setEditingUser(null);
//           }}
//         >
//           <div
//             role="dialog"
//             aria-modal="true"
//             aria-labelledby="edit-demo-user-title"
//             className="w-full max-w-md rounded-2xl border border-white/10 bg-[#0b1220] shadow-2xl"
//           >
//             {/* MODAL HEADER */}

//             <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
//               <div>
//                 <h2
//                   id="edit-demo-user-title"
//                   className="text-base font-semibold text-white"
//                 >
//                   Edit demo user
//                 </h2>
//                 <p className="mt-0.5 text-xs text-white/50">
//                   {editingUser.username}
//                   {editingParentName ? ` Â· under ${editingParentName}` : ""}
//                 </p>
//               </div>

//               <button
//                 type="button"
//                 onClick={() => setEditingUser(null)}
//                 aria-label="Close"
//                 className="rounded-lg p-2 text-white/50 transition hover:bg-white/10 hover:text-white"
//               >
//                 <X size={18} />
//               </button>
//             </div>

//             {/* EDIT FORM */}

//             <form onSubmit={handleUpdate} className="space-y-4 p-5">
//               <div>
//                 <label className={labelClass}>Username</label>
//                 <input
//                   value={editingUser.username || ""}
//                   disabled
//                   className={inputClass}
//                 />
//               </div>

//               <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
//                 <div>
//                   <label className={labelClass}>Parent username</label>
//                   <input
//                     value={editingParent?.username || "-"}
//                     disabled
//                     className={inputClass}
//                   />
//                 </div>

//                 <div>
//                   <label className={labelClass}>Parent email</label>
//                   <input
//                     value={editingParent?.email || "-"}
//                     disabled
//                     className={inputClass}
//                   />
//                 </div>
//               </div>

//               <div>
//                 <label htmlFor="edit-fullname" className={labelClass}>
//                   Full name
//                 </label>
//                 <input
//                   id="edit-fullname"
//                   value={editForm.fullname}
//                   onChange={(e) =>
//                     setEditForm({ ...editForm, fullname: e.target.value })
//                   }
//                   className={inputClass}
//                 />
//               </div>

//               <div className="grid grid-cols-2 gap-4">
//                 <div>
//                   <label htmlFor="edit-plan" className={labelClass}>
//                     Active plan
//                   </label>
//                   <input
//                     id="edit-plan"
//                     type="number"
//                     min="0"
//                     value={editForm.active_plan}
//                     onChange={(e) =>
//                       setEditForm({ ...editForm, active_plan: e.target.value })
//                     }
//                     className={inputClass}
//                   />
//                 </div>

//                 <div>
//                   <label htmlFor="edit-status" className={labelClass}>
//                     Status
//                   </label>
//                   <select
//                     id="edit-status"
//                     value={editForm.status}
//                     onChange={(e) =>
//                       setEditForm({ ...editForm, status: e.target.value })
//                     }
//                     className={inputClass}
//                   >
//                     <option value="inactive">Inactive</option>
//                     <option value="active">Active</option>
//                     <option value="pending">Pending</option>
//                     <option value="blocked">Blocked</option>
//                   </select>
//                 </div>
//               </div>

//               {/* BUTTONS */}

//               <div className="flex gap-3 pt-2">
//                 <button
//                   type="button"
//                   onClick={() => setEditingUser(null)}
//                   className="flex-1 rounded-xl border border-white/20 px-4 py-2.5 text-sm font-semibold text-white/80 transition hover:bg-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
//                 >
//                   Cancel
//                 </button>

//                 <button
//                   type="submit"
//                   disabled={demoLoading}
//                   className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#14b8a6] px-4 py-2.5 text-sm font-semibold text-[#04121a] transition hover:bg-[#2dd4bf] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#5eead4] disabled:opacity-50"
//                 >
//                   {demoLoading ? (
//                     <RefreshCw size={16} className="animate-spin" />
//                   ) : (
//                     <CheckCircle size={16} />
//                   )}
//                   Save changes
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default DemoUsers;







import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { motion } from "framer-motion";

import {
  Plus,
  Trash2,
  Edit3,
  X,
  RefreshCw,
  CheckCircle,
  AlertCircle,
  Search,
  UserCog,
  Sparkles,
  Layers,
  ShieldCheck,
  Activity,
} from "lucide-react";

function MiniSparkline({ color, points = "0,28 24,20 48,24 72,12 96,16 130,6" }) {
  const safeId = color.replace(/[^a-zA-Z0-9]/g, "");
  return (
    <svg viewBox="0 0 130 32" className="w-full h-8 overflow-visible" preserveAspectRatio="none">
      <defs>
        <linearGradient id={`demo-spark-${safeId}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.35" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      <polygon points={`0,32 ${points} 130,32`} fill={`url(#demo-spark-${safeId})`} />
      <polyline fill="none" stroke={color} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" points={points} />
    </svg>
  );
}

// Demo User Redux
import {
  createDemoUsers,
  getDemoUsersByParent,
  updateDemoUser,
  deleteDemoUser,
  clearErrors,
  clearMessage,
} from "../redux/demoUserSlice";

// Normal Users Redux
import { getAllUsers } from "../../../redux/userSlice";

// =========================================================
// CONSTANTS
// =========================================================

// direct = sab parent ke niche Level 1
// chain  = Parent -> D1 (L1) -> D2 (L2) -> D3 (L3) ...
const MAX_DIRECT_USERS = 100;
const MAX_CHAIN_LEVEL = 12;

// =========================================================
// SMALL UI HELPERS
// =========================================================

const STATUS_META = {
  active: { label: "Activated", dot: "bg-green-500" },
  inactive: { label: "Not Activated", dot: "bg-slate-300" },
  pending: { label: "Pending", dot: "bg-yellow-500" },
  blocked: { label: "Blocked", dot: "bg-red-500" },
};

const StatusText = ({ status }) => {
  const meta = STATUS_META[status] || STATUS_META.inactive;

  return (
    <span className="inline-flex items-center gap-2 font-medium text-slate-200">
      <span className={`h-2 w-2 rounded-full ${meta.dot}`} />
      {meta.label}
    </span>
  );
};

// Cyan pill for username badge
const UserBadge = ({ children }) => (
  <span className="inline-block rounded-full border border-cyan-400/30 bg-cyan-500/10 px-3 py-0.5 text-xs font-medium text-cyan-300">
    {children}
  </span>
);

// Indigo pill for the level (L1, L2, ...)
const LevelBadge = ({ level }) => (
  <span className="inline-block rounded-full border border-indigo-400/30 bg-indigo-500/10 px-3 py-0.5 text-xs font-semibold tabular-nums text-indigo-300">
    L{level}
  </span>
);

const formatDate = (value) => {
  if (!value) return "-";
  const d = new Date(value);
  return Number.isNaN(d.getTime()) ? "-" : d.toLocaleDateString("en-US");
};

const IconAction = ({ onClick, title, tone = "blue", children }) => {
  const tones = {
    blue: "border-cyan-400/30 text-cyan-300 hover:bg-cyan-500/10",
    red: "border-rose-400/30 text-rose-400 hover:bg-rose-500/10",
  };

  return (
    <button
      type="button"
      onClick={onClick}
      title={title}
      aria-label={title}
      className={`flex h-8 w-8 items-center justify-center rounded-full border transition focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/40 ${tones[tone]}`}
    >
      {children}
    </button>
  );
};

const inputClass =
  "w-full rounded-xl border border-white/10 bg-[#0b101d] px-4 py-2.5 text-sm text-slate-100 placeholder-slate-500 outline-none transition focus:border-cyan-400/60 focus:ring-2 focus:ring-cyan-400/20 disabled:cursor-not-allowed disabled:bg-white/[0.03] disabled:text-slate-500";

const labelClass = "mb-1.5 block text-xs font-mono uppercase tracking-wider text-slate-400";

const thClass =
  "px-4 py-4 text-center text-[11px] font-mono font-semibold uppercase tracking-wider text-slate-400";

const tdClass = "border-l border-white/10 px-4 py-4 text-center text-sm text-slate-200 first:border-l-0";

const CustomSelect = ({ id, options, value, onChange, disabled, placeholder }) => {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = React.useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (containerRef.current && !containerRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const selectedOption = options.find((opt) => String(opt.value) === String(value));
  
  return (
    <div className={`relative w-full ${disabled ? "opacity-60 cursor-not-allowed" : ""}`} ref={containerRef}>
      <div
        id={id}
        onClick={() => !disabled && setIsOpen(!isOpen)}
        className={`w-full rounded-xl border ${isOpen ? "border-cyan-400/60 ring-2 ring-cyan-400/20" : "border-white/10"} bg-[#0b101d] px-4 py-2.5 text-sm text-slate-100 outline-none transition cursor-pointer flex justify-between items-center ${disabled ? "bg-white/[0.03]" : ""}`}
      >
        <span className={!selectedOption ? "text-slate-500" : "truncate"}>
          {selectedOption ? selectedOption.label : placeholder || "Select option"}
        </span>
        <svg className={`w-4 h-4 shrink-0 text-slate-400 transition-transform ${isOpen ? "rotate-180" : ""}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
      </div>

      {isOpen && (
        <div className="absolute z-[100] w-full mt-2 bg-[#0b101d] border border-white/10 rounded-xl shadow-2xl max-h-60 overflow-y-auto py-1">
          {options.map((opt) => {
            const isSelected = String(value) === String(opt.value);
            return (
              <div
                key={opt.value}
                onClick={() => {
                  onChange({ target: { value: opt.value } });
                  setIsOpen(false);
                }}
                className={`px-4 py-2.5 text-sm cursor-pointer transition-all ${
                  isSelected 
                    ? "bg-cyan-500/15 font-semibold text-cyan-300" 
                    : "text-slate-300 hover:text-white hover:bg-gradient-to-r hover:from-cyan-500/20 hover:to-indigo-500/20"
                }`}
              >
                {opt.label}
              </div>
            );
          })}
          {options.length === 0 && <div className="px-4 py-2.5 text-sm text-slate-500">No options</div>}
        </div>
      )}
    </div>
  );
};

const DemoUsers = () => {
  const dispatch = useDispatch();

  // =========================================================
  // DEMO USER STATE
  // =========================================================

  const {
    parentList = [],
    createdUsers = [],
    loading: demoLoading = false,
    error,
    message,
  } = useSelector((state) => state.demoUsers || {});

  // =========================================================
  // NORMAL USERS STATE
  // =========================================================
  // state.users.users = all normal users

  const users = useSelector((state) => state.users?.users || []);

  const usersLoading = useSelector(
    (state) => state.users?.loading || false
  );

  // =========================================================
  // LOCAL STATE
  // =========================================================

  const [parentUserId, setParentUserId] = useState(() => {
    try {
      return sessionStorage.getItem("demoUsersParentId") || "";
    } catch {
      return "";
    }
  });
  const [count, setCount] = useState(1);
  const [placement, setPlacement] = useState("direct"); // "direct" | "chain"
  const [formError, setFormError] = useState("");
  const [search, setSearch] = useState("");

  const [editingUser, setEditingUser] = useState(null);

  const [editForm, setEditForm] = useState({
    fullname: "",
    active_plan: 0,
    status: "inactive",
  });

  // =========================================================
  // LOAD NORMAL USERS
  // =========================================================

  useEffect(() => {
    dispatch(getAllUsers(1));
  }, [dispatch]);

  // =========================================================
  // LOAD DEMO USERS WHEN PARENT SELECTED
  // =========================================================

  useEffect(() => {
    if (parentUserId) {
      dispatch(getDemoUsersByParent(parentUserId));
    }
  }, [parentUserId, dispatch]);

  // =========================================================
  // CLOSE MODAL WITH ESC
  // =========================================================

  useEffect(() => {
    if (!editingUser) return;

    const onKeyDown = (e) => {
      if (e.key === "Escape") setEditingUser(null);
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [editingUser]);

  // =========================================================
  // PLACEMENT CHANGE (direct / chain)
  // =========================================================

  const maxCount = placement === "chain" ? MAX_CHAIN_LEVEL : MAX_DIRECT_USERS;

  const handlePlacementChange = (e) => {
    const value = e.target.value;
    setPlacement(value);
    setFormError("");

    // Chain me max 12, count zyada ho to neeche le aao
    if (value === "chain" && Number(count) > MAX_CHAIN_LEVEL) {
      setCount(MAX_CHAIN_LEVEL);
    }
  };

  // =========================================================
  // CREATE DEMO USERS
  // =========================================================

  const handleCreate = async (e) => {
    e.preventDefault();
    setFormError("");

    if (!parentUserId) {
      setFormError("Select a parent user first.");
      return;
    }

    if (!count || Number(count) < 1) {
      setFormError("Create at least 1 demo user.");
      return;
    }

    if (Number(count) > maxCount) {
      setFormError(
        placement === "chain"
          ? `A chain can have a maximum of ${MAX_CHAIN_LEVEL} levels.`
          : `You can create a maximum of ${MAX_DIRECT_USERS} demo users at once.`
      );
      return;
    }

    const result = await dispatch(
      createDemoUsers({
        parent_user_id: Number(parentUserId),
        count: Number(count),
        placement,
      })
    );

    if (createDemoUsers.fulfilled.match(result)) {
      // Refresh selected parent's demo users
      dispatch(getDemoUsersByParent(parentUserId));

      // Reset count
      setCount(1);
    }
  };

  // =========================================================
  // OPEN EDIT MODAL
  // =========================================================

  const handleEdit = (user) => {
    setEditingUser(user);

    setEditForm({
      fullname: user.fullname || "",
      active_plan: user.active_plan ?? 0,
      status: user.status || "inactive",
    });
  };

  // =========================================================
  // UPDATE DEMO USER
  // =========================================================

  const handleUpdate = async (e) => {
    e.preventDefault();

    if (!editingUser) return;

    const result = await dispatch(
      updateDemoUser({
        id: editingUser.id,
        data: {
          fullname: editForm.fullname,
          active_plan: Number(editForm.active_plan),
          status: editForm.status,
        },
      })
    );

    if (updateDemoUser.fulfilled.match(result)) {
      setEditingUser(null);

      if (parentUserId) {
        dispatch(getDemoUsersByParent(parentUserId));
      }
    }
  };

  // =========================================================
  // DELETE DEMO USER
  // =========================================================

  const handleDelete = async (id, username) => {
    const hasBelow = parentList.some(
      (u) => u.parent_demo_id && String(u.parent_demo_id) === String(id)
    );

    const confirmed = window.confirm(
      hasBelow
        ? `Are you sure you want to delete ${username}? Users below it will move up one level.`
        : `Are you sure you want to delete ${username}?`
    );

    if (!confirmed) return;

    const result = await dispatch(deleteDemoUser(id));

    if (deleteDemoUser.fulfilled.match(result)) {
      if (parentUserId) {
        dispatch(getDemoUsersByParent(parentUserId));
      }
    }
  };

  // =========================================================
  // REFRESH
  // =========================================================

  const handleRefresh = () => {
    // Normal users refresh
    dispatch(getAllUsers(1));

    // Selected parent's demo users refresh
    if (parentUserId) {
      dispatch(getDemoUsersByParent(parentUserId));
    }
  };

  // =========================================================
  // PARENT USER CHANGE
  // =========================================================

  const handleParentChange = (e) => {
    const value = e.target.value;
    setParentUserId(value);
    setSearch("");
    try {
      sessionStorage.setItem("demoUsersParentId", value);
    } catch {
      /* ignore */
    }
    setFormError("");
  };

  // =========================================================
  // GET SELECTED PARENT
  // =========================================================

  const selectedParent = users.find(
    (user) => String(user.id) === String(parentUserId)
  );

  const isBusy = demoLoading || usersLoading;

  // Parent username + email of a demo user.
  // Uses the joined fields from the API, falls back to the loaded users list.
  const getParentInfo = (user) => {
    const fromList = users.find(
      (u) => String(u.id) === String(user.parent_user_id ?? parentUserId)
    );

    return {
      username:
        user.parent_username || fromList?.username || fromList?.fullname || "",
      email: user.parent_email || fromList?.email || "",
    };
  };

  // Level of a demo user under the selected parent.
  // L1 = direct under parent, L2 = under an L1 demo user, and so on.
  const demoById = new Map(parentList.map((u) => [String(u.id), u]));

  const getLevel = (user) => {
    let level = 1;
    let current = user;

    while (current?.parent_demo_id && level < 50) {
      const next = demoById.get(String(current.parent_demo_id));
      if (!next) break;
      level += 1;
      current = next;
    }

    return level;
  };

  const editingParent = editingUser ? getParentInfo(editingUser) : null;
  const editingParentName = editingParent?.username || "";

  const activeCount = parentList.filter((u) => u.status === "active").length;

  // Search (client side)
  const query = search.trim().toLowerCase();

  const filteredList = !query
    ? parentList
    : parentList.filter((u) => {
        const p = getParentInfo(u);
        return [u.username, u.fullname, p.username, p.email].some((v) =>
          String(v || "").toLowerCase().includes(query)
        );
      });

  // Open edit modal for a "recently created" user (match from loaded list)
  const handleEditCreated = (created) => {
    const match = parentList.find(
      (u) =>
        (created.id && String(u.id) === String(created.id)) ||
        u.username === created.username
    );
    if (match) handleEdit(match);
  };

  // =========================================================
  // RENDER
  // =========================================================

  const maxDemoLevel = parentList.length > 0 ? Math.max(...parentList.map(getLevel)) : 0;
  const demoKpis = [
    {
      title: "Demo Nodes",
      value: parentList.length,
      subtitle: parentUserId ? "Under selected parent" : "Select a parent user",
      icon: UserCog,
      accent: "#22d3ee",
      points: "0,27 26,22 52,19 78,15 104,11 130,5",
    },
    {
      title: "Active Status",
      value: activeCount,
      subtitle: `${parentList.length ? Math.round((activeCount / parentList.length) * 100) : 0}% active`,
      icon: ShieldCheck,
      accent: "#34d399",
      points: "0,28 26,24 52,20 78,14 104,9 130,4",
    },
    {
      title: "Max Chain Depth",
      value: `L${maxDemoLevel}`,
      subtitle: "Deepest placement level",
      icon: Layers,
      accent: "#818cf8",
      points: "0,26 26,21 52,23 78,14 104,10 130,6",
    },
    {
      title: "Session Created",
      value: createdUsers?.length || 0,
      subtitle: "Newly spawned this session",
      icon: Activity,
      accent: "#f59e0b",
      points: "0,29 26,25 52,18 78,16 104,8 130,4",
    },
  ];

  return (
    <div className="min-h-screen bg-none p-4 sm:p-6 lg:p-8 text-slate-200">
      <div className="mx-auto max-w-[1600px] space-y-6">
        {/* ===================================================
            HEADER
        ==================================================== */}

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="nw-glow-border nw-glass rounded-3xl p-5 md:p-7 relative overflow-hidden"
        >
          <motion.div
            animate={{ scale: [1, 1.15, 1], opacity: [0.14, 0.25, 0.14] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="pointer-events-none absolute -top-12 -right-12 w-56 h-56 rounded-full blur-3xl bg-indigo-500"
          />
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between relative z-10">
            <div className="flex items-center gap-4">
              <div
                className="w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 text-slate-950 shadow-[0_0_24px_rgba(34,211,238,0.28)]"
                style={{ background: "linear-gradient(100deg, var(--nw-accent-primary), var(--nw-accent-secondary))" }}
              >
                <UserCog className="w-7 h-7" />
              </div>
              <div>
                <span className="inline-flex items-center gap-1.5 text-[10px] font-mono font-bold uppercase tracking-[0.22em] text-cyan-400/90 mb-1">
                  <Sparkles size={12} /> Kryvex Command Center
                </span>
                <div className="flex flex-wrap items-center gap-3">
                  <h1 className="text-2xl font-black uppercase tracking-tight md:text-3xl nw-text-gradient">
                    Demo users management
                  </h1>

                  {parentUserId && (
                    <>
                      <span className="rounded-full border border-cyan-400/30 bg-cyan-500/10 px-3.5 py-1 text-xs font-mono font-bold text-cyan-300">
                        {parentList.length} demo user
                        {parentList.length === 1 ? "" : "s"}
                      </span>
                      <span className="rounded-full border border-emerald-400/30 bg-emerald-500/10 px-3.5 py-1 text-xs font-mono font-bold text-emerald-300">
                        {activeCount} active
                      </span>
                    </>
                  )}
                </div>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="relative w-full lg:w-72">
                <Search
                  size={16}
                  className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-cyan-400/70"
                />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="search here . . ."
                  disabled={!parentUserId}
                  className="w-full rounded-xl border border-white/10 bg-[#0b101d] py-3 pl-10 pr-4 text-sm text-slate-100 placeholder-slate-500 outline-none transition focus:border-cyan-400/60 focus:ring-2 focus:ring-cyan-400/20 disabled:cursor-not-allowed disabled:border-white/5 disabled:bg-white/[0.02]"
                />
              </div>

              <button
                type="button"
                onClick={handleRefresh}
                disabled={isBusy}
                title="Refresh"
                aria-label="Refresh"
                className="flex h-[46px] w-[46px] shrink-0 items-center justify-center rounded-xl border border-white/10 bg-[#0b101d] text-slate-300 transition hover:border-cyan-400/40 hover:text-cyan-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/40 disabled:cursor-not-allowed disabled:opacity-50"
              >
                <RefreshCw size={17} className={isBusy ? "animate-spin" : ""} />
              </button>
            </div>
          </div>
        </motion.div>

        {/* ===================================================
            ALERTS
        ==================================================== */}

        {message && (
          <div
            role="status"
            className="mt-5 flex items-start justify-between gap-3 rounded-xl border border-[#22c55e]/30 bg-[#22c55e]/10 px-4 py-3 text-[#86efac]"
          >
            <div className="flex items-start gap-2.5">
              <CheckCircle size={18} className="mt-0.5 shrink-0" />
              <span className="text-sm font-medium">{message}</span>
            </div>

            <button
              type="button"
              onClick={() => dispatch(clearMessage())}
              aria-label="Dismiss message"
              className="rounded p-0.5 opacity-70 transition hover:opacity-100"
            >
              <X size={18} />
            </button>
          </div>
        )}

        {error && (
          <div
            role="alert"
            className="mt-5 flex items-start justify-between gap-3 rounded-xl border border-[#ef4444]/30 bg-[#ef4444]/10 px-4 py-3 text-[#fca5a5]"
          >
            <div className="flex items-start gap-2.5">
              <AlertCircle size={18} className="mt-0.5 shrink-0" />
              <span className="text-sm font-medium">{error}</span>
            </div>

            <button
              type="button"
              onClick={() => dispatch(clearErrors())}
              aria-label="Dismiss error"
              className="rounded p-0.5 opacity-70 transition hover:opacity-100"
            >
              <X size={18} />
            </button>
          </div>
        )}

        {/* ===================================================
            CREATE BAR
        ==================================================== */}

        <form
          onSubmit={handleCreate}
          className="nw-glass-card rounded-3xl border border-white/10 p-5 sm:p-6"
        >
          <div className="grid grid-cols-1 items-end gap-4 md:grid-cols-[minmax(0,1fr)_170px_230px_auto]">
            {/* PARENT USER */}

            <div>
              <label htmlFor="parent-user" className={labelClass}>
                Parent user
              </label>

              <CustomSelect
                id="parent-user"
                value={parentUserId}
                onChange={handleParentChange}
                disabled={usersLoading}
                placeholder={usersLoading ? "Loading users..." : "Select parent user"}
                options={users.map(user => ({
                  value: user.id,
                  label: user.fullname && user.username 
                    ? `${user.username || user.fullname || `User #${user.id}`} - ${user.fullname}`
                    : (user.username || user.fullname || `User #${user.id}`)
                }))}
              />
            </div>

            {/* COUNT */}

            <div>
              <label htmlFor="demo-count" className={labelClass}>
                Number of demo users
              </label>

              <input
                id="demo-count"
                type="number"
                min="1"
                max={maxCount}
                value={count}
                onChange={(e) => setCount(e.target.value)}
                className={inputClass}
              />
            </div>

            {/* PLACEMENT */}

            <div>
              <label htmlFor="demo-placement" className={labelClass}>
                Placement
              </label>

              <CustomSelect
                id="demo-placement"
                value={placement}
                onChange={handlePlacementChange}
                options={[
                  { value: "direct", label: "Direct (all Level 1)" },
                  { value: "chain", label: "Chain (L1 â†’ L2 â†’ L3 â€¦)" }
                ]}
              />
            </div>

            {/* CREATE BUTTON */}

            <button
              type="submit"
              disabled={demoLoading || usersLoading || !parentUserId}
              className="flex h-[42px] items-center justify-center gap-2 rounded-xl px-6 text-sm font-bold text-slate-950 transition hover:opacity-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 disabled:cursor-not-allowed disabled:opacity-40 shadow-[0_0_20px_rgba(34,211,238,0.25)] bg-gradient-to-r from-cyan-400 via-indigo-400 to-amber-400"
            >
              {demoLoading ? (
                <>
                  <RefreshCw size={16} className="animate-spin" />
                  Creating...
                </>
              ) : (
                <>
                  <Plus size={16} />
                  Create demo users
                </>
              )}
            </button>
          </div>

          <p className="mt-3 text-xs text-slate-400">
            {placement === "chain"
              ? `Chain: each new user is placed under the previous one (L1, L2, L3 â€¦). Maximum ${MAX_CHAIN_LEVEL} levels.`
              : `Direct: every new user is placed directly under the selected parent (Level 1). Maximum ${MAX_DIRECT_USERS} at once.`}
          </p>

          {formError && (
            <p
              role="alert"
              className="mt-3 flex items-center gap-2 text-xs font-medium text-[#fca5a5]"
            >
              <AlertCircle size={14} className="shrink-0" />
              {formError}
            </p>
          )}
        </form>

        {/* ===================================================
            RECENTLY CREATED
        ==================================================== */}

        {createdUsers?.length > 0 && (
          <div className="rounded-2xl border border-emerald-400/30 bg-emerald-500/10 p-4">
            <h3 className="mb-3 text-sm font-semibold text-emerald-300">
              Recently created ({createdUsers.length})
            </h3>

            <div className="flex flex-wrap gap-2">
              {createdUsers.map((user, index) => (
                <button
                  type="button"
                  key={`${user.username}-${index}`}
                  onClick={() => handleEditCreated(user)}
                  title="Click to edit"
                  className="flex items-center gap-2 rounded-lg border border-white/10 bg-[#0b101d] px-3 py-1.5 text-sm transition hover:border-emerald-400/50 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
                >
                  {user.level ? <LevelBadge level={user.level} /> : null}
                  <span className="font-medium text-slate-100">
                    {user.username}
                  </span>
                  <span className="text-slate-400">{user.fullname}</span>
                  <Edit3 size={13} className="text-emerald-400" />
                </button>
              ))}
            </div>
          </div>
        )}

        {/* ===================================================
            TABLE
        ==================================================== */}

        <div className="nw-glass-card overflow-hidden rounded-3xl border border-white/10">
          {parentUserId && demoLoading ? (
            <div className="px-5 py-20 text-center">
              <RefreshCw
                className="mx-auto mb-3 animate-spin text-cyan-400"
                size={28}
              />
              <p className="text-sm text-slate-400">Loading demo users...</p>
            </div>
          ) : !parentUserId ? (
            <div className="px-5 py-20 text-center">
              <p className="text-sm font-medium text-slate-200">
                No parent selected
              </p>
              <p className="mt-1 text-xs text-slate-400">
                {createdUsers?.length > 0
                  ? "Select the parent user you created these under to edit their status and plan."
                  : "Choose a parent user above to see their demo users."}
              </p>
            </div>
          ) : parentList.length === 0 ? (
            <div className="px-5 py-20 text-center">
              <p className="text-sm font-medium text-slate-200">
                This user has no demo users yet
              </p>
              <p className="mt-1 text-xs text-slate-400">
                Use the form above to create some.
              </p>
            </div>
          ) : filteredList.length === 0 ? (
            <div className="px-5 py-20 text-center">
              <p className="text-sm font-medium text-slate-200">
                No demo users match your search
              </p>
            </div>
          ) : (
            <div className="p-4 space-y-3">
              {filteredList.map((user, index) => {
                const parent = getParentInfo(user);

                return (
                  <div
                    key={user.id}
                    className="rounded-2xl bg-[#070b16]/90 border border-white/10 hover:border-cyan-400/35 p-4 transition-all flex flex-col lg:flex-row lg:items-center justify-between gap-4 font-mono text-xs"
                  >
                    {/* Left: S.No + Demo User + Parent */}
                    <div className="flex flex-wrap items-center gap-3 min-w-0">
                      <span className="px-2.5 py-1 rounded-lg bg-white/[0.04] border border-white/10 text-slate-400 font-bold">
                        #{index + 1}
                      </span>
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-bold text-slate-100">{user.fullname}</span>
                          <UserBadge>{user.username}</UserBadge>
                          <LevelBadge level={getLevel(user)} />
                        </div>
                        <div className="flex flex-wrap items-center gap-2 mt-1 text-[11px] text-slate-400">
                          <span>Parent: {parent.email || "-"}</span>
                          {parent.username && <UserBadge>{parent.username}</UserBadge>}
                        </div>
                      </div>
                    </div>

                    {/* Right: Package + Status + Created + Actions */}
                    <div className="flex flex-wrap items-center justify-between lg:justify-end gap-4 pt-3 lg:pt-0 border-t lg:border-t-0 border-white/[0.06]">
                      <div className="flex items-center gap-3">
                        <div className="px-3 py-1.5 rounded-xl border border-white/[0.07]">
                          <span className="text-[9px] uppercase text-slate-400 block">Package</span>
                          <span className="font-black text-cyan-300 tabular-nums">{user.active_plan ?? 0}</span>
                        </div>
                        <StatusText status={user.status} />
                        <span className="text-[11px] text-slate-400 tabular-nums">
                          {formatDate(user.created_at)}
                        </span>
                      </div>

                      <div className="flex items-center gap-2 pl-2 border-l border-white/10">
                        <IconAction title="Edit" onClick={() => handleEdit(user)}>
                          <Edit3 size={15} />
                        </IconAction>
                        <IconAction
                          title="Delete"
                          tone="red"
                          onClick={() => handleDelete(user.id, user.username)}
                        >
                          <Trash2 size={15} />
                        </IconAction>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* =====================================================
          EDIT MODAL
      ====================================================== */}

      {editingUser && (
        <div
          className="kx-overlay kx-overlay--detail fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) setEditingUser(null);
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="edit-demo-user-title"
            className="kx-notepad-host nw-glow-border w-full max-w-md rounded-2xl border border-white/10 bg-[#0b101d] shadow-2xl"
          >
<NotepadBinding />
            {/* MODAL HEADER */}

            <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
              <div>
                <h2
                  id="edit-demo-user-title"
                  className="text-base font-bold text-slate-100"
                >
                  Edit demo user
                </h2>
                <p className="mt-0.5 text-xs text-slate-400">
                  {editingUser.username}
                  {editingParentName ? ` · under ${editingParentName}` : ""}
                  {` · L${getLevel(editingUser)}`}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setEditingUser(null)}
                aria-label="Close"
                className="rounded-lg p-2 text-slate-400 transition hover:bg-white/5 hover:text-slate-200"
              >
                <X size={18} />
              </button>
            </div>

            {/* EDIT FORM */}

            <form onSubmit={handleUpdate} className="space-y-4 p-5">
              <div>
                <label className={labelClass}>Username</label>
                <input
                  value={editingUser.username || ""}
                  disabled
                  className={inputClass}
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className={labelClass}>Parent username</label>
                  <input
                    value={editingParent?.username || "-"}
                    disabled
                    className={inputClass}
                  />
                </div>

                <div>
                  <label className={labelClass}>Parent email</label>
                  <input
                    value={editingParent?.email || "-"}
                    disabled
                    className={inputClass}
                  />
                </div>
              </div>

              <div>
                <label htmlFor="edit-fullname" className={labelClass}>
                  Full name
                </label>
                <input
                  id="edit-fullname"
                  value={editForm.fullname}
                  onChange={(e) =>
                    setEditForm({ ...editForm, fullname: e.target.value })
                  }
                  className={inputClass}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label htmlFor="edit-plan" className={labelClass}>
                    Active plan
                  </label>
                  <input
                    id="edit-plan"
                    type="number"
                    min="0"
                    value={editForm.active_plan}
                    onChange={(e) =>
                      setEditForm({ ...editForm, active_plan: e.target.value })
                    }
                    className={inputClass}
                  />
                </div>

                <div>
                  <label htmlFor="edit-status" className={labelClass}>
                    Status
                  </label>
                  <CustomSelect
                    id="edit-status"
                    value={editForm.status}
                    onChange={(e) =>
                      setEditForm({ ...editForm, status: e.target.value })
                    }
                    options={[
                      { value: "inactive", label: "Inactive" },
                      { value: "active", label: "Active" },
                      { value: "pending", label: "Pending" },
                      { value: "blocked", label: "Blocked" }
                    ]}
                  />
                </div>
              </div>

              {/* BUTTONS */}

              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setEditingUser(null)}
                  className="flex-1 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-2.5 text-sm font-semibold text-slate-300 transition hover:bg-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/40"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={demoLoading}
                  className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 via-indigo-400 to-amber-400 px-4 py-2.5 text-sm font-bold text-slate-950 transition hover:opacity-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 disabled:opacity-50"
                >
                  {demoLoading ? (
                    <RefreshCw size={16} className="animate-spin" />
                  ) : (
                    <CheckCircle size={16} />
                  )}
                  Save changes
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default DemoUsers;