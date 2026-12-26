import React, { useState, useEffect } from 'react';
import { AlertCircle, Activity, RefreshCw, Search, Filter, X, Calendar, User, FileText, ChevronDown, ChevronUp, Server, Clock, Globe, Database } from 'lucide-react';
import api from '../../../services/api/axiosInstance';

export default function ActivityLogDashboard() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [userIdFilter, setUserIdFilter] = useState('');
  const [actionTypeFilter, setActionTypeFilter] = useState('');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [expandedRow, setExpandedRow] = useState(null);
  const [refreshing, setRefreshing] = useState(false);

  const fetchData = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await api.get('/activity');
      setData(response.data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleRefresh = async () => {
    setRefreshing(true);
    await fetchData();
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    try {
      const date = new Date(dateString);
      if (isNaN(date.getTime())) return 'N/A';
      return date.toLocaleString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit'
      });
    } catch {
      return 'N/A';
    }
  };

  const getActionBadgeColor = (action) => {
    switch (action) {
      case 'CREATE':
        return 'bg-emerald-500/10 text-emerald-300 border-emerald-400/30';
      case 'UPDATE':
        return 'bg-amber-500/10 text-amber-300 border-amber-400/30';
      case 'DELETE':
        return 'bg-rose-500/10 text-rose-300 border-rose-400/30';
      default:
        return 'bg-cyan-500/10 text-cyan-300 border-cyan-400/30';
    }
  };

  const clearFilters = () => {
    setSearchTerm('');
    setUserIdFilter('');
    setActionTypeFilter('');
    setStartDate('');
    setEndDate('');
  };

  const filteredData = data?.data?.filter(activity => {
    const searchLower = searchTerm.toLowerCase();
    const matchesSearch = searchTerm === '' ||
      activity.description?.toLowerCase().includes(searchLower) ||
      activity.ip_address?.toLowerCase().includes(searchLower) ||
      JSON.stringify(activity.metadata).toLowerCase().includes(searchLower);

    const matchesUserId = userIdFilter === '' ||
      activity.user_id?.toString() === userIdFilter;

    const matchesActionType = actionTypeFilter === '' ||
      activity.action_type === actionTypeFilter;

    const activityDate = new Date(activity.created_at);
    const matchesStartDate = startDate === '' ||
      activityDate >= new Date(startDate);
    const matchesEndDate = endDate === '' ||
      activityDate <= new Date(endDate + 'T23:59:59');

    return matchesSearch && matchesUserId && matchesActionType &&
      matchesStartDate && matchesEndDate;
  }) || [];

  const uniqueUserIds = [...new Set(data?.data?.map(a => a.user_id) || [])];
  const uniqueActionTypes = [...new Set(data?.data?.map(a => a.action_type) || [])];

  const getChangesFromRequestBody = (activity) => {
    const requestBody = activity.metadata?.requestBody;
    if (!requestBody) return null;

    return Object.entries(requestBody).map(([key, value]) => ({
      field: key,
      value: typeof value === 'object' ? JSON.stringify(value) : value
    }));
  };

  if (loading && !refreshing) {
    return (
      <div className="min-h-screen bg-[#05070e] text-slate-200 flex items-center justify-center p-4 font-mono text-xs">
        <div className="nw-glass-card flex flex-col items-center gap-3 px-8 py-8 rounded-3xl border border-white/10">
          <div className="w-12 h-12 border-4 border-white/10 border-t-cyan-400 rounded-full animate-spin"></div>
          <p className="text-slate-400 font-bold uppercase tracking-widest mt-2">Loading activity logs...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-[#05070e] text-slate-200 flex items-center justify-center p-4 font-mono text-xs">
        <div className="nw-glass-card rounded-3xl border border-rose-500/30 p-6 sm:p-8 max-w-md w-full text-center">
          <AlertCircle className="w-10 h-10 text-rose-400 mx-auto mb-3" />
          <h3 className="text-base font-extrabold text-slate-100 mb-2">Error Loading Data</h3>
          <p className="text-xs text-rose-400 mb-6 font-semibold">{error}</p>
          <button
            onClick={fetchData}
            className="w-full bg-rose-500/15 text-rose-300 hover:bg-rose-500/25 font-extrabold py-3 px-4 rounded-2xl uppercase tracking-wider border border-rose-400/30 cursor-pointer transition-all"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#05070e] text-slate-200 p-4 sm:p-6 lg:p-8 font-sans antialiased">
      <div className="relative max-w-[1600px] mx-auto space-y-6">

        {/* Slim Command Strip */}
        <div className="nw-glass flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 px-5 py-4 rounded-2xl border border-white/10 relative overflow-hidden">
          <div
            className="absolute left-0 top-0 bottom-0 w-1"
            style={{ background: "linear-gradient(180deg, var(--nw-accent-primary), var(--nw-accent-secondary))" }}
          />
          <div className="flex items-center gap-3.5 pl-2">
            <div
              className="w-11 h-11 rounded-xl flex items-center justify-center text-slate-950 shrink-0"
              style={{ background: "linear-gradient(135deg, var(--nw-accent-primary), var(--nw-accent-secondary))" }}
            >
              <Activity className="w-5 h-5" />
            </div>
            <div>
              <h1 className="text-xl sm:text-2xl font-black uppercase tracking-tight nw-text-gradient">
                Activity Log Dashboard
              </h1>
              <p className="text-slate-400 text-[11px] font-mono uppercase tracking-widest">
                Monitor system and user events
              </p>
            </div>
          </div>
          <button
            onClick={handleRefresh}
            disabled={refreshing}
            className="group flex items-center gap-2 px-4 py-2.5 bg-gradient-to-r from-cyan-400 via-indigo-400 to-amber-400 hover:opacity-95 border-none rounded-xl text-slate-950 font-mono font-black text-xs uppercase tracking-wider transition-all disabled:opacity-50 cursor-pointer"
          >
            <RefreshCw className={`w-3.5 h-3.5 transition-transform duration-500 ${refreshing ? 'animate-spin' : 'group-hover:rotate-180'}`} />
            <span>{refreshing ? 'Syncing...' : 'Refresh'}</span>
          </button>
        </div>

        {/* Unified 4-Column Hairline Stats Strip */}
        <div className="nw-glow-border nw-glass rounded-3xl overflow-hidden grid grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-white/[0.08] font-mono text-xs">
          <div className="p-5">
            <p className="text-slate-400 text-[10px] font-bold uppercase tracking-wider mb-1">Total Activities</p>
            <p className="text-2xl font-black text-slate-100">{data?.pagination?.total || 0}</p>
          </div>
          <div className="p-5">
            <p className="text-slate-400 text-[10px] font-bold uppercase tracking-wider mb-1">Filtered Results</p>
            <p className="text-2xl font-black text-cyan-300">{filteredData.length}</p>
          </div>
          <div className="p-5">
            <p className="text-slate-400 text-[10px] font-bold uppercase tracking-wider mb-1">Unique Users</p>
            <p className="text-2xl font-black text-indigo-300">{uniqueUserIds.length}</p>
          </div>
          <div className="p-5">
            <p className="text-slate-400 text-[10px] font-bold uppercase tracking-wider mb-1">Action Types</p>
            <p className="text-2xl font-black text-amber-300">{uniqueActionTypes.length}</p>
          </div>
        </div>

        {/* Filters Panel */}
        <div className="nw-glass-card rounded-3xl border border-white/10 p-5 font-mono text-xs">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <Filter className="w-4 h-4 text-cyan-400" />
              <h2 className="text-xs font-bold uppercase tracking-wider text-slate-100">Filters</h2>
            </div>
            {(searchTerm || userIdFilter || actionTypeFilter || startDate || endDate) && (
              <button
                onClick={clearFilters}
                className="flex items-center gap-1 text-[10px] text-rose-400 font-bold uppercase tracking-wider hover:underline bg-transparent border-none cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
                Clear All
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-3">
            {/* Search */}
            <div className="relative">
              <Search className="absolute left-3.5 top-1/2 transform -translate-y-1/2 w-4 h-4 text-cyan-400/70" />
              <input
                type="text"
                placeholder="Search..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 bg-[#070b16] border border-white/10 rounded-2xl text-slate-100 font-bold placeholder:text-slate-500 outline-none focus:border-cyan-400/50"
              />
            </div>

            {/* User ID Filter */}
            <div className="relative">
              <User className="absolute left-3.5 top-1/2 transform -translate-y-1/2 w-4 h-4 text-cyan-400/70" />
              <select
                value={userIdFilter}
                onChange={(e) => setUserIdFilter(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 bg-[#070b16] border border-white/10 rounded-2xl text-slate-100 font-bold outline-none focus:border-cyan-400/50 cursor-pointer appearance-none"
              >
                <option value="" className="bg-[#0b101d]">All Users</option>
                {uniqueUserIds.map(id => (
                  <option key={id} value={id} className="bg-[#0b101d]">User {id}</option>
                ))}
              </select>
            </div>

            {/* Action Type Filter */}
            <div className="relative">
              <FileText className="absolute left-3.5 top-1/2 transform -translate-y-1/2 w-4 h-4 text-cyan-400/70" />
              <select
                value={actionTypeFilter}
                onChange={(e) => setActionTypeFilter(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 bg-[#070b16] border border-white/10 rounded-2xl text-slate-100 font-bold outline-none focus:border-cyan-400/50 cursor-pointer appearance-none"
              >
                <option value="" className="bg-[#0b101d]">All Actions</option>
                {uniqueActionTypes.map(type => (
                  <option key={type} value={type} className="bg-[#0b101d]">{type}</option>
                ))}
              </select>
            </div>

            {/* Start Date */}
            <div className="relative">
              <Calendar className="absolute left-3.5 top-1/2 transform -translate-y-1/2 w-4 h-4 text-cyan-400/70" />
              <input
                type="date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 bg-[#070b16] border border-white/10 rounded-2xl text-slate-100 font-bold outline-none focus:border-cyan-400/50 cursor-pointer"
              />
            </div>

            {/* End Date */}
            <div className="relative">
              <Calendar className="absolute left-3.5 top-1/2 transform -translate-y-1/2 w-4 h-4 text-cyan-400/70" />
              <input
                type="date"
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 bg-[#070b16] border border-white/10 rounded-2xl text-slate-100 font-bold outline-none focus:border-cyan-400/50 cursor-pointer"
              />
            </div>
          </div>
        </div>

        {/* Chronological Audit Timeline Stream */}
        <div className="font-mono text-xs">
          {filteredData.length === 0 ? (
            <div className="nw-glass-card rounded-3xl border border-white/10 px-5 py-16 text-center text-slate-400 font-bold">
              No activities found matching your filters
            </div>
          ) : (
            <div className="relative pl-6 sm:pl-8 space-y-4 before:content-[''] before:absolute before:left-2.5 sm:before:left-3 before:top-2 before:bottom-2 before:w-px before:bg-gradient-to-b before:from-cyan-400/60 before:via-indigo-500/40 before:to-transparent">
              {filteredData.map((activity) => (
                <div key={activity.id} className="relative">
                  {/* Timeline Node Dot */}
                  <span className="absolute -left-[22px] sm:-left-[26px] top-5 w-3 h-3 rounded-full bg-cyan-400 ring-4 ring-[#05070e] shadow-[0_0_12px_rgba(34,211,238,0.6)]" />

                  <div className="nw-glass-card rounded-2xl border border-white/10 hover:border-cyan-400/35 p-4 sm:p-5 transition-all space-y-3">
                    <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span className="font-bold text-cyan-300">#{activity.id}</span>
                        <span className="px-2.5 py-0.5 rounded-lg bg-white/[0.04] border border-white/10 font-bold text-slate-200">
                          User {activity.user_id}
                        </span>
                        <span className={`inline-flex px-2.5 py-0.5 text-[10px] font-bold rounded-lg border uppercase tracking-wider ${getActionBadgeColor(activity.action_type)}`}>
                          {activity.action_type}
                        </span>
                        <span className={`inline-flex px-2.5 py-0.5 text-[10px] font-bold rounded-lg border ${activity.metadata?.statusCode === 200 || activity.metadata?.statusCode === 201
                            ? 'bg-emerald-500/10 text-emerald-300 border-emerald-400/30'
                            : 'bg-rose-500/10 text-rose-300 border-rose-400/30'
                          }`}>
                          {activity.metadata?.statusCode || 'N/A'}
                        </span>
                      </div>

                      <div className="flex flex-wrap items-center gap-3 text-[11px] text-slate-400">
                        <span className="font-bold">IP: {activity.ip_address}</span>
                        <span>•</span>
                        <span>{formatDate(activity.created_at)}</span>
                        <button
                          onClick={() => setExpandedRow(expandedRow === activity.id ? null : activity.id)}
                          className="ml-auto lg:ml-2 px-3 py-1.5 rounded-xl bg-cyan-500/10 border border-cyan-400/25 text-cyan-300 hover:bg-cyan-500/20 transition-all flex items-center gap-1 font-bold cursor-pointer"
                        >
                          {expandedRow === activity.id ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                          <span className="text-[10px] uppercase">{expandedRow === activity.id ? 'Hide' : 'View'}</span>
                        </button>
                      </div>
                    </div>

                    <p className="text-slate-300 break-all leading-relaxed">
                      {activity.description}
                    </p>

                    {expandedRow === activity.id && (
                      <div className="pt-4 mt-2 border-t border-white/10 space-y-4">
                        <div>
                          <h4 className="text-xs font-bold text-slate-200 uppercase tracking-wider mb-2 flex items-center gap-2">
                            <Globe className="w-4 h-4 text-cyan-400" />
                            User Agent
                          </h4>
                          <p className="text-[10px] text-slate-400 bg-[#070b16] p-3 rounded-2xl border border-white/10 font-bold leading-relaxed">
                            {activity.user_agent}
                          </p>
                        </div>

                        {activity.metadata && (
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                              <h4 className="text-xs font-bold text-slate-200 uppercase tracking-wider mb-2 flex items-center gap-2">
                                <Server className="w-4 h-4 text-cyan-400" />
                                Request Info
                              </h4>
                              <div className="bg-[#070b16] p-3.5 rounded-2xl border border-white/10 space-y-1.5 text-xs">
                                <p><span className="text-slate-400 font-bold">Method:</span> <span className="text-amber-300 font-bold">{activity.metadata.method}</span></p>
                                <p><span className="text-slate-400 font-bold">Path:</span> <span className="text-slate-200 font-bold">{activity.metadata.path}</span></p>
                                <p><span className="text-slate-400 font-bold">Status:</span> <span className="text-emerald-400 font-bold">{activity.metadata.statusCode}</span></p>
                              </div>
                            </div>

                            {activity.metadata.requestBody && (
                              <div>
                                <h4 className="text-xs font-bold text-slate-200 uppercase tracking-wider mb-2">Changes Made</h4>
                                <div className="bg-[#070b16] p-3.5 rounded-2xl border border-white/10 text-xs">
                                  <div className="space-y-2">
                                    {getChangesFromRequestBody(activity)?.map((change, idx) => (
                                      <div key={idx} className="flex items-start gap-2">
                                        <span className="text-slate-400 font-bold min-w-24">{change.field}:</span>
                                        <span className="text-cyan-300 font-bold break-all">{change.value}</span>
                                      </div>
                                    ))}
                                  </div>
                                </div>
                              </div>
                            )}
                          </div>
                        )}

                        {activity.metadata?.requestBody && (
                          <div>
                            <h4 className="text-xs font-bold text-slate-200 uppercase tracking-wider mb-2">Full Request Body (JSON)</h4>
                            <div className="bg-[#070b16] p-4 rounded-2xl border border-white/10 overflow-x-auto">
                              <pre className="text-[11px] text-cyan-300 font-bold tracking-wide leading-5">
                                {JSON.stringify(activity.metadata.requestBody, null, 2)}
                              </pre>
                            </div>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}