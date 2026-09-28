import {
  ArrowLeft,
  ArrowRight,
  Check,
  Crown,
  Leaf,
  Share2,
  Sparkles,
  Sprout,
  TreePine,
  Trees,
} from "lucide-react";
import { useEffect, useState } from "react";
import AppNav from "../../components/AppNav";
import { AnimatedFooter } from "../../components/ui/AnimatedFooter";
import { getCurrentUser } from "../../lib/auth";
import { getRedemptions } from "../../lib/redemptions";
import TreeAchievement from "./TreeAchievement";
import TreeShareModal, { type TreeShareData } from "./TreeShareModal";
import {
  getTreeHistory,
  getRecentTreeGrowth,
  getTreeForest,
  getTreeProgress,
  REDEMPTIONS_PER_TREE,
  syncTreeHistory,
  type CompletedTree,
  type TreeStage,
} from "./logic";
import TreeVisual from "./TreeVisual";
import "../../style/home.css";

const STAGE_LABELS_ID: Record<TreeStage, string> = {
  seed: "Benih (Seed)",
  sprout: "Tunas Muda (Sprout)",
  growing: "Bertumbuh (Growing)",
  mature: "Pohon Rindang (Mature)",
  bloom: "Mekar Sempurna (Bloom)",
};

const TREE_SPECIES_NAMES = [
  "Ancient Evergreen",
  "Elder Oak Sanctuary",
  "Tropical Banyan",
  "Cherry Blossom Meadow",
  "Celestial Grove",
];

export default function Tree() {
  const user = getCurrentUser();
  const username = user?.username;
  const redemptions = username ? getRedemptions(username) : [];
  const progress = getTreeProgress(redemptions);

  const [completedTrees] = useState<CompletedTree[]>(() =>
    username
      ? syncTreeHistory(username, progress.redeemedCount)
      : getTreeHistory("")
  );

  const [isGrowthAnimating, setIsGrowthAnimating] = useState(() =>
    username ? Boolean(getRecentTreeGrowth(username)) : false
  );
  const [shareModalTree, setShareModalTree] = useState<TreeShareData | null>(null);

  useEffect(() => {
    if (!isGrowthAnimating) return;
    const timer = window.setTimeout(() => setIsGrowthAnimating(false), 2000);
    return () => window.clearTimeout(timer);
  }, [isGrowthAnimating]);

  const forest = getTreeForest(progress.redeemedCount);

  if (!user) {
    window.location.assign("/login");
    return null;
  }

  const currentTreeNumber = completedTrees.length + 1;
  const currentSpeciesName =
    TREE_SPECIES_NAMES[(currentTreeNumber - 1) % TREE_SPECIES_NAMES.length];

  const neededMore = REDEMPTIONS_PER_TREE - progress.progress;
  const progressLabel =
    progress.progress === 0
      ? "Selesaikan 1 aksi penebusan untuk menumbuhkan tunas pertama!"
      : `${neededMore} aksi penebusan lagi untuk menyelesaikan pohon ${currentSpeciesName}!`;

  return (
    <div className="light relative min-h-screen font-body text-text-primary bg-[#d2ebde] overflow-x-hidden selection:bg-[#4e9b7c]/20">
      <div className="home-grain" aria-hidden="true" />

      {/* TOP NAVIGATION */}
      <AppNav username={user.username} />

      {/* ──────────────────────────────────────────────────────────────────
          HERO & CONCEPT SECTION (PRD Section 16.1)
          ────────────────────────────────────────────────────────────────── */}
      <main className="relative z-10 pt-28 pb-16 md:pt-36 md:pb-24 w-[90%] max-w-7xl mx-auto">
        {/* Tombol Kembali ke Home */}
        <div className="mb-6">
          <a
            href="/home"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/80 hover:bg-white text-xs font-mono font-bold tracking-wider text-[#385244] hover:text-[#203028] border-2 border-[#4e9b7c]/30 shadow-[0_3px_0_#34735a] active:translate-y-0.5 active:shadow-[0_1px_0_#34735a] transition-all cursor-pointer"
          >
            <ArrowLeft size={14} /> KEMBALI KE BERANDA
          </a>
        </div>

        {/* Header Kicker & Judul Besar Stojam */}
        <header className="mb-10">
          <div className="flex flex-wrap items-center gap-3 mb-3">
            <div className="inline-flex items-center gap-2 rounded-full border-2 border-[var(--green-glow)] bg-[#f8f6ea] px-4 py-1.5 text-xs font-black tracking-wider text-[var(--green-deep)] shadow-[0_3px_0_var(--green-deep)]">
              🌳 LIVING ARCHIVE / TAHAP 03
            </div>
            <span className="text-xs font-mono font-bold tracking-wider text-[#385244] uppercase">
              / SISTEM PERTUMBUHAN POHON V.01
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-8 flex flex-col gap-3">
              <h1 className="font-display text-4xl sm:text-5xl md:text-6xl text-[#203028] leading-[1.08] tracking-tight">
                TUMBUHKAN APA <br />
                <span className="text-[#4e9b7c]">YANG KAMU TEBUS.</span>
              </h1>
              <p className="text-base sm:text-lg text-[#385244] leading-relaxed max-w-2xl font-medium">
                Setiap dosa yang kamu tebus dengan aksi nyata menanam satu helai
                kehidupan baru. Tidak ada reset—hanya akar yang semakin dalam dan
                hutan virtual yang semakin rindang.
              </p>
            </div>

            {/* Quick Stat Badges */}
            <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3">
              <div className="bg-[#f8f6ea] border-2 border-[#4e9b7c]/40 rounded-2xl p-4 shadow-[0_4px_0_#34735a] flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#dcf2eb] flex items-center justify-center text-[#34735a]">
                    <Trees size={20} />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono font-bold text-[#556e60] uppercase block">
                      POHON SELESAI (ACHIEVEMENTS)
                    </span>
                    <strong className="text-base font-black text-[#203028]">
                      {completedTrees.length} Pohon Lestari
                    </strong>
                  </div>
                </div>
              </div>

              <div className="bg-[#f8f6ea] border-2 border-[#4e9b7c]/40 rounded-2xl p-4 shadow-[0_4px_0_#34735a] flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#dcf2eb] flex items-center justify-center text-[#34735a]">
                    <Leaf size={20} />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono font-bold text-[#556e60] uppercase block">
                      AKSI DITANAM (ROOTED DEEDS)
                    </span>
                    <strong className="text-base font-black text-[#2e6b52]">
                      {progress.redeemedCount} Aksi Tertanam
                    </strong>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* ──────────────────────────────────────────────────────────────────
            CURRENT ACTIVE TREE SECTION (PRD Section 17 & 24)
            ────────────────────────────────────────────────────────────────── */}
        <section
          className="bg-[#f8f6ea] border-2 border-[#4e9b7c]/40 rounded-3xl p-6 sm:p-10 shadow-[0_6px_0_#34735a] mb-10"
          aria-labelledby="current-tree-title"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Kolom Kiri: Info Progres & CTA */}
            <div className="lg:col-span-7 flex flex-col gap-4">
              <div className="flex flex-wrap items-center gap-3">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#dcf2eb] border border-[#4e9b7c]/30 text-xs font-mono font-bold text-[#34735a] uppercase">
                  <Sprout size={14} className="text-[#4e9b7c]" /> POHON #
                  {String(currentTreeNumber).padStart(2, "0")} / SEDANG BERTUMBUH
                </div>
                <span className="text-xs font-mono font-bold text-[#556e60] bg-white/70 px-3 py-1 rounded-full border border-[#4e9b7c]/20">
                  {progress.progress} DARI {REDEMPTIONS_PER_TREE} AKSI SELESAI
                </span>
              </div>

              <h2
                id="current-tree-title"
                className="font-display text-3xl sm:text-4xl md:text-5xl text-[#203028] leading-tight"
              >
                {currentSpeciesName.toUpperCase()}
                <br />
                <span className="text-[#4e9b7c]">
                  {STAGE_LABELS_ID[progress.stage].toUpperCase()}
                </span>
              </h2>

              <p className="text-sm sm:text-base text-[#385244] leading-relaxed font-medium">
                {progress.redeemedCount === 0
                  ? "Belum ada aksi penebusan yang menyentuh tanah. Selesaikan aksi pertamamu di ruang Redeem untuk menumbuhkan tunas kehidupan pertama."
                  : `${progress.progress} dari ${REDEMPTIONS_PER_TREE} aksi penebusan dosamu telah menyatu ke dalam struktur pohon ini. Akar pohonmu semakin dalam menopang bumi.`}
              </p>

              {/* Progress Bar Pertumbuhan Pohon */}
              <div className="mt-2 bg-white/80 border-2 border-[#4e9b7c]/25 rounded-2xl p-4 sm:p-5 flex flex-col gap-2.5">
                <div className="flex items-center justify-between text-xs font-mono font-bold">
                  <span className="text-[#34735a] uppercase">
                    PROGRES MENUJU TAHAP BERIKUTNYA
                  </span>
                  <span className="text-[#203028] font-black text-sm">
                    {progress.progressPercent}%
                  </span>
                </div>
                <div className="h-3 w-full bg-[#d2ebde] rounded-full overflow-hidden p-[2px] border border-[#4e9b7c]/20">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-[#4e9b7c] via-[#34735a] to-[#203028] transition-all duration-500 shadow-[0_0_10px_rgba(78,155,124,0.4)]"
                    style={{ width: `${progress.progressPercent}%` }}
                  />
                </div>
                <small className="text-xs text-[#556e60] font-medium">
                  {progressLabel}
                </small>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap gap-3 mt-2">
                <a
                  href="/redeem"
                  className="py-3.5 px-6 rounded-2xl bg-[#4e9b7c] hover:bg-[#3d8568] text-white font-bold text-xs sm:text-sm tracking-wider uppercase border-2 border-[#34735a] shadow-[0_4px_0_#2b5c49] active:translate-y-0.5 active:shadow-[0_2px_0_#2b5c49] flex items-center gap-2 transition-all cursor-pointer"
                >
                  <Sparkles size={16} />
                  <span>TEBUS DOSA DI REDEEM</span>
                </a>
                <a
                  href="/history/redeemed"
                  className="py-3.5 px-5 rounded-2xl bg-white hover:bg-[#f0faf4] text-[#203028] font-bold text-xs sm:text-sm tracking-wider uppercase border-2 border-[#4e9b7c]/30 shadow-[0_3px_0_#34735a] active:translate-y-0.5 active:shadow-[0_1px_0_#34735a] flex items-center gap-1.5 transition-all cursor-pointer"
                >
                  <span>LIHAT RIWAYAT AKAR</span>
                  <ArrowRight size={14} />
                </a>

                <button
                  type="button"
                  onClick={() =>
                    setShareModalTree({
                      id: `tree-${currentTreeNumber}`,
                      username: user.username,
                      treeNumber: currentTreeNumber,
                      completedAt: new Date().toISOString(),
                      redeemedSins: progress.redeemedCount,
                      isComplete: progress.progress === REDEMPTIONS_PER_TREE,
                      stage: progress.stage,
                      progressPercent: progress.progressPercent,
                    })
                  }
                  className="py-3.5 px-5 rounded-2xl bg-[#fef9c3] hover:bg-[#fef08a] text-[#854d0e] font-bold text-xs sm:text-sm tracking-wider uppercase border-2 border-[#ca8a04] shadow-[0_3px_0_#ca8a04] active:translate-y-0.5 active:shadow-none flex items-center gap-2 transition-all cursor-pointer"
                >
                  <Share2 size={15} />
                  <span>
                    {completedTrees.length > 0
                      ? "BAGIKAN POHON LESTARI"
                      : "BAGIKAN KARTU POHON"}
                  </span>
                </button>
              </div>
            </div>

            {/* Kolom Kanan: Visual Pohon Interaktif */}
            <div className="lg:col-span-5 flex justify-center items-center">
              <div className="relative w-full max-w-[360px] aspect-square rounded-3xl bg-[#dcf2eb]/60 border-2 border-[#4e9b7c]/30 p-6 flex flex-col items-center justify-center shadow-inner">
                <TreeVisual
                  stage={progress.stage}
                  completed={progress.progress === REDEMPTIONS_PER_TREE}
                  isGrowing={isGrowthAnimating}
                />
              </div>
            </div>
          </div>
        </section>

        {/* ──────────────────────────────────────────────────────────────────
            THE GROWTH CYCLE GUIDE (PRD Section 17 — 5 Stages)
            ────────────────────────────────────────────────────────────────── */}
        <section
          className="bg-[#f8f6ea] border-2 border-[#4e9b7c]/40 rounded-3xl p-6 sm:p-8 shadow-[0_6px_0_#34735a] mb-10"
          aria-label="Panduan Siklus Pertumbuhan Pohon"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 pb-4 border-b border-[#4e9b7c]/20">
            <div>
              <span className="text-[10px] font-mono font-bold tracking-widest text-[#34735a] uppercase block">
                SIKLUS PERTUMBUHAN
              </span>
              <h3 className="font-display text-2xl text-[#203028]">
                LIMA TAHAP KEHIDUPAN POHON
              </h3>
            </div>
            <span className="text-xs font-mono font-bold text-[#34735a] bg-[#dcf2eb] px-3.5 py-1.5 rounded-full border border-[#4e9b7c]/25 self-start sm:self-auto">
              {REDEMPTIONS_PER_TREE} AKSI / POHON · MEKAR SAAT LENGKAP
            </span>
          </div>

          {/* Stepper Card 5 Tahap */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3.5">
            {(
              [
                { stage: "seed", label: "Benih", desc: "0 Aksi" },
                { stage: "sprout", label: "Tunas", desc: "1 Aksi" },
                { stage: "growing", label: "Bertumbuh", desc: "2 Aksi" },
                { stage: "mature", label: "Rindang", desc: "3 Aksi" },
                { stage: "bloom", label: "Mekar", desc: "4 Aksi Selesai" },
              ] as const
            ).map((item, index) => {
              const isGrown = progress.progress >= index;
              const isCurrent =
                (progress.stage === item.stage && progress.progress === index) ||
                (item.stage === "bloom" && progress.progress >= 4);

              return (
                <div
                  key={item.stage}
                  className={`rounded-2xl p-4 flex flex-col justify-between transition-all border-2 ${
                    isCurrent
                      ? "bg-[#4e9b7c] text-white border-[#34735a] shadow-[0_4px_0_#2b5c49]"
                      : isGrown
                        ? "bg-[#dcfce7] text-[#14532d] border-[#86efac]"
                        : "bg-white/70 text-[#556e60] border-[#4e9b7c]/20"
                  }`}
                >
                  <div className="flex items-center justify-between mb-3">
                    <span
                      className={`w-7 h-7 rounded-xl flex items-center justify-center text-xs font-mono font-bold ${
                        isCurrent
                          ? "bg-white/20 text-white"
                          : isGrown
                            ? "bg-[#16a34a] text-white"
                            : "bg-[#e2e8f0] text-[#64748b]"
                      }`}
                    >
                      {isGrown ? <Check size={14} /> : `0${index + 1}`}
                    </span>
                    <span className="text-[10px] font-mono font-bold uppercase opacity-80">
                      {item.desc}
                    </span>
                  </div>
                  <div>
                    <strong className="text-sm font-bold block">
                      {item.label}
                    </strong>
                    <span className="text-[11px] opacity-80 font-mono">
                      {item.stage.toUpperCase()}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* ──────────────────────────────────────────────────────────────────
            FOREST PLOTS OVERVIEW (PRD Section 17.1 & 18)
            ────────────────────────────────────────────────────────────────── */}
        <section
          className="bg-[#f8f6ea] border-2 border-[#4e9b7c]/40 rounded-3xl p-6 sm:p-8 shadow-[0_6px_0_#34735a] mb-10"
          aria-label="Plot Hutan Kehidupan"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 pb-4 border-b border-[#4e9b7c]/20">
            <div>
              <span className="text-[10px] font-mono font-bold tracking-widest text-[#34735a] uppercase block">
                PLOT HUTAN KEHIDUPAN (THE LIVING FOREST)
              </span>
              <h3 className="font-display text-2xl text-[#203028]">
                EKOSISTEM YANG TERUS BERTUMBUH
              </h3>
            </div>
            <span className="text-xs font-mono font-bold text-[#385244] bg-white/80 px-3.5 py-1.5 rounded-full border border-[#4e9b7c]/20 self-start sm:self-auto">
              TOTAL DEEDS: {progress.redeemedCount} AKSI
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {forest.map((tree, index) => {
              const isCurrent = tree.status === "growing";
              return (
                <div
                  key={tree.id}
                  className={`rounded-2xl p-5 border-2 flex flex-col items-center text-center transition-all ${
                    isCurrent
                      ? "bg-[#f0faf4] border-[#4e9b7c] shadow-[0_4px_0_#34735a]"
                      : "bg-white/60 border-dashed border-[#4e9b7c]/30 opacity-75"
                  }`}
                >
                  <span
                    className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-bold mb-3 ${
                      isCurrent
                        ? "bg-[#4e9b7c] text-white"
                        : "bg-[#e2e8f0] text-[#64748b]"
                    }`}
                  >
                    POHON #{String(tree.treeNumber).padStart(2, "0")}{" "}
                    {isCurrent ? "(AKTIF)" : "(MENUNGGU)"}
                  </span>

                  <div className="my-2">
                    <TreeVisual
                      stage={tree.stage}
                      compact
                      isGrowing={isCurrent && isGrowthAnimating}
                    />
                  </div>

                  <strong className="text-sm font-bold text-[#203028] mt-2 block">
                    {
                      TREE_SPECIES_NAMES[
                        (tree.treeNumber - 1) % TREE_SPECIES_NAMES.length
                      ]
                    }
                  </strong>
                  <span className="text-xs font-mono text-[#556e60] mt-1 block">
                    {isCurrent
                      ? `${progress.redeemedCount} Aksi Tertanam`
                      : "Menunggu Giliran Tumbuh"}
                  </span>
                </div>
              );
            })}
          </div>
        </section>

        {/* ──────────────────────────────────────────────────────────────────
            ACHIEVEMENTS LIST (PRD Section 18)
            ────────────────────────────────────────────────────────────────── */}
        <section
          className="bg-[#f8f6ea] border-2 border-[#4e9b7c]/40 rounded-3xl p-6 sm:p-8 shadow-[0_6px_0_#34735a]"
          aria-labelledby="tree-achievements-title"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 pb-4 border-b border-[#4e9b7c]/20">
            <div>
              <span className="text-[10px] font-mono font-bold tracking-widest text-[#34735a] uppercase block">
                KOLEKSI POHON SELESAI (ACHIEVEMENTS)
              </span>
              <h3
                id="tree-achievements-title"
                className="font-display text-2xl text-[#203028]"
              >
                HUTAN ABADI YANG KAMU BANGUN
              </h3>
            </div>
            <span className="text-xs font-mono font-bold text-[#2e6b52] bg-[#dcfce7] px-3.5 py-1.5 rounded-full border border-[#86efac] self-start sm:self-auto">
              {completedTrees.length} POHON TERSIMPAN
            </span>
          </div>

          {completedTrees.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {completedTrees
                .slice()
                .reverse()
                .map((tree) => (
                  <TreeAchievement tree={tree} key={tree.id} />
                ))}
            </div>
          ) : (
            <div className="bg-white/80 border-2 border-dashed border-[#4e9b7c]/30 rounded-2xl p-8 sm:p-12 text-center flex flex-col items-center justify-center max-w-lg mx-auto my-4">
              <div className="w-14 h-14 rounded-2xl bg-[#dcf2eb] flex items-center justify-center text-[#4e9b7c] mb-4">
                <Crown size={28} />
              </div>
              <h4 className="font-display text-xl text-[#203028] mb-2">
                BELUM ADA POHON SELESAI
              </h4>
              <p className="text-xs sm:text-sm text-[#556e60] leading-relaxed mb-6 font-medium">
                Selesaikan 4 aksi penebusan di menu Redeem untuk mematangkan
                pohon pertamamu. Pohon yang mekar sempurna akan otomatis
                diabadikan di sini sebagai pencapaian abadi.
              </p>
              <a
                href="/redeem"
                className="py-3 px-6 rounded-2xl bg-[#4e9b7c] hover:bg-[#3d8568] text-white font-bold text-xs tracking-wider uppercase border-2 border-[#34735a] shadow-[0_3px_0_#2b5c49] transition-all cursor-pointer"
              >
                MULAI MENEBUS DI REDEEM →
              </a>
            </div>
          )}
        </section>
      </main>

      {/* MODAL SHARE POHON LESTARI */}
      {shareModalTree && (
        <TreeShareModal
          tree={shareModalTree}
          speciesName={
            TREE_SPECIES_NAMES[
              (shareModalTree.treeNumber - 1) % TREE_SPECIES_NAMES.length
            ]
          }
          onClose={() => setShareModalTree(null)}
        />
      )}

      {/* FOOTER */}
      <AnimatedFooter />
    </div>
  );
}
