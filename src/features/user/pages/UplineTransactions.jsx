import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getUplineTransactions } from "../../../redux/withdrawalSlice";
import { ChevronLeft, ChevronRight, Receipt } from "lucide-react";
import Loader from "../../../components/common/Loader";

const money = (v) =>
  new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 4 }).format(Number(v) || 0);

const date = (d) =>
  d ? new Date(d).toLocaleString("en-US", { dateStyle: "medium", timeStyle: "short" }) : "";

export default function UplineTransactions() {
  const [page, setPage] = useState(1);
  const dispatch = useDispatch();
  const { uplineTransactions: list, uplineMeta: meta, loading, error } = useSelector((state) => state.allwithdrawal);

  useEffect(() => {
    dispatch(getUplineTransactions({ page, limit: 20 }));
  }, [dispatch, page]);

  const data = {
    uplineTransactions: list || [],
    totalAmount: meta?.totalAmount || 0,
    total: meta?.total || 0,
    lastPage: meta?.lastPage || 1,
  };

  const btn = "w-10 h-10 rounded-xl border border-white/10 bg-white/[0.04] text-slate-300 flex items-center justify-center disabled:opacity-40";

  return (
    <div className="min-h-screen p-4 md:p-6 pb-16">
      <div className="max-w-[1600px] mx-auto space-y-6">
        <div className="nw-glow-border nw-glass rounded-3xl p-6 flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold" style={{ fontFamily: "var(--font-display)", color: "var(--nw-text-primary)" }}>
              Upline income
            </h1>
            <p className="text-xs font-mono mt-2" style={{ color: "var(--nw-text-secondary)" }}>
              Income earned from your direct members' withdrawals.
            </p>
          </div>
          {!loading && !error && (
            <div className="text-right font-mono">
              <p className="text-3xl font-black text-cyan-300">{money(data.totalAmount)}</p>
              <p className="text-xs text-slate-400">Total from {data.total} transactions</p>
            </div>
          )}
        </div>

        <div className="nw-glass-card rounded-3xl border border-white/10 p-4 sm:p-6 space-y-2.5">
          {loading ? (
            <div className="flex justify-center items-center h-64"><Loader /></div>
          ) : error ? (
            <p className="py-16 text-center text-sm text-red-400">{error}</p>
          ) : data.uplineTransactions.length === 0 ? (
            <div className="py-16 text-center text-slate-400">
              <Receipt size={28} className="mx-auto mb-3 text-cyan-400" />
              <p className="text-sm">No upline income yet.</p>
            </div>
          ) : (
            data.uplineTransactions.map((t) => (
              <div key={t.withdrawal_id} className="flex items-center justify-between gap-4 p-4 rounded-2xl bg-black/30 border border-white/10 font-mono">
                <div>
                  <p className="text-sm font-bold text-slate-100">From: {t.from_username || "N/A"}</p>
                  <p className="text-xs text-slate-400">Withdrawal #{t.withdrawal_id}, {Number(t.percent)}% share</p>
                  <p className="text-xs text-slate-500">{date(t.created_at)}</p>
                </div>
                <span className="text-cyan-300 bg-cyan-500/10 border border-cyan-400/25 rounded-xl px-3 py-1.5 font-black">
                  +{money(t.amount)}
                </span>
              </div>
            ))
          )}
        </div>

        {!loading && data.lastPage > 1 && (
          <div className="flex items-center justify-between font-mono text-xs text-slate-400">
            <span>Page {page} of {data.lastPage}</span>
            <div className="flex gap-2">
              <button aria-label="Previous page" className={btn} disabled={page === 1} onClick={() => setPage(page - 1)}><ChevronLeft size={18} /></button>
              <button aria-label="Next page" className={btn} disabled={page >= data.lastPage} onClick={() => setPage(page + 1)}><ChevronRight size={18} /></button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}