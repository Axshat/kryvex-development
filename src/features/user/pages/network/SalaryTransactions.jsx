import { useDispatch, useSelector } from "react-redux";
import { useEffect, useState } from "react";
import {
  getUserSalaryTransactions,
  clearErrors,
  clearMessage,
} from "../../../../redux/transactionSlice";
import {
  Activity,
  Wallet,
  Hash,
  Receipt,
  ArrowUpRight,
} from "lucide-react";
import IncomeLedgerTemplate from "../../components/IncomeLedgerTemplate";

export default function SalaryTransactions() {
  const dispatch = useDispatch();

  const { auth } = useSelector((state) => state.auth);
  const {
    userSalaryTransactions,
    userSalaryPagination,
    loading,
    error,
    message,
  } = useSelector((state) => state.transaction);

  const [currentPage, setCurrentPage] = useState(1);
  const [entriesPerPage] = useState(20);

  useEffect(() => {
    if (auth?.id) {
      dispatch(
        getUserSalaryTransactions({
          user_id: auth.id,
          page: currentPage,
          limit: entriesPerPage,
        })
      );
    }
  }, [dispatch, auth?.id, currentPage, entriesPerPage]);

  useEffect(() => {
    let errorInterval, messageInterval;
    if (error) errorInterval = setInterval(() => dispatch(clearErrors()), 3000);
    if (message) messageInterval = setInterval(() => dispatch(clearMessage()), 3000);
    return () => {
      if (errorInterval) clearInterval(errorInterval);
      if (messageInterval) clearInterval(messageInterval);
    };
  }, [error, message, dispatch]);

  const totalPages = userSalaryPagination?.last_page || 1;

  const formatCurrency = (v) =>
    v
      ? new Intl.NumberFormat("en-US", {
          style: "currency",
          currency: "USD",
          maximumFractionDigits: 2,
        }).format(v)
      : "$0.00";

  const formatDate = (ds) =>
    ds
      ? new Intl.DateTimeFormat("en-US", {
          month: "short",
          day: "2-digit",
          year: "numeric",
          hour: "2-digit",
          minute: "2-digit",
        }).format(new Date(ds))
      : "";

  const totalRevenue = userSalaryTransactions?.reduce(
    (a, b) => a + (parseFloat(b.paid_amount) || 0),
    0
  );

  const recentPayout =
    userSalaryTransactions?.length > 0
      ? formatCurrency(userSalaryTransactions[0]?.paid_amount)
      : "$0.00";

  return (
    <IncomeLedgerTemplate
      hero={{
        icon: Wallet,
        subtitle: "Financial Dashboard",
        subtitleIcon: Activity,
        title: "Salary",
        accent: "Ledger",
        badge: "Live Sync",
        description:
          "Monitor your incoming salary deposits, view transaction details, and keep track of your financial milestones in real-time.",
      }}
      kpis={[
        {
          label: "Total Entries",
          value: userSalaryPagination?.total || 0,
          sub: "Salary Records",
          icon: Hash,
          hex: "#22d3ee",
        },
        {
          label: "Page Revenue",
          value: formatCurrency(totalRevenue),
          sub: "Page Sum",
          icon: Wallet,
          hex: "#818cf8",
        },
        {
          label: "Latest Payout",
          value: recentPayout,
          sub: "Most Recent",
          icon: ArrowUpRight,
          hex: "#f59e0b",
        },
        {
          label: "Logs Visible",
          value: userSalaryTransactions?.length || 0,
          sub: "Current Page",
          icon: Receipt,
          hex: "#22d3ee",
        },
      ]}
      columns={[
        { label: "#" },
        { label: "Salary ID" },
        { label: "Notes" },
        { label: "Date" },
        { label: "Amount", align: "right" },
      ]}
      rows={userSalaryTransactions || []}
      renderRow={(item, index) => (
        <tr key={item?.id || index} className="transition-colors">
          <td className="py-4 px-5">
            <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-lg bg-cyan-500/10 text-cyan-300 border border-cyan-400/20">
              #{(userSalaryPagination?.from || 0) + index}
            </span>
          </td>
          <td className="py-4 px-5 font-bold text-slate-100">
            ID: {item?.salary_id ?? "N/A"}
          </td>
          <td className="py-4 px-5 text-slate-400 max-w-md truncate">
            {item?.notes || "No additional notes provided."}
          </td>
          <td className="py-4 px-5 text-slate-300">
            {formatDate(item?.transaction_date)}
          </td>
          <td className="py-4 px-5 text-right">
            <span className="inline-block text-cyan-300 bg-cyan-500/10 border border-cyan-400/25 rounded-xl px-3 py-1 font-black">
              +{formatCurrency(item?.paid_amount)}
            </span>
          </td>
        </tr>
      )}
      loading={loading}
      error={error}
      emptyMessage="Looks like you don't have any salary transactions yet."
      pagination={{
        page: currentPage,
        lastPage: totalPages,
        onPageChange: setCurrentPage,
      }}
    />
  );
}
