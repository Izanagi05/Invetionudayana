import { Crown, Lock } from "lucide-react";
import { CARD_ART_SRC, getTreeSpecies } from "./treeData";
import TreeVisual from "./TreeVisual";

export interface TreeCardProps {
  treeNumber: number;
  locked?: boolean;
  size?: "sm" | "lg";
  /** Jika diisi (kartu progres), pohon ditampilkan lengkap dengan buahnya */
  fruitCount?: number;
  username?: string;
  dateLabel?: string;
  rotation?: number;
}

const FADE_COLOR = "248,246,234"; // #f8f6ea

export default function TreeCard({
  treeNumber,
  locked = false,
  size = "sm",
  fruitCount,
  username,
  dateLabel,
  rotation = 0,
}: TreeCardProps) {
  const species = getTreeSpecies(treeNumber);
  const lg = size === "lg";
  const showFruits = fruitCount !== undefined;

  const rows = [
    { icon: "🌱", label: "FUN FACT", small: "Fakta pohon", value: "ECO", tone: "bg-[#dcf2eb]", pill: "bg-white/80" },
    { icon: "💪", label: "STRENGTH", small: species.strength, value: species.strength, tone: "bg-[#dcf2eb]", pill: "bg-white/80" },
    { icon: "✦", label: lg ? "SIGNATURE MOVE" : "SIGNATURE", small: "Kebiasaan hijau", value: species.signature, tone: "bg-[#fef9c3]", pill: "bg-[#dcfce7]" },
  ];

  return (
    <div className="relative" style={{ transform: `rotate(${rotation}deg)` }}>
      {/* Layer belakang */}
      <div
        aria-hidden="true"
        className="absolute inset-0 translate-x-1.5 translate-y-1.5 rounded-2xl border-2 border-[#34735a] bg-[#4e9b7c]"
      />

      <div
        className={`relative overflow-hidden rounded-2xl border-2 border-[#34735a] bg-[#f8f6ea] ${
          lg ? "p-4" : "p-3"
        } ${locked ? "grayscale opacity-70" : ""}`}
      >
        {/* Header */}
        <div className="relative z-10 flex items-center justify-between gap-2 mb-2">
          <span
            className={`inline-flex items-center gap-1 rounded-full bg-[#fef9c3] border border-[#facc15] font-mono font-bold text-[#854d0e] uppercase ${
              lg ? "px-3 py-1 text-[11px]" : "px-2.5 py-0.5 text-[9px]"
            }`}
          >
            <Crown size={lg ? 13 : 10} className="text-[#ca8a04]" />
            {locked ? "LOCKED" : showFruits ? "TREE PROGRESS" : "TREE ACHIEVEMENT"}
          </span>
          <span
            className={`flex shrink-0 items-center justify-center rounded-full bg-[#dcf2eb] border border-[#4e9b7c]/30 font-mono font-bold text-[#34735a] ${
              lg ? "w-8 h-8 text-xs" : "w-6 h-6 text-[9px]"
            }`}
          >
            L{species.level}
          </span>
        </div>

        {lg && (
          <p className="relative z-10 mb-1 text-[11px] font-bold text-[#2e6b52]">
            {species.japanese}
          </p>
        )}

        {/* ART: background 870x1200 + pohon + fade */}
        <div
          className={`relative w-full overflow-hidden rounded-xl bg-[#dcf2eb] isolate ${
            lg ? "-mb-14" : "-mb-10"
          }`}
          style={{ aspectRatio: lg ? "870 / 1200" : "870 / 930" }}
        >
          <img
            src={CARD_ART_SRC}
            alt=""
            draggable={false}
            className="absolute inset-0 z-[1] h-full w-full object-cover select-none pointer-events-none"
          />

          {showFruits ? (
            <div
              className="absolute left-1/2 z-[5] w-[84%] -translate-x-1/2 pointer-events-none"
              style={{ bottom: lg ? "10%" : "18%" }}
            >
              <TreeVisual treeNumber={treeNumber} fruitCount={fruitCount} />
            </div>
          ) : (
            <img
              src={species.image}
              alt=""
              draggable={false}
              className="absolute left-1/2 z-[5] w-[88%] -translate-x-1/2 object-contain object-bottom select-none pointer-events-none"
              style={{
                bottom: lg ? "6%" : "16%",
                height: lg ? "70%" : "76%",
                filter: "drop-shadow(0 10px 7px rgba(20,70,50,.14))",
              }}
            />
          )}

          {/* Fade art -> caption */}
          <div
            className="absolute inset-x-0 bottom-0 z-[8] pointer-events-none"
            style={{
              height: lg ? "39%" : "42%",
              background: `linear-gradient(to bottom, rgba(${FADE_COLOR},0) 0%, rgba(${FADE_COLOR},.06) 15%, rgba(${FADE_COLOR},.26) 33%, rgba(${FADE_COLOR},.55) 52%, rgba(${FADE_COLOR},.83) 70%, rgb(${FADE_COLOR}) 90%)`,
            }}
          />
          {/* Soft light */}
          <div
            className="absolute inset-x-0 bottom-0 z-[9] pointer-events-none"
            style={{
              height: "22%",
              background:
                "radial-gradient(ellipse at center bottom, rgba(255,255,245,.75) 0%, rgba(255,255,245,.22) 42%, rgba(255,255,245,0) 76%)",
            }}
          />
        </div>

        {/* Caption */}
        <div className="relative z-20 px-0.5">
          <h4
            className={`font-display uppercase leading-none text-[#203028] ${
              lg ? "text-4xl" : "text-lg sm:text-xl"
            }`}
          >
            {species.name}
          </h4>
          <p
            className={`mt-1 font-mono font-bold uppercase tracking-wider text-[#4e9b7c] ${
              lg ? "text-[11px]" : "text-[9px]"
            }`}
          >
            {species.subtitle}
          </p>

          <div className={`border-t border-[#4e9b7c]/25 ${lg ? "mt-3" : "mt-2"}`}>
            {rows.map((row) => (
              <div
                key={row.label}
                className={`flex items-center gap-2 border-b border-[#4e9b7c]/15 ${
                  lg ? "min-h-[46px]" : "min-h-[30px]"
                }`}
              >
                <span
                  className={`flex shrink-0 items-center justify-center rounded-full ${row.tone} ${
                    lg ? "w-7 h-7 text-sm" : "w-5 h-5 text-[10px]"
                  }`}
                >
                  {row.icon}
                </span>
                <div className="flex flex-1 flex-col min-w-0">
                  <span
                    className={`font-mono font-bold uppercase tracking-wider text-[#34735a] ${
                      lg ? "text-[10px]" : "text-[8px]"
                    }`}
                  >
                    {row.label}
                  </span>
                  {lg && (
                    <span className="text-[9px] font-medium text-[#556e60] truncate">
                      {row.small}
                    </span>
                  )}
                </div>
                <span
                  className={`rounded-full border border-[#4e9b7c]/25 ${row.pill} font-mono font-bold text-[#203028] truncate max-w-[48%] ${
                    lg ? "px-3 py-1 text-xs" : "px-2 py-0.5 text-[9px]"
                  }`}
                >
                  {row.value}
                </span>
              </div>
            ))}
          </div>

          {lg && (
            <>
              <p className="mt-3 text-center text-[11px] italic font-medium leading-relaxed text-[#385244]">
                "{species.funFact}"
              </p>
              {username && (
                <p className="mt-2 text-center text-[10px] font-mono font-bold text-[#556e60]">
                  DITANAM &amp; DIRAWAT OLEH{" "}
                  <span className="text-[#2e6b52]">@{username}</span>
                  {dateLabel ? ` · ${dateLabel}` : ""}
                </p>
              )}
            </>
          )}
        </div>

        {/* Lock */}
        {locked && (
          <div className="absolute inset-0 z-30 flex flex-col items-center justify-center gap-2 bg-[#d2ebde]/70 backdrop-blur-[2px]">
            <div className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-[#34735a] bg-[#f8f6ea] text-[#34735a] shadow-[0_3px_0_#34735a]">
              <Lock size={18} />
            </div>
            <span className="rounded-full bg-white/80 px-3 py-1 text-[9px] font-mono font-bold uppercase tracking-wider text-[#34735a]">
              FINISH TREE {species.level}
            </span>
          </div>
        )}
      </div>
    </div>
  );
}