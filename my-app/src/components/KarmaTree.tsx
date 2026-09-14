import { ArrowRight, TreePine } from "lucide-react";

interface KarmaTreeProps {
  progress: number;
}

export default function KarmaTree({ progress }: KarmaTreeProps) {
  return (
    <section className="tree-card" id="redeem" aria-labelledby="tree-heading">
      <div className="panel-kicker">
        <span /> GROWTH SYSTEM
      </div>
      <div className="tree-heading-row">
        <div>
          <h2 id="tree-heading">TREE OF LIFE</h2>
          <p>Every redeem deed gives your record somewhere to grow.</p>
        </div>
        <TreePine className="tree-icon" size={28} strokeWidth={1.2} />
      </div>
      <div className="tree-visual" aria-hidden="true">
        <div className="tree-glow" />
        <div className="tree-crown">
          <span />
          <span />
          <span />
          <span />
        </div>
        <div className="tree-trunk" />
        <div className="tree-ground" />
        <div className="tree-sprout tree-sprout-one" />
        <div className="tree-sprout tree-sprout-two" />
      </div>
      <div className="tree-progress-head">
        <span>SEEDLING / LEVEL 02</span>
        <strong>{progress}%</strong>
      </div>
      <div className="tree-progress">
        <span style={{ width: `${progress}%` }} />
      </div>
      <div className="tree-footer">
        <span>Next growth: one more redeem deed</span>
        <a href="/tree" aria-label="Open Tree of Life">
          <ArrowRight size={15} />
        </a>
      </div>
    </section>
  );
}
