import { Heart, MessageCircle, Sparkles } from "lucide-react";
import type { WallComment, WallConfession } from "./data";

interface ConfessionCloudProps {
  confession: WallConfession;
  index: number;
  isOwn: boolean;
  isReacted: boolean;
  comments: WallComment[];
  onOpen: (confession: WallConfession) => void;
  onReact: (confession: WallConfession) => void;
}

export default function ConfessionCloud({
  confession,
  index,
  isOwn,
  isReacted,
  comments,
  onOpen,
  onReact,
}: ConfessionCloudProps) {
  return (
    <article
      className={`wall-cloud wall-cloud-${(index % 4) + 1} ${isOwn ? "is-own" : ""}`}
      style={{ "--cloud-delay": `${index * -1.2}s` } as React.CSSProperties}
    >
      <button
        className="wall-cloud-open"
        type="button"
        onClick={() => onOpen(confession)}
      >
        <span className="wall-cloud-meta">
          <span>{isOwn ? "YOUR TRACE" : "ANONYMOUS TRACE"}</span>
          <span>{confession.categoryLabel}</span>
        </span>
        <span className="wall-cloud-copy">{confession.confession}</span>
        <span className="wall-cloud-impact">
          <Sparkles size={13} /> +{confession.karmaDebt} karma debt /{" "}
          {confession.impactPercent}% impact
        </span>
      </button>
      <div className="wall-cloud-actions">
        <button
          className={isReacted ? "is-reacted" : ""}
          type="button"
          onClick={() => onReact(confession)}
          aria-label={isReacted ? "Remove reaction" : "React to confession"}
        >
          <Heart size={14} fill={isReacted ? "currentColor" : "none"} />
          {isReacted ? "felt this" : "feel this"}
        </button>
        <span>
          <MessageCircle size={13} /> {comments.length}
        </span>
      </div>
    </article>
  );
}
