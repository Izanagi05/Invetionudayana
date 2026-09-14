import {
  Check,
  CircleAlert,
  FileCheck2,
  Leaf,
  ScanSearch,
  Sparkles,
  Upload,
} from "lucide-react";
import type { Confession } from "../../lib/confessions";
import type { RedemptionAction } from "../../lib/redemptions";

interface RedemptionCardProps {
  confession: Confession;
  action: RedemptionAction;
  flow: RedemptionFlow;
  proofFile: File | null;
  checkingProgress: number;
  onProofSelect: (file: File | null) => void;
  onSubmitProof: () => void;
  onTryAgain: () => void;
}

export type RedemptionFlow = "proof" | "checking" | "verified" | "rejected" | "completed";

export default function RedemptionCard({
  confession,
  action,
  flow,
  proofFile,
  checkingProgress,
  onProofSelect,
  onSubmitProof,
  onTryAgain,
}: RedemptionCardProps) {
  const isChecking = flow === "checking";
  const isFinished = flow === "verified" || flow === "completed";

  return (
    <section
      className="redemption-card"
      aria-labelledby="redemption-card-title"
    >
      <div className="redemption-card-top">
        <span>
          <Leaf size={14} /> YOUR NEXT DEED
        </span>
        <span>
          {flow === "proof" && "SUBMIT PROOF"}
          {isChecking && "AI CHECKING"}
          {flow === "rejected" && "PROOF NEEDS REVIEW"}
          {flow === "verified" && "VERIFIED"}
          {flow === "completed" && "DEED ARCHIVED"}
        </span>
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
      {flow === "proof" && (
        <div className="redemption-proof">
          <div className="redemption-proof-heading">
            <span>UPLOAD PROOF</span>
            <small>PHOTO OR FILE · REQUIRED</small>
          </div>
          <label className={`proof-upload ${proofFile ? "has-file" : ""}`}>
            <input
              type="file"
              accept="image/*,.pdf"
              onChange={(event) => onProofSelect(event.target.files?.[0] ?? null)}
            />
            {proofFile ? <FileCheck2 size={18} /> : <Upload size={18} />}
            <span>{proofFile ? proofFile.name : "CHOOSE PHOTO OR FILE"}</span>
            <small>{proofFile ? "READY FOR REVIEW" : "JPG, PNG, WEBP, OR PDF"}</small>
          </label>
          <button
            className="complete-redemption"
            type="button"
            onClick={onSubmitProof}
            disabled={!proofFile}
          >
            <ScanSearch size={16} />
            <span>SUBMIT FOR AI CHECK</span>
          </button>
        </div>
      )}
      {isChecking && (
        <div className="ai-checking" role="status" aria-live="polite">
          <div className="ai-checking-visual" aria-hidden="true">
            <ScanSearch size={23} />
            <i />
          </div>
          <div>
            <span>AI VERIFYING YOUR PROOF</span>
            <strong>Scanning mission details… {checkingProgress}%</strong>
          </div>
          <div className="ai-checking-progress" aria-hidden="true">
            <i style={{ width: `${checkingProgress}%` }} />
          </div>
        </div>
      )}
      {flow === "rejected" && (
        <div className="proof-rejected" role="alert">
          <CircleAlert size={17} />
          <div>
            <strong>PROOF COULDN&apos;T BE VERIFIED</strong>
            <span>Make the mission result more visible, then upload again.</span>
          </div>
          <button type="button" onClick={onTryAgain}>TRY AGAIN</button>
        </div>
      )}
      {isFinished && (
        <p className="redemption-complete" role="status">
          <Sparkles size={15} />
          {flow === "verified"
            ? "Verified. Rooting this deed in your karma record…"
            : "Mission completed. The tree noticed."}
        </p>
      )}
    </section>
  );
}
