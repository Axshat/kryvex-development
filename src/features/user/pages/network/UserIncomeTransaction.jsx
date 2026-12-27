import { useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { useEffect, useState, useMemo } from "react";
import {
  getTransactionById,
  clearErrors,
  clearMessage,
} from "../../../../redux/transactionSlice";
import {
  TrendingUp,
  Mail,
  Database,
  DollarSign,
  Zap,
  CheckCircle,
} from "lucide-react";
import IncomeLedgerTemplate from "../../components/IncomeLedgerTemplate";

const AMOUNT_DECIMALS = 4;

const formatPercent = (v) => {
  const n = Number(v);
  if (!Number.isFinite(n)) return v;
  return parseFloat(n.toFixed(AMOUNT_DECIMALS));
};

export default function UserIncomeTransaction() {
  const { table_name, fit } = useParams();
  const dispatch = useDispatch();
  const { auth } = useSelector((state) => state.auth);
  const { transaction, loading, error, message } = useSelector(
    (state) => state.transaction
  );

  const [currentPage, setCurrentPage] = useState(1);
  const [searchTerm, setSearchTerm] = useState("");
  const [activeTab, setActiveTab] = useState("all");
  const entriesPerPage = 20;

  const isRewardTable = table_name === "reward_transaction";
  const isTtoTable = table_name === "team_royalty_transaction";
  const isCtoTable = table_name === "cto_transaction";

  const getPageTitle = () => {
    switch (table_name) {
      case "direct_transaction":
        return { title: "Direct Referral", accent: "Earnings" };
      case "invest_level_transaction":
        return { title: "Multi-Level", accent: "Income" };
      case "reward_transaction":
        return { title: "Activity Reward", accent: "Ledger" };
      case "team_royalty_transaction":
        return { title: "TTO Income", accent: "Earnings" };
      case "cto_transaction":
        return { title: "CTO", accent: "Income" };
      default:
        return { title: "ROI Yield", accent: "Earnings" };
    }
  };

  const userInitials = auth?.fullname
    ? auth.fullname
        .trim()
        .split(" ")
        .filter(Boolean)
        .slice(0, 2)
        .map((n) => n[0].toUpperCase())
        .join("")
    : "VX";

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

  const transactionTypes = useMemo(() => {
    if (!transaction?.length) return [];
    const types = new Set();
    transaction.forEach((item) => {
      const type =
        table_name === "invest_level_transaction"
          ? item?.type
          : table_name.split("_")[0];
      if (type) types.add(type.toLowerCase());
    });
    return Array.from(types);
  }, [transaction, table_name]);

  const processedTransactions = useMemo(() => {
    if (!transaction?.length) return [];
    let data = [...transaction].reverse();

    if (fit) {
      data = data.filter((item) =>
        item?.type?.toLowerCase().includes(fit.toLowerCase())
      );
    }

    if (activeTab !== "all") {
      data = data.filter((item) => {
        const itemType =
          table_name === "invest_level_transaction"
            ? item?.type
            : table_name.split("_")[0];
        return itemType?.toLowerCase() === activeTab.toLowerCase();
      });
    }

    if (searchTerm) {
      data = data.filter((item) =>
        Object.values(item).some(
          (v) => v && v.toString().toLowerCase().includes(searchTerm.toLowerCase())
        )
      );
    }
    return data;
  }, [transaction, fit, activeTab, searchTerm, table_name]);

  const totalPages = Math.max(
    1,
    Math.ceil(processedTransactions.length / entriesPerPage)
  );
  const currentTransactions = useMemo(
    () =>
      processedTransactions.slice(
        (currentPage - 1) * entriesPerPage,
        currentPage * entriesPerPage
      ),
    [processedTransactions, currentPage, entriesPerPage]
  );

  const formatCurrency = (v) => {
    const n = Number(v);
    if (v === null || v === undefined || v === "" || !Number.isFinite(n))
      return "$0.00";
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      minimumFractionDigits: 2,
      maximumFractionDigits: AMOUNT_DECIMALS,
    }).format(n);
  };

  const formatDate = (ds) => {
    if (!ds) return { date: "", time: "" };
    const d = new Date(ds);
    if (isNaN(d.getTime())) return { date: ds, time: "" };
    return {
      date: new Intl.DateTimeFormat("en-US", {
        year: "numeric",
        month: "short",
        day: "numeric",
      }).format(d),
      time: new Intl.DateTimeFormat("en-US", {
        hour: "2-digit",
        minute: "2-digit",
      }).format(d),
    };
  };

  const pageTitle = getPageTitle();

  const totalAccumulated = useMemo(() => {
    const sum = (transaction || []).reduce(
      (a, b) => a + (parseFloat(b.amount) || 0),
      0
    );
    return parseFloat(sum.toFixed(AMOUNT_DECIMALS));
  }, [transaction]);

  const getTypeBadgeClass = (item) => {
    const type = (item?.type || "").toLowerCase();
    if (type.includes("level"))
      return "bg-amber-500/10 text-amber-300 border border-amber-400/30";
    if (type.includes("direct"))
      return "bg-cyan-500/10 text-cyan-300 border border-cyan-400/30";
    if (type.includes("reward"))
      return "bg-indigo-500/10 text-indigo-300 border border-indigo-400/30";
    return "bg-cyan-500/10 text-cyan-300 border border-cyan-400/30";
  };

  const columns = [
    { label: "#" },
    { label: "Recipient Node" },
    ...(!isCtoTable
      ? [
          {
            label: isRewardTable
              ? "Reward Name"
              : isTtoTable
              ? "Tier / Rank"
              : "Yield / Source",
          },
        ]
      : []),
    { label: "Date & Time" },
    { label: "Volume", align: "right" },
  ];

  return (
    <IncomeLedgerTemplate
      hero={{
        initials: userInitials,
        subtitle: "Verified Income Node",
        subtitleIcon: TrendingUp,
        title: pageTitle.title,
        accent: pageTitle.accent,
        searchValue: searchTerm,
        onSearchChange: (val) => {
          setSearchTerm(val);
          setCurrentPage(1);
        },
        searchPlaceholder: "Search transaction records...",
      }}
      kpis={[
        {
          label: "Aggregate Volume",
          value: transaction?.length || 0,
          sub: "Total Entries",
          icon: Database,
          hex: "#22d3ee",
        },
        {
          label: "Total Accumulated",
          value: formatCurrency(totalAccumulated),
          sub: "Cumulative Earned",
          icon: DollarSign,
          hex: "#818cf8",
        },
        {
          label: "Latest Entry",
          value:
            transaction?.length > 0
              ? formatCurrency(transaction[transaction.length - 1]?.amount)
              : "$0.00",
          sub: "Most Recent",
          icon: Zap,
          hex: "#f59e0b",
        },
        {
          label: "Active Matchings",
          value: processedTransactions.length,
          sub: "Filtered Count",
          icon: CheckCircle,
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
          ...transactionTypes.map((t) => ({ label: t, value: t })),
        ],
      }}
      columns={columns}
      rows={currentTransactions}
      renderRow={(item, index) => {
        const dt = formatDate(item?.createdAt || item?.created_at);
        const typeLabel =
          table_name === "invest_level_transaction"
            ? item?.type || "Level"
            : item?.type || table_name?.split("_")[0]?.toUpperCase() || "INCOME";

        return (
          <tr key={item?.id || index} className="transition-colors">
            <td className="py-4 px-5">
              <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-lg bg-cyan-500/10 text-cyan-300 border border-cyan-400/20">
                #{(currentPage - 1) * entriesPerPage + index + 1}
              </span>
            </td>
            <td className="py-4 px-5">
              <div className="flex flex-col gap-1">
                <span className="inline-flex items-center gap-1.5 font-bold text-slate-100">
                  <Mail size={13} className="text-cyan-400 shrink-0" />
                  {item?.email || item?.username || auth?.email || "N/A"}
                </span>
                <span
                  className={`inline-block w-fit px-2 py-0.5 rounded-md text-[10px] font-bold uppercase ${getTypeBadgeClass(item)}`}
                >
                  {typeLabel}
                </span>
              </div>
            </td>
            {!isCtoTable && (
              <td className="py-4 px-5 text-slate-300">
                {isRewardTable ? (
                  <div>
                    <p className="font-bold text-slate-100">
                      {item?.reward_name || item?.name || "Reward"}
                    </p>
                    {item?.level && (
                      <p className="text-[11px] text-slate-400">
                        Level {item.level}
                      </p>
                    )}
                  </div>
                ) : isTtoTable ? (
                  <span className="font-bold text-slate-100">
                    {item?.rank || item?.tier || item?.percent
                      ? `${formatPercent(item.percent)}%`
                      : "-"}
                  </span>
                ) : (
                  <div>
                    <p className="font-bold text-slate-100">
                      {item?.percent ? `${formatPercent(item.percent)}%` : "-"}
                    </p>
                    {table_name === "invest_level_transaction" && item?.level && (
                      <p className="text-[11px] text-slate-400">
                        Level {item.level}
                      </p>
                    )}
                  </div>
                )}
              </td>
            )}
            <td className="py-4 px-5">
              <div className="text-slate-200 font-semibold">{dt.date}</div>
              {dt.time && (
                <div className="text-[11px] text-slate-400">{dt.time}</div>
              )}
            </td>
            <td className="py-4 px-5 text-right">
              <span className="inline-block text-cyan-300 bg-cyan-500/10 border border-cyan-400/25 rounded-xl px-3 py-1 font-black">
                +{formatCurrency(item?.amount)}
              </span>
            </td>
          </tr>
        );
      }}
      loading={loading}
      error={error}
      emptyMessage="No transaction records found."
      pagination={{
        page: currentPage,
        lastPage: totalPages,
        onPageChange: setCurrentPage,
      }}
    />
  );
}
