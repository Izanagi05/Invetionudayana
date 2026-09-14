import { ArrowRight, CircleCheck, Gauge, RotateCw } from "lucide-react";
import type { Confession } from "../../lib/confessions";

interface HistoryItemProps {
  confession: Confession;
  spinsUsed: number;
  maxSpins: number;
}

export default function HistoryItem({
  confession,
  spinsUsed,
  maxSpins,
}: HistoryItemProps) {
  const spinsLeft = Math.max(maxSpins - spinsUsed, 0);
  const canRedeem = spinsLeft > 0;

  return (
    <article className="history-orbit-item">
      <div className="history-orbit-mark" aria-hidden="true">
        <span>{String(confession.karmaDebt).padStart(2, "0")}</span>
        <small>KARMA</small>
      </div>
      <div className="history-orbit-copy">
        <div className="history-orbit-meta">
          <span>{confession.categoryLabel}</span>
          <span
            className={`history-level history-level-${confession.level.toLowerCase()}`}
          >
            {confession.level} WEIGHT
          </span>
        </div>
        <h2>{confession.confession}</h2>
        <div className="history-orbit-stats">
          <span>
            <Gauge size={13} /> {confession.impactPercent}% impact
          </span>
          <span>
            <RotateCw size={13} /> {spinsLeft} / {maxSpins} spins left
          </span>
          <span>
            <CircleCheck size={13} /> UNREDEEMED
          </span>
        </div>
      </div>
      <a
        className={`history-redeem-action ${canRedeem ? "" : "is-disabled"}`}
        href={
          canRedeem
            ? `/redeem?confession=${encodeURIComponent(confession.id)}`
            : undefined
        }
        aria-disabled={!canRedeem}
        onClick={(event) => {
          if (!canRedeem) event.preventDefault();
        }}
      >
        <span>{canRedeem ? "TEBUS DOSA" : "SPINS EXHAUSTED"}</span>
        {canRedeem && <ArrowRight size={16} />}
      </a>
    </article>
  );
}
