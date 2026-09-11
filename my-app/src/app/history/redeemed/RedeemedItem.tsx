import {
  ArrowUpRight,
  CalendarDays,
  Check,
  Leaf,
  Sparkles,
} from "lucide-react";
import type { Confession } from "../../../lib/confessions";
import type { Redemption } from "../../../lib/redemptions";

interface RedeemedItemProps {
  redemption: Redemption;
  confession: Confession | undefined;
  onOpen: (redemption: Redemption) => void;
}

export default function RedeemedItem({
  redemption,
  confession,
  onOpen,
}: RedeemedItemProps) {
  return (
    <button
      className="redeemed-collectible"
      type="button"
      onClick={() => onOpen(redemption)}
    >
      <span className="redeemed-collectible-seal">
        <Check size={16} />
        <small>DONE</small>
      </span>
      <span className="redeemed-collectible-content">
        <span className="redeemed-collectible-meta">
          <span>{confession?.categoryLabel ?? "REDEMPTION TRACE"}</span>
          <span>{confession?.level ?? "ROOTED"} WEIGHT</span>
        </span>
        <strong>{redemption.confession}</strong>
        <span className="redeemed-collectible-action">
          <Leaf size={13} /> {redemption.actionLabel}
        </span>
        <span className="redeemed-collectible-footer">
          <span>
            <Sparkles size={13} /> -{redemption.karmaRecovered} karma
          </span>
          <span>
            <CalendarDays size={13} />{" "}
            {new Date(redemption.completedAt).toLocaleDateString("id-ID")}
          </span>
        </span>
      </span>
      <ArrowUpRight className="redeemed-collectible-arrow" size={18} />
    </button>
  );
}
