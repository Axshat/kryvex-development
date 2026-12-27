import { useState, useEffect, useRef } from "react";
import { useSelector, useDispatch } from "react-redux";
import ErrorAlert from "../../../../components/common/ErrorAlert";
import SuccessAlert from "../../../../components/common/SuccessAlert";
import Loader from "../../../../components/common/Loader";
import {
  createBankDeposit,
  getMyBankDeposits,
  clearErrors,
  clearMessage,
  clearPaymentUrl,
} from "../../../../redux/bankDepositSlice";

// ✅ Countdown hook
const useCountdown = (expiresAt) => {
  const [timeLeft, setTimeLeft] = useState("");
  useEffect(() => {
    if (!expiresAt) return;
    const interval = setInterval(() => {
      const diff = new Date(expiresAt) - new Date();
      if (diff <= 0) {
        setTimeLeft("Expired");
        clearInterval(interval);
        return;
      }
      const m = Math.floor(diff / 60000);
      const s = Math.floor((diff % 60000) / 1000);
      setTimeLeft(`${m}m ${String(s).padStart(2, "0")}s`);
    }, 1000);
    return () => clearInterval(interval);
  }, [expiresAt]);
  return timeLeft;
};

const BankDeposit = () => {
  const dispatch = useDispatch();
  const { deposits, pendingDeposit, paymentUrl, loading, error, message } =
    useSelector((state) => state.bankDeposit);

  const [amount, setAmount] = useState("");
  const [amountError, setAmountError] = useState("");
  const countdown = useCountdown(pendingDeposit?.expires_at);
  const popupRef = useRef(null);
  const timerRef = useRef(null);

  useEffect(() => {
    dispatch(getMyBankDeposits());
  }, [dispatch]);

  useEffect(() => {
    if (error) {
      const t = setTimeout(() => dispatch(clearErrors()), 3000);
      return () => clearTimeout(t);
    }
  }, [error, dispatch]);

  useEffect(() => {
    if (message) {
      const t = setTimeout(() => dispatch(clearMessage()), 3000);
      return () => clearTimeout(t);
    }
  }, [message, dispatch]);

  // Popup close detect karo
  const openPaymentPopup = (url) => {
    const width = 500;
    const height = 700;
    const left = window.screenX + (window.outerWidth - width) / 2;
    const top = window.screenY + (window.outerHeight - height) / 2;

    const popup = window.open(
      url,
      "razorpay_payment",
      `width=${width},height=${height},top=${top},left=${left},resizable=yes,scrollbars=yes`,
    );

    popupRef.current = popup;

    //  Har 500ms check karo popup band hua ya nahi
    timerRef.current = setInterval(() => {
      if (popup?.closed) {
        clearInterval(timerRef.current);
        // 2 sec baad refresh — webhook ko time do
        setTimeout(() => {
          dispatch(getMyBankDeposits());
        }, 2000);
      }
    }, 500);
  };

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, []);

  // Payment URL aate hi popup open karo
  useEffect(() => {
    if (paymentUrl) {
      openPaymentPopup(paymentUrl);
      dispatch(clearPaymentUrl());
    }
  }, [paymentUrl]);

  const handleCreate = () => {
    setAmountError("");
    if (!amount || isNaN(amount)) {
      setAmountError("Please enter a valid amount");
      return;
    }
    if (Number(amount) < 1000) {
      setAmountError("Minimum amount is 1000.")
      return;
    }
    dispatch(createBankDeposit({ amount: Number(amount) }));
  };

  const handlePayNow = () => {
    if (pendingDeposit?.razorpay_link_url) {
      openPaymentPopup(pendingDeposit.razorpay_link_url);
    }
  };

  const totalCount = deposits.length;
  const completeCount = deposits.filter((d) => d.status === "complete").length;
  const pendingCount = deposits.filter((d) => d.status === "pending").length;

  return (
    <>
      <Loader isLoading={loading} />

      <div className="min-h-screen p-4 sm:p-6 bg-app-canvas text-app-text font-sans relative overflow-hidden">
        {/* ── Ambient Background Glow Blobs ── */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden z-0">
          <div
            className="absolute -top-40 -left-40 w-[400px] h-[400px] rounded-full opacity-5 blur-[120px]"
            style={{ background: "radial-gradient(circle, var(--color-app-gold) 0%, transparent 70%)" }}
          />
        </div>

        {message && <SuccessAlert message={message} />}
        {error && <ErrorAlert error={error} />}

        {/* ── Header ── */}
        <div className="relative z-10 flex flex-wrap gap-5 items-center justify-between mb-7">
          <div>
            <span className="inline-flex items-center gap-2 text-[10px] font-extrabold tracking-widest text-app-gold bg-app-gold-subtle border border-app-gold/30 px-3 py-1.5 rounded-lg font-mono">
              Vyronex-NODE // BANK DEPOSIT
            </span>
            <h3 className="text-3xl font-black mt-2.5 mb-0 text-app-text">Bank Deposit</h3>
          </div>

          {/* Stats */}
          <div className="flex items-center gap-1.5 bg-app-surface p-1.5 rounded-2xl border border-app-border shadow-lg">
            <div className="flex items-center gap-2 px-3.5 py-2 bg-app-surface-2 rounded-xl border border-app-border">
              <span className="text-[15px] font-extrabold text-app-success">
                {completeCount}
              </span>
              <span className="text-[10px] font-bold uppercase text-app-text-muted tracking-wide">
                Complete
              </span>
            </div>
            <div className="flex items-center gap-2 px-3.5 py-2 bg-app-surface-2 rounded-xl border border-app-border">
              <span className="text-[15px] font-extrabold text-app-warning">
                {pendingCount}
              </span>
              <span className="text-[10px] font-bold uppercase text-app-text-muted tracking-wide">
                Pending
              </span>
            </div>
            <div className="flex items-center gap-2 px-3.5 py-2 bg-app-surface-2 rounded-xl border border-app-border">
              <span className="text-[15px] font-extrabold text-app-text">
                {totalCount}
              </span>
              <span className="text-[10px] font-bold uppercase text-app-text-muted tracking-wide">
                Total
              </span>
            </div>
          </div>
        </div>

        {/* ── Pending Banner ── */}
        {pendingDeposit && (
          <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 bg-app-warning-bg border border-app-warning/20 rounded-2xl px-5 py-4 mb-7 shadow-xl">
            <div>
              <p className="text-[11px] font-extrabold tracking-widest text-app-warning uppercase font-mono">
                ⚠ Pending Payment
              </p>
              <p className="text-2xl font-black text-app-text font-mono mt-0.5">
                ${pendingDeposit.amount}
              </p>
            </div>
            <div className="flex items-center gap-3 flex-wrap">
              <span className="font-mono text-[13px] font-extrabold text-app-warning bg-app-warning-bg border border-app-warning/25 px-3 py-1 rounded-lg">
                ⏱ {countdown}
              </span>
              <button
                onClick={handlePayNow}
                className="text-[13px] font-extrabold px-4 py-2 rounded-lg bg-app-warning text-white hover:brightness-110 active:scale-95 transition-all shadow-md shadow-app-warning/10 cursor-pointer border border-app-warning/35"
              >
                Pay Now
              </button>
            </div>
          </div>
        )}

        {/* ── Create Deposit Card ── */}
        {!pendingDeposit && (
          <div className="relative z-10 bg-app-surface border border-app-border rounded-2xl p-7 mb-7 shadow-xl">
            <p className="text-base font-extrabold mb-1">Create New Deposit</p>
            <p className="text-[13px] text-app-text-muted font-medium mb-3">
              Enter amount to generate a Razorpay payment link (valid for 20
              minutes)
            </p>

            {/* Amount Input */}
            <div className="relative mt-3">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 font-mono text-base font-extrabold text-app-gold pointer-events-none">
                $
              </span>
              <input
                type="number"
                placeholder="Enter amount..."
                value={amount}
                min="1"
                onChange={(e) => {
                  setAmount(e.target.value);
                  setAmountError("");
                }}
                className="w-full h-[52px] pl-9 pr-4 text-base font-extrabold font-mono text-app-text bg-app-surface border border-app-border rounded-xl outline-none focus:border-app-gold-hover focus:ring-2 focus:ring-app-gold/10 transition-all placeholder:text-app-text-muted/50 placeholder:font-semibold"
              />
            </div>
            {amountError && (
              <p className="text-[12px] font-bold text-app-danger mt-1.5">
                {amountError}
              </p>
            )}

            <button
              onClick={handleCreate}
              disabled={loading}
              className="mt-4 text-[14px] font-extrabold px-7 py-3 rounded-xl bg-app-gold text-app-on-gold hover:brightness-110 active:scale-95 transition-all shadow-md shadow-app-gold/15 cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {loading ? "Creating..." : "Generate Payment Link"}
            </button>
          </div>
        )}

        {/* ── History Table ── */}
        <div className="relative z-10 bg-app-surface border border-app-border rounded-2xl overflow-hidden shadow-xl">
          <div className="overflow-x-auto">
            <table className="w-full border-collapse" style={{ minWidth: 700 }}>
              <thead>
                <tr>
                  {[
                    "# ID",
                    "Amount",
                    "Status",
                    "Expires At",
                    "Created At",
                    "Action",
                  ].map((h) => (
                    <th
                      key={h}
                      className="px-6 py-4 text-[11px] font-extrabold tracking-widest uppercase text-app-text-muted bg-app-surface-2/60 text-left whitespace-nowrap border-b border-app-border"
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {deposits.length > 0 ? (
                  deposits.map((item, index) => {
                    const st = item.status;
                    const isPending =
                      st === "pending" &&
                      new Date(item.expires_at) > new Date();

                    const statusStyles = {
                      complete:
                        "bg-app-success-bg text-app-success border-app-success/20",
                      pending:
                        "bg-app-warning-bg text-app-warning border-app-warning/20",
                      expired:
                        "bg-app-surface-2 text-app-text-muted border-app-border",
                      failed:
                        "bg-app-danger-bg text-app-danger border-app-danger/20",
                    };

                    const beaconStyles = {
                      complete: "bg-app-success",
                      pending: "bg-app-warning animate-pulse",
                      expired: "bg-app-text-muted",
                      failed: "bg-app-danger",
                    };

                    const statusKey = isPending ? "pending" : st;

                    const createdAt = item.created_at
                      ? new Date(item.created_at).toLocaleDateString("en-IN", {
                        day: "2-digit",
                        month: "short",
                        year: "numeric",
                      })
                      : "N/A";

                    const expiresAt = item.expires_at
                      ? new Date(item.expires_at).toLocaleTimeString("en-IN", {
                        hour: "2-digit",
                        minute: "2-digit",
                      })
                      : "N/A";

                    return (
                      <tr
                        key={item.id}
                        className="hover:bg-app-surface-2 transition-colors duration-200 border-b border-app-border/80 last:border-b-0"
                      >
                        {/* ID */}
                        <td className="px-6 py-[18px] align-middle">
                          <span className="font-mono text-[13px] font-extrabold text-app-gold bg-app-gold-subtle border border-app-gold/20 px-2.5 py-1 rounded-md">
                            {String(index + 1).padStart(2, "0")}
                          </span>
                        </td>

                        {/* Amount */}
                        <td className="px-6 py-[18px] align-middle">
                          <span className="font-mono text-[15px] font-extrabold text-app-success">
                            ${item.amount}
                          </span>
                        </td>

                        {/* Status */}
                        <td className="px-6 py-[18px] align-middle">
                          <span
                            className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg font-mono text-[11px] font-extrabold tracking-wide uppercase border ${statusStyles[statusKey]}`}
                          >
                            <span
                              className={`w-2 h-2 rounded-full inline-block ${beaconStyles[statusKey]}`}
                            />
                            {statusKey}
                          </span>
                        </td>

                        {/* Expires At */}
                        <td className="px-6 py-[18px] align-middle">
                          <span className="font-mono text-[13px] font-bold text-app-text-muted">
                            {expiresAt}
                          </span>
                        </td>

                        {/* Created At */}
                        <td className="px-6 py-[18px] align-middle">
                          <span className="font-mono text-[13px] font-bold text-app-text-muted">
                            {createdAt}
                          </span>
                        </td>

                        {/* Action */}
                        <td className="px-6 py-[18px] align-middle">
                          {isPending ? (
                            <button
                              onClick={handlePayNow}
                              className="text-[12.5px] font-extrabold px-4 py-1.5 rounded-lg bg-app-warning text-white hover:brightness-110 active:scale-95 transition-all shadow-md shadow-app-warning/10 cursor-pointer border border-app-warning/20"
                            >
                              Pay Now
                            </button>
                          ) : (
                            <button
                              disabled
                              className="text-[12.5px] font-bold px-4 py-1.5 rounded-lg bg-app-surface-2 text-app-text-muted border border-app-border cursor-not-allowed"
                            >
                              {st === "complete"
                                ? "Settled"
                                : st === "expired"
                                  ? "Expired"
                                  : "Failed"}
                            </button>
                          )}
                        </td>
                      </tr>
                    );
                  })
                ) : (
                  <tr>
                    <td colSpan="6">
                      <div className="flex flex-col items-center gap-4 py-20 px-6">
                        <div className="w-14 h-14 rounded-2xl bg-app-surface-2 border-2 border-dashed border-app-border flex items-center justify-center text-app-text-muted">
                          <svg
                            width="28"
                            height="28"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                            strokeWidth="2.5"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              d="M3 10h18M7 14h.01M11 14h4M3 6h18v13a2 2 0 01-2 2H5a2 2 0 01-2-2V6z"
                            />
                          </svg>
                        </div>
                        <p className="text-base font-extrabold text-app-text">
                          No deposit records found.
                        </p>
                        <p className="font-mono text-[11px] font-bold text-app-text-muted tracking-wide -mt-2">
                          Create your first bank deposit above
                        </p>
                      </div>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </>
  );
};

export default BankDeposit;
