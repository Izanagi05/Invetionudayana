import { ArrowUpRight, Sparkles } from "lucide-react";

interface KarmaScoreCardProps {
  score: number;
  username: string;
}

export default function KarmaScoreCard({
  score,
  username,
}: KarmaScoreCardProps) {
  const scorePercent = Math.min(Math.max(score, 0), 100);
  const status =
    score >= 60
      ? "EARTH IS WATCHING"
      : score >= 35
        ? "MINOR OFFENDER"
        : "STILL FORGIVABLE";

  return (
    <section className="score-card" id="orbit" aria-labelledby="score-heading">
      <div className="score-card-topline">
        <span id="score-heading">CURRENT ENVIRONMENTAL KARMA</span>
        <span className="score-live">
          <span /> LIVE RECORD
        </span>
      </div>
      <div className="score-content">
        <div>
          <p className="score-value">
            <strong>{score}</strong>
            <span>/100</span>
          </p>
          <p className="score-status">
            <Sparkles size={14} /> {status}
          </p>
          <p className="score-copy">
            Your choices have weight, {username}. The good news: weight can
            shift.
          </p>
        </div>
        <div className="score-orbit" aria-label={`${score} out of 100 karma`}>
          <div
            className="score-orbit-ring"
            style={
              { "--score": `${scorePercent * 3.6}deg` } as React.CSSProperties
            }
          />
          <div className="score-orbit-core">
            <span>{score}</span>
            <small>KARMA</small>
          </div>
        </div>
      </div>
      <div className="score-meter" aria-label={`${score}% karma score`}>
        <span style={{ width: `${scorePercent}%` }} />
      </div>
      <a className="score-link" href="#record">
        VIEW FULL RECORD <ArrowUpRight size={14} />
      </a>
    </section>
  );
}
