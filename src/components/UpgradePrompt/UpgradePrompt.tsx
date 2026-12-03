import React from "react";
import { Lock, Sparkles } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { FEATURE_INFO, FEATURE_MIN_PLAN, planName, type Feature } from "@/config/plans";

interface Props {
  feature: Feature;
  /** Owners can upgrade; staff are told to ask the owner. */
  canUpgrade: boolean;
  /** Compact card inside another page (e.g. a Settings section) instead of a full panel. */
  compact?: boolean;
  /** Opens the upgrade dialog directly (when already on Settings). Defaults to Settings → upgrade. */
  onUpgrade?: () => void;
}

/** Shown instead of a feature the gym's plan does not include. */
const UpgradePrompt: React.FC<Props> = ({ feature, canUpgrade, compact, onUpgrade }) => {
  const navigate = useNavigate();
  const info = FEATURE_INFO[feature];
  const required = planName(FEATURE_MIN_PLAN[feature]);

  const action = canUpgrade ? (
    <button className="btn-blue inline-flex items-center gap-1.5" onClick={onUpgrade ?? (() => navigate("/dashboard/settings?upgrade=1"))}>
      <Sparkles size={15} /> Upgrade to {required}
    </button>
  ) : (
    <p className="text-[0.85rem] text-[color:var(--text-muted)] m-0">Ask your gym owner to upgrade to the {required} plan.</p>
  );

  if (compact) {
    return (
      <div className="gym-card [grid-column:1_/_-1] flex items-center justify-between gap-4 flex-wrap">
        <div className="flex items-start gap-3">
          <span className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0 [background:var(--bg-secondary)]">
            <Lock size={17} className="text-[color:var(--text-secondary)]" />
          </span>
          <div>
            <h3 className="text-[1.05rem] font-bold text-[color:var(--text-primary)] m-0">{info.label}</h3>
            <p className="text-[0.85rem] text-[color:var(--text-secondary)] mt-1 mb-0">
              {info.description} Available on the {required} plan.
            </p>
          </div>
        </div>
        {action}
      </div>
    );
  }

  return (
    <div className="page-container">
      <div className="gym-card max-w-[560px] mx-auto mt-10 text-center flex flex-col items-center gap-3 py-10 px-8">
        <span className="w-14 h-14 rounded-2xl flex items-center justify-center [background:var(--bg-secondary)]">
          <Lock size={26} className="text-[color:var(--primary)]" />
        </span>
        <h2 className="text-[1.4rem] font-bold text-[color:var(--text-primary)] m-0">{info.label}</h2>
        <p className="text-[0.95rem] text-[color:var(--text-secondary)] m-0">{info.description}</p>
        <p className="text-[0.85rem] text-[color:var(--text-muted)] m-0">
          This is not included in your current plan. It is available on the <strong>{required}</strong> plan.
        </p>
        <div className="mt-2">{action}</div>
      </div>
    </div>
  );
};

export default UpgradePrompt;
