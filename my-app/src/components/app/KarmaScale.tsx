import { Scale } from "lucide-react";
import { useEffect, useState } from "react";

interface KarmaScaleProps {
  totalKarmaDebt: number;
}

export default function KarmaScale({ totalKarmaDebt }: KarmaScaleProps) {
  // Max tilt angle (e.g. 15 degrees)
  const MAX_TILT = 15;
  // Calculate tilt based on karma debt (e.g., max tilt at 150 debt)
  const MAX_DEBT_FOR_TILT = 150;
  
  const [tilt, setTilt] = useState(0);

  useEffect(() => {
    // Calculate tilt, but cap it at MAX_TILT
    const calculatedTilt = Math.min(
      (totalKarmaDebt / MAX_DEBT_FOR_TILT) * MAX_TILT,
      MAX_TILT
    );
    // Negative tilt because we want the left side (Sin) to go down
    setTilt(-calculatedTilt);
  }, [totalKarmaDebt]);

  return (
    <div className="karma-scale-container" aria-label="Karma Scale visualization">
      <div className="karma-scale-stand"></div>
      
      <div 
        className="karma-scale-beam"
        style={{ transform: `rotate(${tilt}deg)` }}
      >
        <div className="karma-scale-pan left-pan">
          <div className="pan-strings"></div>
          <div className="pan-base">
            <span className="pan-label">SINS</span>
            {totalKarmaDebt > 0 && (
              <div className="karma-weight-indicator">
                {totalKarmaDebt}
              </div>
            )}
          </div>
        </div>
        
        <div className="karma-scale-center">
          <Scale size={24} className="scale-icon" />
        </div>
        
        <div className="karma-scale-pan right-pan">
          <div className="pan-strings"></div>
          <div className="pan-base">
            <span className="pan-label">DEEDS</span>
          </div>
        </div>
      </div>
      
      <div className="karma-scale-base"></div>
    </div>
  );
}
