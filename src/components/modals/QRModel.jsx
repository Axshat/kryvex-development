import { Dialog, DialogBackdrop, DialogPanel } from "@headlessui/react";
import React, { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import Spinner from "../../components/common/Spinner";
import { addQrLink, clearErrors, clearMessage } from "../../redux/qrSlice";
import { X, QrCode } from "lucide-react";

export default function QRModel({ openModel, modelClose }) {
  const dispatch = useDispatch();
  const { loading, error, message } = useSelector((state) => state.qr);
  const [values, setValues] = useState({});

  useEffect(() => {
    if (error) {
      const errorInterval = setInterval(() => {
        dispatch(clearErrors());
      }, 3000);
      return () => clearInterval(errorInterval);
    }
    if (message) {
      const messageInterval = setInterval(() => {
        dispatch(clearMessage());
      }, 3000);
      return () => clearInterval(messageInterval);
    }
  }, [dispatch, error, message]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues((prevState) => ({
      ...prevState,
      [name]: value,
    }));
  };

  const handleSaveChanges = (e) => {
    e.preventDefault();
    const form = e.target.closest("form");
    if (form.checkValidity()) {
      dispatch(addQrLink({ values }));
      modelClose();
    } else {
      form.reportValidity();
    }
  };

  return (
    <Dialog open={openModel} onClose={modelClose} className="relative z-50 font-sans">
      <DialogBackdrop className="fixed inset-0 bg-black/80 backdrop-blur-md transition-opacity duration-300" />

      <div className="fixed inset-0 z-50 w-screen overflow-y-auto">
        <div className="flex items-center justify-center min-h-full p-4">
          <DialogPanel className="relative w-full max-w-lg nw-glow-border rounded-2xl bg-[#070b16] border border-white/10 overflow-hidden shadow-2xl transition-all">
            <div className="h-[2px] w-full bg-gradient-to-r from-cyan-400 via-indigo-400 to-amber-400" />

            {/* Split Header */}
            <div className="flex items-center justify-between px-5 py-4 border-b border-white/[0.08] bg-white/[0.02]">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center bg-cyan-500/15 border border-cyan-400/30 text-cyan-300 shrink-0">
                  <QrCode className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-extrabold text-slate-100 uppercase tracking-tight">
                    Payment Setting Form
                  </h3>
                  <p className="text-[10px] font-mono font-bold uppercase tracking-widest text-cyan-300">
                    Wallet Address Configuration
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  if (typeof modelClose === "function") modelClose();
                }}
                className="w-8 h-8 rounded-lg bg-white/[0.04] border border-white/10 hover:border-cyan-400/50 flex items-center justify-center text-slate-300 hover:text-white transition-all cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Form content */}
            <div className="p-5 space-y-4">
              <form onSubmit={handleSaveChanges} className="space-y-4">
                <div className="p-4 rounded-xl bg-black/40 border border-white/10">
                  <h3 className="mb-2 text-xs font-mono font-extrabold text-cyan-300 uppercase tracking-wider flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
                    USDT BEP20
                  </h3>
                  <label
                    htmlFor="BEB20"
                    className="block text-[10px] font-mono font-bold text-slate-400 mb-1.5 uppercase tracking-widest"
                  >
                    BEP20 Address / QR Link
                  </label>
                  <input
                    type="text"
                    id="BEB20"
                    name="BEB20"
                    value={values.BEB20 || ""}
                    onChange={handleChange}
                    className="w-full bg-[#05070e] border border-white/10 focus:border-cyan-400 rounded-xl px-4 py-3 text-xs font-mono text-slate-100 placeholder:text-slate-500 outline-none transition-all"
                    placeholder="Enter BEP20 Address or QR Link"
                  />
                </div>

                <div className="p-4 rounded-xl bg-black/40 border border-white/10">
                  <h3 className="mb-2 text-xs font-mono font-extrabold text-indigo-300 uppercase tracking-wider flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-indigo-400" />
                    USDT TRC20
                  </h3>
                  <label
                    htmlFor="TRC20"
                    className="block text-[10px] font-mono font-bold text-slate-400 mb-1.5 uppercase tracking-widest"
                  >
                    TRC20 Address / QR Link
                  </label>
                  <input
                    type="text"
                    id="TRC20"
                    name="TRC20"
                    value={values.TRC20 || ""}
                    onChange={handleChange}
                    className="w-full bg-[#05070e] border border-white/10 focus:border-cyan-400 rounded-xl px-4 py-3 text-xs font-mono text-slate-100 placeholder:text-slate-500 outline-none transition-all"
                    placeholder="Enter TRC20 Address or QR Link"
                  />
                </div>

                <div className="flex items-center justify-end gap-3 pt-2 border-t border-white/[0.08]">
                  <button
                    type="button"
                    onClick={modelClose}
                    className="px-4 py-2.5 rounded-xl font-mono font-bold text-xs uppercase tracking-wider bg-white/[0.04] border border-white/10 hover:bg-white/[0.08] text-slate-300 transition-all cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2.5 rounded-xl font-mono font-extrabold text-xs uppercase tracking-wider transition-all cursor-pointer flex items-center gap-2 hover:opacity-90 active:scale-[0.99]"
                    style={{
                      background:
                        "linear-gradient(100deg, var(--nw-accent-primary), var(--nw-accent-secondary))",
                      color: "var(--nw-bg-primary)",
                    }}
                  >
                    {loading ? (
                      <Spinner />
                    ) : (
                      <>
                        <QrCode className="w-4 h-4" />
                        <span>Save Changes</span>
                      </>
                    )}
                  </button>
                </div>
              </form>
            </div>
          </DialogPanel>
        </div>
      </div>
    </Dialog>
  );
}
