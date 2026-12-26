import { useState, useEffect } from "react";
import { Description, Field, Label, Switch } from "@headlessui/react";
import {
  getSettings,
  clearErrors,
  clearMessage,
  updateSettings,
} from "../redux/settingsSlice";
import { useDispatch, useSelector } from "react-redux";
import SuccessAlert from "../../../components/common/SuccessAlert";
import ErrorAlert from "../../../components/common/ErrorAlert";
import { 
  Settings, 
  RefreshCw, 
  Save, 
  X, 
  TrendingUp, 
  Users, 
  Award, 
  UserPlus, 
  LogIn, 
  Wallet, 
  DollarSign, 
  TrendingDown, 
  Headphones, 
  ArrowUpCircle,
  Shield,
  CheckCircle,
  Zap
} from "lucide-react";

export default function Setting() {
  const dispatch = useDispatch();
  const { settings, loading, error, message } = useSelector(
    (state) => state.settings
  );
  const [refreshing, setRefreshing] = useState(false);

  const [level, setLevel] = useState(false);
  const [direct, setDirect] = useState(false);
  const [reward, setReward] = useState(false);
  const [register, setRegister] = useState(false);
  const [login, setLogin] = useState(false);
  const [withdrawal, setWithdrawal] = useState(false);
  const [deposite, setDeposite] = useState(false);
  const [roi, setRoi] = useState(false);
  const [support, setSupport] = useState(false);
  const [topup, setTopup] = useState(false);

  useEffect(() => {
    fetchSettings();
  }, [dispatch]);

  const fetchSettings = async () => {
    setRefreshing(true);
    await dispatch(getSettings());
    setTimeout(() => setRefreshing(false), 500);
  };

  useEffect(() => {
    if (settings) {
      setLevel(settings.setlevel === 1);
      setDirect(settings.setdirect === 1);
      setReward(settings.setreward === 1);
      setRegister(settings.setregister === 1);
      setLogin(settings.setlogin === 1);
      setWithdrawal(settings.setwithdrawal === 1);
      setDeposite(settings.setdeposite === 1);
      setRoi(settings.setroi === 1);
      setSupport(settings.setsupport === 1);
      setTopup(settings.settopup === 1);
    }
  }, [settings]);

  useEffect(() => {
    if (error) {
      const errorInterval = setInterval(() => {
        dispatch(clearErrors());
      }, 3000);
      return () => clearInterval(errorInterval);
    }
    if (message) {
      const messageInterval = setInterval(() => {
        dispatch(clearMessage());
      }, 3000);
      return () => clearInterval(messageInterval);
    }
  }, [dispatch, error, message]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const values = {
      level,
      direct,
      reward,
      register,
      login,
      withdrawal,
      deposite,
      roi,
      support,
      topup,
    };
    dispatch(updateSettings(values));
  };

  const handleCancel = () => {
    if (settings) {
      setLevel(settings.setlevel === 1);
      setDirect(settings.setdirect === 1);
      setReward(settings.setreward === 1);
      setRegister(settings.setregister === 1);
      setLogin(settings.setlogin === 1);
      setWithdrawal(settings.setwithdrawal === 1);
      setDeposite(settings.setdeposite === 1);
      setRoi(settings.setroi === 1);
      setSupport(settings.setsupport === 1);
      setTopup(settings.settopup === 1);
    }
  };

  const settingsGroups = [
    {
      title: "Income Settings",
      icon: TrendingUp,
      items: [
        { id: "level", label: "Allow Level Income", description: "Turn on/off level income distribution.", state: level, setState: setLevel, icon: TrendingUp },
        { id: "direct", label: "Allow Direct Income", description: "Turn on/off direct income allocation.", state: direct, setState: setDirect, icon: Users },
        { id: "reward", label: "Allow Reward", description: "Turn on/off user rewards distribution.", state: reward, setState: setReward, icon: Award },
      ]
    },
    {
      title: "Access Settings",
      icon: Shield,
      items: [
        { id: "register", label: "Allow New Registration", description: "Turn on/off public user registration.", state: register, setState: setRegister, icon: UserPlus },
        { id: "login", label: "Allow Login", description: "Turn on/off system user login access.", state: login, setState: setLogin, icon: LogIn },
        { id: "support", label: "Allow Support", description: "Turn on/off support desk queries.", state: support, setState: setSupport, icon: Headphones },
      ]
    },
    {
      title: "Financial Settings",
      icon: Wallet,
      items: [
        { id: "withdrawal", label: "Allow Withdrawal", description: "Turn on/off withdrawal requests.", state: withdrawal, setState: setWithdrawal, icon: TrendingDown },
        { id: "deposite", label: "Allow Deposite", description: "Turn on/off deposit submissions.", state: deposite, setState: setDeposite, icon: DollarSign },
        { id: "roi", label: "Allow ROI", description: "Turn on/off ROI yield payouts.", state: roi, setState: setRoi, icon: TrendingUp },
        { id: "topup", label: "Allow Topup", description: "Turn on/off wallet topup feature.", state: topup, setState: setTopup, icon: ArrowUpCircle },
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-[#05070e] text-slate-200 p-4 sm:p-6 lg:p-8 font-sans antialiased">
      <div className="relative max-w-[1600px] mx-auto space-y-6">
        
        {/* Slim Command Strip */}
        <div className="nw-glass flex flex-col md:flex-row md:items-center md:justify-between gap-4 px-5 py-4 rounded-2xl border border-white/10 relative overflow-hidden">
          <div
            className="absolute left-0 top-0 bottom-0 w-1"
            style={{ background: "linear-gradient(180deg, var(--nw-accent-primary), var(--nw-accent-secondary))" }}
          />
          <div className="flex items-center gap-3.5 pl-2 relative z-10">
            <div
              className="w-11 h-11 rounded-xl flex items-center justify-center text-slate-950 shrink-0"
              style={{ background: "linear-gradient(135deg, var(--nw-accent-primary), var(--nw-accent-secondary))" }}
            >
              <Settings className="w-5 h-5" />
            </div>
            <div>
              <h1 className="text-xl sm:text-2xl font-black uppercase tracking-tight nw-text-gradient">
                System Settings
              </h1>
              <p className="text-slate-400 text-[11px] font-mono uppercase tracking-widest">Configure and manage application settings</p>
            </div>
          </div>
          <button 
            onClick={fetchSettings}
            disabled={refreshing}
            className="relative z-10 group flex items-center gap-2 px-4 py-2.5 bg-gradient-to-r from-cyan-400 via-indigo-400 to-amber-400 hover:opacity-95 border-none rounded-xl text-xs font-black uppercase tracking-wider text-slate-950 transition-all disabled:opacity-50 cursor-pointer"
          >
            <RefreshCw className={`w-3.5 h-3.5 transition-transform duration-500 ${refreshing ? 'animate-spin' : 'group-hover:rotate-180'}`} />
            <span>{refreshing ? 'Syncing...' : 'Sync Settings'}</span>
          </button>
        </div>

        {/* Alerts */}
        {message && <SuccessAlert message={message} />}
        {error && <ErrorAlert error={error} />}

        {/* Asymmetric 2-Column Bento Settings Matrix */}
        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 font-mono text-xs items-start">
            {/* Left 6 Cols: Income Settings + Access Settings */}
            <div className="lg:col-span-6 space-y-5">
              {settingsGroups.slice(0, 2).map((group, groupIdx) => {
                const Icon = group.icon;
                return (
                  <div key={groupIdx} className="nw-glow-border nw-glass rounded-3xl border border-white/10 overflow-hidden">
                    <div className="px-5 py-4 border-b border-white/10 bg-white/[0.03] flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-xl bg-cyan-500/10 border border-cyan-400/30 flex items-center justify-center text-cyan-300">
                          <Icon className="w-4 h-4" />
                        </div>
                        <div>
                          <h2 className="text-sm font-black text-slate-100 uppercase tracking-tight">{group.title}</h2>
                          <p className="text-[10px] text-slate-400">Configure {group.title.toLowerCase()}</p>
                        </div>
                      </div>
                    </div>

                    <div className="divide-y divide-white/[0.06]">
                      {group.items.map((item) => {
                        const ItemIcon = item.icon;
                        return (
                          <Field key={item.id} className="flex items-center justify-between px-5 py-4 hover:bg-white/[0.02] transition-colors">
                            <div className="flex-1 pr-4">
                              <div className="flex items-center gap-2">
                                <ItemIcon className="w-4 h-4 text-cyan-400" />
                                <Label as="p" className="text-xs font-bold text-slate-100">
                                  {item.label}
                                </Label>
                              </div>
                              <Description className="text-[10px] text-slate-400 mt-1 leading-relaxed">
                                {item.description}
                              </Description>
                            </div>
                            <Switch
                              checked={item.state}
                              onChange={item.setState}
                              className={`group relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border border-white/10 transition-colors duration-200 ease-in-out ${
                                item.state
                                  ? "bg-gradient-to-r from-cyan-400 to-indigo-500 shadow-[0_0_12px_rgba(34,211,238,0.4)]"
                                  : "bg-[#070b16]"
                              }`}
                            >
                              <span
                                aria-hidden="true"
                                className="inline-block h-5 w-5 transform rounded-full bg-white shadow transition duration-200 ease-in-out group-data-[checked]:translate-x-5"
                              />
                            </Switch>
                          </Field>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Right 6 Cols: Financial Settings + Live Status + Actions */}
            <div className="lg:col-span-6 space-y-5">
              {settingsGroups.slice(2, 3).map((group, groupIdx) => {
                const Icon = group.icon;
                return (
                  <div key={groupIdx} className="nw-glow-border nw-glass rounded-3xl border border-white/10 overflow-hidden">
                    <div className="px-5 py-4 border-b border-white/10 bg-white/[0.03] flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-xl bg-amber-500/10 border border-amber-400/30 flex items-center justify-center text-amber-300">
                          <Icon className="w-4 h-4" />
                        </div>
                        <div>
                          <h2 className="text-sm font-black text-slate-100 uppercase tracking-tight">{group.title}</h2>
                          <p className="text-[10px] text-slate-400">Configure {group.title.toLowerCase()}</p>
                        </div>
                      </div>
                    </div>

                    <div className="divide-y divide-white/[0.06]">
                      {group.items.map((item) => {
                        const ItemIcon = item.icon;
                        return (
                          <Field key={item.id} className="flex items-center justify-between px-5 py-4 hover:bg-white/[0.02] transition-colors">
                            <div className="flex-1 pr-4">
                              <div className="flex items-center gap-2">
                                <ItemIcon className="w-4 h-4 text-amber-400" />
                                <Label as="p" className="text-xs font-bold text-slate-100">
                                  {item.label}
                                </Label>
                              </div>
                              <Description className="text-[10px] text-slate-400 mt-1 leading-relaxed">
                                {item.description}
                              </Description>
                            </div>
                            <Switch
                              checked={item.state}
                              onChange={item.setState}
                              className={`group relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border border-white/10 transition-colors duration-200 ease-in-out ${
                                item.state
                                  ? "bg-gradient-to-r from-cyan-400 to-indigo-500 shadow-[0_0_12px_rgba(34,211,238,0.4)]"
                                  : "bg-[#070b16]"
                              }`}
                            >
                              <span
                                aria-hidden="true"
                                className="inline-block h-5 w-5 transform rounded-full bg-white shadow transition duration-200 ease-in-out group-data-[checked]:translate-x-5"
                              />
                            </Switch>
                          </Field>
                        );
                      })}
                    </div>
                  </div>
                );
              })}

              {/* Integrated Status & Action Panel */}
              <div className="nw-glass-card rounded-3xl border border-white/10 p-5 space-y-4">
                <div className="flex items-center justify-between flex-wrap gap-3">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-xl bg-emerald-500/10 border border-emerald-400/30 flex items-center justify-center text-emerald-400">
                      <CheckCircle className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-slate-100">Settings Status</p>
                      <p className="text-[10px] text-slate-400">All settings are synchronized with the server</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-cyan-400 animate-ping"></div>
                    <span className="text-[10px] text-cyan-300 font-bold uppercase tracking-widest">Live Configuration</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3 pt-2 border-t border-white/10">
                  <button
                    type="button"
                    onClick={handleCancel}
                    className="py-3 bg-white/[0.04] border border-white/10 rounded-xl text-slate-300 hover:text-white hover:bg-white/10 font-bold transition-all cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="flex items-center justify-center gap-2 py-3 bg-gradient-to-r from-cyan-400 via-indigo-400 to-amber-400 text-slate-950 font-black uppercase tracking-wider rounded-xl hover:opacity-95 shadow-[0_0_20px_rgba(34,211,238,0.22)] transition-all border-none cursor-pointer"
                  >
                    <Save className="w-4 h-4" />
                    Save Changes
                  </button>
                </div>
              </div>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}