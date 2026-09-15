import { Cloud } from "lucide-react";
import type { Confession } from "../../lib/confessions";

interface ImpactCloudsProps {
  confessions: Confession[];
}

export default function ImpactClouds({ confessions }: ImpactCloudsProps) {
  // Use a subset of confessions for visual clarity if there are too many
  const visibleConfessions = confessions.slice(0, 8);

  if (visibleConfessions.length === 0) {
    return (
      <div className="impact-clouds-empty">
        <p>Awan bersih. Belum ada dosa yang naik ke udara.</p>
      </div>
    );
  }

  return (
    <div className="impact-clouds" aria-hidden="true">
      {visibleConfessions.map((confession, index) => {
        // Randomize animation slightly based on index
        const animationDelay = `${index * 1.5}s`;
        const animationDuration = `${25 + index * 5}s`;
        const topPosition = `${10 + (index % 3) * 25}%`;

        return (
          <div
            key={confession.id}
            className="impact-cloud"
            style={{
              animationDelay,
              animationDuration,
              top: topPosition,
            }}
          >
            <Cloud size={24} className="impact-cloud-icon" />
            <div className="impact-cloud-text">
              <strong>{confession.categoryLabel}</strong>
              <span>{confession.impactPercent}% IMPACT</span>
            </div>
          </div>
        );
      })}
    </div>
  );
}
