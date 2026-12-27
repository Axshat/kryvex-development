import { useDispatch, useSelector } from "react-redux";
import { useEffect, useState, useMemo } from "react";
import {
  getTransactionById,
  clearErrors,
  clearMessage,
} from "../../../../redux/transactionSlice";
import {
  TrendingUp,
  Sparkles,
  Database,
  DollarSign,
  ArrowDownRight,
  Filter,
} from "lucide-react";
import IncomeLedgerTemplate from "../../components/IncomeLedgerTemplate";

// ROI amount DB me 3 decimal tak save hota hai (0.258), isliye screen par bhi 3 tak dikhao
const AMOUNT_MIN_DECIMALS = 2;
const AMOUNT_MAX_DECIMALS = 3;

const getRoiTab = (item) => (item?.roi_type === "booster" ? "booster" : "base");

function RoiBadge({ item }) {
  if (item?.roi_type === "booster") {
    return (
      <span className="px-3 py-1 rounded-full text-[10px] font-mono font-bold uppercase tracking-wider bg-amber-500/10 text-amber-300 border border-amber-400/30 inline-flex items-center gap-1.5">
        <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-ping" />
        Booster #{item?.booster_no || 1} ROI
      </span>
    );
  }

  if (String(item?.type || "").toLowerCase().includes("retopup")) {
    return (
      <span className="px-3 py-1 rounded-full text-[10px] font-mono font-bold uppercase tracking-wider bg-indigo-500/10 text-indigo-300 border border-indigo-400/30 inline-flex items-center gap-1.5">
        <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 animate-ping" />
        Retopup ROI
      </span>
    );
  }

  return (
    <span className="px-3 py-1 rounded-full text-[10px] font-mono font-bold uppercase tracking-wider bg-cyan-500/10 text-cyan-300 border border-cyan-400/30 inline-flex items-center gap-1.5">
      <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-ping" />
      Base ROI
    </span>
  );
}

export default function TradeTransactions() {
  const table_name = "roi_transaction";
  const dispatch = useDispatch();

  const { auth } = useSelector((state) => state.auth);
  const { transaction, loading, error, message } = useSelector(
    (state) => state.transaction
  );

  const [currentPage, setCurrentPage] = useState(1);
  const [searchTerm, setSearchTerm] = useState("");
  const [activeTab, setActiveTab] = useState("all");
  const entriesPerPage = 20;

  useEffect(() => {
    if (table_name && auth?.id) {
      dispatch(getTransactionById({ table_name, user_id: auth.id }));
    }
  }, [dispatch, table_name, auth?.id]);

  useEffect(() => {
    let errorInterval, messageInterval;
    if (error) errorInterval = setInterval(() => dispatch(clearErrors()), 3000);
    if (message) messageInterval = setInterval(() => dispatch(clearMessage()), 3000);
    return () => {
      if (errorInterval) clearInterval(errorInterval);
      if (messageInterval) clearInterval(messageInterval);
    };
  }, [error, message, dispatch]);

  const processedTransactions = useMemo(() => {
    if (!transaction?.length) return [];
    let data = [...transaction].reverse();

    if (activeTab !== "all") {
      data = data.filter((item) => getRoiTab(item) === activeTab);
    }

    const q = searchTerm.trim().toLowerCase();
    if (q) {
      data = data.filter(
        (item) =>
          String(item?.id || "").toLowerCase().includes(q) ||
          String(item?.amount || "").toLowerCase().includes(q) ||
          String(item?.type || "").toLowerCase().includes(q) ||
          String(item?.pair || "").toLowerCase().includes(q)
      );
    }
    return data;
  }, [transaction, activeTab, searchTerm]);

  const totalPages = Math.max(
    1,
    Math.ceil(processedTransactions.length / entriesPerPage)
  );
  const currentTransactions = processedTransactions.slice(
    (currentPage - 1) * entriesPerPage,
    currentPage * entriesPerPage
  );

  const formatCurrency = (v) =>
    v !== undefined && v !== null && v !== ""
      ? new Intl.NumberFormat("en-US", {
          style: "currency",
          currency: "USD",
          minimumFractionDigits: AMOUNT_MIN_DECIMALS,
          maximumFractionDigits: AMOUNT_MAX_DECIMALS,
        }).format(Number(v))
      : "$0.00";

  const formatDate = (ds) =>
    ds
      ? new Intl.DateTimeFormat("en-US", {
          month: "short",
          day: "2-digit",
          year: "numeric",
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: true,
        }).format(new Date(ds))
      : "";

  const totalRevenue = parseFloat(
    (
      transaction
        ?.filter((i) => i.tr_type === "credit")
        .reduce((a, b) => a + (parseFloat(b.amount) || 0), 0) || 0
    ).toFixed(AMOUNT_MAX_DECIMALS)
  );

  const recentPayoutRaw = useMemo(() => {
    if (!transaction?.length) return 0;
    const today = new Date();
    const total = transaction
      .filter((item) => {
        const itemDate = new Date(item.createdAt);
        return (
          item.tr_type === "debit" &&
          itemDate.getUTCFullYear() === today.getUTCFullYear() &&
          itemDate.getUTCMonth() === today.getUTCMonth() &&
          itemDate.getUTCDate() === today.getUTCDate()
        );
      })
      .reduce((acc, item) => acc + (parseFloat(item.amount) || 0), 0);
    return parseFloat(total.toFixed(AMOUNT_MAX_DECIMALS));
  }, [transaction]);

  const recentPayoutDisplay =
    recentPayoutRaw > 0 ? `-${formatCurrency(recentPayoutRaw)}` : "$0.00";

  const filteredCreditCount = useMemo(
    () => processedTransactions.filter((i) => i.tr_type === "credit").length,
    [processedTransactions]
  );

  return (
    <IncomeLedgerTemplate
      hero={{
        icon: TrendingUp,
        subtitle: "Live Algorithmic Stream",
        subtitleIcon: Sparkles,
        title: "ROI",
        accent: "Earnings Ledger",
        searchValue: searchTerm,
        onSearchChange: (val) => {
          setSearchTerm(val);
          setCurrentPage(1);
        },
        searchPlaceholder: "Search by ID, Amount...",
      }}
      kpis={[
        {
          label: "Total Data",
          value: transaction?.length || 0,
          sub: "All Records",
          icon: Database,
          hex: "#22d3ee",
        },
        {
          label: "Revenue",
          value: formatCurrency(totalRevenue),
          sub: "Credited Yield",
          icon: DollarSign,
          hex: "#818cf8",
        },
        {
          label: "Recent Payout",
          value: recentPayoutDisplay,
          sub: "Today's Debit",
          icon: ArrowDownRight,
          hex: recentPayoutRaw > 0 ? "#fb7185" : "#22d3ee",
        },
        {
          label: "Credited",
          value: filteredCreditCount,
          sub: "Filtered Count",
          icon: Filter,
          hex: "#22d3ee",
        },
      ]}
      filters={{
        value: activeTab,
        onChange: (val) => {
          setActiveTab(val);
          setCurrentPage(1);
        },
        options: [
          { label: "All Records", value: "all" },
          { label: "Base ROI", value: "base" },
          { label: "Booster ROI", value: "booster" },
        ],
      }}
      columns={[
        { label: "Ref" },
        { label: "Amount" },
        { label: "Status" },
        { label: "Principle" },
        { label: "Yield" },
        { label: "Pair" },
        { label: "Date", align: "right" },
      ]}
      rows={currentTransactions}
      renderRow={(item, index) => (
        <tr key={item?.id || index} className="transition-colors">
          <td className="py-4 px-5 text-slate-300 font-bold">
            #{(currentPage - 1) * entriesPerPage + index + 1}
          </td>
          <td className="py-4 px-5">
            <span className="inline-block text-cyan-300 bg-cyan-500/10 border border-cyan-400/25 rounded-xl px-3 py-1 font-black">
              {item?.tr_type === "debit" ? "-" : "+"}
              {formatCurrency(item?.amount)}
            </span>
          </td>
          <td className="py-4 px-5">
            <RoiBadge item={item} />
          </td>
          <td className="py-4 px-5 text-slate-300">
            {formatCurrency(item?.onamount)}
          </td>
          <td className="py-4 px-5 text-slate-300">
            {item?.percent ? `${item.percent}%` : "-"}
          </td>
          <td className="py-4 px-5 text-slate-300">{item?.pair || "-"}</td>
          <td className="py-4 px-5 text-right text-slate-400">
            {formatDate(item?.createdAt)}
          </td>
        </tr>
      )}
      loading={loading}
      error={error}
      emptyMessage="No ROI transactions found."
      pagination={{
        page: currentPage,
        lastPage: totalPages,
        onPageChange: setCurrentPage,
      }}
    />
  );
}
