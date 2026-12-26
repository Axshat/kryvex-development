import React, { useState, useEffect } from 'react';
import { TrendingUp, TrendingDown, Users, DollarSign, Lock, Activity, AlertCircle } from 'lucide-react';

export default function TokenDashboard() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => { fetchData(); }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const token = localStorage.getItem('adminToken');
      const response = await fetch('http://localhost:8000/admin/dashboard', {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        }
      });
      const result = await response.json();
      if (result.success) setData(result.data);
      else throw new Error('Failed to fetch data');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return (
    <div className="bg-[#05070e] text-slate-200 flex items-center justify-center min-h-screen font-sans antialiased">
      <div className="text-center p-6 animate-pulse">
        <div className="w-12 h-12 border-4 border-cyan-400 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
        <p className="text-slate-400 text-sm font-bold tracking-widest uppercase">Loading Dashboard...</p>
      </div>
    </div>
  );

  if (error) return (
    <div className="min-h-screen bg-[#05070e] text-slate-200 flex items-center justify-center p-4 font-sans antialiased">
      <div className="nw-glass-card border border-rose-500/30 rounded-3xl p-6 w-full max-w-md text-center">
        <AlertCircle className="w-12 h-12 text-rose-400 mx-auto mb-3" />
        <p className="text-slate-100 font-bold text-lg mb-2">Connection Failure</p>
        <p className="text-rose-300 text-sm mb-4 font-semibold">{error}</p>
        <button onClick={fetchData} className="w-full bg-gradient-to-r from-cyan-400 via-indigo-400 to-amber-400 text-slate-950 font-black py-2.5 rounded-xl border-none cursor-pointer transition-all duration-200">
          Try Again
        </button>
      </div>
    </div>
  );

  const { userStats, financialStats, transactionStats, planStats, recentActivity } = data;

  const StatCard = ({ icon: Icon, label, value }) => (
    <div className="nw-glass-card border border-white/10 rounded-3xl p-5 sm:p-6 transition-all duration-300 hover:-translate-y-1 group relative overflow-hidden">
      <div className="flex justify-between mb-4 items-center">
        <div className="p-3 rounded-2xl border border-white/10 bg-cyan-500/10 text-cyan-300 transition-transform duration-300 group-hover:scale-105">
          <Icon className="w-6 h-6" />
        </div>
        <div className="text-[11px] font-mono font-bold px-2.5 py-1 rounded-full border border-emerald-400/30 bg-emerald-500/10 text-emerald-300 flex items-center gap-1">
          <TrendingUp className="w-3 h-3" /> Live
        </div>
      </div>
      <p className="text-slate-400 text-xs uppercase tracking-widest font-mono font-bold">{label}</p>
      <p className="text-slate-100 text-2xl sm:text-3xl font-black tracking-tight mt-1">{value ?? 'N/A'}</p>
    </div>
  );

  const TransactionRow = ({ tx }) => (
    <div className="flex flex-row justify-between items-center py-4 px-4 sm:px-5 hover:bg-white/[0.03] transition-colors border-b border-white/5 bg-transparent">
      <div className="min-w-0 pr-3 flex items-center gap-3">
        <div className="w-9 h-9 rounded-xl border border-cyan-400/30 bg-cyan-500/10 flex items-center justify-center text-cyan-300 font-bold text-xs flex-shrink-0">
          {tx.type?.substring(0, 2).toUpperCase()}
        </div>
        <div className="min-w-0">
          <p className="text-slate-100 font-bold capitalize truncate text-sm sm:text-base">{tx.type}</p>
          <p className="text-slate-400 text-xs truncate mt-0.5">{tx.username}</p>
        </div>
      </div>
      <div className="text-right flex-shrink-0 px-3">
        <p className="text-amber-300 font-bold text-sm sm:text-base">${parseFloat(tx.amount || 0).toLocaleString()}</p>
        <p className="text-slate-400 text-xs mt-0.5">{new Date(tx.created_at).toLocaleDateString()}</p>
      </div>
      <div className="flex-shrink-0 pl-1">
        <span className="text-xs font-bold bg-emerald-500/10 text-emerald-300 border border-emerald-400/30 px-3 py-1 rounded-lg uppercase tracking-wider">{tx.status}</span>
      </div>
    </div>
  );

  const PlanRow = ({ plan }) => (
    <div className="flex justify-between items-center py-4 px-4 sm:px-5 border-b border-white/5 hover:bg-white/[0.03] bg-transparent transition-colors">
      <div className="flex items-center gap-2">
        <div className="w-2 h-2 rounded-full bg-cyan-400" />
        <p className="text-slate-100 font-bold text-sm">{plan.name}</p>
      </div>
      <span className="text-cyan-300 font-bold text-xs sm:text-sm bg-cyan-500/10 border border-cyan-400/30 px-3 py-1 rounded-xl">{plan.users} users</span>
    </div>
  );

  const ActivityRow = ({ user }) => (
    <div className="flex justify-between items-center py-4 px-4 sm:px-5 border-b border-white/5 hover:bg-white/[0.03] bg-transparent transition-colors">
      <div className="min-w-0 pr-3 flex items-center gap-3">
        <div className="w-8 h-8 rounded-full border border-white/10 bg-white/[0.04] flex items-center justify-center text-slate-300 font-bold text-xs flex-shrink-0">
          {user.username?.substring(0, 2).toUpperCase()}
        </div>
        <div className="min-w-0">
          <p className="text-slate-100 text-sm font-bold truncate">{user.username}</p>
          <p className="text-slate-400 text-xs truncate mt-0.5">{user.email}</p>
        </div>
      </div>
      <p className="text-slate-400 text-xs flex-shrink-0 font-bold bg-white/[0.03] border border-white/10 px-2.5 py-1 rounded-lg">{new Date(user.created_at).toLocaleDateString()}</p>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#05070e] p-4 sm:p-6 lg:p-8 text-slate-200 font-sans antialiased">
      <div className="max-w-[1600px] mx-auto space-y-6">

        {/* Header Block */}
        <div className="nw-glow-border nw-glass p-6 rounded-3xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <span className="inline-block text-[10px] font-mono font-bold uppercase tracking-[0.22em] text-cyan-400/90 mb-1">
              TOKNIX Command Center
            </span>
            <h1 className="text-2xl sm:text-3xl font-black nw-text-gradient tracking-tight uppercase">Token Dashboard</h1>
            <p className="text-slate-400 text-xs sm:text-sm uppercase tracking-widest font-mono font-bold mt-1">Live Stats & Financial Analytics</p>
          </div>
          <div className="flex items-center gap-2 self-start sm:self-center px-3.5 py-2 rounded-2xl bg-emerald-500/10 border border-emerald-400/30">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400"></span>
            </span>
            <span className="text-xs font-mono font-bold text-emerald-300 uppercase tracking-wider">System Live</span>
          </div>
        </div>

        {/* Row 1 Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard icon={Users} label="Total Users" value={userStats?.totalUsers} />
          <StatCard icon={Activity} label="Active Users" value={userStats?.activeUsers} />
          <StatCard icon={DollarSign} label="Total Deposits" value={`$${parseFloat(financialStats?.totalDeposits?.total || 0).toLocaleString()}`} />
          <StatCard icon={Lock} label="Total Withdrawals" value={`$${parseFloat(financialStats?.totalWithdrawals?.total || 0).toLocaleString()}`} />
        </div>

        {/* Row 2 Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <StatCard icon={Activity} label="Blocked Users" value={userStats?.blockedUsers} />
          <StatCard icon={DollarSign} label="Total ROI Distributed" value={`$${parseFloat(financialStats?.totalROIDistributed?.total || 0).toLocaleString()}`} />
          <div className="sm:col-span-2 lg:col-span-1">
            <StatCard icon={Lock} label="Total Investments" value={`$${parseFloat(data?.investmentStats?.total || 0).toLocaleString()}`} />
          </div>
        </div>

        {/* Lists Content Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Membership Plans Container */}
          <div className="flex flex-col">
            <h2 className="text-base sm:text-lg font-bold text-slate-100 mb-3 tracking-tight uppercase">Membership Performance</h2>
            <div className="nw-glass-card border border-white/10 rounded-3xl overflow-hidden flex-1">
              <div className="flex flex-col">
                {planStats?.map((plan, i) => <PlanRow key={i} plan={plan} />)}
              </div>
            </div>
          </div>

          {/* Recent Signups Container */}
          <div className="flex flex-col">
            <h2 className="text-base sm:text-lg font-bold text-slate-100 mb-3 tracking-tight uppercase">New Registrations</h2>
            <div className="nw-glass-card border border-white/10 rounded-3xl overflow-hidden flex-1">
              <div className="flex flex-col">
                {recentActivity?.map((user, i) => <ActivityRow key={i} user={user} />)}
              </div>
            </div>
          </div>
        </div>

        {/* Recent Transactions Full Layout */}
        <div>
          <h2 className="text-base sm:text-lg font-bold text-slate-100 mb-3 tracking-tight uppercase">Recent Financial Ledger</h2>
          <div className="nw-glass-card border border-white/10 rounded-3xl overflow-hidden">
            <div className="flex flex-col">
              {transactionStats?.topTransactions?.map((tx, i) => <TransactionRow key={i} tx={tx} />)}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}