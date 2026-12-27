import { useEffect, useState, useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getUplineTransactions } from "../../../../redux/withdrawalSlice";
import { Receipt, Database, DollarSign, Zap, Sparkles } from "lucide-react";
import IncomeLedgerTemplate from "../../components/IncomeLedgerTemplate";

const money = (v) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 4,
  }).format(Number(v) || 0);

const date = (d) =>
  d
    ? new Date(d).toLocaleString("en-US", {
        dateStyle: "medium",
        timeStyle: "short",
      })
    : "";

export default function UplineTransactions() {
  const [page, setPage] = useState(1);
  const [searchTerm, setSearchTerm] = useState("");
  const dispatch = useDispatch();
  const {
    uplineTransactions: list,
    uplineMeta: meta,
    loading,
    error,
  } = useSelector((state) => state.allwithdrawal);

  useEffect(() => {
    dispatch(getUplineTransactions({ page, limit: 20 }));
  }, [dispatch, page]);

  const data = {
    uplineTransactions: list || [],
    totalAmount: meta?.totalAmount || 0,
    total: meta?.total || 0,
    lastPage: meta?.lastPage || 1,
  };

  const filteredTransactions = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    if (!q) return data.uplineTransactions;
    return data.uplineTransactions.filter(
      (t) =>
        (t.from_username || "").toLowerCase().includes(q) ||
        String(t.withdrawal_id || "").toLowerCase().includes(q) ||
        String(t.amount || "").toLowerCase().includes(q) ||
        String(t.percent || "").toLowerCase().includes(q)
    );
  }, [data.uplineTransactions, searchTerm]);

  const latestAmount =
    data.uplineTransactions.length > 0
      ? money(data.uplineTransactions[0]?.amount)
      : "$0.00";

  return (
    <IncomeLedgerTemplate
      hero={{
        icon: DollarSign,
        subtitle: "Withdrawal Share Stream",
        subtitleIcon: Sparkles,
        title: "Upline",
        accent: "Income Ledger",
        searchValue: searchTerm,
        onSearchChange: setSearchTerm,
        searchPlaceholder: "Search by username, withdrawal ID, amount...",
      }}
      kpis={[
        {
          label: "Total Entries",
          value: data.total,
          sub: "Upline Records",
          icon: Database,
          hex: "#22d3ee",
          bars: [35, 60, 48, 76, 65, 88, 94],
        },
        {
          label: "Total Accumulated",
          value: money(data.totalAmount),
          sub: "Cumulative Earned",
          icon: DollarSign,
          hex: "#818cf8",
          bars: [40, 55, 75, 60, 86, 78, 95],
        },
        {
          label: "Latest Entry",
          value: latestAmount,
          sub: "Most Recent",
          icon: Zap,
          hex: "#f59e0b",
          bars: [30, 52, 68, 54, 78, 70, 86],
        },
        {
          label: "Logs Visible",
          value: filteredTransactions.length,
          sub: "Current Page",
          icon: Receipt,
          hex: "#22d3ee",
          bars: [45, 70, 55, 80, 62, 74, 88],
        },
      ]}
      columns={[
        { label: "From Member" },
        { label: "Withdrawal ID" },
        { label: "Share %" },
        { label: "Date" },
        { label: "Amount", align: "right" },
      ]}
      rows={filteredTransactions}
      renderRow={(t) => (
        <tr
          key={t.withdrawal_id}
          className="hover:bg-white/[0.03] transition-colors"
        >
          <td className="py-4 px-5 font-bold text-slate-100">
            {t.from_username || "N/A"}
          </td>
          <td className="py-4 px-5 text-slate-300">#{t.withdrawal_id}</td>
          <td className="py-4 px-5 text-slate-300">{Number(t.percent)}%</td>
          <td className="py-4 px-5 text-slate-400">{date(t.created_at)}</td>
          <td className="py-4 px-5 text-right">
            <span className="inline-block text-cyan-300 bg-cyan-500/10 border border-cyan-400/25 rounded-xl px-3 py-1 font-black">
              +{money(t.amount)}
            </span>
          </td>
        </tr>
      )}
      loading={loading}
      error={error}
      emptyMessage="No upline income yet."
      pagination={{
        page,
        lastPage: data.lastPage,
        onPageChange: setPage,
      }}
    />
  );
}
