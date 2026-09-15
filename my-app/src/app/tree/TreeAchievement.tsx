import { Crown, Leaf, X, Share2, ArrowRight } from "lucide-react";
import { useState } from "react";
import type { CompletedTree } from "./logic";

interface TreeAchievementProps {
  tree: CompletedTree;
  onClose: () => void;
}

export default function TreeAchievement({ tree, onClose }: TreeAchievementProps) {
  const [copied, setCopied] = useState(false);
  const shareText = `KARMA BUMI / TREE COMPLETED\n\nI just grew my #${tree.treeNumber} tree by redeeming ${tree.redeemedSins} sins. The forest remembers.`;

  const copyCard = async () => {
    try {
      await navigator.clipboard.writeText(shareText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy", err);
    }
  };

  const shareCard = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: "Karma Bumi Achievement",
          text: shareText,
        });
      } catch (err) {
        copyCard();
      }
    } else {
      copyCard();
    }
  };

  return (
    <div className="achievement-modal-overlay">
      <div className="achievement-modal" role="dialog" aria-modal="true">
        <div className="achievement-sparkles" aria-hidden="true" />
        
        <button className="modal-close" onClick={onClose} aria-label="Tutup">
          <X size={20} />
        </button>
        
        <div className="achievement-seal">
          <Crown size={24} />
          <span>TREE {String(tree.treeNumber).padStart(2, "0")} COMPLETED</span>
        </div>
        
        <div className="achievement-content">
          <h2>SELAMAT!</h2>
          <p>
            Anda telah menumbuhkan 1 pohon dengan total tebusan {tree.redeemedSins} dosa.
          </p>
          <div className="achievement-stats">
            <Leaf size={16} />
            <span>Pohon ke-{tree.treeNumber} telah bergabung dengan akar hutan.</span>
          </div>
          <small>“Small repairs become a forest when you keep showing up.”</small>
        </div>
        
        <div className="achievement-actions">
          <button className="btn-secondary share-btn" onClick={shareCard}>
            <Share2 size={16} /> 
            {copied ? "COPIED!" : "SHARE ACHIEVEMENT"}
          </button>
          <button className="app-primary-action" onClick={onClose}>
            <span>TERUSKAN <ArrowRight size={16} /></span>
          </button>
        </div>
      </div>
    </div>
  );
}
