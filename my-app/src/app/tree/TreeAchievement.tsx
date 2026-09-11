import { ArrowUpRight, Check, Crown, Leaf } from "lucide-react";
import type { CompletedTree } from "./logic";

interface TreeAchievementProps {
  tree: CompletedTree;
}

export default function TreeAchievement({ tree }: TreeAchievementProps) {
  return (
    <article className="tree-achievement-card">
      <div className="tree-achievement-seal">
        <Crown size={17} />
        <span>NO. {String(tree.treeNumber).padStart(2, "0")}</span>
      </div>
      <div className="tree-achievement-copy">
        <p>
          <Check size={13} /> TREE COMPLETED
        </p>
        <h2>
          ONE ROOT
          <br />
          <em>DEEPER.</em>
        </h2>
        <span>
          <Leaf size={13} /> {tree.redeemedSins} redeemed sins found their way
          back.
        </span>
        <small>“Small repairs become a forest when you keep showing up.”</small>
        <time dateTime={tree.completedAt}>
          {new Date(tree.completedAt).toLocaleDateString("id-ID")}
        </time>
      </div>
      <a
        href="/history/redeemed"
        className="tree-achievement-link"
        aria-label="Open redeemed history"
      >
        <ArrowUpRight size={17} />
      </a>
    </article>
  );
}
