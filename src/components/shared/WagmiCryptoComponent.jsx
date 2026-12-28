import NotepadBinding from "../common/NotepadBinding";
import { useState, useEffect, useRef } from "react";
import {
  useAccount,
  useConnect,
  useDisconnect,
  useBalance,
  useWriteContract,
  useWaitForTransactionReceipt,
  useReadContract,
} from "wagmi";
import { useDispatch, useSelector } from "react-redux";
import { addDeposite } from "../../redux/depositSlice";
import { parseUnits, formatUnits, isAddress } from "viem";
import {
  Wallet,
  Send,
  Download,
  AlertCircle,
  CheckCircle2,
  Loader2,
  Copy,
  Check,
  ExternalLink,
  ArrowRight,
  ShieldCheck,
  X,
} from "lucide-react";
import { updateWithdrawal } from "../../redux/withdrawalSlice";

// USDT Contract ABI
const USDT_ABI = [
  {
    inputs: [
      { name: "to", type: "address" },
      { name: "amount", type: "uint256" },
    ],
    name: "transfer",
    outputs: [{ name: "", type: "bool" }],
    stateMutability: "nonpayable",
    type: "function",
  },
  {
    inputs: [{ name: "owner", type: "address" }],
    name: "balanceOf",
    outputs: [{ name: "", type: "uint256" }],
    stateMutability: "view",
    type: "function",
  },
  {
    inputs: [],
    name: "decimals",
    outputs: [{ name: "", type: "uint8" }],
    stateMutability: "view",
    type: "function",
  },
];

// USDT Contract Addresses
const USDT_CONTRACTS = {
  1: "0xdAC17F958D2ee523a2206206994597C13D831ec7", // Ethereum
  56: "0x55d398326f99059fF775485246999027B3197955", // BSC
  137: "0xc2132D05D31c914a87C6611C10748AEb04B58e8F", // Polygon
};

// Friendly network names for the badge
const NETWORK_NAMES = {
  1: "Ethereum",
  56: "BNB Chain",
  137: "Polygon",
};

// Quick-pick amounts shown on the deposit form
const QUICK_AMOUNTS = [10, 50, 100, 500];

// Theme classes (NWEB dark-crypto: obsidian glass + cyan -> indigo gradient)
const GRADIENT = "bg-[linear-gradient(100deg,var(--nw-accent-primary),var(--nw-accent-secondary))] text-[#05070e]";
const GRADIENT_TEXT = "nw-text-gradient";
const INFO_CARD = "p-4 bg-[#090d1a]/80 border border-white/10 rounded-2xl";
const LABEL = "text-xs font-mono font-semibold text-slate-400";
const ICON_BUTTON =
  "w-8 h-8 shrink-0 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-[#22d3ee] hover:border-[#22d3ee] transition-colors cursor-pointer";

const WagmiCryptoComponent = ({
  mode = "deposit",
  onTransactionComplete,
  toAddress = "",
  className = "",
  val = 0,
  user,
  updateAction = updateWithdrawal, // Redux action used to mark a withdrawal complete (ROI page passes its own)
}) => {
  const dispatch = useDispatch();
  const { address, isConnected, chainId } = useAccount();
  const { connect, connectors, isPending } = useConnect();
  const { disconnect } = useDisconnect();
  const { auth } = useSelector((state) => state.auth);

  // Component state
  const [amount, setAmount] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [copied, setCopied] = useState("");

  // Makes sure a confirmed transaction is processed only once
  const handledHashRef = useRef(null);

  // Initialize amount based on mode and val prop
  useEffect(() => {
    if (mode === "withdrawal" && val > 0) {
      setAmount(val.toString());
    } else if (mode === "deposit") {
      setAmount(""); // Allow user input for deposits
    }
  }, [mode, val]);

  // Get USDT contract address for current chain
  const usdtAddress = USDT_CONTRACTS[chainId];

  // Read USDT balance
  const { data: balance } = useBalance({
    address: address,
    token: usdtAddress,
    query: { enabled: isConnected && !!usdtAddress },
  });

  // Read USDT decimals
  const { data: decimals } = useReadContract({
    address: usdtAddress,
    abi: USDT_ABI,
    functionName: "decimals",
    query: { enabled: !!usdtAddress },
  });

  // Write contract hook for transfer
  const {
    data: hash,
    writeContract,
    isPending: isWritePending,
    error: writeError,
  } = useWriteContract();

  // Wait for transaction receipt
  const {
    isLoading: isConfirming,
    isSuccess: isConfirmed,
    error: receiptError,
  } = useWaitForTransactionReceipt({
    hash,
  });

  // Handle transaction success (runs only once per tx hash)
  useEffect(() => {
    if (!isConfirmed || !hash || !amount) return;
    if (handledHashRef.current === hash) return;
    handledHashRef.current = hash;

    setSuccess(`${mode === "deposit" ? "Deposit" : "Withdrawal"} successful!`);
    const completedAmount = amount;

    if (mode === "deposit") {
      dispatch(
        addDeposite({
          hash,
          amount: completedAmount,
          user_id: auth?.id,
          status: "complete",
        })
      );
    } else {
      // Mark the withdrawal request as complete (with tx hash) so it can't be paid twice
      dispatch(
        updateAction({
          id: user?.id,
          status: "complete",
          amount: (user?.amount || 0) + (user?.deduction || 0),
          user_id: user?.user_id,
          txHash: hash,
          type: user?.type,
        })
      );
    }

    if (onTransactionComplete) {
      onTransactionComplete({
        hash,
        amount: completedAmount,
        toAddress,
        fromAddress: address, // Connected wallet is always the sender
        mode,
      });
    }

    setAmount("");
    setError("");
    // Close modal after successful withdrawal
    if (mode === "withdrawal") {
      setTimeout(() => {
        setShowModal(false);
      }, 3000);
    }
  }, [
    isConfirmed,
    hash,
    amount,
    toAddress,
    address,
    mode,
    onTransactionComplete,
    dispatch,
    auth,
    user,
    updateAction,
  ]);

  // Handle errors
  useEffect(() => {
    if (writeError) {
      setError(writeError.shortMessage || writeError.message || "Transaction failed");
    }
    if (receiptError) {
      setError(receiptError.shortMessage || receiptError.message || "Transaction confirmation failed");
    }
  }, [writeError, receiptError]);

  // Handle transaction
  const handleTransaction = async () => {
    if (!amount || !toAddress) {
      setError("Please fill in all required fields");
      return;
    }

    if (!isConnected) {
      setError("Please connect your wallet");
      return;
    }

    if (!usdtAddress) {
      setError("USDT not supported on this network");
      return;
    }

    if (!isAddress(toAddress)) {
      setError("Recipient address is not a valid wallet address");
      return;
    }

    // Token decimals MUST be known. Guessing (e.g. 6 on BSC where USDT has 18)
    // would send a wrong amount.
    const tokenDecimals = decimals ?? balance?.decimals;
    if (tokenDecimals === undefined || tokenDecimals === null) {
      setError("Token info is still loading. Please wait a moment and try again.");
      return;
    }

    setError("");
    setSuccess("");

    try {
      const amountInWei = parseUnits(amount, Number(tokenDecimals));

      writeContract({
        address: usdtAddress,
        abi: USDT_ABI,
        functionName: "transfer",
        args: [toAddress, amountInWei],
      });
    } catch (err) {
      setError(err.message || "Transaction failed");
    }
  };

  // Copy to clipboard (shows a tick for 1.5s)
  const copyToClipboard = (text, key) => {
    navigator.clipboard.writeText(text);
    setCopied(key);
    setTimeout(() => setCopied(""), 1500);
  };

  // Get explorer URL
  const getExplorerUrl = (hash) => {
    const explorers = {
      1: "https://etherscan.io/tx/",
      56: "https://bscscan.com/tx/",
      137: "https://polygonscan.com/tx/",
    };
    return explorers[chainId] ? `${explorers[chainId]}${hash}` : "#";
  };

  // Handle withdrawal button click
  const handleWithdrawalClick = () => {
    if (isConnected) {
      setShowModal(true);
    }
  };

  const isBusy = isWritePending || isConfirming;
  const sendDisabled = isBusy || !amount || parseFloat(amount) <= 0;

  const renderAddressCard = (label, value, key) => (
    <div className={`${INFO_CARD} min-w-0`}>
      <div className="flex items-center justify-between gap-3">
        <div className="min-w-0">
          <span className={LABEL}>{label}</span>
          <p className="text-sm font-bold text-[#0F172A] mt-1">
            {value?.slice(0, 6)}...{value?.slice(-4)}
          </p>
        </div>
        <button
          type="button"
          aria-label={`Copy ${label}`}
          onClick={() => copyToClipboard(value, key)}
          className={ICON_BUTTON}
        >
          {copied === key ? (
            <Check className="h-4 w-4 text-emerald-600" />
          ) : (
            <Copy className="h-4 w-4" />
          )}
        </button>
      </div>
    </div>
  );

  // NOTE: rendered as plain functions (called as {renderX()}) and NOT as <Component />.
  // Components declared inside another component get a new identity on every render,
  // which remounts them and makes inputs lose focus while typing.
  const renderTransactionForm = () => (
    <div className="space-y-4">
      {/* From / To */}
      <div className={`grid gap-3 ${toAddress && mode !== "withdrawal" ? "sm:grid-cols-2" : ""}`}>
        {renderAddressCard("From (your wallet)", address, "from")}
        {toAddress && renderAddressCard("To (recipient)", toAddress, "to")}
      </div>

      {/* Balance */}
      {balance && (
        <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 rounded-2xl bg-[#090d1a]/80 border border-white/10 border-l-4 border-l-[#22d3ee]">
          <span className={LABEL}>Available Balance</span>
          <span className="text-base font-bold font-mono text-white">
            {parseFloat(formatUnits(balance.value, balance.decimals)).toFixed(4)}{" "}
            <span className="text-[#22d3ee]">{balance.symbol}</span>
          </span>
        </div>
      )}

      {/* Network Warning */}
      {!usdtAddress && (
        <div className="flex items-start gap-2 bg-amber-50 border border-amber-200 rounded-2xl p-3">
          <AlertCircle className="h-4 w-4 text-amber-600 mt-0.5 shrink-0" />
          <span className="text-xs font-semibold text-amber-700">
            USDT not supported on this network. Please switch to Ethereum, BSC,
            or Polygon.
          </span>
        </div>
      )}

      {/* Amount Input */}
      <div>
        <label className={`block mb-2 ${LABEL}`}>Amount</label>
        <div className="flex items-center gap-3 px-4 bg-[#090d1a]/90 border border-white/15 rounded-2xl focus-within:border-[#22d3ee] focus-within:ring-2 focus-within:ring-[#22d3ee]/20 transition-all">
          <input
            type="number"
            // Locked while a transfer is in progress so the saved amount matches the sent amount
            disabled={mode === "withdrawal" || isBusy}
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            className="flex-1 min-w-0 py-3.5 bg-transparent border-none outline-none text-2xl font-bold font-mono text-white placeholder:text-slate-500 disabled:cursor-not-allowed"
            placeholder="0.00"
            step="0.01"
            min="0"
          />
          <span className="px-3 py-1 rounded-lg bg-[#22d3ee]/15 border border-[#22d3ee]/30 text-xs font-mono font-bold text-[#22d3ee]">
            USDT
          </span>
        </div>

        {mode === "withdrawal" && (
          <p className="text-xs text-[#64748B] mt-2">
            Amount is pre-set for withdrawal
          </p>
        )}

        {/* Quick amount chips (deposit only) */}
        {mode === "deposit" && (
          <div className="flex flex-wrap gap-2 mt-3">
            {QUICK_AMOUNTS.map((q) => (
              <button
                key={q}
                type="button"
                disabled={isBusy}
                onClick={() => setAmount(String(q))}
                className={`flex-1 min-w-[64px] py-2 rounded-xl text-xs font-mono font-bold border transition-all cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed ${
                  amount === String(q)
                    ? "bg-[#22d3ee] border-[#22d3ee] text-[#05070e] shadow-md shadow-cyan-500/20"
                    : "bg-[#090d1a]/80 border-white/10 text-slate-300 hover:border-[#22d3ee] hover:text-[#22d3ee]"
                }`}
              >
                ${q}
              </button>
            ))}
            {balance && (
              <button
                type="button"
                disabled={isBusy}
                // Exact string value: parseFloat could round up above the real balance
                onClick={() => setAmount(formatUnits(balance.value, balance.decimals))}
                className="flex-1 min-w-[64px] py-2 rounded-xl text-xs font-mono font-bold border bg-[#f59e0b]/15 border-[#f59e0b]/40 text-[#f59e0b] hover:bg-[#f59e0b]/25 transition-all cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
              >
                MAX
              </button>
            )}
          </div>
        )}
      </div>

      {/* Transaction Button */}
      <button
        type="button"
        onClick={handleTransaction}
        disabled={sendDisabled}
        className={`w-full py-3.5 px-4 rounded-xl text-sm font-bold border-none transition-all ${
          sendDisabled
            ? "bg-slate-100 text-slate-400 cursor-not-allowed"
            : `${GRADIENT} text-white shadow-lg shadow-blue-500/25 hover:opacity-90 cursor-pointer`
        }`}
      >
        <span className="flex items-center justify-center gap-2">
          {isBusy ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              {isWritePending ? "Confirm in wallet..." : "Processing..."}
            </>
          ) : (
            <>
              Send {amount || "0"} USDT
              <Send className="h-4 w-4" />
            </>
          )}
        </span>
      </button>

      {/* Status Messages */}
      {error && (
        <div className="flex items-start gap-2 text-red-700 bg-red-50 border border-red-200 p-3 rounded-2xl">
          <AlertCircle className="h-4 w-4 mt-0.5 shrink-0" />
          <span className="text-xs font-semibold break-words min-w-0">{error}</span>
        </div>
      )}

      {success && (
        <div className="flex items-start gap-2 text-emerald-700 bg-emerald-50 border border-emerald-200 p-3 rounded-2xl">
          <CheckCircle2 className="h-4 w-4 mt-0.5 shrink-0" />
          <span className="text-xs font-semibold">{success}</span>
        </div>
      )}

      {/* Transaction Hash */}
      {hash && (
        <div className={INFO_CARD}>
          <div className="flex items-center justify-between">
            <span className={LABEL}>Transaction Hash</span>
            <a
              href={getExplorerUrl(hash)}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="View on explorer"
              className={ICON_BUTTON}
            >
              <ExternalLink className="h-4 w-4" />
            </a>
          </div>
          <p className="text-xs font-mono text-[#0F172A] mt-2 break-all">{hash}</p>
        </div>
      )}
    </div>
  );

  // Modal for withdrawal
  const renderWithdrawalModal = () => (
    <div className="kx-wallet-flow fixed inset-0 z-[60] bg-slate-900/40 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="kx-notepad-host bg-white rounded-3xl shadow-2xl w-full max-w-md max-h-[90vh] overflow-y-auto text-left">
<NotepadBinding />
        <div className={`h-1.5 ${GRADIENT}`} />
        <div className="p-6">
          {/* Modal Header */}
          <div className="flex items-center justify-between gap-3 mb-6">
            <div className="flex items-center gap-3">
              <div className={`w-11 h-11 rounded-xl ${GRADIENT} flex items-center justify-center text-white`}>
                <Send className="h-5 w-5" />
              </div>
              <div>
                <h2 className="text-lg font-heading font-bold text-[#0F172A] leading-tight">
                  Process <span className={GRADIENT_TEXT}>Withdrawal</span>
                </h2>
                <p className="text-xs text-[#64748B] mt-0.5">Send USDT to user wallet</p>
              </div>
            </div>
            <button
              type="button"
              aria-label="Close"
              onClick={() => setShowModal(false)}
              className={ICON_BUTTON}
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {renderTransactionForm()}
        </div>
      </div>
    </div>
  );

  // Withdrawal Mode: connect buttons, then Pay button which opens the transfer modal
  if (mode === "withdrawal" && !showModal) {
    return (
      <div className={className}>
        {!isConnected ? (
          <div>
            <p className={`mb-3 ${LABEL}`}>Connect wallet to pay</p>
            <div className="flex flex-wrap gap-3">
              {connectors.map((connector) => (
                <button
                  key={connector.id}
                  type="button"
                  onClick={() => connect({ connector })}
                  disabled={isPending}
                  className="flex-1 min-w-[140px] bg-white border border-[#D8E2F3] hover:border-[#0A6CF1] hover:text-[#0A6CF1] text-[#0F172A] px-4 py-3 rounded-xl text-xs font-bold shadow-sm transition-all disabled:opacity-50 cursor-pointer"
                >
                  {isPending ? "Connecting..." : `Connect ${connector.name}`}
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div className="flex items-center justify-between gap-4">
            <button
              type="button"
              onClick={() => disconnect()}
              className="text-xs font-semibold text-[#64748B] hover:text-[#E11D35] transition-colors bg-transparent border-none cursor-pointer"
            >
              Disconnect
            </button>
            <button
              type="button"
              onClick={handleWithdrawalClick}
              className={`${GRADIENT} text-white px-8 py-2.5 rounded-xl text-sm font-bold shadow-lg shadow-blue-500/20 hover:opacity-90 transition-all border-none cursor-pointer`}
            >
              Pay
            </button>
          </div>
        )}
      </div>
    );
  }

  // Deposit Mode (and withdrawal modal state)
  return (
    <>
      {/* In withdrawal mode the card below is hidden; only the modal shows */}
      {mode !== "withdrawal" && (
        <div className={`max-w-[1600px] mx-auto p-4 md:p-6 ${className}`}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Left: Web3 Deposit Terminal */}
            <div className="lg:col-span-7 nw-glow-border relative overflow-hidden nw-glass rounded-3xl p-6 sm:p-8 flex flex-col justify-between">
              <div>
                {/* Header */}
                <div className="flex flex-wrap items-center justify-between gap-4 pb-5 mb-6 border-b border-white/10">
                  <div className="flex items-center gap-4">
                    <div
                      className={`w-12 h-12 rounded-2xl ${GRADIENT} flex items-center justify-center shadow-lg`}
                    >
                      <Download className="h-6 w-6" />
                    </div>
                    <div>
                      <h2
                        className="text-2xl sm:text-3xl font-extrabold leading-tight"
                        style={{
                          fontFamily: "var(--font-display)",
                          color: "var(--nw-text-primary)",
                        }}
                      >
                        Deposit <span className={GRADIENT_TEXT}>Funds</span>
                      </h2>
                      <p
                        className="text-xs sm:text-sm mt-0.5"
                        style={{ color: "var(--nw-text-secondary)" }}
                      >
                        Add USDT to your live wallet via Web3
                      </p>
                    </div>
                  </div>

                  {isConnected && (
                    <div className="flex items-center gap-2">
                      <span
                        className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border text-xs font-mono font-bold"
                        style={{
                          backgroundColor:
                            "rgba(var(--nw-accent-primary-rgb), 0.12)",
                          borderColor:
                            "rgba(var(--nw-accent-primary-rgb), 0.35)",
                          color: "var(--nw-accent-primary)",
                        }}
                      >
                        <span
                          className={`w-1.5 h-1.5 rounded-full animate-pulse ${
                            usdtAddress ? "bg-[#22d3ee]" : "bg-amber-400"
                          }`}
                        />
                        {NETWORK_NAMES[chainId]
                          ? `USDT · ${NETWORK_NAMES[chainId]}`
                          : "Unsupported network"}
                      </span>
                      <button
                        type="button"
                        onClick={() => disconnect()}
                        className="px-4 py-1.5 rounded-full border border-white/15 hover:border-rose-400 hover:text-rose-400 text-xs font-mono font-bold text-slate-300 transition-all cursor-pointer"
                      >
                        Disconnect
                      </button>
                    </div>
                  )}
                </div>

                {/* Wallet Connection or Form */}
                {!isConnected ? (
                  <div className="text-center max-w-md mx-auto py-6">
                    <div
                      className="w-16 h-16 rounded-2xl border flex items-center justify-center mx-auto mb-5"
                      style={{
                        backgroundColor:
                          "rgba(var(--nw-accent-primary-rgb), 0.12)",
                        borderColor:
                          "rgba(var(--nw-accent-primary-rgb), 0.35)",
                        color: "var(--nw-accent-primary)",
                      }}
                    >
                      <Wallet className="h-8 w-8" />
                    </div>
                    <h3
                      className="text-xl font-extrabold"
                      style={{ color: "var(--nw-text-primary)" }}
                    >
                      Connect Your <span className={GRADIENT_TEXT}>Wallet</span>
                    </h3>
                    <p
                      className="text-xs sm:text-sm mt-2 mb-6"
                      style={{ color: "var(--nw-text-secondary)" }}
                    >
                      Choose a Web3 provider to start your instant USDT deposit
                    </p>
                    <div className="space-y-3">
                      {connectors.map((connector) => (
                        <button
                          key={connector.id}
                          type="button"
                          onClick={() => connect({ connector })}
                          disabled={isPending}
                          className="group w-full flex items-center gap-3 bg-[#090d1a]/80 border border-white/10 hover:border-[#22d3ee] px-4 py-3.5 rounded-2xl transition-all disabled:opacity-50 cursor-pointer"
                        >
                          <span className="w-9 h-9 rounded-xl bg-[#22d3ee]/15 flex items-center justify-center text-[#22d3ee] text-sm font-bold">
                            {connector.name?.charAt(0)}
                          </span>
                          <span className="flex-1 text-left text-sm font-bold text-white">
                            {isPending ? "Connecting..." : connector.name}
                          </span>
                          <ArrowRight className="h-4 w-4 text-[#22d3ee] transition-transform group-hover:translate-x-1" />
                        </button>
                      ))}
                    </div>
                  </div>
                ) : (
                  <div>{renderTransactionForm()}</div>
                )}
              </div>

              <p
                className="flex items-center justify-center gap-2 mt-6 pt-4 border-t border-white/10 text-xs font-mono text-center"
                style={{ color: "var(--nw-text-muted)" }}
              >
                <ShieldCheck
                  className="h-4 w-4 shrink-0"
                  style={{ color: "var(--nw-accent-primary)" }}
                />
                Always verify the recipient address in your wallet before
                confirming.
              </p>
            </div>

            {/* Right: On-Chain Gateway Telemetry Pod */}
            <div className="lg:col-span-5 nw-glass-card rounded-3xl p-6 sm:p-8 flex flex-col justify-between gap-6">
              <div>
                <span
                  className="inline-flex items-center gap-1.5 text-[10px] font-mono font-bold uppercase tracking-widest mb-2"
                  style={{ color: "var(--nw-accent-primary)" }}
                >
                  ● ON-CHAIN GATEWAY
                </span>
                <h3
                  className="text-xl font-extrabold"
                  style={{
                    fontFamily: "var(--font-display)",
                    color: "var(--nw-text-primary)",
                  }}
                >
                  Supported <span className="nw-text-gradient">Networks</span>
                </h3>
                <p
                  className="text-xs sm:text-sm mt-1.5"
                  style={{ color: "var(--nw-text-secondary)" }}
                >
                  Direct smart-contract USDT transfers with automatic
                  confirmation tracking.
                </p>
              </div>

              <div className="space-y-3">
                {[
                  {
                    name: "BNB Smart Chain (BEP-20)",
                    id: 56,
                    fee: "Low Gas (~$0.05)",
                  },
                  {
                    name: "Ethereum Mainnet (ERC-20)",
                    id: 1,
                    fee: "Standard Gas",
                  },
                  {
                    name: "Polygon PoS",
                    id: 137,
                    fee: "Ultra Low Gas",
                  },
                ].map((net) => {
                  const isCurrent = chainId === net.id;
                  return (
                    <div
                      key={net.id}
                      className="p-4 rounded-2xl border flex items-center justify-between"
                      style={{
                        backgroundColor: isCurrent
                          ? "rgba(var(--nw-accent-primary-rgb), 0.1)"
                          : "rgba(5,7,14,0.55)",
                        borderColor: isCurrent
                          ? "var(--nw-accent-primary)"
                          : "var(--nw-border)",
                      }}
                    >
                      <div>
                        <p
                          className="text-sm font-bold"
                          style={{ color: "var(--nw-text-primary)" }}
                        >
                          {net.name}
                        </p>
                        <p
                          className="text-[11px] font-mono mt-0.5"
                          style={{ color: "var(--nw-text-muted)" }}
                        >
                          {net.fee}
                        </p>
                      </div>
                      <span
                        className="text-[10px] font-mono font-bold px-2.5 py-1 rounded-full border"
                        style={{
                          borderColor: isCurrent
                            ? "var(--nw-accent-primary)"
                            : "var(--nw-border)",
                          color: isCurrent
                            ? "var(--nw-accent-primary)"
                            : "var(--nw-text-muted)",
                        }}
                      >
                        {isCurrent ? "ACTIVE" : "READY"}
                      </span>
                    </div>
                  );
                })}
              </div>

              <div className="p-4 rounded-2xl border border-white/10 bg-black/35 text-xs font-mono space-y-1.5">
                <p style={{ color: "var(--nw-accent-tertiary)" }}>
                  Security Checklist
                </p>
                <p style={{ color: "var(--nw-text-secondary)" }}>
                  1. Ensure your wallet holds native gas (BNB/ETH/MATIC).
                </p>
                <p style={{ color: "var(--nw-text-secondary)" }}>
                  2. Do not close the tab until confirmation completes.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Withdrawal Modal */}
      {mode === "withdrawal" && showModal && renderWithdrawalModal()}
    </>
  );
};

export default WagmiCryptoComponent;



// import React, { useState, useEffect, useCallback, useRef } from "react";
// import {
//   useAccount,
//   useConnect,
//   useDisconnect,
//   useBalance,
//   useWriteContract,
//   useWaitForTransactionReceipt,
//   useReadContract,
// } from "wagmi";
// import { useDispatch, useSelector } from 'react-redux';
// import { addDeposite } from '../../redux/depositSlice';
// import { parseUnits, formatUnits } from "viem";
// import {
//   Wallet,
//   Send,
//   Download,
//   AlertCircle,
//   CheckCircle2,
//   Loader2,
//   Copy,
//   ExternalLink,
//   X,
// } from "lucide-react";
// import { updatePrincipleWithdrawal, updateROIWithdrawal, updateWithdrawal } from "../../redux/withdrawalSlice";

// const USDT_ABI = [
//   {
//     inputs: [
//       { name: "to", type: "address" },
//       { name: "amount", type: "uint256" },
//     ],
//     name: "transfer",
//     outputs: [{ name: "", type: "bool" }],
//     stateMutability: "nonpayable",
//     type: "function",
//   },
//   {
//     inputs: [{ name: "owner", type: "address" }],
//     name: "balanceOf",
//     outputs: [{ name: "", type: "uint256" }],
//     stateMutability: "view",
//     type: "function",
//   },
//   {
//     inputs: [],
//     name: "decimals",
//     outputs: [{ name: "", type: "uint8" }],
//     stateMutability: "view",
//     type: "function",
//   },
// ];

// // const USDT_CONTRACTS = {
// //   1: "0xdAC17F958D2ee523a2206206994597C13D831ec7",
// //   56: "0x55d398326f99059fF775485246999027B3197955",
// //   137: "0xc2132D05D31c914a87C6611C10748AEb04B58e8F",
// // };

// // NEW
// const ZYN_CONTRACTS = {
//   56: "0xbfaF352F9105E7b6eAe09C7dB47fEadEa03C6B6C", // BNB Smart Chain Mainnet
// };
// const ZYN_DECIMALS = 18;

// // ✅ TransactionForm bahar — re-mount fix
// const TransactionForm = ({
//   address,
//   balance,
//   toAddress,
//   activeTokenAddress,
//   activeTokenSymbol,
//   amount,
//   setAmount,
//   mode,
//   isWritePending,
//   isConfirming,
//   error,
//   success,
//   hash,
//   copyToClipboard,
//   handleTransaction,
//   getExplorerUrl,
//   tokenPrice,
//   tokenSymbol,
// }) => {
//   // ✅ Live dollar value calculate karo
//   const dollarValue =
//     amount && parseFloat(amount) > 0 && tokenPrice
//       ? (parseFloat(amount) * tokenPrice).toFixed(2)
//       : null;

//   return (
//     <div className="space-y-5">
//       {/* Connected Wallet Info */}
//       <div className="p-4 sm:p-5 bg-slate-50/80 border border-slate-200/80 rounded-2xl shadow-2xs">
//         <div className="flex items-center justify-between mb-2.5">
//           <div className="flex items-center gap-2">
//             <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
//             <span className="text-xs uppercase tracking-wider text-slate-500 font-bold">
//               Connected Wallet (From)
//             </span>
//           </div>
//           <button
//             type="button"
//             onClick={() => copyToClipboard(address)}
//             className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white border border-slate-200 text-xs font-semibold text-[#0055FF] hover:border-[#0055FF]/40 hover:bg-[#EFF6FF] cursor-pointer transition-all"
//           >
//             <Copy className="h-3.5 w-3.5" />
//             <span>Copy</span>
//           </button>
//         </div>
//         <p className="text-sm font-mono text-slate-800 font-semibold break-all bg-white px-3 py-2 rounded-xl border border-slate-200/70">
//           {address}
//         </p>
//         {balance && (
//           <div className="mt-2.5 flex items-center justify-between">
//             <span className="text-xs text-slate-500 font-medium">Available Balance</span>
//             <span className="text-xs font-mono font-bold px-2.5 py-1 rounded-lg bg-[#EFF6FF] text-[#0055FF] border border-[#0055FF]/15">
//               {parseFloat(formatUnits(balance.value, balance.decimals)).toFixed(4)} {balance.symbol}
//             </span>
//           </div>
//         )}
//       </div>

//       {/* Recipient Address */}
//       {toAddress && (
//         <div className="p-4 sm:p-5 bg-slate-50/80 border border-slate-200/80 rounded-2xl shadow-2xs">
//           <div className="flex items-center justify-between mb-2">
//             <span className="text-xs uppercase tracking-wider text-slate-500 font-bold">
//               Recipient Address (To)
//             </span>
//             <button
//               type="button"
//               onClick={() => copyToClipboard(toAddress)}
//               className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white border border-slate-200 text-xs font-semibold text-[#0055FF] hover:border-[#0055FF]/40 hover:bg-[#EFF6FF] cursor-pointer transition-all"
//             >
//               <Copy className="h-3.5 w-3.5" />
//               <span>Copy</span>
//             </button>
//           </div>
//           <p className="text-sm font-mono text-slate-800 font-semibold break-all bg-white px-3 py-2 rounded-xl border border-slate-200/70">
//             {toAddress}
//           </p>
//         </div>
//       )}

//       {/* Network Warning */}
//       {!activeTokenAddress && (
//         <div className="bg-[#FEF2F2] border border-[#ED1C24]/25 rounded-2xl p-3.5 text-[#ED1C24]">
//           <div className="flex items-center space-x-2.5">
//             <AlertCircle className="h-5 w-5 text-[#ED1C24] shrink-0" />
//             <span className="text-xs font-semibold leading-relaxed">
//               Token not supported on this network. Please switch to BNB Smart Chain (ZYN) or Polygon/Ethereum (USDT).
//             </span>
//           </div>
//         </div>
//       )}

//       {/* Amount Input */}
//       <div>
//         <div className="flex items-center justify-between mb-2">
//           <label className="text-xs uppercase tracking-wider font-bold text-slate-600">
//             Amount ({activeTokenSymbol})
//           </label>

//           <div className="flex items-center gap-2 text-xs font-medium">
//             {tokenPrice && (
//               <span className="text-slate-500">
//                 1 {tokenSymbol} ={" "}
//                 <span className="text-[#0055FF] font-bold">${tokenPrice}</span>
//               </span>
//             )}
//             {dollarValue && (
//               <span className="bg-[#EFF6FF] text-[#0055FF] border border-[#0055FF]/20 px-2.5 py-0.5 rounded-full font-bold">
//                 ≈ ${dollarValue}
//               </span>
//             )}
//           </div>
//         </div>

//         <div className="relative">
//           <input
//             type="number"
//             disabled={mode === "withdrawal"}
//             value={amount}
//             onChange={(e) => setAmount(e.target.value)}
//             className="w-full pl-4 pr-20 py-3.5 border border-slate-200 text-slate-900 bg-white shadow-2xs rounded-xl focus:border-[#0055FF] focus:ring-4 focus:ring-[#0055FF]/10 focus:outline-none disabled:bg-slate-50 disabled:text-slate-400 disabled:cursor-not-allowed font-bold text-base transition-all"
//             placeholder="0.00"
//             step="0.01"
//             min="0"
//           />
//           <span className="absolute right-3 top-1/2 -translate-y-1/2 px-2.5 py-1 rounded-lg bg-slate-100 text-slate-700 text-xs font-black tracking-wider">
//             {activeTokenSymbol}
//           </span>
//         </div>

//         {mode !== "withdrawal" && (
//           <div className="flex flex-wrap items-center gap-2 mt-2.5">
//             {["50", "100", "500", "1000"].map((preset) => (
//               <button
//                 key={preset}
//                 type="button"
//                 onClick={() => setAmount(preset)}
//                 className={`px-3 py-1 rounded-lg text-xs font-bold border transition-all cursor-pointer ${
//                   amount === preset
//                     ? "bg-[#0055FF] text-white border-[#0055FF] shadow-xs"
//                     : "bg-white text-slate-600 border-slate-200 hover:border-[#0055FF]/40 hover:text-[#0055FF]"
//                 }`}
//               >
//                 ${preset}
//               </button>
//             ))}
//           </div>
//         )}

//         {mode === "withdrawal" && (
//           <p className="text-[11px] text-slate-400 font-semibold mt-1.5">
//             Amount is pre-set for withdrawal
//           </p>
//         )}
//       </div>

//       {/* Transaction Button */}
//       <button
//         onClick={handleTransaction}
//         disabled={
//           isWritePending || isConfirming || !amount || parseFloat(amount) <= 0
//         }
//         className={`w-full py-3.5 px-4 rounded-xl font-bold uppercase tracking-wider transition-all cursor-pointer flex items-center justify-center ${
//           isWritePending || isConfirming || !amount || parseFloat(amount) <= 0
//             ? "bg-slate-100 border border-slate-200 text-slate-400 cursor-not-allowed shadow-none"
//             : "bg-[linear-gradient(90deg,#0055FF,#00B4FF,#ED1C24)] text-white hover:brightness-110 active:scale-[0.98] shadow-[0_8px_22px_rgba(0,85,255,0.28)]"
//         }`}
//       >
//         {isWritePending || isConfirming ? (
//           <div className="flex items-center justify-center space-x-2">
//             <Loader2 className={`h-4 w-4 animate-spin ${(!amount || parseFloat(amount) <= 0) ? "text-slate-400" : "text-white"}`} />
//             <span>{isWritePending ? "Confirming..." : "Processing..."}</span>
//           </div>
//         ) : (
//           `Send ${amount || "0.00"} ${activeTokenSymbol}`
//         )}
//       </button>

//       {/* Error */}
//       {error && (
//         <div className="flex items-center space-x-2 text-[#ED1C24] bg-[#FEF2F2] border border-[#ED1C24]/25 p-3.5 rounded-xl">
//           <AlertCircle className="h-5 w-5 shrink-0" />
//           <span className="text-xs font-semibold">{error}</span>
//         </div>
//       )}

//       {/* Success */}
//       {success && (
//         <div className="flex items-center space-x-2 text-emerald-700 bg-emerald-50 border border-emerald-200 p-3.5 rounded-xl">
//           <CheckCircle2 className="h-5 w-5 shrink-0" />
//           <span className="text-xs font-semibold">{success}</span>
//         </div>
//       )}

//       {/* Transaction Hash */}
//       {hash && (
//         <div className="bg-[#EFF6FF]/60 border border-[#0055FF]/20 p-4 rounded-2xl shadow-2xs">
//           <div className="flex items-center justify-between">
//             <span className="text-xs font-bold text-slate-800">Transaction Hash:</span>
//             <a
//               href={getExplorerUrl(hash)}
//               target="_blank"
//               rel="noopener noreferrer"
//               className="text-[#0055FF] hover:text-[#ED1C24] flex items-center gap-1 font-bold text-xs transition-colors"
//             >
//               View Explorer <ExternalLink className="h-3 w-3" />
//             </a>
//           </div>
//           <p className="text-[11px] font-mono text-slate-600 mt-1.5 break-all bg-white/80 px-2.5 py-1.5 rounded-lg border border-slate-200/70">{hash}</p>
//         </div>
//       )}
//     </div>
//   );
// };

// // ✅ WithdrawalModal bahar
// const WithdrawalModal = ({ setShowModal, ...formProps }) => (
//   <div className="fixed inset-0 z-50 bg-slate-900/45 backdrop-blur-sm flex items-center justify-center p-4">
//     <div className="bg-white border border-slate-200/80 rounded-3xl shadow-[0_24px_60px_rgba(0,85,255,0.12)] w-full max-w-md p-6 relative overflow-hidden">
//       <div className="absolute top-0 left-0 right-0 h-1.5 bg-[linear-gradient(90deg,#0055FF,#00B4FF,#ED1C24)]" />
//       <div className="flex items-center justify-between mb-6 pt-1">
//         <div className="flex items-center text-slate-800 space-x-3">
//           <div className="p-2.5 bg-[#EFF6FF] border border-[#0055FF]/20 rounded-xl shadow-2xs">
//             <Send className="h-5 w-5 text-[#0055FF]" />
//           </div>
//           <h2 className="text-xl font-black text-slate-800 tracking-tight">
//             Process <span className="text-transparent bg-clip-text bg-[linear-gradient(90deg,#0055FF,#00B4FF,#ED1C24)]">Withdrawal</span>
//           </h2>
//         </div>
//         <button
//           onClick={() => setShowModal(false)}
//           className="text-slate-400 hover:text-[#ED1C24] cursor-pointer transition-colors bg-slate-50 p-1.5 rounded-lg border border-slate-200 shadow-2xs"
//         >
//           <X className="h-5 w-5" />
//         </button>
//       </div>
//       <TransactionForm {...formProps} />
//     </div>
//   </div>
// );

// // ✅ Main Component
// const WagmiCryptoComponent = ({
//   mode = "deposit",
//   onTransactionComplete,
//   toAddress = "",
//   className = "",
//   val = 0,
//   user,
//   tokenPrice,
//   tokenSymbol,
// }) => {
//   const dispatch = useDispatch();
//   const { address, isConnected, chainId } = useAccount();
//   const { connect, connectors, isPending } = useConnect();
//   const { disconnect } = useDisconnect();
//   const { auth } = useSelector((state) => state.auth);

//   const [amount, setAmount] = useState("");
//   const [error, setError] = useState("");
//   const [success, setSuccess] = useState("");
//   const [showModal, setShowModal] = useState(false);

//   const transactionProcessedRef = useRef(new Set());

//   useEffect(() => {
//     if (mode === "withdrawal" && val > 0) {
//       setAmount(val.toString());
//     }
//   }, [mode, val]);

// // NEW
// const zynAddress = ZYN_CONTRACTS[chainId];
// const activeTokenAddress = zynAddress || undefined;
// const activeDecimals = zynAddress ? ZYN_DECIMALS : 6;
// const activeTokenSymbol = zynAddress ? "ZYN" : "USDT";

//   const { data: balance } = useBalance({
//     address: address,
//     token: activeTokenAddress,
//     enabled: isConnected && !!activeTokenAddress,
//   });

//   const { data: decimals } = useReadContract({
//     address: activeTokenAddress,
//     abi: USDT_ABI,
//     functionName: "decimals",
//     enabled: !!activeTokenAddress,
//   });

//   const {
//     data: hash,
//     writeContract,
//     isPending: isWritePending,
//     error: writeError,
//   } = useWriteContract();

//   const {
//     isLoading: isConfirming,
//     isSuccess: isConfirmed,
//     error: receiptError,
//   } = useWaitForTransactionReceipt({ hash });

//   const handleTransactionSuccess = useCallback((txHash, txAmount) => {
//     if (transactionProcessedRef.current.has(txHash)) return;
//     transactionProcessedRef.current.add(txHash);

//     setSuccess(`${mode === "deposit" ? "Deposit" : "Withdrawal"} successful!`);

//     if (mode === "withdrawal" && user) {
//       console.log(user);
//       console.log({
//         status: "complete",
//         amount: user.amount + (user.deduction || 0),
//         user_id: user.user_id,
//         txHash: txHash,
//         type: user.type,
//       });
//     }

//     if (mode === "deposit") {
//       dispatch(addDeposite({
//         hash: txHash,
//         amount: txAmount,
//         user_id: auth?.id,
//         status: 'complete',
//       }));
//     } else if (mode === "withdrawal" && user) {
//       const withdrawalData = {
//         status: "complete",
//         amount: user.amount + (user.deduction || 0),
//         user_id: user.user_id,
//         txHash: txHash,
//         type: user.type,
//       };
//       // if (user.type === 'working') {
//       //   dispatch(updateWithdrawal({ id: user.id, ...withdrawalData }));
//       // } else {
//       //   dispatch(updateROIWithdrawal({ id: user.id, data: withdrawalData }));
//       // }
// if (user.type === 'working') {
//   dispatch(updateWithdrawal({ id: user.id, ...withdrawalData }));
// } else if (user.type === 'principle') {  // ✅ Sahi action
//   dispatch(updatePrincipleWithdrawal({ id: user.id, ...withdrawalData }));
// } else {
//   dispatch(updateROIWithdrawal({ id: user.id, data: withdrawalData }));
// }
//     }

//     if (onTransactionComplete) {
//       onTransactionComplete({
//         hash: txHash,
//         amount: txAmount,
//         toAddress,
//         fromAddress: address,
//         mode,
//       });
//     }

//     setAmount(mode === "deposit" ? "" : txAmount);
//     setError("");

//     if (mode === "deposit") {
//       setTimeout(() => window.location.reload(), 3000);
//     }
//     // if (mode === "withdrawal") {
//     //   setTimeout(() => setShowModal(false), 3000);
//     // }
//     if (mode === "withdrawal") {
//   setTimeout(() => {
//     setShowModal(false);
//     window.location.reload(); // ✅ Page reload
//   }, 3000);
// }
//   }, [mode, user, auth, address, toAddress, onTransactionComplete, dispatch]);

//   useEffect(() => {
//     if (isConfirmed && hash && amount) {
//       handleTransactionSuccess(hash, amount);
//     }
//   }, [isConfirmed, hash, amount, handleTransactionSuccess]);

//   useEffect(() => {
//     if (writeError) setError(writeError.message || "Transaction failed");
//     else if (receiptError) setError(receiptError.message || "Transaction confirmation failed");
//   }, [writeError, receiptError]);

//   const handleTransaction = useCallback(async () => {
//     if (!amount || !toAddress) { setError("Please fill in all required fields"); return; }
//     if (!isConnected) { setError("Please connect your wallet"); return; }
//     if (!activeTokenAddress) { setError("Token not supported on this network."); return; }

//     setError("");
//     setSuccess("");

//     try {
//       const amountInWei = parseUnits(amount, decimals || activeDecimals);
//       writeContract({
//         address: activeTokenAddress,
//         abi: USDT_ABI,
//         functionName: "transfer",
//         args: [toAddress, amountInWei],
//       });
//     } catch (err) {
//       setError(err.message || "Transaction failed");
//     }
//   }, [amount, toAddress, isConnected, activeTokenAddress, decimals, activeDecimals, writeContract]);

//   const copyToClipboard = useCallback((text) => {
//     navigator.clipboard.writeText(text);
//   }, []);

//   const getExplorerUrl = useCallback((txHash) => {
//     const explorers = {
//       1: "https://etherscan.io/tx/",
//       56: "https://bscscan.com/tx/",
//       137: "https://polygonscan.com/tx/",
//       97: "https://testnet.bscscan.com/tx/",
//     };
//     return explorers[chainId] ? `${explorers[chainId]}${txHash}` : "#";
//   }, [chainId]);

//   const handleWithdrawalClick = useCallback(() => {
//     if (isConnected) setShowModal(true);
//   }, [isConnected]);

//   const formProps = {
//     address,
//     balance,
//     toAddress,
//     activeTokenAddress,
//     activeTokenSymbol,
//     amount,
//     setAmount,
//     mode,
//     isWritePending,
//     isConfirming,
//     error,
//     success,
//     hash,
//     copyToClipboard,
//     handleTransaction,
//     getExplorerUrl,
//     tokenPrice,
//     tokenSymbol,
//   };

//   // Withdrawal Mode
//   if (mode === "withdrawal" && !showModal) {
//     return (
//       <div className={`${className}`}>
//         {!isConnected ? (
//           <div className="text-center">
//             <div className="flex gap-4">
//               {connectors.map((connector) => (
//                 <button
//                   key={connector.id}
//                   onClick={() => connect({ connector })}
//                   disabled={isPending}
//                   className="w-full bg-gradient-to-r from-bull via-bull-light to-gold text-abyss font-heading font-extrabold px-6 py-3 rounded-xl hover:brightness-110 active:scale-95 transition-all shadow-lg shadow-bull/10 cursor-pointer disabled:opacity-50"
//                 >
//                   {isPending ? "Connecting..." : `Connect ${connector.name}`}
//                 </button>
//               ))}
//             </div>
//           </div>
//         ) : (
//           <div className="text-center">
//             <div className="flex items-center justify-between gap-4">
//               <button onClick={() => disconnect()} className="text-xs text-bear font-bold hover:underline cursor-pointer">
//                 Disconnect Wallet
//               </button>
//               <button
//                 onClick={handleWithdrawalClick}
//                 className="bg-gradient-to-r from-bull via-bull-light to-gold text-abyss font-heading font-extrabold px-8 py-2.5 rounded-xl hover:brightness-110 active:scale-95 transition-all shadow-lg shadow-bull/15 cursor-pointer text-sm"
//               >
//                 Pay Request
//               </button>
//             </div>
//           </div>
//         )}
//       </div>
//     );
//   }

//   // Deposit Mode
//   return (
//     <>
//       <div className={`bg-white border border-slate-200/80 rounded-3xl shadow-[0_20px_50px_-15px_rgba(0,85,255,0.08)] w-full p-6 lg:p-8 relative overflow-hidden z-10 ${className}`}>
//         {/* Top XTX Gradient Accent Line */}
//         <div className="absolute top-0 left-0 right-0 h-1.5 bg-[linear-gradient(90deg,#0055FF,#00B4FF,#ED1C24)]" />

//         <div className="flex items-center justify-between mb-6 border-b border-slate-100 pb-5">
//           <div className="flex items-center space-x-3.5">
//             <div className="p-3 bg-[#EFF6FF] border border-[#0055FF]/20 shadow-2xs rounded-2xl">
//               <Download className="h-6 w-6 text-[#0055FF]" />
//             </div>
//             <h2 className="text-2xl font-black text-slate-800 tracking-tight">
//               Deposit <span className="text-transparent bg-clip-text bg-[linear-gradient(90deg,#0055FF,#00B4FF,#ED1C24)]">Crypto</span>
//             </h2>
//           </div>
//           {isConnected && (
//             <button onClick={() => disconnect()} className="text-xs font-bold text-[#ED1C24] bg-[#FEF2F2] px-3.5 py-2 rounded-xl border border-[#ED1C24]/20 hover:bg-[#ED1C24] hover:text-white transition-all cursor-pointer">
//               Disconnect
//             </button>
//           )}
//         </div>

//         {!isConnected ? (
//           <div className="text-center max-w-md mx-auto py-10">
//             <div className="w-20 h-20 flex items-center justify-center bg-[#EFF6FF] border border-[#0055FF]/20 shadow-sm rounded-[2rem] mx-auto mb-6">
//               <Wallet className="h-8 w-8 text-[#0055FF]" />
//             </div>
//             <p className="text-slate-500 mb-8 text-sm font-semibold">Connect your web3 wallet to continue</p>
//             <div className="space-y-4">
//               {connectors.map((connector) => {
//                 return (
//                   <button
//                     key={connector.id}
//                     onClick={() => connect({ connector })}
//                     disabled={isPending}
//                     className="w-full text-white bg-[linear-gradient(90deg,#0055FF,#00B4FF,#ED1C24)] font-bold uppercase tracking-wider px-6 py-4 rounded-xl hover:brightness-110 active:scale-[0.98] transition-all shadow-[0_6px_20px_rgba(0,85,255,0.25)] cursor-pointer disabled:opacity-50"
//                   >
//                     {isPending ? "Connecting..." : `Connect ${connector.name}`}
//                   </button>
//                 );
//               })}
//             </div>
//           </div>
//         ) : (
//           <TransactionForm {...formProps} />
//         )}
//       </div>

//       {mode === "withdrawal" && showModal && (
//         <WithdrawalModal setShowModal={setShowModal} {...formProps} />
//       )}
//     </>
//   );
// };

// export default WagmiCryptoComponent;