import { useState } from "react";
import { RotateCw } from "lucide-react";
import type { RedemptionAction } from "../../lib/redemptions";

interface RedemptionWheelProps {
  actions: RedemptionAction[];
  onResult: (action: RedemptionAction) => void;
  initialSpinCount?: number;
  maxSpins?: number;
  onSpin?: () => void;
  isLocked?: boolean;
}

export default function RedemptionWheel({
  actions,
  onResult,
  initialSpinCount = 0,
  maxSpins = 3,
  onSpin,
  isLocked = false,
}: RedemptionWheelProps) {
  const [isSpinning, setIsSpinning] = useState(false);
  const [rotation, setRotation] = useState(0);
  const [spinCount, setSpinCount] = useState(initialSpinCount);

  const spin = () => {
    if (isSpinning || isLocked || spinCount >= maxSpins) return;
    const winnerIndex = Math.floor(Math.random() * actions.length);
    const slice = 360 / actions.length;
    const nextRotation =
      rotation + 1440 + (360 - winnerIndex * slice - slice / 2);

    setIsSpinning(true);
    setRotation(nextRotation);
    setSpinCount((count) => count + 1);
    onSpin?.();
    window.setTimeout(() => {
      setIsSpinning(false);
      onResult(actions[winnerIndex]);
    }, 1550);
  };

  return (
    <section className="redemption-wheel-panel" aria-labelledby="wheel-title">
      <div className="redemption-wheel-heading">
        <div>
          <div className="panel-kicker">
            <span /> THE REDEMPTION ORBIT
          </div>
          <h2 id="wheel-title">
            LET FATE
            <br />
            <em>CHOOSE.</em>
          </h2>
        </div>
        <span className="wheel-counter">
          SPINS LEFT /{" "}
          {String(Math.max(maxSpins - spinCount, 0)).padStart(2, "0")}
        </span>
      </div>
      <div className="wheel-stage">
        <div className="wheel-pointer" aria-hidden="true" />
        <div
          className="redemption-wheel"
          style={{ transform: `rotate(${rotation}deg)` }}
          aria-label="Redemption action wheel"
          role="img"
        >
          {actions.map((action, index) => (
            <span
              key={action.id}
              style={{
                transform: `rotate(${index * (360 / actions.length)}deg)`,
                color: "var(--text-primary)",
                textShadow: `0 0 10px ${action.color}`,
              }}
            >
              {action.label}
            </span>
          ))}
        </div>
        <div className="wheel-core">
          <small>KARMA</small>
          <strong>?</strong>
        </div>
      </div>
      <p className="wheel-instruction">
        No reroll. No overthinking. The earth has selected your next move.
      </p>
      <button
        className="spin-button"
        type="button"
        onClick={spin}
        disabled={isSpinning || isLocked || spinCount >= maxSpins}
      >
        <RotateCw size={16} className={isSpinning ? "is-turning" : ""} />
        <span>
          {isSpinning
            ? "READING THE WEIGHT..."
            : isLocked
              ? "MISSION IN PROGRESS"
            : spinCount >= maxSpins
              ? "NO SPINS LEFT"
              : "SPIN FOR REDEMPTION"}
        </span>
      </button>
    </section>
  );
}
