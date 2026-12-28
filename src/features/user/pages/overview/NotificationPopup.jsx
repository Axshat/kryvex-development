import NotepadBinding from "../../../../components/common/NotepadBinding";
import { useSelector, useDispatch } from "react-redux";
import { Dialog, DialogBackdrop, DialogPanel, DialogTitle } from '@headlessui/react'
import { IoNotifications } from "react-icons/io5";
import { getAllNotifications } from "../../../../redux/notificationSlice";
import { useEffect, useState } from "react";

export default function NotificationPopup() {
  const [open, setOpen] = useState(true)
  const dispatch = useDispatch();
  const { notifications } = useSelector( (state) => state.notifications );
  const [latestRow, setLatestRow] = useState(null);
  
  useEffect(() => {
    dispatch(getAllNotifications());
  }, [dispatch]);


  useEffect(() => {
    if (notifications?.length > 0) {
      const latest = notifications
        .filter(notification => notification.type === "notification")
        .reduce((prev, current) =>
          new Date(prev.created_at) > new Date(current.created_at) ? prev : current,
          {}
        );
  
      setLatestRow(latest && latest.created_at ? latest : null);
    }
  }, [notifications]);
  
  return (
    <>
    {latestRow ? (
      <>
      <Dialog open={open} onClose={()=>{}} className="relative z-50">
      <DialogBackdrop
        transition
        className="fixed inset-0 bg-[#000]/80 backdrop-blur-sm transition-opacity data-[closed]:opacity-0 data-[enter]:duration-300 data-[leave]:duration-200 data-[enter]:ease-out data-[leave]:ease-in"
      />

      <div className="fixed inset-0 z-10 w-screen overflow-y-auto">
        <div className="flex min-h-full items-end justify-center p-4 text-center sm:items-center sm:p-0">
          <DialogPanel
            transition
            className="kx-notepad-host kx-dialog kx-dialog--notice relative transform overflow-hidden rounded-3xl nw-glow-border nw-glass px-5 pb-5 pt-6 text-left shadow-2xl transition-all data-[closed]:translate-y-4 data-[closed]:opacity-0 data-[enter]:duration-300 data-[leave]:duration-200 data-[enter]:ease-out data-[leave]:ease-in sm:my-8 sm:w-full sm:max-w-lg sm:p-6 data-[closed]:sm:translate-y-0 data-[closed]:sm:scale-95"
          >
<NotepadBinding />
            <div className="sm:flex sm:items-start">
              <div className="mx-auto flex size-12 shrink-0 items-center justify-center rounded-2xl bg-cyan-500/10 border border-cyan-400/30 sm:mx-0 sm:size-11">
                <IoNotifications aria-hidden="true" className="size-6 text-cyan-300" />
              </div>
              <div className="mt-3 text-center sm:ml-4 sm:mt-0 sm:text-left">
                <DialogTitle as="h3" className="text-base font-extrabold text-slate-100">
                {latestRow?.title}
                </DialogTitle>
                <div className="mt-2">
                  <p className="text-sm text-slate-300 font-medium leading-relaxed">
                   {latestRow?.message}
                  </p>
                </div>
              </div>
            </div>
            <div className="mt-6 sm:mt-4 sm:flex sm:flex-row-reverse">
              <button
                type="button"
                data-autofocus
                onClick={()=>setOpen(false)}
                className="mt-3 inline-flex w-full justify-center rounded-xl hover:opacity-90 active:scale-95 transition-all px-5 py-2.5 text-xs font-mono font-extrabold uppercase tracking-wider sm:mt-0 sm:w-auto cursor-pointer"
                style={{
                  background: "linear-gradient(100deg, var(--nw-accent-primary), var(--nw-accent-secondary))",
                  color: "var(--nw-bg-primary)",
                }}
              >
                Dismiss
              </button>
            </div>
          </DialogPanel>
        </div>
      </div>
    </Dialog></>
    ) : (
      null
    )}
   </>
  )
}
