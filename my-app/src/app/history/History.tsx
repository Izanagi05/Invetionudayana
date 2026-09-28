import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Leaf,
  RotateCw,
  Sparkles,
  TreePine,
} from "lucide-react";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import AppNav from "../../components/AppNav";
import { AnimatedFooter } from "../../components/ui/AnimatedFooter";
import { getCurrentUser } from "../../lib/auth";
import { getConfessions, type Confession } from "../../lib/confessions";
import {
  getRedeemableConfessions,
  getSpinCount,
  getRedemptions,
  MAX_REDEMPTION_SPINS,
  type Redemption,
} from "../../lib/redemptions";
import HistoryItem from "./HistoryItem";
import RedeemedItem from "./redeemed/RedeemedItem";
import RedeemedDetail from "./redeemed/RedeemedDetail";
import "../../style/home.css";

interface HistoryProps {
  initialTab?: "unredeemed" | "redeemed";
}

export default function History({ initialTab = "unredeemed" }: HistoryProps) {
  const user = getCurrentUser();
  const [activeTab, setActiveTab] = useState<"unredeemed" | "redeemed">(initialTab);
  const [selectedRedemption, setSelectedRedemption] = useState<Redemption | null>(null);

  if (!user) {
    window.location.assign("/login");
    return null;
  }

  const unredeemed = getRedeemableConfessions(user.username);
  const redemptions = getRedemptions(user.username);
  const confessions = getConfessions(user.username);

  const confessionById = new Map<string, Confession>(
    confessions.map((confession) => [confession.id, confession])
  );

  const selectedIndex = selectedRedemption
    ? redemptions.findIndex((r) => r.id === selectedRedemption.id)
    : -1;

  const totalWaitingDebt = unredeemed.reduce(
    (sum, item) => sum + item.karmaDebt,
    0
  );

  const totalRecovered = redemptions.reduce(
    (total, redemption) => total + redemption.karmaRecovered,
    0
  );

  const handleTabChange = (tab: "unredeemed" | "redeemed") => {
    setActiveTab(tab);
    // Perbarui URL tanpa reload page agar tetap sinkron & rapi
    const targetUrl = tab === "redeemed" ? "/history/redeemed" : "/history";
    if (window.location.pathname !== targetUrl) {
      window.history.pushState(null, "", targetUrl);
    }
  };

  return (
    <div className="light relative min-h-screen font-body text-text-primary bg-[#d2ebde] overflow-x-hidden selection:bg-[#4e9b7c]/20">
      <div className="home-grain" aria-hidden="true" />

      {/* TOP NAVIGATION */}
      <AppNav username={user.username} />

      {/* ──────────────────────────────────────────────────────────────────
          HERO & CONCEPT SECTION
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
              {activeTab === "unredeemed"
                ? "📜 ARSIP KARMA / UNREDEEMED TRACES"
                : "📜 ARSIP AKSI LESTARI / REDEEMED ARCHIVE"}
            </div>
            <span className="text-xs font-mono font-bold tracking-wider text-[#385244] uppercase">
              {activeTab === "unredeemed"
                ? "/ TAHAP 04: PENGAKUAN AKTIF"
                : "/ TAHAP 04: AKAR BUMI"}
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-8 flex flex-col gap-3">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTab}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.2 }}
                >
                  {activeTab === "unredeemed" ? (
                    <>
                      <h1 className="font-display text-4xl sm:text-5xl md:text-6xl text-[#203028] leading-[1.08] tracking-tight">
                        JEJAK DOSA <br />
                        <span className="text-[#4e9b7c]">YANG BELUM DITEBUS.</span>
                      </h1>
                      <p className="mt-3 text-base sm:text-lg text-[#385244] leading-relaxed max-w-2xl font-medium">
                        Semua pengakuan yang belum menemukan aksi pemulihan tersimpan di sini.
                        Pilih satu, biarkan roda alam menentukan aksi nyata di ruang Redeem, lalu
                        pindahkan bebanmu ke akar kehidupan.
                      </p>
                    </>
                  ) : (
                    <>
                      <h1 className="font-display text-4xl sm:text-5xl md:text-6xl text-[#203028] leading-[1.08] tracking-tight">
                        AKAR BUMI <br />
                        <span className="text-[#4e9b7c]">YANG SELALU MENGINGAT.</span>
                      </h1>
                      <p className="mt-3 text-base sm:text-lg text-[#385244] leading-relaxed max-w-2xl font-medium">
                        Setiap dosa yang ditebus menjadi bukti nyata bahwa beban bisa dipindahkan
                        menjadi kebaikan. Simpan jejakmu, dan saksikan pohon kehidupanmu bertumbuh semakin rindang.
                      </p>
                    </>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Quick Stat Badges */}
            <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3">
              <div
                onClick={() => handleTabChange("unredeemed")}
                className={`bg-[#f8f6ea] border-2 rounded-2xl p-4 shadow-[0_4px_0_#34735a] flex items-center justify-between cursor-pointer transition-all ${
                  activeTab === "unredeemed"
                    ? "border-[#34735a] ring-2 ring-[#4e9b7c]/40"
                    : "border-[#4e9b7c]/40 hover:border-[#34735a]"
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#fee2e2] flex items-center justify-center text-[#b91c1c]">
                    <Leaf size={20} />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono font-bold text-[#556e60] uppercase block">
                      DOSA MENUNGGU PENEBUSAN
                    </span>
                    <strong className="text-base font-black text-[#203028]">
                      {unredeemed.length} Dosa (+{totalWaitingDebt} PTS)
                    </strong>
                  </div>
                </div>
              </div>

              <div
                onClick={() => handleTabChange("redeemed")}
                className={`bg-[#f8f6ea] border-2 rounded-2xl p-4 shadow-[0_4px_0_#34735a] flex items-center justify-between cursor-pointer transition-all ${
                  activeTab === "redeemed"
                    ? "border-[#34735a] ring-2 ring-[#4e9b7c]/40"
                    : "border-[#4e9b7c]/40 hover:border-[#34735a]"
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#dcf2eb] flex items-center justify-center text-[#34735a]">
                    <TreePine size={20} />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono font-bold text-[#556e60] uppercase block">
                      AKSI TELAH TERTANAM (ROOTED)
                    </span>
                    <strong className="text-base font-black text-[#2e6b52]">
                      {redemptions.length} Aksi (-{totalRecovered} PTS)
                    </strong>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* ── Tab Switcher Antara Dosa Belum Ditebus & Aksi Selesai (Interactive JS Toggle) ─── */}
        <div className="flex flex-wrap items-center gap-3 mb-8">
          <button
            type="button"
            onClick={() => handleTabChange("unredeemed")}
            className={`px-5 py-2.5 rounded-full text-xs font-mono font-bold tracking-wider uppercase transition-all flex items-center gap-2 cursor-pointer ${
              activeTab === "unredeemed"
                ? "bg-[#4e9b7c] text-white border-2 border-[#34735a] shadow-[0_3px_0_#2b5c49]"
                : "bg-white/80 hover:bg-white text-[#385244] hover:text-[#203028] border-2 border-[#4e9b7c]/30 shadow-[0_2px_0_#34735a] active:translate-y-0.5"
            }`}
          >
            <span>🌿 Dosa Belum Ditebus ({unredeemed.length})</span>
          </button>

          <button
            type="button"
            onClick={() => handleTabChange("redeemed")}
            className={`px-5 py-2.5 rounded-full text-xs font-mono font-bold tracking-wider uppercase transition-all flex items-center gap-2 cursor-pointer ${
              activeTab === "redeemed"
                ? "bg-[#4e9b7c] text-white border-2 border-[#34735a] shadow-[0_3px_0_#2b5c49]"
                : "bg-white/80 hover:bg-white text-[#385244] hover:text-[#203028] border-2 border-[#4e9b7c]/30 shadow-[0_2px_0_#34735a] active:translate-y-0.5"
            }`}
          >
            <span>🌳 Aksi Selesai Ditebus ({redemptions.length})</span>
          </button>
        </div>

        {/* ── Content View Switcher ────────────────────────────────────── */}
        <AnimatePresence mode="wait">
          {activeTab === "unredeemed" ? (
            <motion.div
              key="unredeemed-view"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.25 }}
            >
              {unredeemed.length > 0 ? (
                <section aria-labelledby="unredeemed-list-title">
                  <div className="flex items-center justify-between mb-5">
                    <h2
                      id="unredeemed-list-title"
                      className="font-display text-2xl text-[#203028]"
                    >
                      DAFTAR PENGAKUAN AKTIF
                    </h2>
                    <span className="text-xs font-mono text-[#556e60] font-bold bg-[#f8f6ea] px-3 py-1 rounded-full border border-[#4e9b7c]/20">
                      PILIH PENGAKUAN UNTUK MEMULAI SPIN
                    </span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    {unredeemed.map((confession) => (
                      <HistoryItem
                        key={confession.id}
                        confession={confession}
                        spinsUsed={getSpinCount(confession.id)}
                        maxSpins={MAX_REDEMPTION_SPINS}
                      />
                    ))}
                  </div>
                </section>
              ) : (
                /* Empty State Unredeemed */
                <section
                  className="bg-[#f8f6ea] border-2 border-[#4e9b7c]/40 rounded-3xl p-8 sm:p-14 shadow-[0_6px_0_#34735a] flex flex-col items-center justify-center text-center max-w-2xl mx-auto my-8"
                  aria-labelledby="history-empty-title"
                >
                  <div className="w-20 h-20 rounded-full bg-[#dcf2eb] border-2 border-[#4e9b7c]/30 flex items-center justify-center text-[#4e9b7c] mb-6 shadow-[0_4px_0_#34735a]">
                    <CheckCircle2 size={40} />
                  </div>
                  <span className="text-xs font-mono font-bold text-[#34735a] uppercase tracking-wider mb-2">
                    TIMBANGAN BERSIH
                  </span>
                  <h2
                    id="history-empty-title"
                    className="font-display text-3xl sm:text-4xl text-[#203028] mb-3"
                  >
                    SEMUA DOSA TELAH MEMILIKI AKSI! 🌿
                  </h2>
                  <p className="text-sm text-[#385244] leading-relaxed max-w-md mb-8 font-medium">
                    Tidak ada pengakuan dosa yang terbengkalai. Semua beban telah
                    kamu tebus menjadi aksi nyata untuk memperkuat akar pohon kehidupanmu.
                  </p>
                  <div className="flex flex-wrap gap-4 justify-center">
                    <a
                      href="/home#confess"
                      className="py-3.5 px-6 rounded-2xl bg-[#4e9b7c] hover:bg-[#3d8568] text-white font-bold text-xs sm:text-sm tracking-wider uppercase border-2 border-[#34735a] shadow-[0_4px_0_#2b5c49] active:translate-y-0.5 active:shadow-[0_2px_0_#2b5c49] transition-all"
                    >
                      BUAT PENGAKUAN BARU
                    </a>
                    <button
                      type="button"
                      onClick={() => handleTabChange("redeemed")}
                      className="py-3.5 px-6 rounded-2xl bg-white hover:bg-[#f0faf4] text-[#203028] font-bold text-xs sm:text-sm tracking-wider uppercase border-2 border-[#4e9b7c]/40 shadow-[0_4px_0_#34735a] active:translate-y-0.5 active:shadow-[0_2px_0_#34735a] transition-all cursor-pointer"
                    >
                      LIHAT AKSI TERSELESAIKAN ({redemptions.length})
                    </button>
                  </div>
                </section>
              )}
            </motion.div>
          ) : (
            <motion.div
              key="redeemed-view"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.25 }}
            >
              {redemptions.length > 0 ? (
                <section aria-labelledby="redeemed-collection-title">
                  <div className="flex items-center justify-between mb-5">
                    <h2
                      id="redeemed-collection-title"
                      className="font-display text-2xl text-[#203028]"
                    >
                      KOLEKSI KARTU PENEBUSAN LESTARI
                    </h2>
                    <span className="text-xs font-mono text-[#556e60] font-bold bg-[#f8f6ea] px-3 py-1 rounded-full border border-[#4e9b7c]/20">
                      KLIK KARTU UNTUK MELIHAT RINCIAN & BERBAGI
                    </span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                    {redemptions.map((redemption) => (
                      <RedeemedItem
                        key={redemption.id}
                        redemption={redemption}
                        confession={confessionById.get(redemption.confessionId)}
                        onOpen={setSelectedRedemption}
                      />
                    ))}
                  </div>
                </section>
              ) : (
                /* Empty State Redeemed */
                <section
                  className="bg-[#f8f6ea] border-2 border-[#4e9b7c]/40 rounded-3xl p-8 sm:p-14 shadow-[0_6px_0_#34735a] flex flex-col items-center justify-center text-center max-w-2xl mx-auto my-8"
                  aria-labelledby="redeemed-empty-title"
                >
                  <div className="w-20 h-20 rounded-full bg-[#dcf2eb] border-2 border-[#4e9b7c]/30 flex items-center justify-center text-[#4e9b7c] mb-6 shadow-[0_4px_0_#34735a]">
                    <Leaf size={40} />
                  </div>
                  <span className="text-xs font-mono font-bold text-[#34735a] uppercase tracking-wider mb-2">
                    BELUM ADA AKSI TERTANAM
                  </span>
                  <h2
                    id="redeemed-empty-title"
                    className="font-display text-3xl sm:text-4xl text-[#203028] mb-3"
                  >
                    AKAR PERTAMA MENUNGGUMU 🌱
                  </h2>
                  <p className="text-sm text-[#385244] leading-relaxed max-w-md mb-8 font-medium">
                    Belum ada pengakuan dosa yang selesai ditebus. Kunjungi halaman
                    Redeem untuk memutar roda takdir dan melakukan aksi pemulihan pertamamu.
                  </p>
                  <div className="flex flex-wrap gap-4 justify-center">
                    <a
                      href="/redeem"
                      className="py-3.5 px-6 rounded-2xl bg-[#4e9b7c] hover:bg-[#3d8568] text-white font-bold text-xs sm:text-sm tracking-wider uppercase border-2 border-[#34735a] shadow-[0_4px_0_#2b5c49] active:translate-y-0.5 active:shadow-[0_2px_0_#2b5c49] transition-all"
                    >
                      MULAI MENEBUS DI REDEEM
                    </a>
                    <button
                      type="button"
                      onClick={() => handleTabChange("unredeemed")}
                      className="py-3.5 px-6 rounded-2xl bg-white hover:bg-[#f0faf4] text-[#203028] font-bold text-xs sm:text-sm tracking-wider uppercase border-2 border-[#4e9b7c]/40 shadow-[0_4px_0_#34735a] active:translate-y-0.5 active:shadow-[0_2px_0_#34735a] transition-all cursor-pointer"
                    >
                      LIHAT DOSA BELUM DITEBUS ({unredeemed.length})
                    </button>
                  </div>
                </section>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Modal Detail Aksi Selesai (saat tab redeemed dan ada item dipilih) */}
      {selectedRedemption && (
        <RedeemedDetail
          redemption={selectedRedemption}
          confession={confessionById.get(selectedRedemption.confessionId)}
          achievementNumber={selectedIndex + 1}
          achievementTotal={redemptions.length}
          onClose={() => setSelectedRedemption(null)}
        />
      )}

      {/* FOOTER */}
      <AnimatedFooter />
    </div>
  );
}
