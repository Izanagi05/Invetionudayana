import type { CSSProperties } from "react";
import { Leaf } from "lucide-react";
import {
  FRUIT_SLOTS_BY_TREE,
  FRUITS_PER_TREE,
  MAX_TREES,
  TREE_ASSETS,
} from "./treeData";

interface TreeVisualProps {
  /** 1 - 7 */
  treeNumber: number;
  /** jumlah buah yang tumbuh (0 - 9) */
  fruitCount?: number;
  /** animasi stretch pohon + buah terakhir "pop" */
  isGrowing?: boolean;
  showCounter?: boolean;
  dimmed?: boolean;
}

// Hanya keyframes animasi (Tailwind tidak punya bawaan untuk ini)
const KEYFRAMES = `
@keyframes karmaTreeStretch {
  0% { transform: scaleX(1) scaleY(1); }
  18% { transform: scaleX(.975) scaleY(1.035); }
  36% { transform: scaleX(1.025) scaleY(.98); }
  54% { transform: scaleX(.985) scaleY(1.018); }
  72% { transform: scaleX(1.01) scaleY(.995); }
  100% { transform: scaleX(1) scaleY(1); }
}
@keyframes karmaFruitPop {
  0% { opacity: 0; transform: translate(-50%,-50%) translateY(-28px) scale(.15) rotate(var(--fruit-rotation)); }
  35% { opacity: 1; transform: translate(-50%,-50%) translateY(5px) scale(1.18) rotate(var(--fruit-rotation)); }
  55% { transform: translate(-50%,-50%) translateY(-3px) scale(.92) rotate(var(--fruit-rotation)); }
  75% { transform: translate(-50%,-50%) translateY(1px) scale(1.04) rotate(var(--fruit-rotation)); }
  100% { opacity: 1; transform: translate(-50%,-50%) translateY(0) scale(1) rotate(var(--fruit-rotation)); }
}
.karma-tree-stretch { animation: karmaTreeStretch 650ms cubic-bezier(.22,.61,.36,1); }
.karma-fruit-pop { animation: karmaFruitPop 760ms cubic-bezier(.18,.89,.32,1.28); }
@media (prefers-reduced-motion: reduce) {
  .karma-tree-stretch, .karma-fruit-pop { animation: none; }
}
`;

export default function TreeVisual({
  treeNumber,
  fruitCount = 0,
  isGrowing = false,
  showCounter = false,
  dimmed = false,
}: TreeVisualProps) {
  const index = Math.min(Math.max(treeNumber, 1), MAX_TREES) - 1;
  const slots = FRUIT_SLOTS_BY_TREE[index];
  const fruits = Math.min(Math.max(fruitCount, 0), slots.length);

  return (
    <div
      className={`relative w-full flex flex-col items-center select-none ${
        dimmed ? "opacity-50 grayscale" : ""
      }`}
      aria-label={`Pohon level ${index + 1}, ${fruits} buah`}
    >
      <style>{KEYFRAMES}</style>

      <div
        className={`relative w-full origin-bottom will-change-transform ${
          isGrowing ? "karma-tree-stretch" : ""
        }`}
      >
        <img
          key={TREE_ASSETS[index]}
          src={TREE_ASSETS[index]}
          alt=""
          draggable={false}
          className="block w-full h-auto pointer-events-none select-none"
        />

        {/* Layer buah */}
        <div className="absolute inset-0 z-[5] pointer-events-none">
          {slots.slice(0, fruits).map(([left, top, rotate], i) => {
            const isNew = isGrowing && i === fruits - 1;
            return (
              <div
                key={`${index}-${i}`}
                className={`absolute ${isNew ? "karma-fruit-pop" : ""}`}
                style={
                  {
                    left: `${left}%`,
                    top: `${top}%`,
                    width: "6.4%",
                    aspectRatio: "1 / 1",
                    transform: `translate(-50%,-50%) rotate(${rotate}deg)`,
                    transformOrigin: "center bottom",
                    filter: "drop-shadow(0 5px 5px rgba(0,0,0,.15))",
                    "--fruit-rotation": `${rotate}deg`,
                  } as CSSProperties
                }
              >
                {/* tangkai */}
                <div
                  className="absolute rounded-full"
                  style={{
                    left: "50%",
                    top: "-20%",
                    width: 3,
                    height: "25%",
                    background: "#5c3b18",
                    transform: "translateX(-50%) rotate(-8deg)",
                  }}
                />
                {/* daun */}
                <div
                  className="absolute"
                  style={{
                    left: "53%",
                    top: "-19%",
                    width: "42%",
                    height: "20%",
                    borderRadius: "100% 0 100% 0",
                    background: "#59a83f",
                    transform: "rotate(-18deg)",
                  }}
                />
                {/* badan buah */}
                <div
                  className="relative h-full w-full"
                  style={{
                    borderRadius: "48% 48% 52% 52%",
                    background:
                      "radial-gradient(circle at 35% 30%, #fff3c9 0%, #f4d98d 25%, #dbaa5a 65%, #b77c34 100%)",
                    border: "2px solid rgba(58,76,29,.9)",
                  }}
                >
                  <div
                    className="absolute rounded-full bg-white/65"
                    style={{
                      width: "28%",
                      height: "30%",
                      left: "20%",
                      top: "15%",
                      transform: "rotate(-20deg)",
                    }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {showCounter && (
        <div className="mt-3 inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/80 border border-[#4e9b7c]/30 text-xs font-mono font-bold text-[#34735a] shadow-sm">
          <Leaf size={12} className="text-[#4e9b7c]" />
          <span>BUAH TUMBUH</span>
          <span className="text-[#203028]">
            {fruits}/{FRUITS_PER_TREE}
          </span>
        </div>
      )}
    </div>
  );
}