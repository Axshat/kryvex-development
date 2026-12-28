import NotepadBinding from "../../../components/common/NotepadBinding";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Layers } from "lucide-react";
import Loader from "../../../components/common/Loader";
import { usePlans } from "../hooks/usePlans";

function MiniSparkline({ color, points = "0,28 24,20 48,24 72,12 96,16 130,6" }) {
  const safeId = color.replace(/[^a-zA-Z0-9]/g, "");
  return (
    <svg viewBox="0 0 130 32" className="w-full h-8 overflow-visible" preserveAspectRatio="none">
      <defs>
        <linearGradient id={`pln-spark-${safeId}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.35" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      <polygon points={`0,32 ${points} 130,32`} fill={`url(#pln-spark-${safeId})`} />
      <polyline fill="none" stroke={color} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" points={points} />
    </svg>
  );
}

export default function Plans() {
  const {
    plans,
    loading,
    error,
    message,
    clearErrors,
    clearMessage,
    updatePlan,
  } = usePlans();

  const [editingPlan, setEditingPlan] = useState(null);
  const [formValues, setFormValues] = useState({});
  const [saving, setSaving] = useState(false);
  const [formError, setFormError] = useState("");

  useEffect(() => {
    if (error) {
      const errorInterval = setInterval(() => {
        clearErrors();
      }, 3000);
      return () => clearInterval(errorInterval);
    }
    if (message) {
      const reloadTimer = setTimeout(() => {
        window.location.reload();
      }, 2000);
      return () => clearTimeout(reloadTimer);
    }
  }, [error, message, clearErrors, clearMessage]);

  const getPlanStyle = (planName) => {
    const defaultStyle = {
      gradient: "from-[#0e1526] via-[#0b101d] to-[#080c16]",
      ring: "ring-white/10 hover:ring-cyan-400/50",
      glow: "shadow-[0_12px_40px_rgba(0,0,0,0.45)] hover:shadow-[0_16px_45px_rgba(34,211,238,0.16)]",
      badgeColor: "bg-cyan-500/10 text-cyan-300 ring-1 ring-cyan-400/30",
      buttonColor: "bg-gradient-to-r from-cyan-400 via-indigo-400 to-amber-400 hover:opacity-95 text-slate-950 shadow-[0_0_20px_rgba(34,211,238,0.22)]",
      iconColor: "text-cyan-400",
      accent: "text-cyan-300",
      headerText: "text-slate-100",
      subText: "text-slate-400",
      priceText: "nw-text-gradient",
      priceSub: "text-slate-400",
      featureText: "text-slate-400",
      featureVal: "text-slate-100",
    };

    if (!planName) return defaultStyle;

    switch (planName.toLowerCase()) {
      case "golden":
      case "horizon":
      case "premium":
        return {
          ...defaultStyle,
          gradient: "from-[#17120a] via-[#0d101b] to-[#080c16]",
          ring: "ring-amber-400/30 hover:ring-amber-400/70",
          glow: "shadow-[0_12px_40px_rgba(0,0,0,0.45)] hover:shadow-[0_16px_45px_rgba(245,158,11,0.18)]",
          badgeColor: "bg-amber-500/10 text-amber-300 ring-1 ring-amber-400/40",
          iconColor: "text-amber-400",
          accent: "text-amber-300",
        };
      case "nova starter":
      case "entry":
        return defaultStyle;
      default:
        return defaultStyle;
    }
  };

  const daysInCurrentMonth = new Date(new Date().getFullYear(), new Date().getMonth() + 1, 0).getDate();

  const parseMonthlyRoi = (val) => {
    if (val === undefined || val === null || val === "") return 0;
    const num = Number(val);
    if (!Number.isNaN(num)) return num;
    const matches = String(val).match(/\d+(\.\d+)?/g);
    return matches && matches.length > 0 ? Number(matches[matches.length - 1]) : 0;
  };

  const formatRoiDisplay = (val) => {
    if (val === undefined || val === null || val === "") return "0%";
    const str = String(val).trim();
    return str.includes("%") ? str : `${str}%`;
  };

  const openEdit = (plan) => {
    setFormError("");
    setEditingPlan(plan);
    const parsedMonthly = parseMonthlyRoi(plan.ROI_overall);
    setFormValues({
      name: plan.name || "",
      description: plan.description || "",
      monthly_price: plan.monthly_price || "",
      ROI_day: plan.ROI_day || "",
      ROI_overall: parsedMonthly > 0 ? String(parsedMonthly) : "",
      Sponser_bonus: plan.Sponser_bonus || "",
      max: plan.max ?? "",
      min: plan.min ?? "",
    });
  };

  const closeEdit = () => {
    setFormError("");
    setEditingPlan(null);
    setFormValues({});
  };

  const handleFieldChange = (e) => {
    const { name, value } = e.target;
    setFormError("");
    setFormValues((prev) => ({ ...prev, [name]: value }));
  };

  const handleUpdateSubmit = async (e) => {
    e.preventDefault();
    if (!editingPlan) return;
    const monthlyRoi = Number(formValues.ROI_overall);
    if (Number.isNaN(monthlyRoi) || monthlyRoi < 2 || monthlyRoi > 15) {
      setFormError("Monthly ROI must be between 2% and 15%.");
      return;
    }
    setSaving(true);
    try {
      await updatePlan(editingPlan.id, formValues);
      closeEdit();
    } catch {
      // error already handled by usePlans/redux state
    } finally {
      setSaving(false);
    }
  };

  const visiblePlans = (plans || []).filter((p) => p && p.name?.toLowerCase() !== "self plan");

  return (
    <>
      {loading ? (
        <Loader isLoading={loading} />
      ) : (
        <div className="min-h-screen bg-none p-4 sm:p-6 lg:p-8 text-slate-200 font-sans">
          <div className="max-w-[1600px] mx-auto space-y-6">
            {/* Slim Command Strip */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
              className="nw-glass rounded-2xl px-5 py-4 border border-white/10 flex flex-col md:flex-row md:items-center md:justify-between gap-4 relative overflow-hidden"
            >
              <div
                className="absolute left-0 top-0 bottom-0 w-1"
                style={{ background: "linear-gradient(180deg, var(--nw-accent-primary), var(--nw-accent-secondary))" }}
              />
              <div className="flex items-center gap-3.5 pl-2 relative z-10">
                <div
                  className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0 text-slate-950"
                  style={{ background: "linear-gradient(135deg, var(--nw-accent-primary), var(--nw-accent-secondary))" }}
                >
                  <Layers className="w-5 h-5" />
                </div>
                <div>
                  <h1 className="text-xl sm:text-2xl font-black nw-text-gradient tracking-tight uppercase">
                    Investment Plans
                  </h1>
                  <p className="text-xs text-slate-400 font-medium">
                    Select the perfect plan for your investment goals
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3 relative z-10">
                <span className="px-3.5 py-1.5 rounded-lg border border-cyan-400/30 bg-cyan-500/10 text-xs font-mono font-bold text-cyan-300">
                  {visiblePlans.length} Active Plans
                </span>
              </div>
            </motion.div>

            {error && (
              <div className="bg-rose-500/10 border border-rose-500/30 text-rose-300 text-sm px-4 py-3 rounded-2xl flex items-center gap-2 font-medium">
                <span className="w-1.5 h-1.5 rounded-full bg-rose-400 shrink-0" />
                {error}
              </div>
            )}
            {message && (
              <div className="bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-sm px-4 py-3 rounded-2xl flex items-center justify-between gap-2 font-medium">
                <span className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 shrink-0" />
                  {message}
                </span>
                <span className="text-[11px] text-emerald-300/70 italic">
                  refreshing...
                </span>
              </div>
            )}

            {/* Horizontal Asymmetric Tier Showcase */}
            <div className={`grid gap-6 w-full ${plans?.length === 1 ? "grid-cols-1" : "grid-cols-1 xl:grid-cols-2"}`}>
              {plans?.map((plan) => {
                if (!plan) return null;

                // Only hide legacy "Self Plan" by name
                if (plan.name?.toLowerCase() === "self plan") return null;

                const style = getPlanStyle(plan.name);
                const monthlyPrice =
                  plan.monthly_price || plan.price || plan.amount || 0;
                const isGolden =
                  plan.name && (plan.name.toLowerCase() === "golden" || plan.name.toLowerCase() === "horizon");

                return (
                  <div
                    key={plan.id || Math.random()}
                    className={`group relative nw-glow-border rounded-3xl overflow-hidden bg-[#0b101d]/90 border border-white/10 transition-all duration-300 hover:-translate-y-1 w-full flex flex-col sm:flex-row`}
                  >
                    {isGolden && (
                      <div className="absolute top-0 right-0 z-10">
                        <div className="bg-gradient-to-r from-amber-400 to-amber-500 text-slate-950 text-[10px] font-black tracking-wider px-3.5 py-1 rounded-bl-xl shadow-lg">
                          MOST POPULAR
                        </div>
                      </div>
                    )}

                    {/* Left Column: Identity, Price & Edit */}
                    <div className={`sm:w-5/12 p-6 flex flex-col justify-between bg-gradient-to-br ${style.gradient} border-b sm:border-b-0 sm:border-r border-white/10`}>
                      <div>
                        <span
                          className={`inline-block text-[10px] font-mono font-bold tracking-[0.2em] uppercase px-3 py-1 rounded-lg mb-4 ${style.badgeColor}`}
                        >
                          {plan.name || "Plan"}
                        </span>
                        <div className="flex items-baseline gap-1">
                          <span className={`text-4xl font-black font-mono ${style.priceText || "text-slate-100"} tracking-tight`}>
                            ${monthlyPrice}
                          </span>
                          <span className={`${style.priceSub || "text-slate-400"} text-xs font-mono`}>
                            /month
                          </span>
                        </div>
                        <p className={`${style.subText || "text-slate-400"} mt-3 text-xs leading-relaxed font-medium`}>
                          {plan.description || "Start your investment journey"}
                        </p>
                      </div>

                      <button
                        onClick={() => openEdit(plan)}
                        className={`mt-6 w-full py-2.5 px-4 rounded-xl text-xs font-mono font-extrabold tracking-wider uppercase transition-all duration-300 ${style.buttonColor} flex items-center justify-center gap-2 cursor-pointer`}
                      >
                        <svg
                          className="w-4 h-4"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
                          />
                        </svg>
                        Edit
                      </button>
                    </div>

                    {/* Right Column: 2x2 Bento Metric Matrix */}
                    <div className="sm:w-7/12 p-5 grid grid-cols-2 gap-3 bg-[#070b16]/70">
                      <div className="rounded-2xl p-4 bg-white/[0.03] border border-white/[0.07] flex flex-col justify-between gap-2">
                        <div className="flex items-center justify-between">
                          <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400 font-bold">
                            Daily ROI (÷{daysInCurrentMonth})
                          </span>
                          <IconTrend className={style.iconColor} />
                        </div>
                        <p className="text-lg font-mono font-black text-slate-100">
                          {`${(parseMonthlyRoi(plan.ROI_overall) / daysInCurrentMonth).toFixed(4).replace(/\.?0+$/, "")}%`}
                        </p>
                      </div>

                      <div className="rounded-2xl p-4 bg-white/[0.03] border border-white/[0.07] flex flex-col justify-between gap-2">
                        <div className="flex items-center justify-between">
                          <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400 font-bold">
                            Monthly ROI (2%-15%)
                          </span>
                          <IconChart className={style.iconColor} />
                        </div>
                        <p className="text-lg font-mono font-black text-cyan-300">
                          {formatRoiDisplay(plan.ROI_overall)}
                        </p>
                      </div>

                      <div className="rounded-2xl p-4 bg-white/[0.03] border border-white/[0.07] flex flex-col justify-between gap-2">
                        <div className="flex items-center justify-between">
                          <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400 font-bold">
                            Direct Bonus (Lv 1)
                          </span>
                          <IconGift className={style.iconColor} />
                        </div>
                        <p className="text-lg font-mono font-black text-indigo-300">
                          {`${plan.Sponser_bonus || 0}%`}
                        </p>
                      </div>

                      {(plan.min || plan.max) && (
                        <div className="rounded-2xl p-4 bg-white/[0.03] border border-white/[0.07] flex flex-col justify-between gap-2">
                          <div className="flex items-center justify-between">
                            <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400 font-bold">
                              Investment Range
                            </span>
                            <IconRange className={style.iconColor} />
                          </div>
                          <p className="text-sm font-mono font-black text-amber-300 truncate">
                            {`$${plan.min || 0} - $${plan.max || 0}`}
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}

              {(!plans || plans.filter(p => p && p.name?.toLowerCase() !== "self plan").length === 0) && (
                <div className="col-span-full w-full text-center py-16 rounded-3xl border border-dashed border-white/15 bg-[#0b101d]/60">
                  <p className="text-slate-400 text-sm font-medium">
                    No investment plans yet. Create one to get started.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Edit Plan Modal */}
      {editingPlan && (
        <div className="kx-overlay kx-overlay--plan fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="fixed inset-0 bg-black/75 backdrop-blur-sm"
            onClick={closeEdit}
          />

          <div className="kx-notepad-host nw-glow-border relative w-full max-w-md bg-[#0b101d] border border-white/10 rounded-3xl shadow-2xl p-6">
<NotepadBinding />
            <div className="flex items-center justify-between mb-5 border-b border-white/10 pb-4">
              <h2 className="text-lg font-bold text-slate-100 flex items-center gap-2.5">
                <span className="w-1.5 h-5 rounded-full bg-gradient-to-b from-cyan-400 to-indigo-500" />
                Edit Plan — {editingPlan.name || "Plan"}
              </h2>
              <button
                onClick={closeEdit}
                className="text-slate-400 hover:text-slate-200 transition-colors text-lg leading-none p-1"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleUpdateSubmit} className="space-y-3">
              <Field label="Name">
                <input
                  type="text"
                  name="name"
                  value={formValues.name}
                  onChange={handleFieldChange}
                  disabled
                  className={disabledInputClass}
                />
              </Field>

              <Field label="Description">
                <textarea
                  name="description"
                  value={formValues.description}
                  onChange={handleFieldChange}
                  rows={2}
                  disabled
                  className={`${disabledInputClass} resize-none`}
                />
              </Field>

              <div className="grid grid-cols-2 gap-3">
                <Field label="Monthly Price">
                  <input
                    type="number"
                    name="monthly_price"
                    value={formValues.monthly_price}
                    onChange={handleFieldChange}
                    disabled
                    className={disabledInputClass}
                  />
                </Field>
                <Field label="Sponsor Bonus">
                  <input
                    type="number"
                    name="Sponser_bonus"
                    value={formValues.Sponser_bonus}
                    onChange={handleFieldChange}
                    disabled
                    className={disabledInputClass}
                  />
                </Field>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <Field label={`Daily ROI (%) — ÷${daysInCurrentMonth}`}>
                  <input
                    type="text"
                    name="ROI_day"
                    value={`${(parseMonthlyRoi(formValues.ROI_overall) / daysInCurrentMonth).toFixed(4).replace(/\.?0+$/, "")}%`}
                    disabled
                    className={disabledInputClass}
                  />
                </Field>
                <Field label="Monthly ROI (2% - 15%)">
                  <input
                    type="number"
                    step="0.01"
                    min="2"
                    max="15"
                    name="ROI_overall"
                    value={formValues.ROI_overall}
                    onChange={handleFieldChange}
                    className={inputClass}
                  />
                </Field>
              </div>
              {formError && (
                <p className="text-xs font-bold text-rose-400">{formError}</p>
              )}

              <div className="grid grid-cols-2 gap-3">
                <Field label="Min Investment">
                  <input
                    type="number"
                    name="min"
                    value={formValues.min}
                    onChange={handleFieldChange}
                    disabled
                    className={disabledInputClass}
                  />
                </Field>
                <Field label="Max Investment">
                  <input
                    type="number"
                    name="max"
                    value={formValues.max}
                    onChange={handleFieldChange}
                    disabled
                    className={disabledInputClass}
                  />
                </Field>
              </div>

              <div className="flex gap-3 pt-3">
                <button
                  type="submit"
                  disabled={saving}
                  className="flex-1 bg-gradient-to-r from-cyan-400 via-indigo-400 to-amber-400 hover:opacity-95 disabled:opacity-60 text-slate-950 font-bold py-2.5 rounded-xl text-sm transition-all shadow-[0_0_20px_rgba(34,211,238,0.25)]"
                >
                  {saving ? "Saving..." : "Save Changes"}
                </button>
                <button
                  type="button"
                  onClick={closeEdit}
                  className="px-4 bg-white/[0.04] border border-white/10 text-slate-300 hover:text-white hover:bg-white/10 py-2.5 rounded-xl text-sm transition-colors font-medium"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}

/* â”€â”€ Helpers â”€â”€ */

const inputClass =
  "w-full px-3 py-2.5 rounded-xl bg-[#060913] border border-white/10 text-slate-100 text-sm outline-none focus:border-cyan-400/60 focus:ring-2 focus:ring-cyan-400/20 transition-all";

const disabledInputClass =
  "w-full px-3 py-2.5 rounded-xl bg-white/[0.03] border border-white/10 text-slate-500 text-sm outline-none cursor-not-allowed";

function Field({ label, children }) {
  return (
    <div>
      <label className="block text-[11px] font-mono font-bold text-slate-400 mb-1.5 uppercase tracking-wider">
        {label}
      </label>
      {children}
    </div>
  );
}

function FeatureRow({ icon, label, value }) {
  return (
    <li className="flex items-center justify-between text-sm py-3 px-2 border-b border-white/10 last:border-b-0 hover:bg-white/[0.03] rounded-lg transition">
      <span className="flex items-center gap-2 text-slate-400 text-xs font-medium">
        {icon}
        {label}
      </span>
      <span className="font-mono font-bold text-slate-100 text-sm">{value}</span>
    </li>
  );
}

function IconTrend({ className }) {
  return (
    <svg className={`w-4 h-4 ${className}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 17l6-6 4 4 8-8M21 7v6h-6" />
    </svg>
  );
}

function IconChart({ className }) {
  return (
    <svg className={`w-4 h-4 ${className}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19V6M15 19V10M4 19h16M20 19V13" />
    </svg>
  );
}

function IconGift({ className }) {
  return (
    <svg className={`w-4 h-4 ${className}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12v9H4v-9M2 7h20v5H2V7zm10 0V4a2 2 0 10-2 2h2zm0 0a2 2 0 112-2v2h-2z" />
    </svg>
  );
}

function IconRange({ className }) {
  return (
    <svg className={`w-4 h-4 ${className}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12h18M3 12l4-4M3 12l4 4M21 12l-4-4M21 12l-4 4" />
    </svg>
  );
}




