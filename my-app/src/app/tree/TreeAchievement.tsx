import { useState } from "react";
import type { CompletedTree } from "./logic";
import TreeCard from "./TreeCard";
import TreeShareModal from "./TreeShareModal";

interface TreeAchievementProps {
  tree: CompletedTree;
}

const ROTATIONS = [-1.4, 1.2, -0.8, 1.5, -1.1, 0.9, -1.3];

export default function TreeAchievement({ tree }: TreeAchievementProps) {
  const [showShareModal, setShowShareModal] = useState(false);
  const rotation = ROTATIONS[(tree.treeNumber - 1) % ROTATIONS.length];

  return (
    <>
      <div
        role="button"
        tabIndex={0}
        onClick={() => setShowShareModal(true)}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            setShowShareModal(true);
          }
        }}
        className="cursor-pointer pr-2 pb-2 rounded-2xl transition-transform duration-300 hover:-translate-y-1.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4e9b7c]"
        aria-label={`Buka kartu pohon level ${tree.treeNumber}`}
      >
        <TreeCard treeNumber={tree.treeNumber} rotation={rotation} />
      </div>

      {showShareModal && (
        <TreeShareModal
          tree={{
            id: tree.id,
            username: tree.username,
            treeNumber: tree.treeNumber,
            completedAt: tree.completedAt,
            redeemedSins: tree.redeemedSins,
            isComplete: true,
          }}
          onClose={() => setShowShareModal(false)}
        />
      )}
    </>
  );
}