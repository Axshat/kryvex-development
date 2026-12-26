


import React, { useState, useEffect } from 'react';
import { Filter, ChevronDown, ChevronUp, Calendar, Loader2 } from 'lucide-react';
import { useSelector } from 'react-redux'

const TokenTransactions = () => {
    const [transactions, setTransactions] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const user_id = useSelector((state) => state.auth.auth.id)
    const [filters, setFilters] = useState({
        transaction_type: '',
        token_id: '',
        user_id,
        start_date: '',
        end_date: '',
        page: 1,
        limit: 10
    });
    const [pagination, setPagination] = useState({
        currentPage: 1,
        totalPages: 1,
        totalRecords: 0,
        limit: 10
    });
    const [showFilters, setShowFilters] = useState(false);
    const [tokens, setTokens] = useState([]);

    const transactionTypes = ['deposit', 'purchase', 'stake', 'unstake', 'reward', 'transfer'];

    useEffect(() => {
        fetchTokens();
    }, []);

    useEffect(() => {
        fetchTransactions();
    }, [filters.page]);

    const fetchTokens = async () => {
        try {
            const response = await fetch('/api/tokens', {
                headers: {
                    'Authorization': `Bearer ${localStorage.getItem('token')}`
                }
            });
            const data = await response.json();
            if (data.success) {
                setTokens(data.data || []);
            }
        } catch (err) {
            console.error('Error fetching tokens:', err);
        }
    };

    const fetchTransactions = async () => {
        setLoading(true);
        setError(null);

        try {
            const queryParams = new URLSearchParams();
            Object.entries(filters).forEach(([key, value]) => {
                if (value) queryParams.append(key, value);
            });

            const response = await fetch(`http://localhost:8000/token-transactions?${queryParams}`, {
                headers: {
                    'Authorization': `Bearer ${localStorage.getItem('token')}`
                }
            });

            const data = await response.json();

            if (data.success) {
                setTransactions(data.data);
                setPagination(data.pagination);
            } else {
                setError(data.message || 'Failed to fetch transactions');
            }
        } catch (err) {
            setError('An error occurred while fetching transactions');
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const handleFilterChange = (key, value) => {
        setFilters(prev => ({ ...prev, [key]: value, page: 1 }));
    };

    const handleApplyFilters = () => {
        fetchTransactions();
        setShowFilters(false);
    };

    const handleResetFilters = () => {
        setFilters({
            transaction_type: '',
            token_id: '',
            start_date: '',
            end_date: '',
            page: 1,
            limit: 10,
            user_id: user_id
        });
    };

    const handlePageChange = (newPage) => {
        setFilters(prev => ({ ...prev, page: newPage }));
    };

    const getTypeColor = (type) => {
        const colors = {
            deposit: 'bg-app-success-bg text-app-success border border-app-success/20',
            purchase: 'bg-app-gold-subtle text-app-gold border border-app-gold/15',
            stake: 'bg-app-surface-2 text-app-text-muted border border-app-border',
            unstake: 'bg-app-warning-bg text-app-warning border border-app-warning/20',
            reward: 'bg-app-gold-subtle text-app-gold border border-app-gold/15',
            transfer: 'bg-app-surface-2 text-app-text border border-app-border'
        };
        return colors[type] || 'bg-app-surface-2 text-app-text-muted border border-app-border';
    };

    const formatDate = (dateString) => {
        if (!dateString) return 'N/A';
        try {
            return new Date(dateString).toLocaleString('en-US', {
                year: 'numeric',
                month: 'short',
                day: 'numeric',
                hour: '2-digit',
                minute: '2-digit'
            });
        } catch {
            return 'Invalid Date';
        }
    };

    return (
        <div className="min-h-screen bg-app-canvas text-app-text p-4 md:p-6 rounded-3xl border border-app-border shadow-2xl relative overflow-hidden">
            {/* Animated Background Orbs */}
            <div className="fixed inset-0 overflow-hidden pointer-events-none">
                <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-app-gold-subtle rounded-full blur-3xl animate-pulse"></div>
                <div className="absolute bottom-0 left-0 w-[500px] h-[500px] rgba(212,175,55,0.02) rounded-full blur-3xl animate-pulse delay-1000"></div>
            </div>

            <div className="relative max-w-[1600px] mx-auto">
                <div className="rounded-2xl bg-app-surface border border-app-border shadow-xl overflow-hidden">
                    {/* Header */}
                    <div className="p-6 border-b border-app-border">
                        <div className="flex items-center justify-between flex-wrap gap-4">
                            <div className="flex items-center gap-3">
                                <div className="p-2.5 rounded-xl bg-app-gold-subtle border border-app-gold/15 text-app-gold">
                                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                                    </svg>
                                </div>
                                <div>
                                    <h1 className="text-2xl font-black text-app-text">
                                        Token Transactions
                                    </h1>
                                    <p className="text-sm text-app-text-muted mt-0.5 font-medium">
                                        {pagination.totalRecords} total transactions
                                    </p>
                                </div>
                            </div>
                            <button
                                onClick={() => setShowFilters(!showFilters)}
                                className="flex items-center gap-2 px-4 py-2 bg-app-gold text-app-on-gold hover:brightness-110 rounded-xl transition-all duration-300 shadow-md shadow-app-gold/15 cursor-pointer border border-app-gold/25 font-bold text-xs uppercase"
                            >
                                <Filter size={18} />
                                Filters
                                {showFilters ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                            </button>
                        </div>
                    </div>

                    {/* Filters Panel */}
                    {showFilters && (
                        <div className="p-6 bg-app-surface-2 border-b border-app-border">
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                                <div>
                                    <label className="block text-sm font-bold text-app-text-muted mb-2 uppercase tracking-wider text-[11px]">
                                        Transaction Type
                                    </label>
                                    <select
                                        value={filters.transaction_type}
                                        onChange={(e) => handleFilterChange('transaction_type', e.target.value)}
                                        className="w-full px-3 py-2 bg-app-surface border border-app-border rounded-xl text-app-text focus:border-app-gold-hover focus:ring-1 focus:ring-app-gold/10 outline-none"
                                    >
                                        <option value="" className="bg-app-surface text-app-text">All Types</option>
                                        {transactionTypes.map(type => (
                                            <option key={type} value={type} className="bg-app-surface text-app-text">
                                                {type.charAt(0).toUpperCase() + type.slice(1)}
                                            </option>
                                        ))}
                                    </select>
                                </div>

                                <div>
                                    <label className="block text-sm font-bold text-app-text-muted mb-2 uppercase tracking-wider text-[11px]">
                                        Token
                                    </label>
                                    <select
                                        value={filters.token_id}
                                        onChange={(e) => handleFilterChange('token_id', e.target.value)}
                                        className="w-full px-3 py-2 bg-app-surface border border-app-border rounded-xl text-app-text focus:border-app-gold-hover focus:ring-1 focus:ring-app-gold/10 outline-none"
                                    >
                                        <option value="" className="bg-app-surface text-app-text">All Tokens</option>
                                        {tokens.map(token => (
                                            <option key={token.id} value={token.id} className="bg-app-surface text-app-text">
                                                {token.name}
                                            </option>
                                        ))}
                                    </select>
                                </div>

                                <div>
                                    <label className="block text-sm font-bold text-app-text-muted mb-2 uppercase tracking-wider text-[11px]">
                                        Start Date
                                    </label>
                                    <input
                                        type="date"
                                        value={filters.start_date}
                                        onChange={(e) => handleFilterChange('start_date', e.target.value)}
                                        className="w-full px-3 py-2 bg-app-surface border border-app-border rounded-xl text-app-text focus:border-app-gold-hover focus:ring-1 focus:ring-app-gold/10 outline-none font-bold"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-bold text-app-text-muted mb-2 uppercase tracking-wider text-[11px]">
                                        End Date
                                    </label>
                                    <input
                                        type="date"
                                        value={filters.end_date}
                                        onChange={(e) => handleFilterChange('end_date', e.target.value)}
                                        className="w-full px-3 py-2 bg-app-surface border border-app-border rounded-xl text-app-text focus:border-app-gold-hover focus:ring-1 focus:ring-app-gold/10 outline-none font-bold"
                                    />
                                </div>
                            </div>

                            <div className="flex gap-3 mt-5">
                                <button
                                    onClick={handleApplyFilters}
                                    className="px-5 py-2 bg-app-gold text-app-on-gold hover:brightness-110 rounded-xl transition-all duration-300 shadow-md shadow-app-gold/10 cursor-pointer border border-app-gold/20 font-bold text-xs uppercase"
                                >
                                    Apply Filters
                                </button>
                                <button
                                    onClick={handleResetFilters}
                                    className="px-5 py-2 bg-app-surface border border-app-border text-app-text-muted rounded-xl hover:bg-app-surface-2 hover:text-app-text transition-all duration-300 cursor-pointer font-bold text-xs uppercase"
                                >
                                    Reset
                                </button>
                            </div>
                        </div>
                    )}

                    {/* Content */}
                    <div className="p-6">
                        {loading ? (
                            <div className="flex items-center justify-center py-12">
                                <Loader2 className="animate-spin text-app-gold" size={40} />
                            </div>
                        ) : error ? (
                            <div className="text-center py-12">
                                <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-app-danger-bg flex items-center justify-center border border-app-danger/15 text-app-danger">
                                    <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                    </svg>
                                </div>
                                <p className="text-app-danger font-bold">{error}</p>
                                <button
                                    onClick={fetchTransactions}
                                    className="mt-4 px-4 py-2 bg-app-gold text-app-on-gold rounded-xl hover:brightness-110 transition-all duration-300 shadow-md shadow-app-gold/10 cursor-pointer border border-app-gold/20 font-bold text-xs uppercase"
                                >
                                    Try Again
                                </button>
                            </div>
                        ) : transactions.length === 0 ? (
                            <div className="text-center py-12">
                                <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-app-surface-2 border border-app-border flex items-center justify-center text-app-text-muted">
                                    <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                                    </svg>
                                </div>
                                <p className="text-app-text-muted font-bold">No transactions found</p>
                            </div>
                        ) : (
                            <>
                                {/* Desktop Table */}
                                <div className="hidden md:block overflow-x-auto">
                                    <table className="w-full">
                                        <thead>
                                            <tr className="border-b border-app-border bg-app-surface-2">
                                                <th className="text-left py-3 px-4 text-xs font-semibold text-app-text-muted uppercase tracking-wider">#</th>
                                                <th className="text-left py-3 px-4 text-xs font-semibold text-app-text-muted uppercase tracking-wider">Type</th>
                                                <th className="text-left py-3 px-4 text-xs font-semibold text-app-text-muted uppercase tracking-wider">Token</th>
                                                <th className="text-right py-3 px-4 text-xs font-semibold text-app-text-muted uppercase tracking-wider">Amount</th>
                                                <th className="text-right py-3 px-4 text-xs font-semibold text-app-text-muted uppercase tracking-wider">USD Value</th>
                                                <th className="text-left py-3 px-4 text-xs font-semibold text-app-text-muted uppercase tracking-wider">Description</th>
                                                <th className="text-left py-3 px-4 text-xs font-semibold text-app-text-muted uppercase tracking-wider">Date</th>
                                            </tr>
                                        </thead>
                                        <tbody className="divide-y divide-app-border">
                                            {transactions.map((tx, index) => (
                                                <tr key={tx.id} className="hover:bg-app-surface-2/50 transition-all duration-300">
                                                    <td className="py-4 px-4 text-sm text-app-gold font-mono font-bold">
                                                        #{index + 1}
                                                    </td>
                                                    <td className="py-4 px-4">
                                                        <span className={`inline-flex px-2.5 py-1 rounded-full text-xs font-semibold border ${getTypeColor(tx.transaction_type)}`}>
                                                            {tx.transaction_type}
                                                        </span>
                                                    </td>
                                                    <td className="py-4 px-4 text-sm text-app-text font-bold">
                                                        {tx.token_name || `Token #${tx.token_id}`}
                                                    </td>
                                                    <td className="py-4 px-4 text-sm text-right font-bold text-app-text">
                                                        {parseFloat(tx.amount).toLocaleString()}
                                                    </td>
                                                    <td className="py-4 px-4 text-sm text-right text-app-success font-bold font-mono">
                                                        ${parseFloat(tx.usd_value || 0).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                                                    </td>
                                                    <td className="py-4 px-4 text-sm text-app-text-muted font-medium">
                                                        {tx.description || '-'}
                                                    </td>
                                                    <td className="py-4 px-4 text-sm text-app-text-muted">
                                                        {formatDate(tx.transaction_date)}
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>

                                {/* Mobile Cards */}
                                <div className="md:hidden space-y-4">
                                    {transactions.map((tx) => (
                                        <div key={tx.id} className="bg-app-surface border border-app-border rounded-xl p-4">
                                            <div className="flex justify-between items-start mb-3">
                                                <span className={`inline-flex px-2.5 py-1 rounded-full text-xs font-semibold border ${getTypeColor(tx.transaction_type)}`}>
                                                    {tx.transaction_type}
                                                </span>
                                                <span className="text-xs text-app-text-muted font-mono font-bold">
                                                    {formatDate(tx.transaction_date)}
                                                </span>
                                            </div>
                                            <div className="space-y-2">
                                                <div className="flex justify-between">
                                                    <span className="text-sm text-app-text-muted">Token:</span>
                                                    <span className="text-sm font-bold text-app-text">
                                                        {tx.token_name || `Token #${tx.token_id}`}
                                                    </span>
                                                </div>
                                                <div className="flex justify-between">
                                                    <span className="text-sm text-app-text-muted">Amount:</span>
                                                    <span className="text-sm font-bold text-app-text">
                                                        {parseFloat(tx.amount).toLocaleString()}
                                                    </span>
                                                </div>
                                                <div className="flex justify-between">
                                                    <span className="text-sm text-app-text-muted">USD Value:</span>
                                                    <span className="text-sm font-bold text-app-success">
                                                        ${parseFloat(tx.usd_value || 0).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                                                    </span>
                                                </div>
                                                {tx.description && (
                                                    <div className="pt-2 border-t border-app-border">
                                                        <span className="text-sm text-app-text-muted">{tx.description}</span>
                                                    </div>
                                                )}
                                            </div>
                                        </div>
                                    ))}
                                </div>

                                {/* Pagination */}
                                {pagination.totalPages > 1 && (
                                    <div className="flex items-center justify-between mt-6 pt-4 border-t border-app-border">
                                        <div className="text-sm text-app-text-muted font-medium">
                                            Page {pagination.currentPage} of {pagination.totalPages}
                                        </div>
                                        <div className="flex gap-2">
                                            <button
                                                onClick={() => handlePageChange(pagination.currentPage - 1)}
                                                disabled={pagination.currentPage === 1}
                                                className="px-4 py-2 bg-app-surface-2 border border-app-border rounded-xl text-sm font-bold text-app-text-muted hover:bg-app-surface hover:border-app-border-hi disabled:opacity-20 cursor-pointer transition-all duration-300"
                                            >
                                                Previous
                                            </button>
                                            <button
                                                onClick={() => handlePageChange(pagination.currentPage + 1)}
                                                disabled={pagination.currentPage === pagination.totalPages}
                                                className="px-4 py-2 bg-app-surface-2 border border-app-border rounded-xl text-sm font-bold text-app-text-muted hover:bg-app-surface hover:border-app-border-hi disabled:opacity-20 cursor-pointer transition-all duration-300"
                                            >
                                                Next
                                            </button>
                                        </div>
                                    </div>
                                )}
                            </>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default TokenTransactions;













