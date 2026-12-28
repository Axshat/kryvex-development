import NotepadBinding from "../../../components/common/NotepadBinding";
import { useState, useEffect } from 'react';
import { Plus, Edit2, Trash2, TrendingUp, DollarSign, Activity, X, Check, AlertCircle } from 'lucide-react';

const TokenManager = () => {
  const [tokens, setTokens] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [modalMode, setModalMode] = useState('create');
  const [selectedToken, setSelectedToken] = useState(null);
  const [formData, setFormData] = useState({
    token_name: '',
    contract_address: '',
    initial_price: '',
    current_price: '',
    symbol: '',
    is_active: true
  });
  const [formErrors, setFormErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  const API_BASE = 'http://localhost:8000/tokens';

  useEffect(() => {
    fetchTokens();
  }, []);

  useEffect(() => {
    if (error || success) {
      const timer = setTimeout(() => {
        setError('');
        setSuccess('');
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [error, success]);

  const fetchTokens = async () => {
    setLoading(true);
    try {
      const response = await fetch(API_BASE);
      const data = await response.json();
      if (data.success) {
        setTokens(data.data);
      } else {
        setError(data.message || 'Failed to fetch tokens');
      }
    } catch {
      setError('Network error. Please check your connection.');
    }
    setLoading(false);
  };

  const validateForm = () => {
    const errors = {};
    if (!formData.token_name.trim()) errors.token_name = 'Token name is required';
    if (modalMode === 'create' && !formData.contract_address.trim()) {
      errors.contract_address = 'Contract address is required';
    }
    if (modalMode === 'create' && !formData.initial_price) {
      errors.initial_price = 'Initial price is required';
    }
    if (modalMode === 'update' && !formData.current_price) {
      errors.current_price = 'Current price is required';
    }
    if (!formData.symbol.trim()) errors.symbol = 'Symbol is required';

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
    if (formErrors[name]) {
      setFormErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const openCreateModal = () => {
    setModalMode('create');
    setFormData({ token_name: '', contract_address: '', initial_price: '', current_price: '', symbol: '', is_active: true });
    setFormErrors({});
    setShowModal(true);
  };

  const openEditModal = (token) => {
    setModalMode('update');
    setSelectedToken(token);
    setFormData({
      token_name: token.token_name,
      contract_address: token.contract_address,
      initial_price: token.initial_price,
      current_price: token.current_price,
      symbol: token.symbol,
      is_active: token.is_active
    });
    setFormErrors({});
    setShowModal(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;
    setSubmitting(true);

    try {
      const url = modalMode === 'create'
        ? API_BASE
        : `${API_BASE}/${selectedToken.id}`;

      const method = modalMode === 'create' ? 'POST' : 'PUT';

      const body = modalMode === 'create'
        ? {
          token_name: formData.token_name,
          contract_address: formData.contract_address,
          initial_price: parseFloat(formData.initial_price),
          symbol: formData.symbol
        }
        : {
          token_name: formData.token_name,
          current_price: parseFloat(formData.current_price),
          symbol: formData.symbol,
          is_active: formData.is_active
        };

      const response = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body)
      });

      const data = await response.json();

      if (data.success) {
        setSuccess(modalMode === 'create' ? 'Token Created!' : 'Token Updated!');
        setShowModal(false);
        fetchTokens();
      } else {
        setError(data.message || 'Operation failed');
      }
    } catch {
      setError('Network error. Please try again.');
    }
    setSubmitting(false);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this token?')) return;
    try {
      const response = await fetch(`${API_BASE}/${id}`, { method: 'DELETE' });
      const data = await response.json();
      if (data.success) {
        setSuccess('Deleted Successfully!');
        fetchTokens();
      } else {
        setError(data.message || 'Failed to delete');
      }
    } catch {
      setError('Network error. Please try again.');
    }
  };

  return (
    <div className="min-h-screen bg-none text-slate-200 p-4 sm:p-6 lg:p-8 font-sans antialiased">
      <div className="relative max-w-[1600px] mx-auto space-y-6">

        {/* Header Block */}
        <div className="nw-glow-border nw-glass flex flex-col sm:flex-row justify-between gap-4 p-6 rounded-3xl sm:items-center">
          <div>
            <span className="inline-block text-[10px] font-mono font-bold uppercase tracking-[0.22em] text-cyan-400/90 mb-1">
              Kryvex Asset Engine
            </span>
            <h1 className="text-2xl sm:text-3xl font-black nw-text-gradient tracking-tight uppercase">Token Management</h1>
            <p className="text-slate-400 text-xs sm:text-sm uppercase tracking-widest font-mono font-bold mt-1">Create, update, and manage your assets</p>
          </div>
          <button
            onClick={openCreateModal}
            className="bg-gradient-to-r from-cyan-400 via-indigo-400 to-amber-400 hover:opacity-95 text-slate-950 font-black px-5 py-3 rounded-2xl flex items-center justify-center gap-2 transition-all duration-200 shadow-[0_0_20px_rgba(34,211,238,0.22)] border-none cursor-pointer self-start sm:self-center text-xs uppercase tracking-wider"
          >
            <Plus className="w-5 h-5" /> Create New Token
          </button>
        </div>

        {/* Alerts */}
        {error && (
          <div className="bg-rose-500/10 border border-rose-500/30 text-rose-300 px-4 py-3.5 rounded-2xl flex items-center gap-3 font-semibold text-sm">
            <AlertCircle className="w-5 h-5 flex-shrink-0" /> {error}
          </div>
        )}
        {success && (
          <div className="bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 px-4 py-3.5 rounded-2xl flex items-center gap-3 font-semibold text-sm">
            <Check className="w-5 h-5 flex-shrink-0" /> {success}
          </div>
        )}

        {/* Token Area */}
        {loading ? (
          <div className="text-center py-24 text-cyan-300 font-mono font-bold uppercase tracking-wider text-sm animate-pulse">Loading Tokens...</div>
        ) : tokens.length === 0 ? (
          <div className="nw-glass-card text-center py-20 border border-white/10 rounded-3xl">
            <Activity className="w-12 h-12 text-slate-400 mx-auto mb-3" />
            <p className="text-slate-400 font-bold text-sm uppercase tracking-wider">No Tokens Discovered Yet</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {tokens.map((token) => (
              <div key={token.id}
                className="nw-glass-card border border-white/10 rounded-3xl p-5 sm:p-6 transition-all duration-300 hover:-translate-y-1 relative overflow-hidden group"
              >
                <div className="flex justify-between items-start mb-4">
                  <div className="min-w-0 pr-2">
                    <h3 className="font-bold text-slate-100 text-lg truncate">{token.token_name}</h3>
                    <p className="text-cyan-300 text-xs font-mono font-bold uppercase tracking-wider mt-0.5">{token.symbol}</p>
                  </div>
                  <span className={`px-3 py-1 rounded-lg border text-[10px] font-bold uppercase tracking-wider flex items-center flex-shrink-0 ${token.is_active
                    ? "bg-emerald-500/10 text-emerald-300 border-emerald-400/30"
                    : "bg-rose-500/10 text-rose-300 border-rose-400/30"
                    }`}>
                    {token.is_active ? "Active" : "Inactive"}
                  </span>
                </div>

                <div className="space-y-2.5 mb-4 bg-[#070b16] p-3 rounded-2xl border border-white/10">
                  <div className="flex justify-between items-center text-xs sm:text-sm">
                    <span className="flex items-center gap-1.5 text-slate-400 font-bold uppercase tracking-wider text-[10px]"><DollarSign className="w-3.5 h-3.5 text-cyan-400" /> Current</span>
                    <span className="font-bold text-slate-100">${parseFloat(token.current_price).toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between items-center text-xs sm:text-sm border-t border-white/10 pt-2.5">
                    <span className="flex items-center gap-1.5 text-slate-400 font-bold uppercase tracking-wider text-[10px]"><TrendingUp className="w-3.5 h-3.5 text-indigo-400" /> Initial</span>
                    <span className="font-bold text-slate-300">${parseFloat(token.initial_price).toLocaleString()}</span>
                  </div>
                </div>

                <div className="text-slate-400 px-3 py-2 rounded-xl bg-[#070b16] border border-white/10 text-xs font-mono truncate mb-5 tracking-tight select-all" title={token.contract_address}>
                  {token.contract_address}
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={() => openEditModal(token)}
                    className="flex-1 bg-white/[0.04] border border-white/10 hover:bg-white/10 text-slate-200 font-bold px-3 py-2.5 rounded-xl text-xs transition-colors duration-150 flex items-center justify-center gap-1 cursor-pointer"
                  >
                    <Edit2 className="w-3.5 h-3.5 text-cyan-400" /> Edit
                  </button>
                  <button
                    onClick={() => handleDelete(token.id)}
                    className="flex-1 bg-rose-500/10 border border-rose-400/30 hover:bg-rose-500/20 text-rose-300 font-bold px-3 py-2.5 rounded-xl text-xs transition-colors duration-150 flex items-center justify-center gap-1 cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" /> Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Modal Layer */}
        {showModal && (
          <div className="kx-overlay kx-overlay--asset fixed inset-0 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4 z-50">
            <div className="kx-notepad-host nw-glow-border bg-[#0b101d] border border-white/10 rounded-3xl p-6 max-w-md w-full shadow-2xl relative overflow-hidden">
<NotepadBinding />
              <div className="flex justify-between items-center mb-6 border-b border-white/10 pb-4">
                <h2 className="text-xl font-bold text-slate-100 tracking-tight">
                  {modalMode === 'create' ? "Create Asset Token" : "Update Asset Settings"}
                </h2>
                <button onClick={() => setShowModal(false)} className="p-1.5 rounded-xl hover:bg-white/10 transition-colors bg-transparent border-none cursor-pointer text-slate-400 hover:text-white">
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">

                <div>
                  <input
                    name="token_name"
                    value={formData.token_name}
                    onChange={handleInputChange}
                    placeholder="Token Identity Name"
                    className={`w-full bg-[#070b16] border ${formErrors.token_name ? 'border-rose-400' : 'border-white/10'} rounded-xl p-3 text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-cyan-400/50 transition-all font-bold`}
                  />
                  {formErrors.token_name && <p className="text-rose-400 text-[10px] font-bold mt-1 uppercase pl-1">{formErrors.token_name}</p>}
                </div>

                <div>
                  <input
                    name="symbol"
                    value={formData.symbol}
                    onChange={handleInputChange}
                    placeholder="Ticker Symbol (e.g. BTC)"
                    className={`w-full bg-[#070b16] border ${formErrors.symbol ? 'border-rose-400' : 'border-white/10'} rounded-xl p-3 text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-cyan-400/50 transition-all font-bold uppercase`}
                  />
                  {formErrors.symbol && <p className="text-rose-400 text-[10px] font-bold mt-1 uppercase pl-1">{formErrors.symbol}</p>}
                </div>

                {modalMode === 'create' && (
                  <>
                    <div>
                      <input
                        name="contract_address"
                        value={formData.contract_address}
                        onChange={handleInputChange}
                        placeholder="Network Contract Address (0x...)"
                        className={`w-full bg-[#070b16] border ${formErrors.contract_address ? 'border-rose-400' : 'border-white/10'} rounded-xl p-3 text-xs text-slate-100 font-mono placeholder:text-slate-500 focus:outline-none focus:border-cyan-400/50 transition-all`}
                      />
                      {formErrors.contract_address && <p className="text-rose-400 text-[10px] font-bold mt-1 uppercase pl-1">{formErrors.contract_address}</p>}
                    </div>

                    <div>
                      <input
                        type="number"
                        step="0.00001"
                        name="initial_price"
                        value={formData.initial_price}
                        onChange={handleInputChange}
                        placeholder="Initial Valuation Launch Price ($)"
                        className={`w-full bg-[#070b16] border ${formErrors.initial_price ? 'border-rose-400' : 'border-white/10'} rounded-xl p-3 text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-cyan-400/50 transition-all font-bold`}
                      />
                      {formErrors.initial_price && <p className="text-rose-400 text-[10px] font-bold mt-1 uppercase pl-1">{formErrors.initial_price}</p>}
                    </div>
                  </>
                )}

                {modalMode === 'update' && (
                  <>
                    <div>
                      <input
                        type="number"
                        step="0.00001"
                        name="current_price"
                        value={formData.current_price}
                        onChange={handleInputChange}
                        placeholder="Live Marketplace Price ($)"
                        className={`w-full bg-[#070b16] border ${formErrors.current_price ? 'border-rose-400' : 'border-white/10'} rounded-xl p-3 text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-cyan-400/50 transition-all font-bold`}
                      />
                      {formErrors.current_price && <p className="text-rose-400 text-[10px] font-bold mt-1 uppercase pl-1">{formErrors.current_price}</p>}
                    </div>

                    <label className="flex items-center gap-3 text-sm text-slate-300 font-bold bg-white/[0.03] p-3 rounded-xl border border-white/10 cursor-pointer select-none">
                      <input
                        type="checkbox"
                        name="is_active"
                        checked={formData.is_active}
                        onChange={handleInputChange}
                        className="w-4 h-4 text-cyan-400 border-white/20 rounded bg-[#070b16] focus:ring-cyan-400 cursor-pointer"
                      />
                      Enable Asset Circulation (Active)
                    </label>
                  </>
                )}

                <div className="flex gap-3 pt-3">
                  <button
                    type="button"
                    onClick={() => setShowModal(false)}
                    className="flex-1 bg-white/[0.04] border border-white/10 hover:bg-white/10 text-slate-300 font-bold p-3 rounded-xl text-sm transition-colors duration-150 cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    disabled={submitting}
                    type="submit"
                    className="flex-1 bg-gradient-to-r from-cyan-400 via-indigo-400 to-amber-400 hover:opacity-95 text-slate-950 font-black p-3 rounded-xl text-sm transition-colors duration-150 disabled:opacity-50 border-none cursor-pointer"
                  >
                    {submitting ? "Processing..." : modalMode === 'create' ? "Launch" : "Save Changes"}
                  </button>
                </div>

              </form>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};

export default TokenManager;