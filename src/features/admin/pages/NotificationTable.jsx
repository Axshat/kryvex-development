import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  getAllNotifications,
  deleteNotification,
} from "../../../redux/notificationSlice";
import SuccessAlert from "../../../components/common/SuccessAlert";
import ErrorAlert from "../../../components/common/ErrorAlert";
import Confirmation from "../../../components/modals/Confirmation";
import { Bell, Trash2 } from "lucide-react";

const NotificationsTable = () => {
  const dispatch = useDispatch();
  const { notifications, loading, error, message } = useSelector(
    (state) => state.notifications
  );
  const [open, setOpen] = useState(false);
  const [deleteID, setDeleteID] = useState(null);

  useEffect(() => {
    dispatch(getAllNotifications());
  }, [dispatch]);

  const handleDelete = (id) => {
    setDeleteID(id);
    setOpen(true);
  };

  function isClose() {
    setOpen(false);
    setDeleteID(null);
  }

  return (
    <div className="min-h-screen bg-[#05070e] text-slate-200 p-4 sm:p-6 lg:p-8 font-sans antialiased">
      <div className="relative max-w-[1600px] mx-auto space-y-6">

        {/* Slim Command Strip */}
        <div className="nw-glass flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 px-5 py-4 rounded-2xl border border-white/10 relative overflow-hidden">
          <div
            className="absolute left-0 top-0 bottom-0 w-1"
            style={{ background: "linear-gradient(180deg, var(--nw-accent-primary), var(--nw-accent-secondary))" }}
          />
          <div className="flex items-center gap-3.5 pl-2">
            <div
              className="w-11 h-11 rounded-xl flex items-center justify-center text-slate-950 shrink-0"
              style={{ background: "linear-gradient(135deg, var(--nw-accent-primary), var(--nw-accent-secondary))" }}
            >
              <Bell className="w-5 h-5" />
            </div>
            <div>
              <h1 className="text-xl sm:text-2xl font-black uppercase tracking-tight nw-text-gradient">
                Notification List
              </h1>
              <p className="text-slate-400 text-[11px] font-mono uppercase tracking-widest">
                Manage all system notifications
              </p>
            </div>
          </div>
          <span className="px-3.5 py-1.5 rounded-lg border border-cyan-400/30 bg-cyan-500/10 text-xs font-mono font-bold text-cyan-300 self-start sm:self-center">
            {notifications?.length || 0} Broadcasts
          </span>
        </div>

        <div className="nw-glow-border nw-glass rounded-3xl border border-white/10 p-5 overflow-hidden font-mono text-xs">
          {message && <SuccessAlert message={message} />}
          {error && <ErrorAlert error={error} />}

          {loading ? (
            <div className="flex justify-center items-center py-16">
              <div className="w-12 h-12 border-4 border-white/10 border-t-cyan-400 rounded-full animate-spin"></div>
            </div>
          ) : (
            <div className="overflow-x-auto custom-scrollbar rounded-2xl border border-white/10">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-white/[0.03] border-b border-white/10 text-slate-400 text-[10px] uppercase tracking-widest font-bold">
                    <th className="px-5 py-4 border-r border-white/10">#</th>
                    <th className="px-5 py-4 border-r border-white/10">Title</th>
                    <th className="px-5 py-4 border-r border-white/10">Message</th>
                    <th className="px-5 py-4 border-r border-white/10">All User</th>
                    <th className="px-5 py-4 border-r border-white/10">Type</th>
                    <th className="px-5 py-4 text-center">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5 bg-transparent">
                  {notifications?.map((notification, index) => (
                    <tr key={notification?.notification_id || notification?.id} className="hover:bg-white/[0.03] transition-colors">
                      <td className="px-5 py-3.5 whitespace-nowrap border-r border-white/5 font-bold text-cyan-300">
                        #{index + 1}
                      </td>
                      <td className="px-5 py-3.5 border-r border-white/5 font-bold text-slate-100">
                        {notification?.title}
                      </td>
                      <td className="px-5 py-3.5 border-r border-white/5 text-slate-400">
                        <p className="max-w-md line-clamp-2">{notification?.message}</p>
                      </td>
                      <td className="px-5 py-3.5 whitespace-nowrap border-r border-white/5">
                        {notification?.users ? (
                          <span className="inline-flex px-3 py-1 text-[10px] font-bold rounded-full bg-emerald-500/10 text-emerald-300 border border-emerald-400/30 uppercase tracking-wider">
                            Yes
                          </span>
                        ) : (
                          <span className="inline-flex px-3 py-1 text-[10px] font-bold rounded-full bg-white/[0.04] text-slate-400 border border-white/10 uppercase tracking-wider">
                            No
                          </span>
                        )}
                      </td>
                      <td className="px-5 py-3.5 whitespace-nowrap border-r border-white/5">
                        <span className={`inline-flex px-3 py-1 text-[10px] font-bold rounded-full border uppercase tracking-wider ${
                          notification?.type === 'notification' 
                            ? 'bg-cyan-500/10 text-cyan-300 border-cyan-400/30'
                            : 'bg-amber-500/10 text-amber-300 border-amber-400/30'
                        }`}>
                          {notification?.type}
                        </span>
                      </td>
                      <td className="px-5 py-3.5 text-center">
                        <button
                          onClick={() => handleDelete(notification?.id)}
                          className="p-2 rounded-xl bg-rose-500/10 text-rose-400 hover:bg-rose-500/20 border border-rose-400/30 transition-all cursor-pointer"
                          title="Delete"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                  {(!notifications || notifications.length === 0) && (
                    <tr>
                      <td colSpan="6" className="px-5 py-16 text-center text-slate-400 font-bold">
                        No notifications found
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Delete Confirmation Modal */}
        {open && (
          <Confirmation
            isClose={isClose}
            deletefunction={deleteNotification}
            id={deleteID}
          />
        )}
      </div>
    </div>
  );
};

export default NotificationsTable;
