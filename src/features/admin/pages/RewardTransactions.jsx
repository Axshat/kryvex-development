import React, { useState, useEffect } from 'react';
import axiosInstance from '../../../services/api/axiosInstance';
import {
  Search,
  Filter,
  X,
  ChevronLeft,
  ChevronRight,
  Download,
  TrendingUp,
  Users,
  DollarSign,
  Activity,
  RefreshCw,
  Award,
  Calendar,
  Wallet,
  CheckCircle,
  AlertCircle,
  Clock
} from 'lucide-react';

const STATUS_OPTIONS = [
  { value: '', label: 'All Statuses' },
  { value: 'completed', label: 'Completed' },
  { value: 'pending', label: 'Pending' },
  { value: 'rejected', label: 'Rejected' }
];

const StatsCard = ({ icon: Icon, title, value }) => {
  return (
    <div className="rounded-3xl bg-[#070b16] border border-white/10 p-5 shadow-xl font-mono text-xs">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-muted font-bold uppercase tracking-wider mb-1">{title}</p>
          <p className="text-2xl font-black text-ink">{value}</p>
        </div>
        <div className="w-10 h-10 rounded-2xl bg-bull/15 border border-bull/30 flex items-center justify-center text-bull-light">
          <Icon className="w-5 h-5" />
        </div>
      </div>
    </div>
  );
};

const StatusBadge = ({ status }) => {
  return (
    <span className="inline-flex items-center gap-1.5 px-3 py-1 text-[10px] font-mono font-bold uppercase tracking-wider rounded-xl bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
      <CheckCircle className="w-3 h-3" />
      Completed
    </span>
  );
};

const RewardTransactions = () => {
  const [transactions, setTransactions] = useState([]);
  const [pagination, setPagination] = useState({
    total: 0,
    per_page: 10,
    current_page: 1,
    last_page: 1,
    from: 0,
    to: 0
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [refreshing, setRefreshing] = useState(false);
  const [showFilters, setShowFilters] = useState(false);
  const [filters, setFilters] = useState({
    username: '',
    email: '',
    date_from: '',
    date_to: '',
    amount_min: '',
    amount_max: ''
  });

  const fetchTransactions = async (params = {}) => {
    setLoading(true);
    setError(null);
    try {
      const response = await axiosInstance.get(`/tr/rewards`, {
        params: {
          page: params.page || 1,
          limit: params.limit || 10,
          ...params.filters
        }
      });

      if (response.data && response.data.transactions) {
        setTransactions(response.data.transactions);
        setPagination(response.data.pagination || {
          total: response.data.transactions.length,
          per_page: 10,
          current_page: 1,
          last_page: 1,
          from: 1,
          to: response.data.transactions.length
        });
      }
    } catch (err) {
      setError(err.message || 'Failed to fetch transactions');
      console.error('API Error:', err);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchTransactions({ page: 1, limit: 10, filters });
  }, []);

  const handleRefresh = async () => {
    setRefreshing(true);
    await fetchTransactions({ page: 1, limit: pagination.per_page, filters });
  };

  const stats = React.useMemo(() => {
    if (!transactions || transactions.length === 0) {
      return { totalAmount: 0, totalTransactions: 0, averageAmount: 0, uniqueUsers: 0 };
    }

    const totalAmount = transactions.reduce((sum, transaction) => sum + (transaction.amount || 0), 0);
    const totalTransactions = transactions.length;
    const averageAmount = totalTransactions > 0 ? totalAmount / totalTransactions : 0;
    const uniqueUsers = new Set(transactions.map(t => t.user_id)).size;

    return { totalAmount, totalTransactions, averageAmount, uniqueUsers };
  }, [transactions]);

  const handleFilterChange = (key, value) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  const applyFilters = () => {
    fetchTransactions({ page: 1, limit: pagination.per_page, filters });
    setShowFilters(false);
  };

  const handleResetFilters = () => {
    const resetFilters = {
      username: '',
      email: '',
      date_from: '',
      date_to: '',
      amount_min: '',
      amount_max: ''
    };
    setFilters(resetFilters);
    fetchTransactions({ page: 1, limit: pagination.per_page, filters: resetFilters });
  };

  const handlePageChange = (page) => {
    if (page >= 1 && page <= pagination.last_page) {
      setPagination(prev => ({ ...prev, current_page: page }));
      fetchTransactions({ page, limit: pagination.per_page, filters });
    }
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 2
    }).format(amount || 0);
  };

  const formatDate = (dateString) => {
    try {
      const date = new Date(dateString);
      if (isNaN(date.getTime())) return 'N/A';
      return date.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit'
      });
    } catch (error) {
      return 'Invalid Date';
    }
  };

  const getPageNumbers = () => {
    const delta = 2;
    const pages = [];
    const lastPage = pagination.last_page;
    const current = pagination.current_page;

    for (let i = 1; i <= lastPage; i++) {
      if (i === 1 || i === lastPage || (i >= current - delta && i <= current + delta)) {
        pages.push(i);
      } else if (pages[pages.length - 1] !== '...') {
        pages.push('...');
      }
    }
    return pages;
  };

  return (
    <div className="min-h-screen bg-[#060a14] text-ink p-4 md:p-6 font-sans antialiased">
      <div className="relative max-w-[1600px] mx-auto space-y-6">

        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 p-6 rounded-3xl bg-[#070b16] border border-white/10 shadow-2xl">
          <div className="flex items-center gap-3.5">
            <div className="w-12 h-12 rounded-2xl bg-bull/15 border border-bull/30 flex items-center justify-center text-bull-light shadow-[0_0_15px_rgba(0,240,255,0.2)]">
              <Award className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-xl sm:text-2xl font-heading font-black text-ink uppercase tracking-tight">
                Reward Transactions
              </h1>
              <p className="text-muted text-xs font-mono uppercase tracking-widest mt-0.5">Monitor and manage all reward transactions</p>
            </div>
          </div>
          <div className="flex gap-3 font-mono text-xs">
            <button
              onClick={handleRefresh}
              disabled={refreshing}
              className="group flex items-center gap-2 px-5 py-3 bg-[#060a14] hover:bg-white/5 border border-white/10 rounded-2xl text-bull-light font-bold transition-all disabled:opacity-50 cursor-pointer shadow-lg"
            >
              <RefreshCw className={`w-3.5 h-3.5 text-bull-light transition-transform duration-500 ${refreshing ? 'animate-spin' : 'group-hover:rotate-180'}`} />
              <span>{refreshing ? 'Refreshing...' : 'Refresh'}</span>
            </button>
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="group flex items-center gap-2 px-5 py-3 bg-gradient-to-r from-bull via-bull-light to-[#2f8bff] text-abyss font-heading font-black uppercase tracking-wider rounded-2xl hover:shadow-[0_0_20px_rgba(0,240,255,0.3)] transition-all cursor-pointer border-none"
            >
              <Filter className="w-3.5 h-3.5" />
              Filters
            </button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatsCard icon={DollarSign} title="Total Amount" value={formatCurrency(stats.totalAmount)} />
          <StatsCard icon={Activity} title="Total Transactions" value={stats.totalTransactions.toLocaleString()} />
          <StatsCard icon={TrendingUp} title="Average Amount" value={formatCurrency(stats.averageAmount)} />
          <StatsCard icon={Users} title="Unique Users" value={stats.uniqueUsers.toLocaleString()} />
        </div>

        {/* Filters Panel */}
        {showFilters && (
          <div className="rounded-3xl bg-[#070b16] border border-white/10 shadow-2xl overflow-hidden font-mono text-xs">
            <div className="flex items-center justify-between p-5 border-b border-white/10 bg-[#060a14]">
              <div className="flex items-center gap-2">
                <Filter className="w-4 h-4 text-bull-light" />
                <h3 className="text-sm font-heading font-black text-ink uppercase tracking-tight">Advanced Filters</h3>
              </div>
              <button onClick={() => setShowFilters(false)} className="p-1 hover:bg-white/5 rounded-xl transition-colors bg-transparent border-none cursor-pointer text-muted">
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 p-6">
              <div>
                <label className="block text-[10px] font-bold text-muted uppercase tracking-wider mb-1.5">Username</label>
                <input
                  type="text"
                  value={filters.username}
                  onChange={(e) => handleFilterChange('username', e.target.value)}
                  placeholder="Search by username"
                  className="w-full px-4 py-3 bg-[#060a14] border border-white/10 rounded-2xl text-ink placeholder:text-muted/40 outline-none focus:border-bull-light"
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold text-muted uppercase tracking-wider mb-1.5">Email</label>
                <input
                  type="email"
                  value={filters.email}
                  onChange={(e) => handleFilterChange('email', e.target.value)}
                  placeholder="Search by email"
                  className="w-full px-4 py-3 bg-[#060a14] border border-white/10 rounded-2xl text-ink placeholder:text-muted/40 outline-none focus:border-bull-light"
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold text-muted uppercase tracking-wider mb-1.5">Date From</label>
                <input
                  type="date"
                  value={filters.date_from}
                  onChange={(e) => handleFilterChange('date_from', e.target.value)}
                  className="w-full px-4 py-3 bg-[#060a14] border border-white/10 rounded-2xl text-ink outline-none focus:border-bull-light cursor-pointer"
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold text-muted uppercase tracking-wider mb-1.5">Date To</label>
                <input
                  type="date"
                  value={filters.date_to}
                  onChange={(e) => handleFilterChange('date_to', e.target.value)}
                  className="w-full px-4 py-3 bg-[#060a14] border border-white/10 rounded-2xl text-ink outline-none focus:border-bull-light cursor-pointer"
                />
              </div>
            </div>

            <div className="flex justify-end gap-3 p-5 border-t border-white/10 bg-[#060a14]">
              <button
                onClick={applyFilters}
                className="px-6 py-3 bg-gradient-to-r from-bull via-bull-light to-[#2f8bff] text-abyss font-heading font-black uppercase tracking-wider rounded-2xl hover:shadow-[0_0_20px_rgba(0,240,255,0.3)] transition-all border-none cursor-pointer"
              >
                Apply Filters
              </button>
              <button
                onClick={handleResetFilters}
                className="px-6 py-3 bg-[#070b16] border border-white/10 rounded-2xl text-muted hover:text-ink font-bold transition-all cursor-pointer"
              >
                Reset All
              </button>
            </div>
          </div>
        )}

        {/* Transactions Table */}
        <div className="rounded-3xl bg-[#070b16] border border-white/10 shadow-2xl overflow-hidden font-mono text-xs">
          <div className="p-5 border-b border-white/10 bg-[#060a14]">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <div className="flex items-center gap-2">
                <Activity className="w-5 h-5 text-bull-light" />
                <h2 className="text-base font-heading font-black text-ink uppercase tracking-tight">Recent Transactions</h2>
                <span className="px-3 py-1 text-xs font-bold rounded-full bg-bull/15 border border-bull/30 text-bull-light">
                  {pagination.total} total
                </span>
              </div>
              <div className="text-xs text-muted font-bold">
                Showing {pagination.from || 0} to {pagination.to || 0} of {pagination.total || 0} results
              </div>
            </div>
          </div>

          {loading ? (
            <div className="flex items-center justify-center py-16">
              <div className="w-12 h-12 border-4 border-bull/20 border-t-bull-light rounded-full animate-spin"></div>
            </div>
          ) : error ? (
            <div className="flex items-center justify-center py-16">
              <div className="text-center">
                <AlertCircle className="w-10 h-10 text-bear mx-auto mb-3" />
                <h3 className="text-base font-heading font-black text-ink mb-2">Error Loading Data</h3>
                <p className="text-xs text-bear mb-4 font-semibold">{error}</p>
                <button
                  onClick={() => fetchTransactions({ page: 1, limit: pagination.per_page, filters })}
                  className="px-5 py-2.5 bg-bear text-white font-heading font-black rounded-xl uppercase tracking-wider border-none cursor-pointer"
                >
                  Try Again
                </button>
              </div>
            </div>
          ) : transactions.length === 0 ? (
            <div className="text-center py-16 text-muted">
              <p className="text-base font-bold">No transactions found</p>
            </div>
          ) : (
            <>
              <div className="overflow-x-auto custom-scrollbar">
                <table className="w-full">
                  <thead className="bg-[#060a14] border-b border-white/10 text-muted text-[10px] uppercase tracking-widest font-bold">
                    <tr>
                      <th className="px-5 py-4 border-r border-white/5">ID</th>
                      <th className="px-5 py-4 border-r border-white/5">User Details</th>
                      <th className="px-5 py-4 border-r border-white/5">Amount</th>
                      <th className="px-5 py-4 border-r border-white/5">Status</th>
                      <th className="px-5 py-4">Date Created</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5 bg-[#070b16]">
                    {transactions.map((transaction, idx) => (
                      <tr key={transaction.id || idx} className="hover:bg-white/[0.02] transition-colors">
                        <td className="px-5 py-3.5 whitespace-nowrap border-r border-white/5 font-bold text-[#4fd8ff]">
                          #{transaction.id}
                        </td>
                        <td className="px-5 py-3.5 border-r border-white/5">
                          <div>
                            <div className="text-xs font-bold text-ink">{transaction.username || 'N/A'}</div>
                            <div className="text-[10px] text-muted">{transaction.email || 'N/A'}</div>
                          </div>
                        </td>
                        <td className="px-5 py-3.5 whitespace-nowrap border-r border-white/5 font-black text-[#4fd8ff]">
                          {formatCurrency(transaction.amount)}
                        </td>
                        <td className="px-5 py-3.5 whitespace-nowrap border-r border-white/5">
                          <StatusBadge status="completed" />
                        </td>
                        <td className="px-5 py-3.5 whitespace-nowrap text-muted font-semibold">
                          {formatDate(transaction.createdAt)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Pagination */}
              {pagination.last_page > 1 && (
                <div className="border-t border-white/10 bg-[#060a14] px-5 py-4">
                  <div className="flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-muted">
                    <div className="font-bold">
                      Page {pagination.current_page} of {pagination.last_page}
                    </div>
                    <div className="flex items-center gap-1">
                      <button
                        onClick={() => handlePageChange(pagination.current_page - 1)}
                        disabled={pagination.current_page <= 1}
                        className="p-2 rounded-xl border border-white/10 hover:border-bull-light disabled:opacity-40 disabled:cursor-not-allowed transition-all cursor-pointer text-muted"
                      >
                        <ChevronLeft className="w-4 h-4 text-bull-light" />
                      </button>

                      {getPageNumbers().map((page, idx) => (
                        <button
                          key={idx}
                          onClick={() => typeof page === 'number' && handlePageChange(page)}
                          disabled={typeof page !== 'number'}
                          className={`px-3.5 py-1.5 rounded-xl text-xs font-black transition-all border-none cursor-pointer ${page === pagination.current_page
                              ? 'bg-gradient-to-r from-bull via-bull-light to-[#2f8bff] text-abyss shadow-lg'
                              : typeof page === 'number'
                                ? 'text-muted hover:text-ink bg-[#060a14] border border-white/10'
                                : 'text-muted cursor-default'
                            }`}
                        >
                          {page}
                        </button>
                      ))}

                      <button
                        onClick={() => handlePageChange(pagination.current_page + 1)}
                        disabled={pagination.current_page >= pagination.last_page}
                        className="p-2 rounded-xl border border-white/10 hover:border-bull-light disabled:opacity-40 disabled:cursor-not-allowed transition-all cursor-pointer text-muted"
                      >
                        <ChevronRight className="w-4 h-4 text-bull-light" />
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default RewardTransactions;