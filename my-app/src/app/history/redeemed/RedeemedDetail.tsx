import { ArrowLeft, X } from "lucide-react";
import type { Confession } from "../../../lib/confessions";
import type { Redemption } from "../../../lib/redemptions";
import KarmaCard from "./KarmaCard";

interface RedeemedDetailProps {
  redemption: Redemption;
  confession: Confession | undefined;
  achievementNumber: number;
  achievementTotal: number;
  onClose: () => void;
}

export default function RedeemedDetail({
  redemption,
  confession,
  achievementNumber,
  achievementTotal,
  onClose,
}: RedeemedDetailProps) {
  return (
    <div
      className="redeemed-detail-backdrop"
      role="presentation"
      onClick={onClose}
    >
      <section
        className="redeemed-detail"
        role="dialog"
        aria-modal="true"
        aria-labelledby="redeemed-detail-title"
        onClick={(event) => event.stopPropagation()}
      >
        <button
          className="redeemed-detail-close"
          type="button"
          onClick={onClose}
          aria-label="Close redeemed detail"
        >
          <X size={18} />
        </button>
        <div className="redeemed-detail-heading">
          <p className="app-kicker">
            <span /> REDEMPTION ARCHIVE
          </p>
          <span>TRACE {String(achievementNumber).padStart(2, "0")}</span>
        </div>
        <h2 id="redeemed-detail-title">
          THE WEIGHT
          <br />
          <em>SHIFTED.</em>
        </h2>
        <p className="redeemed-detail-copy">{redemption.actionDetail}</p>
        <div className="redeemed-detail-facts">
          <span>
            <b>{confession?.level ?? "ROOTED"}</b> LEVEL
          </span>
          <span>
            <b>-{redemption.karmaRecovered}</b> KARMA
          </span>
          <span>
            <b>
              {new Date(redemption.completedAt).toLocaleDateString("id-ID")}
            </b>{" "}
            DATE
          </span>
        </div>
        <div className="redeemed-detail-confession">
          <span>ORIGINAL CONFESSION</span>
          <strong>{redemption.confession}</strong>
        </div>
        <KarmaCard
          redemption={redemption}
          level={confession?.level ?? "ROOTED"}
          karmaDebt={confession?.karmaDebt ?? redemption.karmaRecovered}
          achievementNumber={achievementNumber}
          achievementTotal={achievementTotal}
        />
        <button
          className="redeemed-detail-back"
          type="button"
          onClick={onClose}
        >
          <ArrowLeft size={14} /> BACK TO COLLECTION
        </button>
      </section>
    </div>
  );
}
