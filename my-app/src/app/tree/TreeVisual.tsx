import { Leaf, Sparkles } from "lucide-react";
import type { TreeStage } from "./logic";

interface TreeVisualProps {
  stage: TreeStage;
  completed?: boolean;
  compact?: boolean;
  isGrowing?: boolean;
}

export default function TreeVisual({
  stage,
  completed = false,
  compact = false,
  isGrowing = false,
}: TreeVisualProps) {
  return (
    <div
      className={`life-tree-visual life-tree-${stage} ${completed ? "life-tree-completed" : ""} ${compact ? "life-tree-compact" : ""} ${isGrowing ? "is-growing" : ""}`}
      aria-hidden="true"
    >
      <div className="life-tree-aura" />
      <div className="life-tree-stars">
        <Sparkles />
        <Sparkles />
        <Sparkles />
      </div>
      <div className="life-tree-crown">
        <i />
        <i />
        <i />
        <i />
        <i />
        <i />
      </div>
      <div className="life-tree-blossoms">
        <i />
        <i />
        <i />
      </div>
      <div className="life-tree-branch life-tree-branch-left" />
      <div className="life-tree-branch life-tree-branch-right" />
      <div className="life-tree-trunk" />
      <div className="life-tree-roots">
        <i />
        <i />
        <i />
      </div>
      <div className="life-tree-ground">
        <Leaf size={14} />
        <span />
      </div>
      {completed && (
        <div className="life-tree-complete-mark">
          <Sparkles size={16} />
        </div>
      )}
    </div>
  );
}
