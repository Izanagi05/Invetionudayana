import { ArrowRight, Check, RotateCcw, Sparkles } from "lucide-react";
import type { Confession } from "../lib/confessions";

interface ConfessionResultProps {
  confession: Confession;
  onReset: () => void;
}

export default function ConfessionResult({
  confession,
  onReset,
}: ConfessionResultProps) {
  return (
    <section
      className="confession-result"
      aria-labelledby="confession-result-title"
      role="status"
    >
      <div className="result-stamp">
        <Check size={14} /> PENGAKUAN TERCATAT
      </div>
      <p className="result-label">TIMBANGAN TELAH MENDENGARMU</p>
      <h2 id="confession-result-title">{confession.confession}</h2>
      <div className="result-metrics">
        <div>
          <span>BEBAN KARMA</span>
          <strong>+{confession.karmaDebt}</strong>
        </div>
        <div>
          <span>DAMPAK</span>
          <strong>{confession.impactPercent}%</strong>
        </div>
        <div>
          <span>TINGKAT</span>
          <strong className={`level-${confession.level.toLowerCase()}`}>
            {confession.level === "HIGH" ? "TINGGI" : confession.level === "MEDIUM" ? "SEDANG" : "RENDAH"}
          </strong>
        </div>
      </div>
      <div className="result-joke">
        <Sparkles size={15} />
        <p>{confession.joke}</p>
      </div>
      <div className="result-actions">
        <a
          className="app-primary-action"
          href={`/redeem?confession=${encodeURIComponent(confession.id)}`}
        >
          <span>
            TEBUS DOSA <ArrowRight size={15} />
          </span>
        </a>
        <button className="result-reset" type="button" onClick={onReset}>
          <RotateCcw size={14} /> AKUI DOSA LAIN
        </button>
      </div>
    </section>
  );
}
