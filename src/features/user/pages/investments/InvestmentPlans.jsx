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
import "./InvestmentPlans.css";

function PlanArtwork() {
  return (
    <svg className="ip-artwork" viewBox="0 0 340 230" fill="none" aria-hidden="true">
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
    <article className={`ip-card${featured ? " ip-card-featured" : ""}`}>
      <div className="ip-card-top">
        <span className="ip-card-icon"><Wallet size={22} /></span>
        <span className="ip-tier">Tier {String(index + 1).padStart(2, "0")}</span>
      </div>
      <div className="ip-card-heading">
        <h3>{plan.name || "Plan"}</h3>
        <p>{plan.description || "Fixed daily yield, credited automatically to your balance."}</p>
      </div>
      <div className="ip-return">
        <span className="ip-label"><BarChart3 size={14} /> Daily return</span>
        <div className="ip-return-value">{plan.ROI_day || 0}<span>%</span></div>
      </div>
      <dl className="ip-details">
        <div><dt><Wallet size={15} /> Capital</dt><dd>${plan.monthly_price || 0}</dd></div>
        <div><dt><Users size={15} /> Sponsor bonus</dt><dd>{plan.Sponser_bonus || 0}%</dd></div>
      </dl>
      <button type="button" className="ip-choose" onClick={() => onChoose(plan)} disabled={loading}>
        {loading ? <span className="ip-spinner" aria-label="Loading" /> : <>Choose plan <ArrowUpRight size={17} /></>}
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
      <main className="investment-page">
        <div className="ip-container">
          <header className="ip-hero">
            <div className="ip-hero-copy">
              <span className="ip-eyebrow"><Layers3 size={14} /> Investment plans</span>
              <h1>Explore investment plans</h1>
              <p>Compare daily returns, capital requirements and sponsor bonuses to find a plan that fits your goals.</p>
            </div>
            <PlanArtwork />
          </header>
          <section aria-labelledby="ip-plans-title" className="ip-section">
            <div className="ip-section-heading">
              <div>
                <span className="ip-section-kicker">Plan directory</span>
                <h2 id="ip-plans-title">Available plans</h2>
              </div>
              <span className="ip-count">{visiblePlans.length} {visiblePlans.length === 1 ? "plan" : "plans"}</span>
            </div>
            {visiblePlans.length > 0 ? (
              <div className="ip-grid">
                {visiblePlans.map((p, index) => (
                  <InvestmentPlanCard key={p.id || index} plan={p} index={index} onChoose={handleBuyPlan} loading={topUpLoading} />
                ))}
              </div>
            ) : (
              <div className="ip-empty">
                <span className="ip-card-icon"><Layers3 size={22} /></span>
                <h3>No plans available</h3>
                <p>Check back shortly for new investment tiers.</p>
              </div>
            )}
          </section>
          <div className="ip-note"><ShieldCheck size={16} /> Review your plan details before confirming.</div>
        </div>
      </main>
      {planConfirm && (
        <UserPlanConfirmation isclose={isclose} plan={plan} user_id={auth?.id} />
      )}
    </>
  );
}
