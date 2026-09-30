import { useEffect, useState, useMemo, useRef } from "react";
import {
  ArrowLeft,
  Check,
  Compass,
  Leaf,
  Sparkles,
  TreePine,
  CheckCircle2,
  AlertCircle,
  RotateCw,
} from "lucide-react";
import AppNav from "../components/AppNav";
import RedemptionCard, {
  type RedemptionFlow,
} from "../components/app/RedemptionCard";
import RedemptionWheel, {
  type RedemptionWheelHandle,
} from "../components/app/RedemptionWheel";
import { AnimatedFooter } from "../components/ui/AnimatedFooter";
import { getCurrentUser } from "../lib/auth";
import { getConfessions } from "../lib/confessions";
import {
  completeRedemption,
  getRedeemableConfessions,
  getRedemptionActionsForCategory,
  getRedemptions,
  getSpinCount,
  MAX_REDEMPTION_SPINS,
  recordSpin,
  REDEMPTION_ACTIONS,
  type Redemption,
  type RedemptionAction,
} from "../lib/redemptions";
import { recordTreeGrowth, syncTreeHistory, getTreeProgress } from "../app/tree2/logic";
import "../style/home.css";

function getRequestedConfessionId() {
  return new URLSearchParams(window.location.search).get("confession");
}

export default function Redeem() {
  const user = getCurrentUser();
  const [selectedConfessionId, setSelectedConfessionId] = useState(
    getRequestedConfessionId()
  );
  const [selectedAction, setSelectedAction] = useState<RedemptionAction | null>(
    null
  );
  const [flow, setFlow] = useState<RedemptionFlow | "idle">("idle");
  const [proofFile, setProofFile] = useState<File | null>(null);
  const [checkingProgress, setCheckingProgress] = useState(0);
  const [completedRedemption, setCompletedRedemption] =
    useState<Redemption | null>(null);
  const [, setRefreshKey] = useState(0);
  const [isWheelSpinning, setIsWheelSpinning] = useState(false);
  const wheelRef = useRef<RedemptionWheelHandle>(null);

  // Redirect ke login jika belum login
  useEffect(() => {
    if (!user) {
      window.location.assign("/login");
    }
  }, [user]);

  if (!user) {
    return null;
  }

  const pendingConfessions = getRedeemableConfessions(user.username);
  const allConfessions = getConfessions(user.username);
  const redeemedHistory = getRedemptions(user.username);

  const currentConfession =
    pendingConfessions.find((item) => item.id === selectedConfessionId) ??
    pendingConfessions[0] ??
    null;

  const currentSpinCount = currentConfession
    ? getSpinCount(currentConfession.id)
    : 0;

  const totalKarmaWaiting = useMemo(() => {
    return pendingConfessions.reduce((sum, item) => sum + item.karmaDebt, 0);
  }, [pendingConfessions]);

  const treeProgress = useMemo(() => {
    return getTreeProgress(redeemedHistory);
  }, [redeemedHistory]);

  const currentCategoryActions = useMemo(() => {
    return getRedemptionActionsForCategory(currentConfession?.categoryId);
  }, [currentConfession?.categoryId]);

  const handleResult = (action: RedemptionAction) => {
    setIsWheelSpinning(false);
    setSelectedAction(action);
    setCompletedRedemption(null);
    setProofFile(null);
    setCheckingProgress(0);
    setFlow("proof");
  };

  const handleReSpin = () => {
    if (flow === "checking" || flow === "verified") return;
    if (currentSpinCount >= MAX_REDEMPTION_SPINS) return;
    setProofFile(null);
    setCheckingProgress(0);
    wheelRef.current?.spin();
  };

  const completeVerifiedRedemption = () => {
    if (!user || !currentConfession || !selectedAction) return;
    const redemption = completeRedemption({
      username: user.username,
      confession: currentConfession,
      action: selectedAction,
    });
    const redeemedCount = getRedemptions(user.username).length;
    syncTreeHistory(user.username, redeemedCount);
    recordTreeGrowth(user.username, redeemedCount);
    setCompletedRedemption(redemption);
    setSelectedAction(null);
    setProofFile(null);
    setFlow("completed");
    setRefreshKey((key) => key + 1);
  };

  const handleSubmitProof = () => {
    if (!proofFile || !selectedAction || !currentConfession) return;
    setCheckingProgress(6);
    setFlow("checking");
  };

  const handleTryAgain = () => {
    setProofFile(null);
    setCheckingProgress(0);
    setFlow("proof");
  };

  useEffect(() => {
    if (flow !== "checking") return;

    const progressTimer = window.setInterval(() => {
      setCheckingProgress((progress) => Math.min(progress + 10, 95));
    }, 180);
    const outcomeTimer = window.setTimeout(() => {
      window.clearInterval(progressTimer);
      const isRejected = Math.random() < 0.12; // 12% kemungkinan simulasi ditolak agar realistis

      if (isRejected) {
        setCheckingProgress(0);
        setFlow("rejected");
        return;
      }

      setCheckingProgress(100);
      setFlow("verified");
    }, 2000);

    return () => {
      window.clearInterval(progressTimer);
      window.clearTimeout(outcomeTimer);
    };
  }, [flow]);

  useEffect(() => {
    if (flow !== "verified") return;

    const completionTimer = window.setTimeout(completeVerifiedRedemption, 900);
    return () => window.clearTimeout(completionTimer);
  }, [flow, currentConfession, selectedAction]);

  return (
    <div className="light relative min-h-screen font-body text-text-primary bg-[#d2ebde] overflow-x-hidden selection:bg-[#4e9b7c]/20">
      <div className="home-grain" aria-hidden="true" />

      {/* TOP NAVIGATION */}
      <AppNav username={user.username} />

      {/* ──────────────────────────────────────────────────────────────────
          HERO & CONCEPT SECTION (PRD Section 13)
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
              🌱 RUANG PENEBUSAN
            </div>
            <span className="text-xs font-mono font-bold tracking-wider text-[#385244] uppercase">
              / TAHAP 02: AKSI EKOLOGIS
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-8 flex flex-col gap-3">
              <h1 className="font-display text-4xl sm:text-5xl md:text-6xl text-[#203028] leading-[1.08] tracking-tight">
                UBAH BEBAN DOSA <br />
                <span className="text-[#4e9b7c]">MENJADI AKAR KEBAIKAN.</span>
              </h1>
              <p className="text-base sm:text-lg text-[#385244] leading-relaxed max-w-2xl font-medium">
                Dosa lingkungan tidak hilang dengan dramatis. Ia mengecil sedikit demi
                sedikit lewat aksi nyata yang benar-benar kamu lakukan di dunia nyata.
              </p>
            </div>

            {/* Quick Stat Badges */}
            <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3">
              <div className="bg-[#f8f6ea] border-2 border-[#4e9b7c]/40 rounded-2xl p-4 shadow-[0_4px_0_#34735a] flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#dcf2eb] flex items-center justify-center text-[#34735a]">
                    <Leaf size={20} />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono font-bold text-[#556e60] uppercase block">
                      BEBAN MENUNGGU DITEBUS
                    </span>
                    <strong className="text-base font-black text-[#203028]">
                      {pendingConfessions.length} Pengakuan (+{totalKarmaWaiting} PTS)
                    </strong>
                  </div>
                </div>
              </div>

              <div className="bg-[#f8f6ea] border-2 border-[#4e9b7c]/40 rounded-2xl p-4 shadow-[0_4px_0_#34735a] flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#dcf2eb] flex items-center justify-center text-[#34735a]">
                    <TreePine size={20} />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono font-bold text-[#556e60] uppercase block">
                      AKSI TERSELESAIKAN (BERAKAR)
                    </span>
                    <strong className="text-base font-black text-[#2e6b52]">
                      {redeemedHistory.length} Aksi Selesai
                    </strong>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* ──────────────────────────────────────────────────────────────────
            LIST DOSA SECTION (PRD Section 14)
            ────────────────────────────────────────────────────────────────── */}
        {pendingConfessions.length > 0 ? (
          <div className="flex flex-col gap-8">
            <section
              className="bg-[#f8f6ea] border-2 border-[#4e9b7c]/40 rounded-3xl p-5 sm:p-7 shadow-[0_6px_0_#34735a]"
              aria-label="Pilih Dosa untuk Ditebus"
            >
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-mono font-bold tracking-wider text-[#34735a] uppercase flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#4e9b7c] animate-pulse" />
                  PILIH DOSA YANG AKAN DITEBUS
                </span>
                <span className="text-xs font-bold text-[#556e60] bg-white/70 px-3 py-1 rounded-full border border-[#4e9b7c]/25">
                  {pendingConfessions.length} MENUNGGU PENEBUSAN
                </span>
              </div>

              {/* Tab / Pills Pilihan Dosa */}
              <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-thin">
                {pendingConfessions.map((confession) => {
                  const isSelected =
                    (currentConfession?.id ?? pendingConfessions[0]?.id) ===
                    confession.id;
                  return (
                    <button
                      key={confession.id}
                      type="button"
                      onClick={() => {
                        setSelectedConfessionId(confession.id);
                        setSelectedAction(null);
                        setCompletedRedemption(null);
                        setProofFile(null);
                        setCheckingProgress(0);
                        setFlow("idle");
                      }}
                      className={`flex-shrink-0 flex items-center gap-3 px-4 py-2.5 rounded-2xl font-body transition-all text-left cursor-pointer ${
                        isSelected
                          ? "bg-[#4e9b7c] text-white border-2 border-[#34735a] shadow-[0_4px_0_#2b5c49]"
                          : "bg-white/80 hover:bg-white text-[#203028] border-2 border-[#4e9b7c]/25 hover:border-[#4e9b7c]"
                      }`}
                    >
                      <div className="flex flex-col">
                        <span className="text-[10px] font-mono font-bold tracking-wider uppercase opacity-80">
                          {confession.categoryLabel}
                        </span>
                        <span className="text-xs font-bold truncate max-w-[200px]">
                          {confession.confession}
                        </span>
                      </div>
                      <span
                        className={`text-xs font-mono font-black px-2 py-1 rounded-lg ${
                          isSelected
                            ? "bg-white/20 text-white"
                            : "bg-[#dcf2eb] text-[#2e6b52]"
                        }`}
                      >
                        +{confession.karmaDebt} PTS
                      </span>
                    </button>
                  );
                })}
              </div>
            </section>

            {/* ────────────────────────────────────────────────────────────
                REDEEM GAMEPLAY SECTION — TWO COLUMN GRID (PRD Section 15)
                ──────────────────────────────────────────────────────────── */}
            <section
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch"
              aria-label="Gameplay Penebusan Dosa"
            >
              {/* Kolom Kiri: Roda Penebusan (Left Grid — Spin) */}
              <div className="lg:col-span-6 flex flex-col">
                <RedemptionWheel
                  ref={wheelRef}
                  key={currentConfession?.id ?? "empty-wheel"}
                  actions={currentCategoryActions}
                  onResult={handleResult}
                  initialSpinCount={currentSpinCount}
                  maxSpins={MAX_REDEMPTION_SPINS}
                  isLocked={flow === "checking" || flow === "verified"}
                  hasActiveQuest={Boolean(selectedAction)}
                  onSpin={() => {
                    setIsWheelSpinning(true);
                    if (currentConfession) {
                      recordSpin(currentConfession.id);
                      setRefreshKey((key) => key + 1);
                    }
                  }}
                />
              </div>

              {/* Kolom Kanan: Kartu Quest (Right Grid — Quest) */}
              <div className="lg:col-span-6 flex flex-col">
                {selectedAction && currentConfession ? (
                  <RedemptionCard
                    confession={currentConfession}
                    action={selectedAction}
                    flow={flow === "idle" ? "proof" : flow}
                    proofFile={proofFile}
                    checkingProgress={checkingProgress}
                    onProofSelect={setProofFile}
                    onSubmitProof={handleSubmitProof}
                    onTryAgain={handleTryAgain}
                    onReSpin={handleReSpin}
                    spinsRemaining={Math.max(MAX_REDEMPTION_SPINS - currentSpinCount, 0)}
                    isSpinning={isWheelSpinning}
                  />
                ) : (
                  /* Kartu Panduan Sebelum Memutar Roda */
                  <div className="bg-[#f8f6ea] border-2 border-[#4e9b7c]/40 rounded-3xl p-8 sm:p-12 shadow-[0_6px_0_#34735a] flex flex-col items-center justify-center text-center h-full min-h-[420px]">
                    <div className="w-16 h-16 rounded-3xl bg-[#dcf2eb] border-2 border-[#4e9b7c]/30 flex items-center justify-center text-[#4e9b7c] mb-5 shadow-[0_3px_0_#34735a]">
                      <Compass size={32} />
                    </div>
                    <span className="text-xs font-mono font-bold text-[#34735a] uppercase tracking-wider mb-2">
                      LANGKAH SELANJUTNYA
                    </span>
                    <h2 className="font-display text-2xl sm:text-3xl text-[#203028] max-w-sm mb-3">
                      PUTAR RODA TAKDIR DI SEBELAH KIRI
                    </h2>
                    <p className="text-xs sm:text-sm text-[#556e60] max-w-sm leading-relaxed mb-6 font-medium">
                      Pilih dosa yang ingin kamu tebus, lalu putar roda untuk
                      menerima aksi ekologis positif yang sesuai dari alam.
                    </p>
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/70 border border-[#4e9b7c]/25 text-xs text-[#385244] font-semibold">
                      <Sparkles size={14} className="text-[#f5a623]" />
                      <span>Satu putaran membawa satu langkah pemulihan</span>
                    </div>
                  </div>
                )}
              </div>
            </section>

            {/* Banner Sukses Penebusan */}
            {completedRedemption && (
              <div
                className="bg-[#dcfce7] border-2 border-[#86efac] rounded-3xl p-6 shadow-[0_4px_0_#15803d] flex items-center justify-between gap-4 animate-in fade-in"
                role="status"
              >
                <div className="flex items-center gap-3.5">
                  <div className="w-10 h-10 rounded-full bg-[#15803d] text-white flex items-center justify-center shrink-0">
                    <Check size={20} />
                  </div>
                  <div>
                    <strong className="text-sm sm:text-base font-bold text-[#14532d] block">
                      MISI SELESAI · +{completedRedemption.karmaRecovered} KARMA DIPULIHKAN
                    </strong>
                    <p className="text-xs text-[#166534]">
                      Aksi &ldquo;{completedRedemption.actionLabel}&rdquo; berhasil
                      memulihkan beban dosamu dan memperkuat akar pohon virtual.
                    </p>
                  </div>
                </div>
                <a
                  href="/tree"
                  className="shrink-0 px-4 py-2 rounded-xl bg-[#15803d] text-white font-bold text-xs hover:bg-[#166534] transition-all"
                >
                  LIHAT POHON →
                </a>
              </div>
            )}
          </div>
        ) : (
          /* ────────────────────────────────────────────────────────────
              EMPTY STATE: SEMUA DOSA TELAH DITEBUS / BELUM ADA DOSA
              ──────────────────────────────────────────────────────────── */
          <section
            className="bg-[#f8f6ea] border-2 border-[#4e9b7c]/40 rounded-3xl p-8 sm:p-14 shadow-[0_6px_0_#34735a] flex flex-col items-center justify-center text-center max-w-2xl mx-auto my-8"
            aria-labelledby="empty-redeem-title"
          >
            <div className="w-20 h-20 rounded-full bg-[#dcf2eb] border-2 border-[#4e9b7c]/30 flex items-center justify-center text-[#4e9b7c] mb-6 shadow-[0_4px_0_#34735a]">
              <TreePine size={40} />
            </div>
            <span className="text-xs font-mono font-bold text-[#34735a] uppercase tracking-wider mb-2">
              TIMBANGAN TENANG
            </span>
            <h2
              id="empty-redeem-title"
              className="font-display text-3xl sm:text-4xl text-[#203028] mb-3"
            >
              TIMBANGANMU SEDANG SEIMBANG 🌿
            </h2>
            <p className="text-sm text-[#385244] leading-relaxed max-w-md mb-8 font-medium">
              {allConfessions.length > 0
                ? "Semua pengakuan dosa yang tersimpan sudah memiliki langkah penebusan. Pohon virtualmu sedang bertumbuh subur."
                : "Belum ada pengakuan dosa yang perlu ditebus. Mulailah perjalanan ekologismu dengan mengakui kebiasaan harian di Beranda."}
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <a
                href={allConfessions.length > 0 ? "/home" : "/home#confess"}
                className="py-3.5 px-6 rounded-2xl bg-[#4e9b7c] hover:bg-[#3d8568] text-white font-bold text-xs sm:text-sm tracking-wider uppercase border-2 border-[#34735a] shadow-[0_4px_0_#2b5c49] active:translate-y-0.5 active:shadow-[0_2px_0_#2b5c49] transition-all"
              >
                {allConfessions.length > 0
                  ? "KEMBALI KE BERANDA"
                  : "BUAT PENGAKUAN BARU"}
              </a>
              <a
                href="/tree"
                className="py-3.5 px-6 rounded-2xl bg-white hover:bg-[#f0faf4] text-[#203028] font-bold text-xs sm:text-sm tracking-wider uppercase border-2 border-[#4e9b7c]/40 shadow-[0_4px_0_#34735a] active:translate-y-0.5 active:shadow-[0_2px_0_#34735a] transition-all"
              >
                LIHAT PERTUMBUHAN POHON
              </a>
            </div>
          </section>
        )}

        {/* ──────────────────────────────────────────────────────────────────
            REDEEMED HISTORY SECTION (PRD Section 18 & 23)
            ────────────────────────────────────────────────────────────────── */}
        {redeemedHistory.length > 0 && (
          <section
            className="bg-[#f8f6ea] border-2 border-[#4e9b7c]/40 rounded-3xl p-6 sm:p-8 shadow-[0_6px_0_#34735a] mt-12"
            aria-labelledby="redeemed-history-title"
          >
            <div className="flex items-center justify-between mb-6 pb-4 border-b border-[#4e9b7c]/20">
              <div>
                <span className="text-[10px] font-mono font-bold tracking-widest text-[#34735a] uppercase block">
                  RIWAYAT PENEBUSAN
                </span>
                <h3
                  id="redeemed-history-title"
                  className="font-display text-2xl text-[#203028]"
                >
                  AKAR BUMI YANG MENGINGAT
                </h3>
              </div>
              <span className="text-xs font-mono font-bold text-[#34735a] bg-[#dcf2eb] px-3 py-1.5 rounded-full border border-[#4e9b7c]/25">
                {redeemedHistory.length} AKSI TERSELESAIKAN
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {redeemedHistory.map((item) => (
                <div
                  key={item.id}
                  className="bg-white/80 border-2 border-[#4e9b7c]/25 rounded-2xl p-4 flex items-start justify-between gap-3 shadow-[0_2px_0_#4e9b7c]/15"
                >
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-full bg-[#dcfce7] border border-[#86efac] text-[#16a34a] flex items-center justify-center shrink-0 mt-0.5">
                      <Check size={16} />
                    </div>
                    <div>
                      <strong className="text-xs sm:text-sm font-bold text-[#203028] block">
                        {item.actionLabel}
                      </strong>
                      <p className="text-xs text-[#556e60] mt-0.5 line-clamp-1">
                        &ldquo;{item.confession}&rdquo;
                      </p>
                      <small className="text-[10px] font-mono text-[#8a9f93] mt-1 block">
                        {new Date(item.completedAt).toLocaleDateString("id-ID", {
                          day: "numeric",
                          month: "short",
                          year: "numeric",
                        })}
                      </small>
                    </div>
                  </div>
                  <span className="shrink-0 text-xs font-mono font-black text-[#2e6b52] bg-[#dcf2eb] px-2.5 py-1 rounded-xl">
                    -{item.karmaRecovered} PTS
                  </span>
                </div>
              ))}
            </div>
          </section>
        )}
      </main>

      {/* FOOTER */}
      <AnimatedFooter />
    </div>
  );
}
