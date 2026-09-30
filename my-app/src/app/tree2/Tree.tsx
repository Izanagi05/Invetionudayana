import {
  ArrowLeft,
  ArrowRight,
  Check,
  Crown,
  Leaf,
  Lock,
  Share2,
  Sparkles,
  Sprout,
  Trees,
} from "lucide-react";
import { useEffect, useState } from "react";
import AppNav from "../../components/AppNav";
import { AnimatedFooter } from "../../components/ui/AnimatedFooter";
import { getCurrentUser } from "../../lib/auth";
import { getRedemptions } from "../../lib/redemptions";
import TreeAchievement from "./TreeAchievement";
import TreeCard from "./TreeCard";
import TreeShareModal, { type TreeShareData } from "./TreeShareModal";
import {
  getTreeHistory,
  getRecentTreeGrowth,
  getTreeForest,
  getTreeProgress,
  REDEMPTIONS_PER_TREE,
  syncTreeHistory,
  type CompletedTree,
} from "./logic";
import { getTreeSpecies, MAX_TREES, TREE_SPECIES } from "./treeData";
import TreeVisual from "./TreeVisual";
import "../../style/home.css";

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

  const species = getTreeSpecies(progress.treeNumber);
  const neededMore = REDEMPTIONS_PER_TREE - progress.fruitCount;

  const progressLabel = progress.isAllComplete
    ? "Semua pohon sudah lengkap. Hutan abadimu telah utuh!"
    : progress.isTreeFull
      ? "Pohon ini sudah penuh! Aksi berikutnya menumbuhkan pohon selanjutnya."
      : progress.fruitCount === 0
        ? "Selesaikan 1 aksi penebusan untuk menumbuhkan buah pertama!"
        : `${neededMore} aksi penebusan lagi untuk melengkapi pohon ${species.name}!`;

  return (
    <div className="light relative min-h-screen font-body text-text-primary bg-[#d2ebde] overflow-x-hidden selection:bg-[#4e9b7c]/20">
      <div className="home-grain" aria-hidden="true" />

      <AppNav username={user.username} />

      <main className="relative z-10 pt-28 pb-16 md:pt-36 md:pb-24 w-[90%] max-w-7xl mx-auto">
        <div className="mb-6">
          <a
            href="/home"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/80 hover:bg-white text-xs font-mono font-bold tracking-wider text-[#385244] hover:text-[#203028] border-2 border-[#4e9b7c]/30 shadow-[0_3px_0_#34735a] active:translate-y-0.5 active:shadow-[0_1px_0_#34735a] transition-all cursor-pointer"
          >
            <ArrowLeft size={14} /> KEMBALI KE BERANDA
          </a>
        </div>

        {/* Header */}
        <header className="mb-10">
          <div className="flex flex-wrap items-center gap-3 mb-3">
            <div className="inline-flex items-center gap-2 rounded-full border-2 border-[var(--green-glow)] bg-[#f8f6ea] px-4 py-1.5 text-xs font-black tracking-wider text-[var(--green-deep)] shadow-[0_3px_0_var(--green-deep)]">
              🌳 ARSIP HIDUP / TAHAP 03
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
                Setiap dosa yang kamu tebus dengan aksi nyata menumbuhkan satu
                buah baru. Tidak ada reset—hanya akar yang semakin dalam dan
                hutan virtual yang semakin rindang.
              </p>
            </div>

            <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3">
              <div className="bg-[#f8f6ea] border-2 border-[#4e9b7c]/40 rounded-2xl p-4 shadow-[0_4px_0_#34735a] flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#dcf2eb] flex items-center justify-center text-[#34735a]">
                  <Trees size={20} />
                </div>
                <div>
                  <span className="text-[10px] font-mono font-bold text-[#556e60] uppercase block">
                    POHON SELESAI (PENCAPAIAN)
                  </span>
                  <strong className="text-base font-black text-[#203028]">
                    {completedTrees.length} / {MAX_TREES} Pohon Lestari
                  </strong>
                </div>
              </div>

              <div className="bg-[#f8f6ea] border-2 border-[#4e9b7c]/40 rounded-2xl p-4 shadow-[0_4px_0_#34735a] flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#dcf2eb] flex items-center justify-center text-[#34735a]">
                  <Leaf size={20} />
                </div>
                <div>
                  <span className="text-[10px] font-mono font-bold text-[#556e60] uppercase block">
                    AKSI DITANAM (AKSI BERAKAR)
                  </span>
                  <strong className="text-base font-black text-[#2e6b52]">
                    {progress.redeemedCount} Aksi Tertanam
                  </strong>
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* CURRENT ACTIVE TREE */}
        <section
          className="bg-[#f8f6ea] border-2 border-[#4e9b7c]/40 rounded-3xl p-6 sm:p-10 shadow-[0_6px_0_#34735a] mb-10"
          aria-labelledby="current-tree-title"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-6 flex flex-col gap-4">
              <div className="flex flex-wrap items-center gap-3">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#dcf2eb] border border-[#4e9b7c]/30 text-xs font-mono font-bold text-[#34735a] uppercase">
                  <Sprout size={14} className="text-[#4e9b7c]" /> POHON #
                  {String(progress.treeNumber).padStart(2, "0")} /{" "}
                  {progress.isTreeFull ? "LENGKAP" : "SEDANG BERTUMBUH"}
                </div>
                <span className="text-xs font-mono font-bold text-[#556e60] bg-white/70 px-3 py-1 rounded-full border border-[#4e9b7c]/20">
                  {progress.fruitCount} DARI {REDEMPTIONS_PER_TREE} BUAH
                </span>
              </div>

              <h2
                id="current-tree-title"
                className="font-display text-3xl sm:text-4xl md:text-5xl text-[#203028] leading-tight"
              >
                {species.name}
                <br />
                <span className="text-[#4e9b7c]">{species.subtitle}</span>
              </h2>

              <p className="text-sm sm:text-base text-[#385244] leading-relaxed font-medium">
                {progress.redeemedCount === 0
                  ? "Belum ada aksi penebusan yang menyentuh tanah. Selesaikan aksi pertamamu di ruang Redeem untuk menumbuhkan buah pertama."
                  : `${progress.fruitCount} dari ${REDEMPTIONS_PER_TREE} aksi penebusan dosamu telah menjadi buah di pohon ini. ${species.funFact}`}
              </p>

              <div className="mt-2 bg-white/80 border-2 border-[#4e9b7c]/25 rounded-2xl p-4 sm:p-5 flex flex-col gap-2.5">
                <div className="flex items-center justify-between text-xs font-mono font-bold">
                  <span className="text-[#34735a] uppercase">
                    PROGRES BUAH POHON INI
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

              <div className="flex flex-wrap gap-3 mt-2">
                <a
                  href="/redeem"
                  className="py-3.5 px-6 rounded-2xl bg-[#4e9b7c] hover:bg-[#3d8568] text-white font-bold text-xs sm:text-sm tracking-wider uppercase border-2 border-[#34735a] shadow-[0_4px_0_#2b5c49] active:translate-y-0.5 active:shadow-[0_2px_0_#2b5c49] flex items-center gap-2 transition-all cursor-pointer"
                >
                  <Sparkles size={16} />
                  <span>TEBUS DOSA SEKARANG</span>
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
                      id: `tree-${progress.treeNumber}`,
                      username: user.username,
                      treeNumber: progress.treeNumber,
                      completedAt: new Date().toISOString(),
                      redeemedSins: progress.redeemedCount,
                      isComplete: progress.isTreeFull,
                      fruitCount: progress.fruitCount,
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

            {/* Pohon interaktif (aset SVG + buah) */}
            <div className="lg:col-span-6 flex justify-center items-center">
              <div className="relative w-full max-w-[480px] rounded-3xl bg-[#dcf2eb]/60 border-2 border-[#4e9b7c]/30 p-5 sm:p-6 shadow-inner">
                <TreeVisual
                  treeNumber={progress.treeNumber}
                  fruitCount={progress.fruitCount}
                  isGrowing={isGrowthAnimating}
                  showCounter
                />
              </div>
            </div>
          </div>
        </section>

        {/* 7 LEVEL POHON */}
        <section
          className="bg-[#f8f6ea] border-2 border-[#4e9b7c]/40 rounded-3xl p-6 sm:p-8 shadow-[0_6px_0_#34735a] mb-10"
          aria-label="Tujuh level pohon"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 pb-4 border-b border-[#4e9b7c]/20">
            <div>
              <span className="text-[10px] font-mono font-bold tracking-widest text-[#34735a] uppercase block">
                SIKLUS PERTUMBUHAN
              </span>
              <h3 className="font-display text-2xl text-[#203028]">
                TUJUH LEVEL POHON PERJALANANMU
              </h3>
            </div>
            <span className="text-xs font-mono font-bold text-[#34735a] bg-[#dcf2eb] px-3.5 py-1.5 rounded-full border border-[#4e9b7c]/25 self-start sm:self-auto">
              {REDEMPTIONS_PER_TREE} AKSI / POHON · BUAH PENUH = LEVEL BARU
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3.5">
            {TREE_SPECIES.map((item, index) => {
              const isDone = index < progress.completedCount;
              const isCurrent = !progress.isAllComplete && index + 1 === progress.treeNumber;

              return (
                <div
                  key={item.level}
                  className={`rounded-2xl p-3 flex flex-col items-center text-center transition-all border-2 ${
                    isCurrent
                      ? "bg-[#4e9b7c] text-white border-[#34735a] shadow-[0_4px_0_#2b5c49]"
                      : isDone
                        ? "bg-[#dcfce7] text-[#14532d] border-[#86efac]"
                        : "bg-white/70 text-[#556e60] border-[#4e9b7c]/20"
                  }`}
                >
                  <div className="flex w-full items-center justify-between mb-2">
                    <span
                      className={`w-6 h-6 rounded-lg flex items-center justify-center text-[10px] font-mono font-bold ${
                        isCurrent
                          ? "bg-white/20 text-white"
                          : isDone
                            ? "bg-[#16a34a] text-white"
                            : "bg-[#e2e8f0] text-[#64748b]"
                      }`}
                    >
                      {isDone ? <Check size={13} /> : isCurrent ? item.level : <Lock size={11} />}
                    </span>
                    <span className="text-[9px] font-mono font-bold uppercase opacity-80">
                      L{item.level}
                    </span>
                  </div>
                  <img
                    src={item.image}
                    alt=""
                    draggable={false}
                    className={`h-16 w-full object-contain object-bottom select-none ${
                      !isDone && !isCurrent ? "grayscale opacity-50" : ""
                    }`}
                  />
                  <strong className="mt-2 text-[11px] font-bold block leading-tight">
                    {item.name}
                  </strong>
                </div>
              );
            })}
          </div>
        </section>

        {/* FOREST PLOTS */}
        <section
          className="bg-[#f8f6ea] border-2 border-[#4e9b7c]/40 rounded-3xl p-6 sm:p-8 shadow-[0_6px_0_#34735a] mb-10"
          aria-label="Plot Hutan Kehidupan"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 pb-4 border-b border-[#4e9b7c]/20">
            <div>
              <span className="text-[10px] font-mono font-bold tracking-widest text-[#34735a] uppercase block">
                PLOT HUTAN KEHIDUPAN
              </span>
              <h3 className="font-display text-2xl text-[#203028]">
                EKOSISTEM YANG TERUS BERTUMBUH
              </h3>
            </div>
            <span className="text-xs font-mono font-bold text-[#385244] bg-white/80 px-3.5 py-1.5 rounded-full border border-[#4e9b7c]/20 self-start sm:self-auto">
              TOTAL AKSI: {progress.redeemedCount} TERTANAM
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {forest.map((plot) => {
              const isCurrent = plot.status === "growing";
              return (
                <div
                  key={plot.id}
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
                    POHON #{String(plot.treeNumber).padStart(2, "0")}{" "}
                    {isCurrent ? "(AKTIF)" : "(MENUNGGU)"}
                  </span>

                  <div className="my-2 w-full max-w-[220px]">
                    <TreeVisual
                      treeNumber={plot.treeNumber}
                      fruitCount={plot.fruitCount}
                      isGrowing={isCurrent && isGrowthAnimating}
                      dimmed={!isCurrent}
                    />
                  </div>

                  <strong className="text-sm font-bold text-[#203028] mt-2 block">
                    {getTreeSpecies(plot.treeNumber).name}
                  </strong>
                  <span className="text-xs font-mono text-[#556e60] mt-1 block">
                    {isCurrent
                      ? `${plot.fruitCount}/${REDEMPTIONS_PER_TREE} Buah Tumbuh`
                      : "Menunggu Giliran Tumbuh"}
                  </span>
                </div>
              );
            })}
          </div>
        </section>

        {/* ACHIEVEMENT CARDS */}
        <section
          className="bg-[#f8f6ea] border-2 border-[#4e9b7c]/40 rounded-3xl p-6 sm:p-8 shadow-[0_6px_0_#34735a]"
          aria-labelledby="tree-achievements-title"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 pb-4 border-b border-[#4e9b7c]/20">
            <div>
              <span className="text-[10px] font-mono font-bold tracking-widest text-[#34735a] uppercase block">
                TREE ACHIEVEMENTS
              </span>
              <h3
                id="tree-achievements-title"
                className="font-display text-2xl text-[#203028]"
              >
                KOLEKSI POHONMU
              </h3>
            </div>
            <span className="text-xs font-mono font-bold text-[#2e6b52] bg-[#dcfce7] px-3.5 py-1.5 rounded-full border border-[#86efac] self-start sm:self-auto">
              {completedTrees.length}/{MAX_TREES} UNLOCKED
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {TREE_SPECIES.map((item, index) => {
              const done = completedTrees.find(
                (tree) => tree.treeNumber === index + 1,
              );

              return done ? (
                <TreeAchievement key={done.id} tree={done} />
              ) : (
                <div key={item.level} className="pr-2 pb-2">
                  <TreeCard treeNumber={item.level} locked />
                </div>
              );
            })}
          </div>

          <div className="mt-6 rounded-xl border border-[#4e9b7c]/25 bg-[#dcf2eb] px-4 py-3 text-xs font-bold text-[#2e6b52] flex items-center gap-2">
            <Crown size={14} className="text-[#ca8a04] shrink-0" />
            {progress.isAllComplete
              ? "Semua tree achievement sudah terbuka."
              : `Berikutnya: ${species.name} akan terbuka setelah pohon saat ini punya ${REDEMPTIONS_PER_TREE} buah.`}
          </div>
        </section>
      </main>

      {shareModalTree && (
        <TreeShareModal
          tree={shareModalTree}
          onClose={() => setShareModalTree(null)}
        />
      )}

      <AnimatedFooter />
    </div>
  );
}