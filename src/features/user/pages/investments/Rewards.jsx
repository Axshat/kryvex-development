import NotepadBinding from "../../../../components/common/NotepadBinding";
import { useEffect, useMemo, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  ArrowRight, Award, Check, CheckCircle, ChevronRight, CircleDollarSign,
  Flag, Layers3, Lock, Network, ShieldCheck, Trophy, Wallet, Sparkles,
} from "lucide-react";
import { fetchUserRewards, fetchUserBusiness } from "../../../../redux/rewardSlice";
import "./Rewards.css";
import rewardsMedal from "../../../../assets/dashboard/rewards-medal.svg";

const isOn = (value) => Number(value) === 1;
const money = (value) => Number(value || 0).toLocaleString("en-US");
const targetText = (reward) =>
  Number(reward.level) > 1
    ? `${reward.required_count || 0} × R${reward.required_rank || 0}`
    : `$${money(reward.threshold)}`;

const getStatus = (reward) =>
  isOn(reward.is_completed) ? "Completed" : isOn(reward.is_active) ? "In progress" : "Locked";

function CompletionDialog({ count, onClose }) {
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (count && dialog && !dialog.open) dialog.showModal();
    return () => { if (dialog?.open) dialog.close(); };
  }, [count]);

  if (!count) return null;

  return (
    <dialog ref={dialogRef} className="rewards-dialog kx-notepad-host" onCancel={(event) => { event.preventDefault(); onClose(); }} aria-labelledby="completion-title">
      <NotepadBinding />
      <div className="rewards-dialog-icon"><Trophy size={28} /></div>
      <h2 id="completion-title">Level completed</h2>
      <p>You completed {count} new reward {count === 1 ? "level" : "levels"}. Your daily salary has been updated.</p>
      <button type="button" className="rewards-primary-button" onClick={onClose} autoFocus>Continue <ArrowRight size={16} /></button>
    </dialog>
  );
}

function RewardStatus({ reward }) {
  const status = getStatus(reward);
  const Icon = status === "Completed" ? CheckCircle : status === "In progress" ? Flag : Lock;
  return <span className={`rewards-status ${status === "Completed" ? "is-complete" : status === "In progress" ? "is-active" : "is-locked"}`}><Icon size={13} />{status}</span>;
}

function LegProgress({ leg, index, isRank, requiredRank }) {
  const current = Number((isRank ? leg.rankCount : leg.totalBusiness) || 0);
  const required = Number(leg.required || 0);
  const percent = Math.min(100, Math.max(0, required > 0 ? current / required * 100 : 0));
  const format = (value) => `${isRank ? "" : "$"}${money(value)}`;

  return (
    <article className="rewards-panel rewards-leg">
      <div className="rewards-panel-heading">
        <span className="rewards-icon"><Network size={19} /></span>
        <div className="rewards-heading-text">
          <h3>{index === 0 || leg.label === "leg1" ? "Strongest leg" : "Other legs"}</h3>
          <p>{isRank ? `R${requiredRank} members` : "Team business"}</p>
        </div>
        <span className={`rewards-status ${leg.achieved ? "is-complete" : "is-active"}`}>{leg.achieved ? <Check size={13} /> : <Flag size={13} />}{leg.achieved ? "Goal met" : "In progress"}</span>
      </div>
      <div className="rewards-leg-value"><strong>{format(current)}</strong><span>{Math.round(percent)}%</span></div>
      <div className="rewards-track" role="progressbar" aria-label="Leg target progress" aria-valuenow={Math.round(percent)} aria-valuemin={0} aria-valuemax={100}>
        <div style={{ width: `${percent}%` }} />
      </div>
      <div className="rewards-leg-foot"><span>Target {format(required)}</span><span>Remaining {format(Math.max(0, required - current))}</span></div>
    </article>
  );
}

export default function Rewards() {
  const dispatch = useDispatch();
  const { auth } = useSelector((state) => state.auth);
  const { rewards: rawRewards, loading, totalBusiness, error } = useSelector((state) => state.rewards);
  const [selectedReward, setSelectedReward] = useState(null);
  const [newLevels, setNewLevels] = useState(0);
  const previewRef = useRef(null);

  const handleSelectReward = (reward) => {
    setSelectedReward(reward);
    const bounds = previewRef.current?.getBoundingClientRect();
    if (bounds && (bounds.top < 0 || bounds.bottom > window.innerHeight)) {
      const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      previewRef.current.scrollIntoView({ behavior: reduceMotion ? "instant" : "smooth", block: "nearest" });
    }
  };

  useEffect(() => {
    if (auth?.id) {
      (async () => {
        await dispatch(fetchUserBusiness(auth.id));
        dispatch(fetchUserRewards(auth.id));
      })();
    }
  }, [dispatch, auth?.id]);

  const rewards = useMemo(() => rawRewards ? [...rawRewards].sort((a, b) => a.level - b.level) : [], [rawRewards]);

  useEffect(() => {
    if (!auth?.id || !rewards.length) return;
    const done = rewards.filter((reward) => isOn(reward.is_completed)).length;
    const key = `rewards_completed_${auth.id}`;
    try {
      const saved = localStorage.getItem(key);
      if (saved !== null && done > Number(saved)) setNewLevels(done - Number(saved));
      localStorage.setItem(key, String(Math.max(done, Number(saved) || 0)));
    } catch {
      /* Storage may be unavailable. */
    }
  }, [rewards, auth?.id]);

  const completed = rewards.filter((reward) => isOn(reward.is_completed));
  const active = rewards.find((reward) => isOn(reward.is_active) && !isOn(reward.is_completed));
  const salaryReward = completed.find((reward) => isOn(reward.salary_active));
  const legs = totalBusiness?.legs || [];
  const legsAchieved = legs.filter((leg) => leg.achieved).length;
  const progress = rewards.length ? Math.round(completed.length / rewards.length * 100) : 0;
  const preview = rewards.find((reward) => reward.id === selectedReward?.id) || active || rewards[0];
  const allDone = rewards.length > 0 && completed.length === rewards.length;

  if (loading && !rewards.length) {
    return <div className="rewards-page"><div className="rewards-panel rewards-empty" role="status">Loading rewards…</div></div>;
  }

  return (
    <div className="rewards-page">
      <section className="rewards-hero">
        <div className="rewards-hero-content">
          <span className="rewards-eyebrow"><Sparkles size={14} /> Rewards program</span>
          <h1>Rewards hub</h1>
          <p>Advance through levels, track team targets and unlock daily salary.</p>
          <div className="rewards-hero-meta">
            <div><span>Lifetime business</span><strong>${money(totalBusiness?.totalLifetimeBusiness)}</strong></div>
            <div><span>Current level</span><strong>{active ? `Level ${active.level}` : allDone ? "All completed" : "—"}</strong></div>
          </div>
        </div>
        <div className="rewards-medal-art" aria-hidden="true">
          <img src={rewardsMedal} alt="" />
        </div>
      </section>

      <section className="rewards-summary" aria-label="Rewards summary">
        <article className="rewards-panel rewards-stat">
          <span className="rewards-icon"><Layers3 size={20} /></span>
          <div><p>Levels completed</p><strong>{completed.length} <small>/ {rewards.length}</small></strong></div>
          <div className="rewards-track" role="progressbar" aria-label="Levels completed" aria-valuenow={progress} aria-valuemin={0} aria-valuemax={100}><div style={{ width: `${progress}%` }} /></div>
          <span className="rewards-stat-note">{progress}% complete</span>
        </article>
        <article className="rewards-panel rewards-stat">
          <span className="rewards-icon"><Network size={20} /></span>
          <div><p>Team targets met</p><strong>{legsAchieved} <small>/ {legs.length}</small></strong></div>
          <span className="rewards-stat-note">{legs.length && legsAchieved === legs.length ? "All targets met" : "Qualification progress"}</span>
        </article>
        <article className="rewards-panel rewards-stat">
          <span className="rewards-icon rewards-gold"><Wallet size={20} /></span>
          <div><p>Daily salary</p><strong>${money(salaryReward?.day_salary)}</strong></div>
          <span className="rewards-stat-note">{salaryReward ? "Currently active" : "No active salary level"}</span>
        </article>
      </section>

      {rewards.length > 0 && <section className="rewards-panel rewards-journey">
        <div className="rewards-section-title">
          <div><h2>Level journey</h2><p>Select any level to inspect its reward details.</p></div>
          <span className="rewards-count">{completed.length} of {rewards.length} completed</span>
        </div>
        <div className="rewards-journey-scroll">
          <div className="rewards-journey-track">
            {rewards.map((reward, index) => {
              const status = getStatus(reward);
              return (
                <div className="rewards-journey-step" key={reward.id}>
                  <button type="button" className={`rewards-node ${status === "Completed" ? "is-complete" : status === "In progress" ? "is-active" : "is-locked"} ${preview?.id === reward.id ? "is-selected" : ""}`}
                    aria-label={`Level ${reward.level}, ${reward.title}, ${status}`} aria-pressed={preview?.id === reward.id}
                    onClick={() => handleSelectReward(reward)}>
                    <span className="rewards-node-icon">{status === "Completed" ? <Check size={17} /> : status === "In progress" ? <Flag size={16} /> : <Lock size={15} />}</span>
                    <span>Level {reward.level}</span>
                  </button>
                  {index < rewards.length - 1 && <span aria-hidden="true" className={`rewards-connector ${status === "Completed" ? "is-complete" : ""}`} />}
                </div>
              );
            })}
          </div>
        </div>
        {preview && <div ref={previewRef} className="rewards-panel rewards-preview" aria-live="polite">
          <div className="rewards-panel-heading">
            <span className="rewards-icon rewards-gold"><Award size={20} /></span>
            <div className="rewards-heading-text"><p>Level {preview.level} details</p><h3>{preview.title}</h3></div>
            <RewardStatus reward={preview} />
          </div>
          <div className="rewards-detail-grid">
            <div><span>Salary</span><strong>${money(preview.day_salary ?? preview.salary ?? preview.month_salary)}{preview.day_salary != null ? " / day" : preview.month_salary != null && preview.salary == null ? " / month" : ""}</strong></div>
            <div><span>Target per leg</span><strong>{targetText(preview)}</strong></div>
            <div><span>Reward amount</span><strong>${money(preview.reward_amount)}</strong></div>
            {preview.milestone_reward && <div><span>Milestone bonus</span><strong>{preview.milestone_reward}</strong></div>}
          </div>
        </div>}
      </section>}

      {legs.length > 0 && <section className="rewards-section">
        <div className="rewards-section-title"><div><h2>Team qualification</h2><p>Progress toward the requirements for your current level.</p></div></div>
        <div className="rewards-legs">{legs.map((leg, index) => <LegProgress key={leg.label || index} leg={leg} index={index} isRank={totalBusiness?.qualificationType === "rank"} requiredRank={totalBusiness?.requiredRank} />)}</div>
      </section>}

      <section className="rewards-section">
        <div className="rewards-section-title">
          <div><h2>Reward milestones</h2><p>Select a level to view its requirements and rewards.</p></div>
          <span className="rewards-count">{rewards.length} levels</span>
        </div>
        {error && !rewards.length && <div className="rewards-panel rewards-empty" role="alert">Unable to load rewards. Please refresh the page to try again.</div>}
        {!error && !rewards.length && <div className="rewards-panel rewards-empty">No reward levels are available yet.</div>}
        <div className="rewards-milestones">
          {rewards.map((reward) => (
            <button type="button" key={reward.id} className={`rewards-panel rewards-level ${getStatus(reward) === "Completed" ? "is-complete" : getStatus(reward) === "In progress" ? "is-active" : "is-locked"} ${preview?.id === reward.id ? "is-selected" : ""}`} aria-pressed={preview?.id === reward.id} onClick={() => handleSelectReward(reward)}>
              <div className="rewards-level-top">
                <span className="rewards-level-badge"><ShieldCheck size={26} /><b>{String(reward.level).padStart(2, "0")}</b></span>
                <RewardStatus reward={reward} />
              </div>
              <div className="rewards-level-title"><span>Level {reward.level}</span><h3>{reward.title}</h3></div>
              <div className="rewards-level-bottom"><span><CircleDollarSign size={15} /> {targetText(reward)} / leg</span><ChevronRight size={16} /></div>
            </button>
          ))}
        </div>
      </section>

      <div className="rewards-panel rewards-note"><ShieldCheck size={20} /><p>{allDone ? "All reward levels are completed." : totalBusiness?.qualifies ? "Target met. Refresh the page to complete your level." : "Levels complete automatically once both legs reach their target."}</p></div>
      <CompletionDialog count={newLevels} onClose={() => setNewLevels(0)} />
    </div>
  );
}
