import { Check, Leaf, Sparkles } from "lucide-react";
import type { Confession } from "../../lib/confessions";
import type { RedemptionAction } from "../../lib/redemptions";

interface RedemptionCardProps {
  confession: Confession;
  action: RedemptionAction;
  onComplete: () => void;
  isCompleted: boolean;
}

export default function RedemptionCard({
  confession,
  action,
  onComplete,
  isCompleted,
}: RedemptionCardProps) {
  return (
    <section
      className="redemption-card"
      aria-labelledby="redemption-card-title"
    >
      <div className="redemption-card-top">
        <span>
          <Leaf size={14} /> YOUR NEXT DEED
        </span>
        <span>{isCompleted ? "DEED ARCHIVED" : "READY TO REDEEM"}</span>
      </div>
      <p className="redemption-card-label">IN EXCHANGE FOR</p>
      <h2 id="redemption-card-title">{confession.confession}</h2>
      <div
        className="redemption-action-block"
        style={{ borderColor: action.color }}
      >
        <span className="redemption-action-kicker">THE EARTH SUGGESTS</span>
        <strong>{action.label}</strong>
        <p>{action.detail}</p>
        <small>{action.impact}</small>
      </div>
      <div className="redemption-recovery">
        <span>KARMA RECOVERED</span>
        <strong>-{action.karmaRecovered}</strong>
        <em>of +{confession.karmaDebt} debt</em>
      </div>
      {!isCompleted && (
        <button
          className="complete-redemption"
          type="button"
          onClick={onComplete}
        >
          <Check size={16} />
          <span>MARK AS COMPLETE</span>
        </button>
      )}
      {isCompleted && (
        <p className="redemption-complete">
          <Sparkles size={15} /> Redemption logged. The tree noticed.
        </p>
      )}
    </section>
  );
}
