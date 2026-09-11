import { ArrowRight, Heart, MessageCircle, X } from "lucide-react";
import { useState } from "react";
import type { WallComment, WallConfession } from "./data";

interface ConfessionDetailProps {
  confession: WallConfession;
  comments: WallComment[];
  isReacted: boolean;
  onClose: () => void;
  onReact: () => void;
  onComment: (text: string) => void;
}

export default function ConfessionDetail({
  confession,
  comments,
  isReacted,
  onClose,
  onReact,
  onComment,
}: ConfessionDetailProps) {
  const [text, setText] = useState("");
  const submitComment = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!text.trim()) return;
    onComment(text);
    setText("");
  };

  return (
    <div className="wall-modal-backdrop" role="presentation" onClick={onClose}>
      <section
        className="wall-detail"
        role="dialog"
        aria-modal="true"
        aria-labelledby="wall-detail-title"
        onClick={(event) => event.stopPropagation()}
      >
        <button
          className="wall-detail-close"
          type="button"
          onClick={onClose}
          aria-label="Close confession detail"
        >
          <X size={18} />
        </button>
        <p className="app-kicker">
          <span /> TRACE / {confession.categoryLabel}
        </p>
        <p className="wall-detail-owner">
          {confession.isMock ? "ANONYMOUS USER" : "YOUR CONFESSION"}
        </p>
        <h2 id="wall-detail-title">{confession.confession}</h2>
        <div className="wall-detail-stats">
          <span>
            <b>+{confession.karmaDebt}</b> KARMA DEBT
          </span>
          <span>
            <b>{confession.impactPercent}%</b> IMPACT
          </span>
          <span>
            <b>{confession.level}</b> WEIGHT
          </span>
        </div>
        <p className="wall-detail-joke">{confession.joke}</p>
        <button
          className={`wall-react-button ${isReacted ? "is-reacted" : ""}`}
          type="button"
          onClick={onReact}
        >
          <Heart size={16} fill={isReacted ? "currentColor" : "none"} />{" "}
          {isReacted ? "REACTION SENT" : "SEND A QUIET REACTION"}
        </button>
        <div className="wall-comments">
          <div className="wall-comments-heading">
            <span>
              <MessageCircle size={14} /> VOICES FROM THE WALL
            </span>
            <small>{comments.length} comments</small>
          </div>
          {comments.length > 0 && (
            <div className="wall-comment-list">
              {comments.map((comment) => (
                <p key={comment.id}>
                  <b>{comment.author}</b>
                  {comment.text}
                </p>
              ))}
            </div>
          )}
          <form className="wall-comment-form" onSubmit={submitComment}>
            <input
              value={text}
              maxLength={180}
              onChange={(event) => setText(event.target.value)}
              placeholder="Tambahkan bisikan yang tidak menghakimi..."
              aria-label="Add a comment"
            />
            <button type="submit" aria-label="Send comment">
              <ArrowRight size={16} />
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}
