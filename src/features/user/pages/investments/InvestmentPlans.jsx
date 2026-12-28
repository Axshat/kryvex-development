import { useState, useEffect } from "react";
import { ArrowUpRight, BarChart3, Layers3, ShieldCheck, Users, Wallet } from "lucide-react";
import Loader from "../../../../components/common/Loader";
import UserPlanConfirmation from "../../modals/UserPlanConfirmation";
import SuccessAlert from "../../../../components/common/SuccessAlert";
import ErrorAlert from "../../../../components/common/ErrorAlert";
import { getAllPlans } from "../../../../redux/planSlice";
import { getMyProfile } from "../../../../redux/userSlice";
import { clearErrors, clearMessage } from "../../../../redux/depositSlice";
import { useDispatch, useSelector } from "react-redux";
import { selectUser } from "../../../../redux/authSlice";

function PlanArtwork() {
  return (
    <svg className="hidden w-full max-w-[250px] self-center @min-[850px]:mt-auto @min-[850px]:block" viewBox="0 0 340 230" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="ip-art-line" x1="30" y1="210" x2="300" y2="20" gradientUnits="userSpaceOnUse">
          <stop stopColor="#2874c6" stopOpacity=".15" />
          <stop offset=".55" stopColor="#51c9ff" stopOpacity=".8" />
          <stop offset="1" stopColor="#a2eaff" stopOpacity=".9" />
        </linearGradient>
        <linearGradient id="ip-art-fill" x1="170" y1="35" x2="170" y2="195" gradientUnits="userSpaceOnUse">
          <stop stopColor="#3cbeff" stopOpacity=".24" />
          <stop offset="1" stopColor="#2471c7" stopOpacity=".02" />
        </linearGradient>
      </defs>
      <g stroke="url(#ip-art-line)" strokeWidth="1">
        <ellipse cx="174" cy="120" rx="144" ry="53" transform="rotate(-20 174 120)" opacity=".55" />
        <ellipse cx="174" cy="120" rx="112" ry="41" transform="rotate(-20 174 120)" opacity=".5" />
        <path d="M75 143 171 92 269 124 174 178Z" fill="url(#ip-art-fill)" />
        <path d="M75 128 171 77 269 109 174 163Z" fill="url(#ip-art-fill)" />
        <path d="M75 113 171 62 269 94 174 148Z" fill="url(#ip-art-fill)" />
        <path d="M75 98 171 47 269 79 174 133Z" fill="url(#ip-art-fill)" />
        <path d="m105 99 67-35 67 22-66 36Z" opacity=".7" />
        <path d="m126 98 46-24 45 15-45 25Z" opacity=".5" />
      </g>
      <g fill="#8ce5ff">
        <circle cx="42" cy="148" r="2.5" />
        <circle cx="292" cy="85" r="2.5" />
        <circle cx="222" cy="39" r="2" />
      </g>
    </svg>
  );
}

function InvestmentPlanCard({ plan, index, onChoose, loading }) {
  const featured = index === 0;
  return (
    <article className={`flex min-w-0 flex-col rounded-3xl border bg-slate-950 p-5 sm:p-6 ${featured ? "border-cyan-400/35" : "border-slate-400/20"}`}>
      <div className="flex items-center justify-between gap-3">
        <span className="inline-flex size-11 items-center justify-center rounded-xl border border-cyan-400/25 bg-cyan-400/10 text-cyan-300"><Wallet size={22} /></span>
        <span className="rounded-full border border-slate-400/20 px-3 py-1 text-xs font-semibold text-slate-400">Tier {String(index + 1).padStart(2, "0")}</span>
      </div>
      <div className="my-5">
        <h3 className="break-words text-xl font-bold tracking-tight text-slate-100">{plan.name || "Plan"}</h3>
        <p className="mt-1 break-words text-sm leading-relaxed text-slate-400">{plan.description || "Fixed daily yield, credited automatically to your balance."}</p>
      </div>
      <div className="mt-auto rounded-2xl border border-cyan-400/15 bg-cyan-400/5 px-4 py-3">
        <span className="flex items-center gap-2 text-xs font-medium text-slate-400"><BarChart3 size={14} /> Daily return</span>
        <div className="text-4xl font-bold tracking-tight text-cyan-300">{plan.ROI_day || 0}<span className="ml-0.5 text-2xl">%</span></div>
      </div>
      <dl className="my-4 divide-y divide-slate-400/20">
        <div className="flex items-center justify-between gap-3 py-3"><dt className="flex items-center gap-2 text-sm text-slate-400"><Wallet size={15} /> Capital</dt><dd className="font-semibold text-slate-100">${plan.monthly_price || 0}</dd></div>
        <div className="flex items-center justify-between gap-3 py-3"><dt className="flex items-center gap-2 text-sm text-slate-400"><Users size={15} /> Sponsor bonus</dt><dd className="font-semibold text-slate-100">{plan.Sponser_bonus || 0}%</dd></div>
      </dl>
      <button type="button" className="flex min-h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-linear-to-r from-cyan-400 to-blue-500 px-4 text-sm font-bold text-slate-950 transition hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-400 disabled:cursor-wait disabled:opacity-50" onClick={() => onChoose(plan)} disabled={loading}>
        {loading ? <span className="size-4 animate-spin rounded-full border-2 border-current border-r-transparent" aria-label="Loading" /> : <>Choose plan <ArrowUpRight size={17} /></>}
      </button>
    </article>
  );
}

export default function InvestmentPlans() {
  const dispatch = useDispatch();
  const { plans, loading } = useSelector((state) => state.plans);
  const { error, message, loading: topUpLoading } = useSelector(
    (state) => state.alltopup
  );
  const auth = useSelector(selectUser);
  const visiblePlans = plans || [];
  const [planConfirm, setPlanConfirm] = useState(false);
  const [plan, setPlan] = useState(null);

  useEffect(() => {
    dispatch(getAllPlans());
    dispatch(getMyProfile());
  }, [dispatch]);

  useEffect(() => {
    if (error) {
      const t = setInterval(() => dispatch(clearErrors()), 3000);
      return () => clearInterval(t);
    }
  }, [error, dispatch]);

  useEffect(() => {
    if (message) {
      const t = setInterval(() => dispatch(clearMessage()), 3000);
      return () => clearInterval(t);
    }
  }, [message, dispatch]);

  function handleBuyPlan(p) {
    setPlan(p);
    setPlanConfirm(true);
  }

  function isclose() {
    setPlan(null);
    setPlanConfirm(false);
  }

  if (loading) return <Loader isLoading={true} />;

  return (
    <>
      {message && <SuccessAlert message={message} />}
      {error && <ErrorAlert error={error} />}
      <main className="@container min-h-screen bg-none px-4 pb-12 pt-6 text-slate-100 sm:px-6 border border-slate-700 rounded-3xl">
        <div className="mx-auto max-w-[1440px]">
          <section aria-labelledby="ip-plans-title p-4 m-4">
            <div className="m-5 flex items-end justify-between gap-3">
              <div>
                {/* <span className="text-[11px] font-bold uppercase tracking-widest text-cyan-300">Plan directory</span> */}
                <h1 id="ip-plans-title" className="mt-1 text-2xl font-bold tracking-tight sm:text-3xl">Available plans</h1>
              </div>
              <span className="rounded-full border border-slate-400/20 px-3 py-1 text-xs font-semibold text-slate-400">{visiblePlans.length} {visiblePlans.length === 1 ? "plan" : "plans"}</span>
            </div>
            <div className="grid gap-4 @min-[850px]:grid-cols-[minmax(300px,0.9fr)_minmax(0,1.6fr)]">
              <header className="flex min-w-0 flex-col items-start rounded-3xl border border-slate-400/20 bg-slate-950 p-6 sm:p-8">
                <div>
                  <span className="inline-flex items-center gap-2 rounded-full border border-cyan-400/25 bg-cyan-400/10 px-3 py-1.5 text-xs font-semibold text-cyan-300"><Layers3 size={14} /> Investment plans</span>
                  <h2 className="mt-5 text-3xl font-bold leading-tight tracking-tight">Explore investment plans</h2>
                  <p className="mt-3 text-sm leading-relaxed text-slate-400">Compare daily returns, capital requirements and sponsor bonuses to find a plan that fits your goals.</p>
                </div>
                <PlanArtwork />
              </header>
            {visiblePlans.length > 0 ? (
              <div className="grid min-w-0 grid-cols-[repeat(auto-fit,minmax(min(240px,100%),1fr))] gap-4">
                {visiblePlans.map((p, index) => (
                  <InvestmentPlanCard key={p.id || index} plan={p} index={index} onChoose={handleBuyPlan} loading={topUpLoading} />
                ))}
              </div>
            ) : (
              <div className="rounded-3xl border border-slate-400/20 bg-slate-950 p-10 text-center">
                <Layers3 size={24} className="mx-auto mb-3 text-cyan-300" />
                <h3 className="text-lg font-bold">No plans available</h3>
                <p className="mt-1 text-sm text-slate-400">Check back shortly for new investment tiers.</p>
              </div>
            )}
            </div>
          </section>
          <div className="mt-5 flex items-center gap-2 text-xs text-slate-400"><ShieldCheck size={16} className="text-cyan-300" /> Review your plan details before confirming.</div>
        </div>
      </main>
      {planConfirm && (
        <UserPlanConfirmation isclose={isclose} plan={plan} user_id={auth?.id} />
      )}
    </>
  );
}
