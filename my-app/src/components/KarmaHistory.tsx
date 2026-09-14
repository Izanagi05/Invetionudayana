import { ArrowUpRight, Minus, Plus } from "lucide-react";
import { KARMA_HISTORY } from "../data/karma";

export default function KarmaHistory() {
  return (
    <section
      className="history-panel"
      id="record"
      aria-labelledby="history-heading"
    >
      <div className="panel-heading-row">
        <div>
          <div className="panel-kicker">
            <span /> RECENT ACTIVITY
          </div>
          <h2 id="history-heading">THE LAST FEW WEIGHTS</h2>
        </div>
        <a className="panel-text-link" href="#record">
          SEE ALL <ArrowUpRight size={13} />
        </a>
      </div>
      <div className="history-list">
        {KARMA_HISTORY.map((item) => {
          const isDeed = item.tone === "deed";
          return (
            <div className="history-item" key={`${item.label}-${item.time}`}>
              <span className={`history-icon ${item.tone}`} aria-hidden="true">
                {isDeed ? <Minus size={13} /> : <Plus size={13} />}
              </span>
              <div className="history-main">
                <strong>{item.label}</strong>
                <span>{item.detail}</span>
              </div>
              <time>{item.time}</time>
              <strong className={`history-karma ${item.tone}`}>
                {item.karma > 0 ? "+" : ""}
                {item.karma}
              </strong>
            </div>
          );
        })}
      </div>
    </section>
  );
}
