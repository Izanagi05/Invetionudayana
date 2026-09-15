import { ArrowRight, Check, Share2, Sparkles, X } from "lucide-react";
import { useEffect, useState } from "react";
import type { Confession } from "../../lib/confessions";
import {
  completeRedemption,
  recordSpin,
  REDEMPTION_ACTIONS,
  type Redemption,
  type RedemptionAction,
} from "../../lib/redemptions";
import { recordTreeGrowth, syncTreeHistory } from "../../app/tree/logic";
import RedemptionWheel from "./RedemptionWheel";

interface RedeemFlowProps {
  confession: Confession;
  username: string;
  onClose: () => void;
}

type FlowState = "spin" | "mission";

export default function RedeemFlow({
  confession,
  username,
  onClose,
}: RedeemFlowProps) {
  const [flowState, setFlowState] = useState<FlowState>("spin");
  const [action, setAction] = useState<RedemptionAction | null>(null);
  const [redemption, setRedemption] = useState<Redemption | null>(null);
  const [copied, setCopied] = useState(false);

  const handleResult = (selectedAction: RedemptionAction) => {
    setAction(selectedAction);
    setFlowState("mission");
    
    // Auto-save the redemption
    const completed = completeRedemption({
      username,
      confession,
      action: selectedAction,
    });
    setRedemption(completed);
    
    // Update tree history
    const redeemedCount = JSON.parse(localStorage.getItem("karmaBumiRedemptions") || "[]").filter((r: any) => r.username === username).length;
    syncTreeHistory(username, redeemedCount);
    recordTreeGrowth(username, redeemedCount);
  };

  const shareText = redemption ? `KARMA BUMI / REDEMPTION\n\n"${confession.confession}"\n\nI am redeeming ${redemption.karmaRecovered} karma by doing: ${action?.label} - ${action?.detail}` : "";

  const shareCard = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: "Karma Bumi Redemption",
          text: shareText,
        });
      } catch (err) {
        copyCard();
      }
    } else {
      copyCard();
    }
  };

  const copyCard = async () => {
    try {
      await navigator.clipboard.writeText(shareText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy", err);
    }
  };

  const goToTree = () => {
    window.location.assign("/tree");
  };

  // Focus trap
  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "unset";
    };
  }, []);

  return (
    <div className="redeem-flow-overlay">
      <div className="redeem-flow-container">
        {flowState === "spin" && (
          <div className="redeem-spin-view">
            <button className="flow-close" onClick={onClose} aria-label="Cancel">
              <X size={24} />
            </button>
            <RedemptionWheel
              actions={REDEMPTION_ACTIONS}
              onResult={handleResult}
              onSpin={() => recordSpin(confession.id)}
            />
          </div>
        )}

        {flowState === "mission" && action && redemption && (
          <div className="redeem-mission-view">
            <div className="mission-card">
              <div className="mission-card-top">
                <Sparkles size={16} />
                <span>MISSION GENERATED</span>
              </div>
              
              <h3 className="mission-title">{action.label}</h3>
              <p className="mission-detail">{action.detail}</p>
              
              <div className="mission-impact">
                <span>IMPACT</span>
                <strong>-{redemption.karmaRecovered} KARMA</strong>
              </div>
              
              <div className="mission-status">
                <Check size={16} />
                <span>Dosa telah ditebus dan masuk ke history.</span>
              </div>
              
              <div className="mission-actions">
                <button className="btn-secondary share-btn" onClick={shareCard}>
                  <Share2 size={16} /> 
                  {copied ? "COPIED!" : "SHARE MISSION"}
                </button>
                <button className="app-primary-action" onClick={goToTree}>
                  <span>LIHAT POHON <ArrowRight size={16} /></span>
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
