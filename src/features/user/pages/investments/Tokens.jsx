import NotepadBinding from "../../../../components/common/NotepadBinding";

import { useEffect, useState } from "react";
import axios from "axios";
import {
  TrendingUp,
  Wallet,
  X,
  AlertCircle,
  CheckCircle,
  RefreshCw,
  Coins,
  DollarSign,
  ShoppingCart,
} from "lucide-react";
import { useSelector } from "react-redux";

const Tokens = () => {
  const [tokens, setTokens] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [buyModal, setBuyModal] = useState(false);
  const [selectedToken, setSelectedToken] = useState(null);
  const [amountUsd, setAmountUsd] = useState("");
  const [buyLoading, setBuyLoading] = useState(false);
  const [notification, setNotification] = useState(null);
  const [wallet, setWallet] = useState("business");
  const [refreshing, setRefreshing] = useState(false);

  // auth user from Redux
  const authUser = useSelector((state) => state?.auth.auth);
  const user = useSelector((state) => state?.users.singleuser);

  // safe numeric values with fallback 0
  const business = Number(user?.business || 0);
  const directIncome = Number(user?.direct_income || 0);
  const working = Number(user?.working || 0);
  const incomeWallet = working - directIncome;

  useEffect(() => {
    fetchTokens();
    fetchUserData();
  }, []);

  const fetchUserData = async () => {
    try {
      const res = await axios.get(`https://2658ffqr-8000.inc1.devtunnels.ms/api/v1/users/${authUser?.id}`);
      console.log("Latest User Data:", res.data);
    } catch (error) {
      console.error("Failed to fetch user data:", error);
    }
  };

  const showNotification = (message, type = "success") => {
    setNotification({ message, type });
    setTimeout(() => setNotification(null), 5000);
  };

  const fetchTokens = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await axios.get("https://2658ffqr-8000.inc1.devtunnels.ms/api/v1/tokens");
      setTokens(res.data.data || []);
    } catch (error) {
      const errorMessage =
        error.response?.data?.message ||
        error.message ||
        "Failed to load tokens";
      setError(errorMessage);
      showNotification(errorMessage, "error");
      console.error("Fetch tokens error:", error);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  const handleRefresh = () => {
    setRefreshing(true);
    fetchTokens();
  };

  const openBuyModal = (token) => {
    setSelectedToken(token);
    setAmountUsd("");
    setBuyModal(true);
  };

  const buyToken = async () => {
    if (!amountUsd || parseFloat(amountUsd) <= 0) {
      showNotification("Please enter a valid amount", "error");
      return;
    }

    if (!authUser?.id) {
      showNotification("User not found. Please login again.", "error");
      return;
    }

    const requestData = {
      user_id: authUser.id,
      token_id: selectedToken.id,
      amount_usd: parseFloat(amountUsd),
      wallet,
    };

    console.log("=== BUY TOKEN REQUEST ===");
    console.log("Request Data:", requestData);
    console.log("User Balances:", {
      business,
      working,
      incomeWallet
    });
    console.log("Selected Wallet:", wallet);

    setBuyLoading(true);
    try {
      const response = await axios.post("https://2658ffqr-8000.inc1.devtunnels.ms/api/v1/tokens/buy-tokens", requestData);

      console.log("Buy token response:", response.data);

      showNotification(
        `Successfully purchased ${selectedToken.symbol} tokens!`,
        "success"
      );
      setBuyModal(false);
      setAmountUsd("");
      fetchTokens();

      setTimeout(() => {
        window.location.reload();
      }, 2000);
    } catch (error) {
      console.error("Buy token full error:", error);
      console.error("Error response:", error.response?.data);

      const errorMessage =
        error.response?.data?.message ||
        error.response?.data?.error ||
        error.message ||
        "Purchase failed. Please try again.";
      showNotification(errorMessage, "error");
    } finally {
      setBuyLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-app-canvas text-app-text p-4 m-4 relative overflow-hidden rounded-3xl border border-app-border shadow-2xl font-sans">
      {/* Animated Background Orbs */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-app-gold-subtle rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] rgba(212,175,55,0.02) rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-app-gold/5 rounded-full blur-3xl"></div>
      </div>

      {/* Notification */}
      {notification && (
        <div className="fixed top-6 right-6 z-50 animate-in slide-in-from-right duration-300">
          <div
            className={`flex items-center gap-3 px-5 py-3 rounded-xl shadow-2xl backdrop-blur-xl border ${notification.type === "success"
              ? "bg-app-success-bg border-app-success/20 text-app-success"
              : "bg-app-danger-bg border-app-danger/20 text-app-danger"
              }`}
          >
            {notification.type === "success" ? (
              <CheckCircle className="w-5 h-5 flex-shrink-0" />
            ) : (
              <AlertCircle className="w-5 h-5 flex-shrink-0" />
            )}
            <p className="font-medium text-sm">{notification.message}</p>
            <button
              onClick={() => setNotification(null)}
              className="ml-2 hover:opacity-70 transition-opacity cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      <div className="relative z-10 max-w-full">
        {/* Header */}
        <div className="animate-fade-in p-6 border-b border-app-border bg-app-surface backdrop-blur-sm rounded-t-2xl">
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-app-gold-subtle border border-app-gold/15 text-app-gold">
                <Coins className="w-6 h-6" />
              </div>
              <div>
                <h1 className="text-3xl font-black text-app-text">
                  Token Marketplace
                </h1>
                <p className="text-app-text-muted text-sm mt-0.5 font-medium">
                  Discover and invest in top Web3 tokens
                </p>
              </div>
            </div>
            <button
              onClick={handleRefresh}
              disabled={refreshing}
              className="group flex items-center gap-2 px-4 py-2 bg-app-surface-2 hover:bg-app-surface border border-app-border rounded-xl text-app-text font-bold text-xs uppercase tracking-wider transition-all duration-300 hover:scale-105 disabled:opacity-50 cursor-pointer"
            >
              <RefreshCw className={`w-4 h-4 transition-transform duration-500 ${refreshing ? 'animate-spin' : 'group-hover:rotate-180'}`} />
              <span>{refreshing ? 'Refreshing...' : 'Refresh'}</span>
            </button>
          </div>
        </div>

        {/* Content */}
        {loading ? (
          <div className="flex justify-center items-center py-20">
            <div className="relative">
              <div className="w-12 h-12 border-3 border-app-border border-t-app-gold rounded-full animate-spin"></div>
            </div>
            <p className="text-app-text-muted ml-3 font-medium">Loading tokens...</p>
          </div>
        ) : error ? (
          <div className="flex flex-col items-center justify-center py-20">
            <div className="p-4 bg-app-danger-bg border border-app-danger/25 rounded-full mb-6 text-app-danger">
              <AlertCircle className="w-12 h-12" />
            </div>
            <h3 className="text-xl font-bold text-app-text mb-2">
              Failed to Load Tokens
            </h3>
            <p className="text-app-text-muted mb-6 text-center max-w-md font-medium">{error}</p>
            <button
              onClick={fetchTokens}
              className="px-6 py-3 bg-app-gold text-app-on-gold border border-app-gold/20 rounded-xl font-bold text-xs uppercase tracking-wider transition-all duration-300 hover:brightness-110 shadow-md shadow-app-gold/10 cursor-pointer"
            >
              Try Again
            </button>
          </div>
        ) : tokens.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20">
            <div className="p-4 bg-app-surface-2 border border-app-border rounded-full mb-6 text-app-text-muted">
              <Wallet className="w-12 h-12" />
            </div>
            <h3 className="text-xl font-bold text-app-text mb-2">
              No Tokens Available
            </h3>
            <p className="text-app-text-muted mb-6 font-medium">
              Check back later for new tokens
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 p-6">
            {tokens.map((token) => (
              <div
                key={token.id}
                className="group bg-app-surface border border-app-border rounded-2xl p-5 hover:border-app-border-hi transition-all duration-300 hover:scale-102 hover:shadow-2xl hover:shadow-app-gold/5"
              >
                <div className="flex items-start justify-between mb-5">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-app-gold-subtle border border-app-gold/20 rounded-xl flex items-center justify-center text-app-gold font-bold text-lg shadow-lg">
                      {token.symbol?.substring(0, 2) || "TK"}
                    </div>
                    <div>
                      <h2 className="text-xl font-bold text-app-text">
                        {token.token_name}
                      </h2>
                      <span className="text-sm text-app-text-muted font-medium">
                        {token.symbol}
                      </span>
                    </div>
                  </div>

                  <div className="px-2.5 py-1 bg-app-success-bg border border-app-success/20 rounded-full flex items-center gap-1">
                    <TrendingUp className="w-3 h-3 text-app-success" />
                    <span className="text-xs text-app-success font-bold">
                      +2.4%
                    </span>
                  </div>
                </div>

                <div className="mb-5 p-4 bg-app-surface-2 border border-app-border rounded-xl">
                  <p className="text-app-text-muted text-xs mb-1 font-medium">Current Price</p>
                  <div className="flex items-baseline gap-2">
                    <span className="text-2xl font-black text-app-text">
                      ${token.current_price}
                    </span>
                    <span className="text-app-text-muted text-xs font-mono">USD</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3 mb-5">
                  <div className="p-2.5 bg-app-surface-2 border border-app-border rounded-lg">
                    <p className="text-app-text-muted text-xs mb-1 font-medium">24h Volume</p>
                    <p className="text-app-text font-bold text-sm">$2.4M</p>
                  </div>
                  <div className="p-2.5 bg-app-surface-2 border border-app-border rounded-lg">
                    <p className="text-app-text-muted text-xs mb-1 font-medium">Market Cap</p>
                    <p className="text-app-text font-bold text-sm">$124B</p>
                  </div>
                </div>

                <button
                  onClick={() => openBuyModal(token)}
                  className="w-full bg-app-gold text-app-on-gold hover:brightness-110 py-3 rounded-xl font-bold text-xs uppercase tracking-widest transition-all duration-300 flex items-center justify-center gap-2 shadow-lg shadow-app-gold/10 cursor-pointer border border-app-gold/20"
                >
                  <ShoppingCart className="w-5 h-5" />
                  Buy Token
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* BUY MODAL */}
      {buyModal && (
        <div className="kx-overlay kx-overlay--asset fixed inset-0 bg-black/80 backdrop-blur-sm flex justify-center items-center px-4 z-50 animate-in fade-in duration-200">
          <div className="kx-notepad-host bg-app-surface border border-app-border rounded-2xl p-6 w-full max-w-md shadow-2xl">
<NotepadBinding />
            <div className="flex items-start justify-between mb-5">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <div className="w-8 h-8 bg-app-gold-subtle border border-app-gold/15 rounded-lg flex items-center justify-center text-app-gold">
                    <Coins className="w-4 h-4" />
                  </div>
                  <h2 className="text-xl font-bold text-app-text">
                    Buy {selectedToken?.token_name}
                  </h2>
                </div>
                <p className="text-app-text-muted text-sm font-medium">
                  Enter amount to purchase
                </p>
              </div>
              <button
                onClick={() => setBuyModal(false)}
                disabled={buyLoading}
                className="p-2 hover:bg-app-surface-2 text-app-text-muted hover:text-app-text rounded-lg transition cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="mb-5 p-4 bg-app-surface-2 border border-app-border rounded-xl">
              <div className="flex items-center justify-between">
                <span className="text-app-text-muted font-medium">Current Price</span>
                <span className="text-app-text font-black text-lg">
                  ${selectedToken?.current_price}
                </span>
              </div>
            </div>

            <div className="mb-5">
              <label className="text-app-text-muted font-bold mb-2 block text-xs uppercase tracking-wider">
                Select Wallet
              </label>
              <div className="relative">
                <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 text-app-text-muted w-4 h-4" />
                <select
                  value={wallet}
                  onChange={(e) => setWallet(e.target.value)}
                  disabled={buyLoading}
                  className="w-full pl-9 pr-4 py-3 bg-app-surface border border-app-border rounded-xl text-app-text focus:border-app-gold-hover focus:ring-1 focus:ring-app-gold/10"
                >
                  <option value="business" className="bg-app-surface text-app-text">
                    Active Wallet $({business.toLocaleString()})
                  </option>
                  <option value="working" className="bg-app-surface text-app-text">
                    Income Wallet $({incomeWallet.toLocaleString()})
                  </option>
                </select>
              </div>
            </div>

            <div className="mb-6">
              <label className="text-app-text-muted font-bold mb-2 block text-xs uppercase tracking-wider">
                Amount (USD)
              </label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-app-text-muted text-sm font-medium">
                  $
                </span>
                <input
                  type="number"
                  value={amountUsd}
                  onChange={(e) => setAmountUsd(e.target.value)}
                  disabled={buyLoading}
                  className="w-full pl-7 pr-4 py-3 bg-app-surface border border-app-border rounded-xl text-app-text placeholder-app-text-muted/30 focus:border-app-gold-hover focus:ring-1 focus:ring-app-gold/10 font-bold"
                  placeholder="100"
                />
              </div>
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => setBuyModal(false)}
                className="flex-1 px-5 py-3 rounded-xl border border-app-border text-app-text-muted hover:bg-app-surface-2 hover:text-app-text font-bold text-xs uppercase tracking-wider transition-all duration-300 cursor-pointer"
              >
                Cancel
              </button>

              <button
                onClick={buyToken}
                disabled={buyLoading || !amountUsd || parseFloat(amountUsd) <= 0}
                className="flex-1 px-5 py-3 rounded-xl bg-app-gold text-app-on-gold font-bold text-xs uppercase tracking-wider hover:brightness-110 hover:shadow-lg hover:shadow-app-gold/10 transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer border border-app-gold/20"
              >
                {buyLoading ? (
                  <div className="w-5 h-5 border-2 border-app-gold-subtle border-t-app-gold rounded-full animate-spin"></div>
                ) : (
                  <>
                    <ShoppingCart className="w-4 h-4" />
                    Buy Now
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Tokens;