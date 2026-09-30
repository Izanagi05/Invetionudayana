import { useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  ChevronRight,
  Flame,
  Leaf,
  Mail,
  Scale,
  Settings as SettingsIcon,
  ShieldCheck,
  Sparkles,
  Sprout,
  TreePine,
} from "lucide-react";
import AppNav from "../components/AppNav";
import { AnimatedFooter } from "../components/ui/AnimatedFooter";
import { getCurrentUser, type KarmaUser } from "../lib/auth";
import { getConfessions } from "../lib/confessions";
import { getRedemptions } from "../lib/redemptions";
import {
  getTreeHistory,
  getTreeProgress,
  REDEMPTIONS_PER_TREE,
} from "../app/tree2/logic";
import "../style/home.css";

export default function Profile() {
  const [currentUser] = useState<KarmaUser | null>(() => getCurrentUser());

  if (!currentUser) {
    window.location.assign("/login");
    return null;
  }

  const userConfessions = getConfessions(currentUser.username);
  const userRedemptions = getRedemptions(currentUser.username);
  const completedTrees = getTreeHistory(currentUser.username);
  const currentTreeProgress = getTreeProgress(userRedemptions);

  const totalKarmaAccrued = userConfessions.reduce(
    (acc, item) => acc + (item.karmaDebt ?? 0),
    0
  );
  const totalKarmaRedeemed = userRedemptions.reduce(
    (acc, item) => acc + (item.karmaRecovered ?? 15),
    0
  );
  const netKarmaBalance = Math.max(0, totalKarmaAccrued - totalKarmaRedeemed);

  const initials = currentUser.username.slice(0, 2).toUpperCase();

  return (
    <div className="light relative min-h-screen font-body text-text-primary bg-[#d2ebde] overflow-x-hidden selection:bg-[#4e9b7c]/20">
      <div className="home-grain" aria-hidden="true" />

      {/* TOP NAVIGATION */}
      <AppNav username={currentUser.username} />

      {/* ──────────────────────────────────────────────────────────────────
          MAIN CONTENT CONTAINER (Consistent 80% width with 10% margins)
          ────────────────────────────────────────────────────────────────── */}
      <main className="relative z-10 pt-28 pb-16 md:pt-36 md:pb-24 w-[92%] sm:w-[88%] md:w-[80%] mx-auto flex flex-col gap-8">
        {/* Navigation & Action Bar */}
        <div className="flex items-center justify-between">
          <a
            href="/home"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/80 hover:bg-white text-xs font-mono font-bold tracking-wider text-[#385244] hover:text-[#203028] border-2 border-[#4e9b7c]/30 shadow-[0_3px_0_#34735a] active:translate-y-0.5 active:shadow-[0_1px_0_#34735a] transition-all cursor-pointer"
          >
            <ArrowLeft size={14} /> KEMBALI KE BERANDA
          </a>

          <a
            href="/settings"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#f8f6ea] hover:bg-white text-xs font-mono font-bold tracking-wider text-[#203028] border-2 border-[#4e9b7c]/40 shadow-[0_3px_0_#34735a] active:translate-y-0.5 active:shadow-[0_1px_0_#34735a] transition-all cursor-pointer"
          >
            <SettingsIcon size={14} className="text-[#4e9b7c]" />
            <span>PENGATURAN AKUN</span>
          </a>
        </div>

        {/* Header Kicker & Judul Besar Stojam */}
        <header>
          <div className="flex flex-wrap items-center gap-3 mb-3">
            <div className="inline-flex items-center gap-2 rounded-full border-2 border-[var(--green-glow)] bg-[#f8f6ea] px-4 py-1.5 text-xs font-black tracking-wider text-[var(--green-deep)] shadow-[0_3px_0_var(--green-deep)]">
              👤 IDENTITAS PENGGUNA / KABIN REFLEKSI
            </div>
            <span className="text-xs font-mono font-bold tracking-wider text-[#385244] uppercase">
              / TAHAP 06: PROFIL &amp; PENCAPAIAN
            </span>
          </div>

          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl text-[#203028] leading-[1.08] tracking-tight">
            PROFIL DIRI <br />
            <span className="text-[#4e9b7c]">DAN JEJAK EKOLOGIS.</span>
          </h1>
          <p className="mt-2 text-base sm:text-lg text-[#385244] leading-relaxed max-w-2xl font-medium">
            Pantau timbangan karma, riwayat penebusan, serta perkembangan hutan
            virtual pribadimu dalam satu ruang refleksi yang damai.
          </p>
        </header>

        {/* ── PANEL 1: UNIFIED MASTER IDENTITY & STATS CARD ─── */}
        <section
          aria-labelledby="user-profile-card"
          className="bg-[#f8f6ea] border-2 border-[#34735a] rounded-3xl p-6 sm:p-8 shadow-[0_6px_0_#34735a] flex flex-col gap-6"
        >
          {/* Top Row: User Avatar & Core Identity */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-6 border-b-2 border-[#4e9b7c]/20">
            <div className="flex items-center gap-5">
              <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-[#dcf2eb] border-2 border-[#34735a] flex items-center justify-center font-display text-2xl sm:text-3xl font-black text-[#2e6b52] shadow-[0_4px_0_#34735a] shrink-0">
                {initials}
              </div>

              <div className="flex flex-col gap-1.5 min-w-0">
                <div className="flex flex-wrap items-center gap-2 sm:gap-3">
                  <h2
                    id="user-profile-card"
                    className="font-display text-2xl sm:text-3xl text-[#203028] tracking-tight truncate"
                  >
                    {currentUser.username}
                  </h2>

                  <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-mono font-bold bg-[#dcf2eb] text-[#2e6b52] border border-[#4e9b7c]/40 uppercase">
                    <TreePine size={13} />
                    TINGKAT {completedTrees.length + 1} PENJAGA BUMI
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-[#556e60]">
                  <span className="flex items-center gap-1.5 bg-white/70 px-2.5 py-0.5 rounded-lg border border-[#4e9b7c]/20">
                    <Mail size={12} className="text-[#4e9b7c]" />
                    {currentUser.email}
                  </span>
                  <span className="flex items-center gap-1.5 bg-white/70 px-2.5 py-0.5 rounded-lg border border-[#4e9b7c]/20">
                    <Calendar size={12} className="text-[#4e9b7c]" />
                    Peziarah Aktif
                  </span>
                </div>
              </div>
            </div>

            {/* Status Karma Pill Badge */}
            <div className="self-start md:self-center">
              {netKarmaBalance === 0 ? (
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-2xl text-xs font-mono font-bold bg-[#dcfce7] text-[#15803d] border-2 border-[#16a34a]/40 shadow-[0_2px_0_#15803d]">
                  <Sparkles size={14} />
                  <span>TIMBANGAN SEIMBANG</span>
                </div>
              ) : (
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-2xl text-xs font-mono font-bold bg-[#fee2e2] text-[#b91c1c] border-2 border-[#ef4444]/40 shadow-[0_2px_0_#b91c1c]">
                  <Scale size={14} />
                  <span>BEBAN AKTIF +{netKarmaBalance} PTS</span>
                </div>
              )}
            </div>
          </div>

          {/* Integrated 4-Metric Horizon Strip (No separate cards!) */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 divide-y sm:divide-y-0 sm:divide-x divide-[#4e9b7c]/20">
            {/* Metric 1 */}
            <div className="pt-3 sm:pt-0 sm:px-4 first:sm:pl-0 flex flex-col justify-between">
              <div className="flex items-center justify-between text-[#556e60] mb-1">
                <span className="text-[11px] font-mono font-bold tracking-wider uppercase">
                  Beban Karma
                </span>
                <Scale size={15} className="text-[#b91c1c]" />
              </div>
              <div className="text-2xl sm:text-3xl font-display text-[#b91c1c]">
                {netKarmaBalance}{" "}
                <span className="text-xs font-mono text-[#556e60] font-normal">
                  pts
                </span>
              </div>
              <p className="text-[11px] font-mono text-[#556e60] mt-0.5">
                Total diakui: {totalKarmaAccrued} pts
              </p>
            </div>

            {/* Metric 2 */}
            <div className="pt-3 sm:pt-0 sm:px-4 flex flex-col justify-between">
              <div className="flex items-center justify-between text-[#556e60] mb-1">
                <span className="text-[11px] font-mono font-bold tracking-wider uppercase">
                  Aksi Ditebus
                </span>
                <Flame size={15} className="text-[#15803d]" />
              </div>
              <div className="text-2xl sm:text-3xl font-display text-[#15803d]">
                {userRedemptions.length}{" "}
                <span className="text-xs font-mono text-[#556e60] font-normal">
                  aksi
                </span>
              </div>
              <p className="text-[11px] font-mono text-[#556e60] mt-0.5">
                Pulihkan: {totalKarmaRedeemed} karma
              </p>
            </div>

            {/* Metric 3 */}
            <div className="pt-3 sm:pt-0 sm:px-4 flex flex-col justify-between">
              <div className="flex items-center justify-between text-[#556e60] mb-1">
                <span className="text-[11px] font-mono font-bold tracking-wider uppercase">
                  Pohon Tumbuh
                </span>
                <TreePine size={15} className="text-[#34735a]" />
              </div>
              <div className="text-2xl sm:text-3xl font-display text-[#203028]">
                {completedTrees.length}{" "}
                <span className="text-xs font-mono text-[#556e60] font-normal">
                  pohon
                </span>
              </div>
              <p className="text-[11px] font-mono text-[#556e60] mt-0.5">
                Koleksi hutan lestari
              </p>
            </div>

            {/* Metric 4 */}
            <div className="pt-3 sm:pt-0 sm:px-4 flex flex-col justify-between">
              <div className="flex items-center justify-between text-[#556e60] mb-1">
                <span className="text-[11px] font-mono font-bold tracking-wider uppercase">
                  Pengakuan
                </span>
                <Leaf size={15} className="text-[#34735a]" />
              </div>
              <div className="text-2xl sm:text-3xl font-display text-[#203028]">
                {userConfessions.length}{" "}
                <span className="text-xs font-mono text-[#556e60] font-normal">
                  kali
                </span>
              </div>
              <p className="text-[11px] font-mono text-[#556e60] mt-0.5">
                Langkah awal katarsis
              </p>
            </div>
          </div>
        </section>

        {/* ── PANEL 2: INTEGRATED ECOSYSTEM JOURNEY & FAST ACTIONS ─── */}
        <section
          aria-label="Progres pohon dan navigasi cepat"
          className="bg-[#f8f6ea] border-2 border-[#34735a] rounded-3xl p-6 sm:p-8 shadow-[0_6px_0_#34735a]"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Left Column (col-span-7): Tree Progress Status */}
            <div className="lg:col-span-7 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-[#4e9b7c]/25 pb-6 lg:pb-0 lg:pr-8">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-8 h-8 rounded-xl bg-[#dcf2eb] border border-[#4e9b7c]/40 flex items-center justify-center text-[#4e9b7c]">
                    <Sprout className="w-5 h-5" />
                  </div>
                  <h3 className="font-display text-xl sm:text-2xl text-[#203028]">
                    PERTUMBUHAN POHON AKTIF
                  </h3>
                </div>
                <p className="text-xs sm:text-sm text-[#385244] font-medium leading-relaxed mb-6">
                  Selesaikan {REDEMPTIONS_PER_TREE} aksi penebusan untuk
                  menumbuhkan 1 pohon lestari yang sempurna menjadi hutan virtualmu.
                </p>

                {/* Progress Bar & Indicators */}
                <div className="bg-white/80 border-2 border-[#4e9b7c]/30 rounded-2xl p-4 sm:p-5 mb-6">
                  <div className="flex items-center justify-between text-xs font-mono mb-2">
                    <span className="text-[#34735a] font-black uppercase tracking-wider">
                      TAHAP {currentTreeProgress.stage} DARI 5
                    </span>
                    <span className="text-[#2e6b52] font-black">
                      {currentTreeProgress.progress} / {REDEMPTIONS_PER_TREE} AKSI (
                      {currentTreeProgress.progressPercent}%)
                    </span>
                  </div>
                  <div className="w-full h-3.5 bg-[#eef8f4] rounded-full overflow-hidden border border-[#4e9b7c]/40 p-0.5">
                    <div
                      className="h-full bg-gradient-to-r from-[#34735a] to-[#4e9b7c] rounded-full transition-all duration-500 shadow-xs"
                      style={{ width: `${currentTreeProgress.progressPercent}%` }}
                    />
                  </div>
                </div>
              </div>

              <a
                href="/tree"
                className="inline-flex items-center justify-between px-5 py-3 rounded-2xl bg-[#4e9b7c] hover:bg-[#3d8568] text-white font-mono text-xs font-bold uppercase tracking-wider border-2 border-[#34735a] shadow-[0_3px_0_#2b5c49] active:translate-y-0.5 active:shadow-[0_1px_0_#2b5c49] transition-all cursor-pointer"
              >
                <span>LIHAT POHON KEHIDUPAN LENGKAP</span>
                <ArrowRight size={14} />
              </a>
            </div>

            {/* Right Column (col-span-5): Quick Action Navigation List */}
            <div className="lg:col-span-5 flex flex-col justify-between">
              <div>
                <span className="text-[10px] font-mono font-bold text-[#556e60] uppercase tracking-wider block mb-3">
                  NAVIGASI CEPAT PEZIARAH
                </span>

                <div className="flex flex-col gap-2.5">
                  <a
                    href="/home#confess"
                    className="p-3.5 rounded-2xl bg-white/70 hover:bg-white border-2 border-[#4e9b7c]/30 hover:border-[#34735a] shadow-[0_2px_0_#34735a] hover:-translate-y-0.5 transition-all group flex items-center justify-between cursor-pointer"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-xl bg-[#dcf2eb] text-[#34735a] flex items-center justify-center font-bold text-xs shrink-0">
                        ✍️
                      </div>
                      <div>
                        <h4 className="font-bold text-sm text-[#203028] group-hover:text-[#4e9b7c] transition-colors leading-tight">
                          Tulis Pengakuan Dosa
                        </h4>
                        <p className="text-[11px] text-[#556e60] mt-0.5">
                          Akui kebiasaan yang membebani bumi
                        </p>
                      </div>
                    </div>
                    <ChevronRight size={15} className="text-[#4e9b7c] group-hover:translate-x-0.5 transition-transform shrink-0" />
                  </a>

                  <a
                    href="/redeem"
                    className="p-3.5 rounded-2xl bg-white/70 hover:bg-white border-2 border-[#4e9b7c]/30 hover:border-[#34735a] shadow-[0_2px_0_#34735a] hover:-translate-y-0.5 transition-all group flex items-center justify-between cursor-pointer"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-xl bg-[#dcfce7] text-[#15803d] flex items-center justify-center font-bold text-xs shrink-0">
                        🎡
                      </div>
                      <div>
                        <h4 className="font-bold text-sm text-[#203028] group-hover:text-[#4e9b7c] transition-colors leading-tight">
                          Tebus Dosa &amp; Putar Roda
                        </h4>
                        <p className="text-[11px] text-[#556e60] mt-0.5">
                          Jalankan aksi pemulihan ekologis
                        </p>
                      </div>
                    </div>
                    <ChevronRight size={15} className="text-[#4e9b7c] group-hover:translate-x-0.5 transition-transform shrink-0" />
                  </a>

                  <a
                    href="/history"
                    className="p-3.5 rounded-2xl bg-white/70 hover:bg-white border-2 border-[#4e9b7c]/30 hover:border-[#34735a] shadow-[0_2px_0_#34735a] hover:-translate-y-0.5 transition-all group flex items-center justify-between cursor-pointer"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-xl bg-[#fef3c7] text-[#b45309] flex items-center justify-center font-bold text-xs shrink-0">
                        📜
                      </div>
                      <div>
                        <h4 className="font-bold text-sm text-[#203028] group-hover:text-[#4e9b7c] transition-colors leading-tight">
                          Riwayat Pengakuan &amp; Aksi
                        </h4>
                        <p className="text-[11px] text-[#556e60] mt-0.5">
                          Arsip dosa dan penebusan selesai
                        </p>
                      </div>
                    </div>
                    <ChevronRight size={15} className="text-[#4e9b7c] group-hover:translate-x-0.5 transition-transform shrink-0" />
                  </a>
                </div>
              </div>

              {/* Minimalist Footnote */}
              <div className="mt-4 pt-3 border-t border-[#4e9b7c]/20 flex items-center gap-2 text-[11px] font-mono text-[#556e60]">
                <ShieldCheck size={14} className="text-[#4e9b7c] shrink-0" />
                <span>Data tersimpan aman di browser lokal.</span>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <AnimatedFooter />
    </div>
  );
}
