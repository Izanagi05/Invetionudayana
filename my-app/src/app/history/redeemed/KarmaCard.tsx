import { Check, Copy, Leaf, Share2, Sparkles } from "lucide-react";
import { useState } from "react";
import type { Redemption } from "../../../lib/redemptions";

interface KarmaCardProps {
  redemption: Redemption;
  level: string;
  karmaDebt: number;
  achievementNumber: number;
  achievementTotal: number;
}

function getShareText({ redemption, level, karmaDebt }: KarmaCardProps) {
  const progress = Math.min(
    Math.round((redemption.karmaRecovered / Math.max(karmaDebt, 1)) * 100),
    100,
  );
  return `KARMA BUMI / REDEMPTION COMPLETE\n\n"${redemption.confession}"\n\n-${redemption.karmaRecovered} karma redeemed via ${redemption.actionLabel}.\nAchievement: ${level} / ${progress}% lighter.`;
}

export default function KarmaCard({
  redemption,
  level,
  karmaDebt,
  achievementNumber,
  achievementTotal,
}: KarmaCardProps) {
  const [copied, setCopied] = useState(false);
  const progress = Math.min(
    Math.round((redemption.karmaRecovered / Math.max(karmaDebt, 1)) * 100),
    100,
  );
  const shareText = getShareText({
    redemption,
    level,
    karmaDebt,
    achievementNumber,
    achievementTotal,
  });

  const copyCard = async () => {
    await navigator.clipboard?.writeText(shareText);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  const shareCard = async () => {
    if (navigator.share) {
      await navigator.share({
        title: "Karma Bumi redemption",
        text: shareText,
      });
      return;
    }
    await copyCard();
  };

  return (
    <section className="karma-share-card" aria-label="Shareable Karma Card">
      <div className="karma-share-card-noise" aria-hidden="true" />
      <div className="karma-share-card-topline">
        <span>
          <Leaf size={14} /> KARMA BUMI
        </span>
        <span>
          ACHIEVEMENT {String(achievementNumber).padStart(2, "0")} /{" "}
          {String(achievementTotal).padStart(2, "0")}
        </span>
      </div>
      <div className="karma-share-card-orbit" aria-hidden="true">
        <Sparkles size={18} />
        <strong>-{redemption.karmaRecovered}</strong>
        <small>
          KARMA
          <br />
          REDEEMED
        </small>
      </div>
      <p className="karma-share-card-kicker">THE WEIGHT HAS SHIFTED</p>
      <blockquote>“{redemption.confession}”</blockquote>
      <div className="karma-share-card-action">
        <span>REDEMPTION ACTION</span>
        <strong>{redemption.actionLabel}</strong>
      </div>
      <div className="karma-share-card-progress">
        <div>
          <span>EARTHWARD PROGRESS</span>
          <b>{progress}% LIGHTER</b>
        </div>
        <i>
          <em style={{ width: `${progress}%` }} />
        </i>
      </div>
      <div className="karma-share-card-footer">
        <span>{level} WEIGHT / ROOTS REMEMBER</span>
        <span>
          {new Date(redemption.completedAt).toLocaleDateString("id-ID")}
        </span>
      </div>
      <div className="karma-share-card-actions">
        <button type="button" onClick={copyCard}>
          <Copy size={15} /> {copied ? "COPIED" : "COPY CARD"}
        </button>
        <button type="button" onClick={shareCard}>
          <Share2 size={15} /> SHARE
        </button>
      </div>
      {copied && (
        <p className="karma-share-card-status" role="status">
          <Check size={13} /> Karma Card copied to clipboard.
        </p>
      )}
    </section>
  );
}
