

import React, { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";

import SuccessAlert from "../../../components/common/SuccessAlert";
import ErrorAlert from "../../../components/common/ErrorAlert";
import {
  getQrLink,
  addQrLink,
  deleteQrLink,
  clearErrors,
  clearMessage,
} from "../../../redux/qrSlice";

import Loader from "../../../components/common/Loader";

const Web3Address = () => {
  const dispatch = useDispatch();
  const { qr, loading, message, error } = useSelector((state) => state.qr);

  const [bep20Input, setBep20Input] = useState("");
  const [showConfirmDelete, setShowConfirmDelete] = useState(false);
  const [blockedNotice, setBlockedNotice] = useState(false);

  useEffect(() => {
    dispatch(getQrLink());
  }, [dispatch]);

  useEffect(() => {
    if (error) {
      const errorInterval = setInterval(() => {
        dispatch(clearErrors());
      }, 3000);
      return () => clearInterval(errorInterval);
    }
  }, [dispatch, error]);

  useEffect(() => {
    if (message) {
      const messageInterval = setInterval(() => {
        dispatch(clearMessage());
      }, 3000);
      return () => clearInterval(messageInterval);
    }
  }, [dispatch, message]);

  useEffect(() => {
    if (blockedNotice) {
      const blockedInterval = setTimeout(() => {
        setBlockedNotice(false);
      }, 3000);
      return () => clearTimeout(blockedInterval);
    }
  }, [blockedNotice]);

  const handleAdd = async (e) => {
    e.preventDefault();
    if (!bep20Input.trim()) return;

    // Block adding a new address until the existing one is deleted
    if (qr) {
      setBlockedNotice(true);
      return;
    }

    const result = await dispatch(addQrLink({ BEB20: bep20Input.trim() }));
    if (addQrLink.fulfilled.match(result)) {
      setBep20Input("");
      dispatch(getQrLink());
    }
  };

  const handleDelete = async (id) => {
    if (!id) return;
    const result = await dispatch(deleteQrLink(id));
    if (deleteQrLink.fulfilled.match(result)) {
      dispatch(getQrLink());
    }
    setShowConfirmDelete(false);
  };

  return (
    <>
      {message && <SuccessAlert message={message} />}
      {error && <ErrorAlert error={error} />}

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Rajdhani:wght@600;700&family=Exo+2:wght@400;500;600&family=JetBrains+Mono:wght@400;600&display=swap');
        .vyx-w3 * { font-family: 'Exo 2', sans-serif; }
        .vyx-w3-mono { font-family: 'JetBrains Mono', monospace; }
        .vyx-w3-head { font-family: 'Rajdhani', sans-serif; letter-spacing: 0.02em; }

        @keyframes vyxFadeUp {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .vyx-w3-fade { animation: vyxFadeUp 0.4s ease both; }
      `}</style>

      <div className="vyx-w3 min-h-screen p-4 sm:p-6 lg:p-8 bg-[#05070e] text-slate-200">
        <div className="relative max-w-[1400px] mx-auto space-y-6 vyx-w3-fade">

          {/* Hero Header */}
          <div className="nw-glow-border nw-glass rounded-3xl p-6 sm:p-7 flex items-center justify-between flex-wrap gap-4 relative overflow-hidden">
            <div className="flex items-center gap-4 relative z-10">
              <div
                className="w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 text-slate-950 shadow-[0_0_24px_rgba(34,211,238,0.28)]"
                style={{ background: "linear-gradient(100deg, var(--nw-accent-primary), var(--nw-accent-secondary))" }}
              >
                <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                  <rect x="3" y="3" width="7" height="7" rx="1" />
                  <rect x="14" y="3" width="7" height="7" rx="1" />
                  <rect x="3" y="14" width="7" height="7" rx="1" />
                  <path d="M14 14h3m4 0h-1m-3 3v4m4-4v4m-4-7v.01" />
                </svg>
              </div>
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[10px] font-mono font-black uppercase tracking-widest mb-1.5 bg-cyan-500/10 border border-cyan-400/30 text-cyan-300">
                  <span className="w-1.5 h-1.5 rounded-full inline-block bg-cyan-400 animate-pulse" />
                  Deposit Gateway
                </div>
                <h1 className="vyx-w3-head text-2xl md:text-3xl font-black uppercase tracking-tight nw-text-gradient">
                  Web3 Address Console
                </h1>
                <p className="text-xs sm:text-sm mt-0.5 text-slate-400 font-medium">
                  Configure the active USDT (BEP20) deposit address.
                </p>
              </div>
            </div>
            <span className={`text-xs font-mono font-bold uppercase tracking-widest px-4 py-2 rounded-2xl border ${qr ? "bg-emerald-500/10 border-emerald-400/30 text-emerald-300" : "bg-white/[0.03] border-white/10 text-slate-400"}`}>
              {qr ? "Gateway Live" : "No Active Address"}
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Add Panel */}
            <div className="nw-glass-card relative rounded-3xl border border-white/10 overflow-hidden">
              <div className="relative p-6">
                <div className="flex items-center gap-3 mb-1.5">
                  <div className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 bg-cyan-500/10 border border-cyan-400/30 text-cyan-300">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <rect x="3" y="3" width="7" height="7" rx="1" />
                      <rect x="14" y="3" width="7" height="7" rx="1" />
                      <rect x="3" y="14" width="7" height="7" rx="1" />
                      <path d="M14 14h3m4 0h-1m-3 3v4m4-4v4m-4-7v.01" />
                    </svg>
                  </div>
                  <h3 className="vyx-w3-head text-lg font-bold text-slate-100">
                    Register Address
                  </h3>
                </div>
                <p className="text-xs mb-5 ml-12 text-slate-400 font-medium">
                  One active address at a time. Delete the current entry to register a new one.
                </p>

                {blockedNotice && (
                  <div className="mb-4 flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold bg-rose-500/10 border border-rose-500/30 text-rose-300">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="flex-shrink-0">
                      <circle cx="12" cy="12" r="10" />
                      <line x1="12" y1="8" x2="12" y2="12" />
                      <line x1="12" y1="16" x2="12.01" y2="16" />
                    </svg>
                    An address is already set. Please delete it before adding a new one.
                  </div>
                )}

                <form onSubmit={handleAdd} className="space-y-4">
                  <div className="relative">
                    <span className="vyx-w3-mono absolute left-3 top-1/2 -translate-y-1/2 text-[10px] font-bold px-2 py-0.5 rounded bg-cyan-500/15 text-cyan-300 border border-cyan-400/30">
                      BEP20
                    </span>
                    <input
                      type="text"
                      value={bep20Input}
                      onChange={(e) => setBep20Input(e.target.value)}
                      placeholder="Enter USDT BEP20 wallet address"
                      className="vyx-w3-input vyx-w3-mono w-full pl-20 pr-4 py-3.5 rounded-2xl text-sm outline-none transition-all disabled:opacity-50 disabled:cursor-not-allowed bg-[#070b16] border border-white/10 text-slate-100 font-bold focus:border-cyan-400/50 placeholder:text-slate-500"
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={loading || !bep20Input.trim()}
                    className="w-full vyx-w3-btn px-6 py-3.5 rounded-2xl font-black text-xs uppercase tracking-wider disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(34,211,238,0.22)] hover:opacity-95 transition-all border-none cursor-pointer text-slate-950 bg-gradient-to-r from-cyan-400 via-indigo-400 to-amber-400"
                  >
                    {loading ? (
                      <>
                        <svg className="animate-spin" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                          <path d="M21 12a9 9 0 1 1-6.219-8.56" />
                        </svg>
                        Saving
                      </>
                    ) : (
                      <>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                          <path d="M12 5v14M5 12h14" />
                        </svg>
                        Register Address
                      </>
                    )}
                  </button>
                </form>
              </div>
            </div>

            {/* Active Address Panel */}
            <div className="nw-glass-card rounded-3xl border border-white/10 overflow-hidden flex flex-col">
              <div className="flex items-center justify-between px-6 py-4 border-b border-white/10 bg-white/[0.03]">
                <div className="flex items-center gap-2.5">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#22d3ee" strokeWidth="2">
                    <path d="M21 12V7H5a2 2 0 0 1 0-4h14v4" />
                    <path d="M3 5v14a2 2 0 0 0 2 2h16v-5" />
                    <path d="M18 12a2 2 0 0 0 0 4h4v-4Z" />
                  </svg>
                  <h3 className="vyx-w3-head text-base font-bold text-slate-100">
                    Active Deposit Address
                  </h3>
                </div>
                <span
                  className={`text-[10px] font-black uppercase tracking-widest px-2.5 py-1 rounded-full border ${qr ? "bg-emerald-500/10 border-emerald-400/30 text-emerald-300" : "bg-white/[0.03] border-white/10 text-slate-400"}`}
                >
                  {qr ? "Live" : "Empty"}
                </span>
              </div>

              <div className="p-6 flex-1 flex flex-col justify-center">
                {loading ? (
                  <div className="h-[180px] flex items-center justify-center">
                    <Loader />
                  </div>
                ) : qr ? (
                  <div className="vyx-w3-row rounded-2xl p-5 bg-[#070b16]/80 border border-white/10 hover:border-cyan-400/30 transition-all">
                    <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                      <div className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 bg-cyan-500/10 border border-cyan-400/30">
                        <span className="vyx-w3-mono text-sm font-bold text-cyan-300">
                          #{qr?.id}
                        </span>
                      </div>

                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-[10px] font-black uppercase tracking-widest px-2 py-0.5 rounded bg-indigo-500/15 text-indigo-300 border border-indigo-400/30">
                            USDT · BEP20
                          </span>
                        </div>
                        <p className="vyx-w3-mono text-sm font-black break-all select-all text-slate-100 mt-1">
                          {qr?.BEB20 || qr?.bep20 || "N/A"}
                        </p>
                        <p className="text-xs mt-2 flex items-center gap-1.5 text-slate-400 font-semibold">
                          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <circle cx="12" cy="12" r="10" />
                            <polyline points="12 6 12 12 16 14" />
                          </svg>
                          {qr?.created_at
                            ? new Date(qr.created_at).toLocaleString("en-IN", {
                                day: "2-digit",
                                month: "short",
                                year: "numeric",
                                hour: "2-digit",
                                minute: "2-digit",
                              })
                            : "N/A"}
                        </p>
                      </div>

                      <div className="flex-shrink-0">
                        {showConfirmDelete === qr?.id ? (
                          <div className="flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() => handleDelete(qr?.id)}
                              className="vyx-w3-btn px-4 py-2 text-xs font-black uppercase tracking-wider rounded-xl bg-rose-500 text-white shadow-sm border-none cursor-pointer hover:bg-rose-600 transition-colors"
                            >
                              Confirm Delete
                            </button>
                            <button
                              type="button"
                              onClick={() => setShowConfirmDelete(false)}
                              className="px-4 py-2 text-xs font-bold rounded-xl bg-white/[0.04] border border-white/10 text-slate-300 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
                            >
                              Cancel
                            </button>
                          </div>
                        ) : (
                          <button
                            type="button"
                            onClick={() => setShowConfirmDelete(qr?.id)}
                            className="px-4 py-2.5 text-xs font-bold rounded-xl flex items-center gap-1.5 bg-rose-500/10 border border-rose-400/30 text-rose-300 hover:bg-rose-500/20 transition-colors cursor-pointer"
                          >
                            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                              <polyline points="3 6 5 6 21 6" />
                              <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                            </svg>
                            Delete
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="rounded-2xl p-8 text-center bg-white/[0.02] border border-dashed border-white/15">
                    <div className="w-12 h-12 rounded-full mx-auto mb-3 flex items-center justify-center bg-white/[0.04] border border-white/10">
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#64748b" strokeWidth="2">
                        <rect x="3" y="3" width="7" height="7" rx="1" />
                        <rect x="14" y="3" width="7" height="7" rx="1" />
                        <rect x="3" y="14" width="7" height="7" rx="1" />
                        <rect x="14" y="14" width="7" height="7" rx="1" />
                      </svg>
                    </div>
                    <p className="text-sm font-bold text-slate-200">
                      No QR address set yet
                    </p>
                    <p className="text-xs mt-1 text-slate-400 font-medium">
                      Register one on the left to activate deposits.
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Web3Address;