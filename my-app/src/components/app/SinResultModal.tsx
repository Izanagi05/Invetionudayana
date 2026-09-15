import { ArrowRight, Sparkles, X } from "lucide-react";
import { useEffect, useRef } from "react";
import type { Confession } from "../../lib/confessions";

interface SinResultModalProps {
  confession: Confession;
  onClose: () => void;
  onRedeem: () => void;
}

export default function SinResultModal({
  confession,
  onClose,
  onRedeem,
}: SinResultModalProps) {
  const modalRef = useRef<HTMLDivElement>(null);

  // Focus trap and escape key handling
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    
    document.addEventListener("keydown", handleKeyDown);
    
    // Focus the modal when opened
    if (modalRef.current) {
      modalRef.current.focus();
    }
    
    // Prevent body scrolling
    document.body.style.overflow = "hidden";
    
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "unset";
    };
  }, [onClose]);

  return (
    <div className="sin-result-modal-overlay">
      <div 
        className="sin-result-modal" 
        role="dialog" 
        aria-modal="true" 
        aria-labelledby="modal-title"
        tabIndex={-1}
        ref={modalRef}
      >
        <button 
          className="modal-close" 
          onClick={onClose}
          aria-label="Tutup modal"
        >
          <X size={20} />
        </button>

        <div className="modal-content">
          <p className="result-label">THE SCALE HAS HEARD YOU</p>
          <h2 id="modal-title">{confession.confession}</h2>
          
          <div className="result-metrics">
            <div>
              <span>KARMA DEBT</span>
              <strong>+{confession.karmaDebt}</strong>
            </div>
            <div>
              <span>IMPACT</span>
              <strong>{confession.impactPercent}%</strong>
            </div>
            <div>
              <span>LEVEL</span>
              <strong className={`level-${confession.level.toLowerCase()}`}>
                {confession.level}
              </strong>
            </div>
          </div>
          
          <div className="result-joke">
            <Sparkles size={15} />
            <p>{confession.joke}</p>
          </div>
          
          <div className="modal-actions">
            <button 
              className="app-primary-action redeem-btn" 
              onClick={onRedeem}
            >
              <span>
                TEBUS DOSA <ArrowRight size={15} />
              </span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
