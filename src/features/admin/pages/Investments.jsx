import NotepadBinding from "../../../components/common/NotepadBinding";
import { useState, useEffect } from 'react';
import { Search, ChevronLeft, ChevronRight, TrendingUp, AlertCircle, Eye, Calendar, RefreshCw, Filter, X, User, Wallet, PieChart, Award } from 'lucide-react';
import api from "../../../services/api/axiosInstance";

export default function InvestmentDashboard() {
  const [investments, setInvestments] = useState([]);
  const [pagination, setPagination] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [limit, setLimit] = useState(10);
  const [search, setSearch] = useState('');
  const [searchInput, setSearchInput] = useState('');
  const [selectedInvestment, setSelectedInvestment] = useState(null);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    fetchInvestments();
  }, [currentPage, limit, search]);

  const fetchInvestments = async () => {
    try {
      setLoading(true);
      setError("");

      const params = {
        page: currentPage,
        limit: limit,
        ...(search && { search }),
      };

      const res = await api.get("/investments", { params });
      const result = res.data;

      if (result?.success) {
        setInvestments(result.data);
        setPagination(result.pagination);
      } else {
        throw new Error(result?.message || "Failed to fetch investments");
      }
    } catch (err) {
      const msg = err?.response?.data?.message || err?.response?.data?.error || err?.message || "Failed to fetch investments";
      setError(msg);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  const handleRefresh = async () => {
    setRefreshing(true);
    await fetchInvestments();
  };

  const handleSearch = (e) => {
    e.preventDefault();
    setSearch(searchInput);
    setCurrentPage(1);
  };

  const handleClearSearch = () => {
    setSearch('');
    setSearchInput('');
    setCurrentPage(1);
  };

  const handlePageChange = (newPage) => {
    if (newPage >= 1 && newPage <= pagination.totalPages) {
      setCurrentPage(newPage);
    }
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 2
    }).format(amount);
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const getStatusColor = (status) => {
    switch (status.toLowerCase()) {
      case 'active':
        return 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30';
      case 'completed':
        return 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30';
      case 'pending':
        return 'bg-[#4fd8ff]/10 text-[#4fd8ff] border-[#4fd8ff]/30';
      case 'cancelled':
        return 'bg-bear/15 text-bear border-bear/30';
      default:
        return 'bg-[#060a14] text-muted border-white/10';
    }
  };

  const totalInvestments = pagination?.total || 0;
  const totalInvested = investments.reduce((sum, inv) => sum + parseFloat(inv.invested_amount || 0), 0);
  const totalCurrentValue = investments.reduce((sum, inv) => sum + parseFloat(inv.current_value || 0), 0);
  const totalEarned = investments.reduce((sum, inv) => sum + parseFloat(inv.total_earned || 0), 0);

  const statsCards = [
    { title: "Total Investments", value: totalInvestments, icon: PieChart },
    { title: "Total Invested", value: formatCurrency(totalInvested), icon: Wallet },
    { title: "Current Value", value: formatCurrency(totalCurrentValue), icon: TrendingUp },
    { title: "Total Earned", value: formatCurrency(totalEarned), icon: Award },
  ];

  if (loading && investments.length === 0) {
    return (
      <div className="min-h-screen bg-[#060a14] flex items-center justify-center font-sans">
        <div className="flex flex-col items-center gap-4 bg-[#070b16] px-10 py-8 rounded-3xl border border-white/10">
          <div className="w-12 h-12 border-4 border-bull/20 border-t-bull-light rounded-full animate-spin"></div>
          <p className="text-muted text-xs font-mono uppercase tracking-widest font-bold">Loading investments...</p>
        </div>
      </div>
    );
  }

  if (error && investments.length === 0) {
    return (
      <div className="min-h-screen bg-[#060a14] flex items-center justify-center p-4 font-sans">
        <div className="bg-[#070b16] rounded-3xl border border-bear/30 p-8 max-w-md w-full shadow-2xl text-center">
          <AlertCircle className="w-12 h-12 text-bear mx-auto mb-4" />
          <h2 className="text-xl font-heading font-black text-ink mb-2">Error Loading Data</h2>
          <p className="text-xs font-mono text-muted mb-6">{error}</p>
          <button
            onClick={fetchInvestments}
            className="w-full bg-bear hover:bg-bear/80 text-white font-heading font-black py-3 px-4 rounded-2xl transition-all border-none cursor-pointer uppercase text-xs tracking-wider"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#060a14] text-ink p-4 md:p-6 font-sans antialiased">
      <div className="relative max-w-7xl mx-auto space-y-6">

        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 p-6 rounded-3xl bg-[#070b16] border border-white/10 shadow-2xl">
          <div className="flex items-center gap-3.5">
            <div className="w-12 h-12 rounded-2xl bg-bull/15 border border-bull/30 flex items-center justify-center text-bull-light shadow-[0_0_15px_rgba(0,240,255,0.2)]">
              <TrendingUp className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-xl sm:text-2xl font-heading font-black text-ink uppercase tracking-tight">
                Investment Management
              </h1>
              <p className="text-muted text-xs font-mono uppercase tracking-widest mt-0.5">Manage and monitor all investments</p>
            </div>
          </div>
          <button
            onClick={handleRefresh}
            disabled={refreshing}
            className="group flex items-center gap-2 px-5 py-3 bg-[#060a14] hover:bg-white/5 border border-white/10 rounded-2xl text-xs font-heading font-black uppercase tracking-wider text-bull-light transition-all disabled:opacity-50 cursor-pointer shadow-lg"
          >
            <RefreshCw className={`w-3.5 h-3.5 text-bull-light transition-transform duration-500 ${refreshing ? 'animate-spin' : 'group-hover:rotate-180'}`} />
            <span>{refreshing ? 'Refreshing...' : 'Refresh'}</span>
          </button>
        </div>

        {/* Search and Filters */}
        <div className="rounded-3xl bg-[#070b16] border border-white/10 p-5 shadow-2xl">
          <div className="flex flex-col md:flex-row gap-4 font-mono text-xs">
            <form onSubmit={handleSearch} className="flex-1 flex gap-2">
              <div className="relative flex-1">
                <Search className="absolute left-3.5 top-1/2 transform -translate-y-1/2 text-muted w-4 h-4" />
                <input
                  type="text"
                  placeholder="Search by name, email, or plan..."
                  value={searchInput}
                  onChange={(e) => setSearchInput(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 bg-[#060a14] border border-white/10 rounded-2xl text-ink placeholder:text-muted/40 outline-none focus:border-bull-light transition-all font-bold"
                />
              </div>
              <button
                type="submit"
                className="px-6 py-3 bg-gradient-to-r from-bull via-bull-light to-[#2f8bff] text-abyss font-heading font-black rounded-2xl hover:shadow-[0_0_20px_rgba(0,240,255,0.3)] transition-all border-none cursor-pointer uppercase tracking-wider"
              >
                Search
              </button>
            </form>

            <div className="flex items-center gap-3">
              <label className="text-xs text-muted font-bold whitespace-nowrap uppercase">Per page:</label>
              <select
                value={limit}
                onChange={(e) => {
                  setLimit(parseInt(e.target.value));
                  setCurrentPage(1);
                }}
                className="px-3.5 py-3 bg-[#060a14] border border-white/10 rounded-2xl text-ink outline-none focus:border-bull-light cursor-pointer font-bold"
              >
                <option value="10" className="bg-[#070b16] text-ink">10</option>
                <option value="25" className="bg-[#070b16] text-ink">25</option>
                <option value="50" className="bg-[#070b16] text-ink">50</option>
                <option value="100" className="bg-[#070b16] text-ink">100</option>
              </select>
            </div>
          </div>

          {search && (
            <div className="mt-3 flex items-center gap-2 font-mono text-xs">
              <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-bull/15 border border-bull/30">
                <Filter className="w-3 h-3 text-bull-light" />
                <span className="text-muted">Searching for: <span className="text-[#4fd8ff] font-bold">{search}</span></span>
              </div>
              <button
                onClick={handleClearSearch}
                className="text-muted hover:text-ink transition-colors flex items-center gap-1 bg-transparent border-none cursor-pointer font-bold"
              >
                <X className="w-3 h-3" />
                Clear
              </button>
            </div>
          )}
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 font-mono text-xs">
          {statsCards.map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <div key={idx} className="rounded-3xl bg-[#070b16] border border-white/10 p-5 shadow-xl">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-muted font-bold uppercase tracking-wider mb-1">{stat.title}</p>
                    <p className="text-2xl font-black text-ink">{stat.value}</p>
                  </div>
                  <div className="w-10 h-10 rounded-2xl bg-bull/15 border border-bull/30 flex items-center justify-center text-bull-light">
                    <Icon className="w-5 h-5" />
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Table */}
        <div className="rounded-3xl bg-[#070b16] border border-white/10 overflow-hidden shadow-2xl font-mono text-xs">
          <div className="overflow-x-auto custom-scrollbar">
            <table className="w-full">
              <thead className="bg-[#060a14] border-b border-white/10 text-muted text-[10px] uppercase tracking-widest font-bold">
                <tr>
                  <th className="px-5 py-4 border-r border-white/5">ID</th>
                  <th className="px-5 py-4 border-r border-white/5">Investor</th>
                  <th className="px-5 py-4 border-r border-white/5">Plan</th>
                  <th className="px-5 py-4 border-r border-white/5">Invested</th>
                  <th className="px-5 py-4 border-r border-white/5">Current</th>
                  <th className="px-5 py-4 border-r border-white/5">Earned</th>
                  <th className="px-5 py-4 border-r border-white/5">ROI</th>
                  <th className="px-5 py-4 border-r border-white/5">Status</th>
                  <th className="px-5 py-4 border-r border-white/5">Start Date</th>
                  <th className="px-5 py-4 text-center">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 bg-[#070b16]">
                {loading ? (
                  <tr>
                    <td colSpan="10" className="px-5 py-16 text-center">
                      <div className="w-12 h-12 border-4 border-bull/20 border-t-bull-light rounded-full animate-spin mx-auto"></div>
                      <p className="text-muted text-xs mt-3 font-bold uppercase tracking-widest">Loading...</p>
                    </td>
                  </tr>
                ) : investments.length === 0 ? (
                  <tr>
                    <td colSpan="10" className="px-5 py-16 text-center text-muted">
                      <p className="text-base font-bold">No investments found</p>
                    </td>
                  </tr>
                ) : (
                  investments.map((investment) => (
                    <tr key={investment.id} className="hover:bg-white/[0.02] transition-colors">
                      <td className="px-5 py-3.5 whitespace-nowrap border-r border-white/5 font-bold text-[#4fd8ff]">
                        #{investment.id}
                      </td>
                      <td className="px-5 py-3.5 border-r border-white/5">
                        <div className="text-xs">
                          <div className="font-bold text-ink">{investment.user_name}</div>
                          <div className="text-muted text-[10px]">{investment.user_email}</div>
                          <div className="text-muted text-[10px]">{investment.user_phone}</div>
                        </div>
                      </td>
                      <td className="px-5 py-3.5 border-r border-white/5">
                        <div className="text-xs font-bold text-ink">{investment.plan_name}</div>
                        <div className="text-[10px] text-muted font-medium">
                          {formatCurrency(investment.min)} - {formatCurrency(investment.max)}
                        </div>
                      </td>
                      <td className="px-5 py-3.5 whitespace-nowrap border-r border-white/5 text-xs font-bold text-ink">
                        {formatCurrency(investment.invested_amount)}
                      </td>
                      <td className="px-5 py-3.5 whitespace-nowrap border-r border-white/5 text-xs font-black text-[#4fd8ff]">
                        {formatCurrency(investment.current_value)}
                      </td>
                      <td className="px-5 py-3.5 whitespace-nowrap border-r border-white/5 text-xs font-black text-emerald-400">
                        {formatCurrency(investment.total_earned)}
                      </td>
                      <td className="px-5 py-3.5 whitespace-nowrap border-r border-white/5 text-xs font-bold text-ink">
                        {investment.roi_percentage}%
                      </td>
                      <td className="px-5 py-3.5 whitespace-nowrap border-r border-white/5">
                        <span className={`inline-flex px-3 py-1 text-[10px] font-bold uppercase tracking-wider rounded-xl border ${getStatusColor(investment.status)}`}>
                          {investment.status.charAt(0).toUpperCase() + investment.status.slice(1)}
                        </span>
                      </td>
                      <td className="px-5 py-3.5 whitespace-nowrap border-r border-white/5 text-xs text-muted font-semibold">
                        {formatDate(investment.start_date)}
                      </td>
                      <td className="px-5 py-3.5 whitespace-nowrap text-center">
                        <button
                          onClick={() => setSelectedInvestment(investment)}
                          className="text-bull-light hover:underline font-bold inline-flex items-center gap-1 bg-transparent border-none cursor-pointer"
                        >
                          <Eye className="w-4 h-4" />
                          View
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          {pagination && pagination.totalPages > 1 && (
            <div className="px-5 py-4 border-t border-white/10 bg-[#060a14] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div className="text-xs text-muted font-bold">
                Showing {((currentPage - 1) * limit) + 1} to {Math.min(currentPage * limit, pagination.total)} of {pagination.total} results
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => handlePageChange(currentPage - 1)}
                  disabled={currentPage === 1}
                  className="p-2 rounded-xl border border-white/10 hover:border-bull-light disabled:opacity-40 disabled:cursor-not-allowed transition-all cursor-pointer text-muted"
                >
                  <ChevronLeft className="w-4 h-4 text-bull-light" />
                </button>

                <div className="flex items-center gap-1">
                  {[...Array(pagination.totalPages)].map((_, i) => {
                    const page = i + 1;
                    if (
                      page === 1 ||
                      page === pagination.totalPages ||
                      (page >= currentPage - 1 && page <= currentPage + 1)
                    ) {
                      return (
                        <button
                          key={page}
                          onClick={() => handlePageChange(page)}
                          className={`px-3.5 py-1.5 rounded-xl text-xs font-black transition-all border-none cursor-pointer ${currentPage === page
                              ? 'bg-gradient-to-r from-bull via-bull-light to-[#2f8bff] text-abyss shadow-lg'
                              : 'text-muted hover:text-ink bg-[#060a14] border border-white/10'
                            }`}
                        >
                          {page}
                        </button>
                      );
                    } else if (page === currentPage - 2 || page === currentPage + 2) {
                      return <span key={page} className="px-1 text-muted">...</span>;
                    }
                    return null;
                  })}
                </div>

                <button
                  onClick={() => handlePageChange(currentPage + 1)}
                  disabled={currentPage === pagination.totalPages}
                  className="p-2 rounded-xl border border-white/10 hover:border-bull-light disabled:opacity-40 disabled:cursor-not-allowed transition-all cursor-pointer text-muted"
                >
                  <ChevronRight className="w-4 h-4 text-bull-light" />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Detail Modal */}
      {selectedInvestment && (
        <div className="kx-overlay kx-overlay--detail fixed inset-0 bg-[#060a14]/80 backdrop-blur-md flex items-center justify-center p-4 z-50" onClick={() => setSelectedInvestment(null)}>
          <div className="kx-notepad-host bg-[#070b16] rounded-3xl shadow-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto border border-white/10 font-mono text-xs" onClick={(e) => e.stopPropagation()}>
<NotepadBinding />
            <div className="bg-[#060a14] p-6 border-b border-white/10 flex justify-between items-start">
              <div>
                <h2 className="text-lg font-heading font-black uppercase tracking-tight text-ink">Investment Details</h2>
                <p className="text-muted text-xs mt-0.5">ID: #{selectedInvestment.id}</p>
              </div>
              <button
                onClick={() => setSelectedInvestment(null)}
                className="w-8 h-8 rounded-full bg-white/5 border border-white/10 hover:border-bull-light flex items-center justify-center text-muted hover:text-ink transition-all cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 space-y-6">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div className="bg-[#060a14] rounded-2xl p-4 border border-white/10">
                  <p className="text-[10px] text-muted font-bold uppercase mb-1">Invested Amount</p>
                  <p className="text-lg font-black text-ink">{formatCurrency(selectedInvestment.invested_amount)}</p>
                </div>
                <div className="bg-[#060a14] rounded-2xl p-4 border border-white/10">
                  <p className="text-[10px] text-muted font-bold uppercase mb-1">Current Value</p>
                  <p className="text-lg font-black text-[#4fd8ff]">{formatCurrency(selectedInvestment.current_value)}</p>
                </div>
                <div className="bg-[#060a14] rounded-2xl p-4 border border-white/10">
                  <p className="text-[10px] text-muted font-bold uppercase mb-1">Total Earned</p>
                  <p className="text-lg font-black text-emerald-400">{formatCurrency(selectedInvestment.total_earned)}</p>
                </div>
                <div className="bg-[#060a14] rounded-2xl p-4 border border-white/10">
                  <p className="text-[10px] text-muted font-bold uppercase mb-1">ROI Percentage</p>
                  <p className="text-lg font-black text-bull-light">{selectedInvestment.roi_percentage}%</p>
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <h3 className="text-xs font-heading font-black text-ink uppercase tracking-widest mb-3 flex items-center gap-2">
                    <PieChart className="w-4 h-4 text-bull-light" />
                    Plan Information
                  </h3>
                  <div className="grid grid-cols-2 gap-4 bg-[#060a14] border border-white/10 rounded-2xl p-4">
                    <div>
                      <p className="text-muted font-bold">Plan Name</p>
                      <p className="font-bold text-ink mt-1">{selectedInvestment.plan_name}</p>
                    </div>
                    <div>
                      <p className="text-muted font-bold">Investment Range</p>
                      <p className="font-bold text-[#4fd8ff] mt-1">
                        {formatCurrency(selectedInvestment.min)} - {formatCurrency(selectedInvestment.max)}
                      </p>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="text-xs font-heading font-black text-ink uppercase tracking-widest mb-3 flex items-center gap-2">
                    <User className="w-4 h-4 text-bull-light" />
                    Investor Information
                  </h3>
                  <div className="grid grid-cols-2 gap-4 bg-[#060a14] border border-white/10 rounded-2xl p-4">
                    <div>
                      <p className="text-muted font-bold">Name</p>
                      <p className="font-bold text-ink mt-1">{selectedInvestment.user_name}</p>
                    </div>
                    <div>
                      <p className="text-muted font-bold">Email</p>
                      <p className="font-bold text-ink mt-1">{selectedInvestment.user_email}</p>
                    </div>
                    <div>
                      <p className="text-muted font-bold">Phone</p>
                      <p className="font-bold text-ink mt-1">{selectedInvestment.user_phone}</p>
                    </div>
                    <div>
                      <p className="text-muted font-bold">User ID</p>
                      <p className="font-bold text-[#4fd8ff] mt-1">#{selectedInvestment.user_id}</p>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="text-xs font-heading font-black text-ink uppercase tracking-widest mb-3 flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-bull-light" />
                    Timeline
                  </h3>
                  <div className="grid grid-cols-2 gap-4 bg-[#060a14] border border-white/10 rounded-2xl p-4">
                    <div>
                      <p className="text-muted font-bold">Start Date</p>
                      <p className="font-bold text-ink mt-1">{formatDate(selectedInvestment.start_date)}</p>
                    </div>
                    <div>
                      <p className="text-muted font-bold">End Date</p>
                      <p className="font-bold text-ink mt-1">{formatDate(selectedInvestment.end_date)}</p>
                    </div>
                    <div>
                      <p className="text-muted font-bold">Last ROI Date</p>
                      <p className="font-bold text-ink mt-1">{formatDate(selectedInvestment.last_roi_date)}</p>
                    </div>
                    <div>
                      <p className="text-muted font-bold">Created At</p>
                      <p className="font-bold text-ink mt-1">{formatDate(selectedInvestment.created_at)}</p>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="text-xs font-heading font-black text-ink uppercase tracking-widest mb-3">Status</h3>
                  <span className={`inline-flex px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider rounded-xl border ${getStatusColor(selectedInvestment.status)}`}>
                    {selectedInvestment.status.charAt(0).toUpperCase() + selectedInvestment.status.slice(1)}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}