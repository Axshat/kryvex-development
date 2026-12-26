import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Download, Filter, Search, Calendar, DollarSign, User, CheckCircle2, RefreshCw, TrendingUp, Clock, AlertCircle } from 'lucide-react';
import api from '../../../services/api/axiosInstance';

const TransactionDashboard = () => {
  const [transactions, setTransactions] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [transactionType, setTransactionType] = useState('IB_Commission');
  const [searchQuery, setSearchQuery] = useState('');
  const [refreshing, setRefreshing] = useState(false);

  const getTransactionTypeFromURL = () => {
    const urlParams = new URLSearchParams(window.location.search);
    return urlParams.get('transaction_type') || 'IB_Commission';
  };

  const fetchTransactions = async (page = 1, type = null) => {
    setLoading(true);
    setError(null);

    try {
      const currentType = type || transactionType;
      const apiUrl = `/tr/all?transaction_type=${currentType}&page=${page}`;

      const res = await api.get(apiUrl);
      const data = res.data;

      setTransactions(data.transactions || []);
      setTotalPages(data.totalPages || 1);
      setCurrentPage(data.currentPage || page);
    } catch (err) {
      setError(`Failed to fetch transactions: ${err.message}`);
      console.error('Error fetching transactions:', err);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  const handleRefresh = async () => {
    setRefreshing(true);
    await fetchTransactions(currentPage);
  };

  useEffect(() => {
    const urlTransactionType = getTransactionTypeFromURL();
    setTransactionType(urlTransactionType);
    fetchTransactions(1, urlTransactionType);
  }, []);

  const handlePageChange = (page) => {
    if (page >= 1 && page <= totalPages) {
      fetchTransactions(page);
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const formatAmount = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 2
    }).format(amount || 0);
  };

  const getStatusColor = (status) => {
    switch (status?.toLowerCase()) {
      case 'complete':
      case 'success':
        return 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30';
      case 'pending':
        return 'bg-gold/15 text-gold border-gold/30';
      case 'failed':
        return 'bg-bear/15 text-bear border-bear/30';
      default:
        return 'bg-[#060a14] text-muted border-white/10';
    }
  };

  const filteredTransactions = transactions.filter(tx =>
    searchQuery === '' ||
    tx.username?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    tx.transaction_id?.toString().includes(searchQuery) ||
    tx.email?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const totalAmount = filteredTransactions.reduce((sum, tx) => sum + (tx.amount || 0), 0);
  const uniqueUsers = new Set(filteredTransactions.map(tx => tx.user_id)).size;

  if (loading && transactions.length === 0) {
    return (
      <div className="min-h-screen bg-[#060a14] text-ink flex items-center justify-center p-4 font-mono text-xs">
        <div className="flex flex-col items-center gap-3 bg-[#070b16] px-8 py-8 rounded-3xl border border-white/10 shadow-2xl">
          <div className="w-12 h-12 border-4 border-bull/20 border-t-bull-light rounded-full animate-spin"></div>
          <p className="text-muted font-bold tracking-widest uppercase mt-2">Loading Achievers Ledger...</p>
        </div>
      </div>
    );
  }

  if (error && transactions.length === 0) {
    return (
      <div className="min-h-screen bg-[#060a14] text-ink flex items-center justify-center p-4 font-mono text-xs">
        <div className="bg-[#070b16] rounded-3xl border border-bear/30 shadow-2xl p-6 sm:p-8 max-w-md w-full text-center">
          <AlertCircle className="w-10 h-10 text-bear mx-auto mb-3" />
          <h2 className="text-base font-heading font-black text-ink mb-2">Error Loading Data</h2>
          <p className="text-xs text-bear mb-6 font-semibold">{error}</p>
          <button
            onClick={() => fetchTransactions(currentPage)}
            className="w-full bg-bear text-white font-heading font-black py-3 px-4 rounded-2xl uppercase tracking-wider border-none cursor-pointer"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#060a14] text-ink p-4 sm:p-6 lg:p-8 font-sans antialiased">
      <div className="relative max-w-7xl mx-auto space-y-6">

        {/* Header Block Section */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 p-6 rounded-3xl bg-[#070b16] border border-white/10 shadow-2xl">
          <div className="flex items-center gap-3.5 min-w-0">
            <div className="w-12 h-12 rounded-2xl bg-bull/15 border border-bull/30 flex items-center justify-center text-bull-light shadow-[0_0_15px_rgba(0,240,255,0.2)] shrink-0">
              <TrendingUp className="w-6 h-6" />
            </div>
            <div className="min-w-0">
              <h1 className="text-xl sm:text-2xl font-heading font-black text-ink uppercase tracking-tight truncate">
                Achievers & Ledger
              </h1>
              <p className="text-muted text-xs font-mono uppercase tracking-widest mt-0.5 truncate">
                Viewing <span className="text-gold font-bold">{transactionType.replace('_', ' ')}</span> nodes
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2 font-mono text-xs">
            <button
              onClick={handleRefresh}
              disabled={refreshing}
              className="group flex items-center gap-2 px-5 py-3 bg-[#060a14] hover:bg-white/5 border border-white/10 rounded-2xl text-bull-light font-bold transition-all disabled:opacity-50 cursor-pointer shadow-lg"
            >
              <RefreshCw className={`w-3.5 h-3.5 text-bull-light transition-transform duration-500 ${refreshing ? 'animate-spin' : 'group-hover:rotate-180'}`} />
              <span>{refreshing ? 'Syncing...' : 'Refresh'}</span>
            </button>
          </div>
        </div>

        {/* Stats Matrix Grid Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 font-mono text-xs">
          <div className="rounded-3xl bg-[#070b16] border border-white/10 p-5 shadow-xl">
            <p className="text-muted font-bold uppercase tracking-wider mb-1">Total Turnover</p>
            <p className="text-2xl font-black text-ink">{formatAmount(totalAmount)}</p>
            <p className="text-[10px] text-muted font-bold mt-1 uppercase">From {filteredTransactions.length} nodes</p>
          </div>

          <div className="rounded-3xl bg-[#070b16] border border-white/10 p-5 shadow-xl">
            <p className="text-muted font-bold uppercase tracking-wider mb-1">Total Processed</p>
            <p className="text-2xl font-black text-gold">{filteredTransactions.length.toLocaleString()}</p>
            <p className="text-[10px] text-muted font-bold mt-1 uppercase">Verified records</p>
          </div>

          <div className="rounded-3xl bg-[#070b16] border border-white/10 p-5 shadow-xl">
            <p className="text-muted font-bold uppercase tracking-wider mb-1">Unique Users</p>
            <p className="text-2xl font-black text-bull-light">{uniqueUsers.toLocaleString()}</p>
            <p className="text-[10px] text-muted font-bold mt-1 uppercase">Active accounts</p>
          </div>
        </div>

        {/* Transactions Central Grid Panel */}
        <div className="rounded-3xl bg-[#070b16] border border-white/10 shadow-2xl overflow-hidden font-mono text-xs">

          {/* Sub-Header Inner Filter & Search Section */}
          <div className="p-5 border-b border-white/10 bg-[#060a14]">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div className="flex items-center gap-2">
                <Clock className="w-5 h-5 text-bull-light" />
                <h2 className="text-ink font-heading font-black text-base uppercase tracking-tight">Recent Ledger Records</h2>
                <span className="px-3 py-1 text-xs font-bold rounded-full bg-bull/15 border border-bull/30 text-bull-light">
                  {filteredTransactions.length} rows
                </span>
              </div>
              <div className="relative w-full sm:w-auto min-w-[260px] max-w-sm">
                <Search className="absolute left-3.5 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted" />
                <input
                  type="text"
                  placeholder="Search item or email..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-[#070b16] border border-white/10 rounded-2xl pl-10 pr-4 py-2.5 text-ink font-bold outline-none focus:border-bull-light placeholder:text-muted/40"
                />
              </div>
            </div>
          </div>

          {/* Table Elements Responsive Box */}
          <div className="overflow-x-auto custom-scrollbar">
            <table className="w-full min-w-[800px]">
              <thead className="bg-[#060a14] border-b border-white/10 text-muted text-[10px] uppercase tracking-widest font-bold">
                <tr>
                  <th className="px-5 py-4 border-r border-white/5">Transaction ID</th>
                  <th className="px-5 py-4 border-r border-white/5">User Profile</th>
                  <th className="px-5 py-4 border-r border-white/5">Amount</th>
                  <th className="px-5 py-4 border-r border-white/5">Source Gateway</th>
                  <th className="px-5 py-4 border-r border-white/5">Status</th>
                  <th className="px-5 py-4">Timestamp Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 bg-[#070b16]">
                {loading ? (
                  <tr>
                    <td colSpan="6" className="px-5 py-16 text-center text-muted font-bold">
                      Syncing rows...
                    </td>
                  </tr>
                ) : filteredTransactions.length === 0 ? (
                  <tr>
                    <td colSpan="6" className="px-5 py-16 text-center text-muted font-bold">
                      No matching statements processed
                    </td>
                  </tr>
                ) : (
                  filteredTransactions.map((transaction, idx) => (
                    <tr key={transaction.transaction_id || idx} className="hover:bg-white/[0.02] transition-colors">
                      <td className="px-5 py-3.5 whitespace-nowrap border-r border-white/5 font-bold text-gold">
                        #{transaction.transaction_id}
                      </td>
                      <td className="px-5 py-3.5 whitespace-nowrap border-r border-white/5">
                        <div>
                          <div className="text-xs font-bold text-ink">{transaction.username || 'Unknown'}</div>
                          <div className="text-[10px] text-muted">{transaction.email || 'No email'}</div>
                        </div>
                      </td>
                      <td className="px-5 py-3.5 whitespace-nowrap border-r border-white/5 font-black text-gold">
                        {formatAmount(transaction.amount)}
                      </td>
                      <td className="px-5 py-3.5 whitespace-nowrap border-r border-white/5 text-muted font-semibold">
                        {transaction.source || 'N/A'}
                      </td>
                      <td className="px-5 py-3.5 whitespace-nowrap border-r border-white/5">
                        <span className={`inline-flex px-3 py-1 text-[10px] font-bold rounded-xl border uppercase tracking-wider ${getStatusColor(transaction.status)}`}>
                          {transaction.status || 'Unknown'}
                        </span>
                      </td>
                      <td className="px-5 py-3.5 whitespace-nowrap text-muted font-semibold">
                        {formatDate(transaction.created_at)}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          {/* Pagination Blocks Footer */}
          {totalPages > 1 && (
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 px-5 py-4 border-t border-white/10 bg-[#060a14] text-muted font-bold">
              <div>
                Page <span className="text-ink font-black">{currentPage}</span> of{' '}
                <span className="text-ink font-black">{totalPages}</span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => handlePageChange(currentPage - 1)}
                  disabled={currentPage === 1}
                  className="px-4 py-2 border border-white/10 rounded-2xl font-bold text-muted disabled:opacity-40 hover:border-bull-light transition-all cursor-pointer bg-[#070b16]"
                >
                  Prev
                </button>
                <button
                  onClick={() => handlePageChange(currentPage + 1)}
                  disabled={currentPage === totalPages}
                  className="px-4 py-2 border border-white/10 rounded-2xl font-bold text-muted disabled:opacity-40 hover:border-bull-light transition-all cursor-pointer bg-[#070b16]"
                >
                  Next
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default TransactionDashboard;