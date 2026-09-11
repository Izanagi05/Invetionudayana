import { ArrowUpRight } from "lucide-react";
import { COMING_FEATURES } from "../data/karma";

export default function FeatureRail() {
  return (
    <section className="feature-panel" aria-labelledby="feature-heading">
      <div className="panel-kicker">
        <span /> NEXT IN THE ENGINE
      </div>
      <h2 id="feature-heading">ROOMS TO OPEN</h2>
      <div className="feature-list">
        {COMING_FEATURES.map(({ label, detail, icon: Icon, href }, index) => (
          <a
            className="feature-item"
            href={
              label === "CONFESSION ROOM"
                ? "/confess"
                : label === "REDEEM A DEED"
                  ? "/redeem"
                  : href
            }
            key={label}
          >
            <span className="feature-number">0{index + 1}</span>
            <span className="feature-icon">
              <Icon size={17} strokeWidth={1.4} />
            </span>
            <span className="feature-copy">
              <strong>{label}</strong>
              <small>{detail}</small>
            </span>
            <ArrowUpRight className="feature-arrow" size={15} />
          </a>
        ))}
      </div>
    </section>
  );
}
