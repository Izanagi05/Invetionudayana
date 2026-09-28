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
  User,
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
} from "../app/tree/logic";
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
          HERO & CONCEPT SECTION
          ────────────────────────────────────────────────────────────────── */}
      <main className="relative z-10 pt-28 pb-16 md:pt-36 md:pb-24 w-[90%] max-w-5xl mx-auto">
        {/* Tombol Kembali ke Home */}
        <div className="mb-6 flex items-center justify-between">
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
        <header className="mb-8">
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

        {/* ── User Identity Hero Card ─── */}
        <section
          aria-labelledby="user-profile-card"
          className="bg-[#f8f6ea] border-2 border-[#34735a] rounded-3xl p-6 sm:p-8 shadow-[0_6px_0_#34735a] mb-8"
        >
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
            {/* Avatar Initials Circle */}
            <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl bg-[#dcf2eb] border-2 border-[#34735a] flex items-center justify-center font-display text-3xl font-black text-[#2e6b52] shadow-[0_4px_0_#34735a] shrink-0">
              {initials}
            </div>

            <div className="space-y-3 flex-1 min-w-0">
              <div className="flex flex-wrap items-center gap-3">
                <h2
                  id="user-profile-card"
                  className="font-display text-2xl sm:text-3xl text-[#203028] tracking-tight truncate"
                >
                  {currentUser.username}
                </h2>

                <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-mono font-bold bg-[#dcf2eb] text-[#2e6b52] border border-[#4e9b7c]/40 uppercase">
                  <TreePine size={13} />
                  LEVEL {completedTrees.length + 1} GUARDIAN
                </span>

                {netKarmaBalance === 0 ? (
                  <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-mono font-bold bg-[#dcfce7] text-[#15803d] border border-[#16a34a]/30 uppercase">
                    ✓ TIMBANGAN SEIMBANG
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-mono font-bold bg-[#fee2e2] text-[#b91c1c] border border-[#ef4444]/30 uppercase">
                    BEBAN AKTIF +{netKarmaBalance} PTS
                  </span>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-[#556e60]">
                <span className="flex items-center gap-1.5 bg-white/70 px-3 py-1 rounded-lg border border-[#4e9b7c]/20">
                  <Mail size={13} className="text-[#4e9b7c]" />
                  {currentUser.email}
                </span>
                <span className="flex items-center gap-1.5 bg-white/70 px-3 py-1 rounded-lg border border-[#4e9b7c]/20">
                  <Calendar size={13} className="text-[#4e9b7c]" />
                  Tergabung dalam Gerakan Karma Bumi
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* ── Key Stats Grid (4 Cards) ─── */}
        <section
          aria-label="Statistik karma dan aksi"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8"
        >
          {/* Card 1: Beban Karma */}
          <div className="bg-[#f8f6ea] border-2 border-[#4e9b7c]/40 rounded-2xl p-5 shadow-[0_4px_0_#34735a] flex flex-col justify-between">
            <div className="flex items-center justify-between text-[#556e60] mb-2">
              <span className="text-[11px] font-mono font-bold tracking-wider uppercase">
                Beban Karma
              </span>
              <div className="w-8 h-8 rounded-lg bg-[#fee2e2] flex items-center justify-center text-[#b91c1c]">
                <Scale size={16} />
              </div>
            </div>
            <div>
              <div className="text-3xl font-display text-[#b91c1c]">
                {netKarmaBalance}{" "}
                <span className="text-xs font-mono text-[#556e60] font-normal">
                  pts
                </span>
              </div>
              <p className="text-[11px] font-mono text-[#385244] mt-1">
                Total dosa diakui: {totalKarmaAccrued} pts
              </p>
            </div>
          </div>

          {/* Card 2: Aksi Ditebus */}
          <div className="bg-[#f8f6ea] border-2 border-[#4e9b7c]/40 rounded-2xl p-5 shadow-[0_4px_0_#34735a] flex flex-col justify-between">
            <div className="flex items-center justify-between text-[#556e60] mb-2">
              <span className="text-[11px] font-mono font-bold tracking-wider uppercase">
                Aksi Ditebus
              </span>
              <div className="w-8 h-8 rounded-lg bg-[#dcfce7] flex items-center justify-center text-[#15803d]">
                <Flame size={16} />
              </div>
            </div>
            <div>
              <div className="text-3xl font-display text-[#15803d]">
                {userRedemptions.length}{" "}
                <span className="text-xs font-mono text-[#556e60] font-normal">
                  quest
                </span>
              </div>
              <p className="text-[11px] font-mono text-[#385244] mt-1">
                Telah memulihkan {totalKarmaRedeemed} karma
              </p>
            </div>
          </div>

          {/* Card 3: Pohon Tumbuh */}
          <div className="bg-[#f8f6ea] border-2 border-[#4e9b7c]/40 rounded-2xl p-5 shadow-[0_4px_0_#34735a] flex flex-col justify-between">
            <div className="flex items-center justify-between text-[#556e60] mb-2">
              <span className="text-[11px] font-mono font-bold tracking-wider uppercase">
                Pohon Tumbuh
              </span>
              <div className="w-8 h-8 rounded-lg bg-[#dcf2eb] flex items-center justify-center text-[#34735a]">
                <TreePine size={16} />
              </div>
            </div>
            <div>
              <div className="text-3xl font-display text-[#203028]">
                {completedTrees.length}{" "}
                <span className="text-xs font-mono text-[#556e60] font-normal">
                  pohon
                </span>
              </div>
              <p className="text-[11px] font-mono text-[#385244] mt-1">
                Koleksi hutan virtual kamu
              </p>
            </div>
          </div>

          {/* Card 4: Pengakuan */}
          <div className="bg-[#f8f6ea] border-2 border-[#4e9b7c]/40 rounded-2xl p-5 shadow-[0_4px_0_#34735a] flex flex-col justify-between">
            <div className="flex items-center justify-between text-[#556e60] mb-2">
              <span className="text-[11px] font-mono font-bold tracking-wider uppercase">
                Pengakuan
              </span>
              <div className="w-8 h-8 rounded-lg bg-[#dcf2eb] flex items-center justify-center text-[#34735a]">
                <Leaf size={16} />
              </div>
            </div>
            <div>
              <div className="text-3xl font-display text-[#203028]">
                {userConfessions.length}{" "}
                <span className="text-xs font-mono text-[#556e60] font-normal">
                  kali
                </span>
              </div>
              <p className="text-[11px] font-mono text-[#385244] mt-1">
                Langkah awal pemulihan
              </p>
            </div>
          </div>
        </section>

        {/* ── Tree Progression Preview ─── */}
        <section
          aria-labelledby="tree-progress-title"
          className="bg-[#f8f6ea] border-2 border-[#34735a] rounded-3xl p-6 sm:p-8 shadow-[0_6px_0_#34735a] mb-8"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
            <div>
              <div className="flex items-center gap-2">
                <Sprout className="w-5 h-5 text-[#4e9b7c]" />
                <h3
                  id="tree-progress-title"
                  className="font-display text-xl sm:text-2xl text-[#203028]"
                >
                  PROGRES PERTUMBUHAN POHON AKTIF
                </h3>
              </div>
              <p className="text-xs sm:text-sm text-[#385244] mt-1 font-medium">
                Selesaikan {REDEMPTIONS_PER_TREE} aksi redemption untuk
                menumbuhkan 1 pohon lestari yang sempurna.
              </p>
            </div>
            <a
              href="/tree"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#4e9b7c] hover:bg-[#3d8568] text-white font-mono text-xs font-bold uppercase tracking-wider border-2 border-[#34735a] shadow-[0_2px_0_#2b5c49] active:translate-y-0.5 transition-all self-start sm:self-auto cursor-pointer"
            >
              <span>BUKA POHON KEHIDUPAN</span>
              <ArrowRight size={13} />
            </a>
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs font-mono">
              <span className="text-[#556e60] font-bold">
                STAGE {currentTreeProgress.stage} DARI 5
              </span>
              <span className="text-[#2e6b52] font-black">
                {currentTreeProgress.progress} / {REDEMPTIONS_PER_TREE} AKSI (
                {currentTreeProgress.progressPercent}%)
              </span>
            </div>
            <div className="w-full h-3 bg-white rounded-full overflow-hidden border-2 border-[#4e9b7c]/40 p-0.5">
              <div
                className="h-full bg-gradient-to-r from-[#34735a] to-[#4e9b7c] rounded-full transition-all duration-500 shadow-xs"
                style={{ width: `${currentTreeProgress.progressPercent}%` }}
              />
            </div>
          </div>
        </section>

        {/* ── Quick Action Hub (3 Cards) ─── */}
        <section
          aria-label="Aksi cepat"
          className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-8"
        >
          <a
            href="/home#confess"
            className="p-5 rounded-2xl bg-[#f8f6ea] border-2 border-[#4e9b7c]/40 hover:border-[#34735a] shadow-[0_4px_0_#34735a] hover:shadow-[0_6px_0_#34735a] hover:-translate-y-0.5 transition-all group flex flex-col justify-between h-40 cursor-pointer"
          >
            <div>
              <span className="text-[10px] font-mono text-[#556e60] tracking-wider uppercase block mb-1">
                REFLEKSI DIRI
              </span>
              <h4 className="font-display text-lg text-[#203028] group-hover:text-[#4e9b7c] transition-colors">
                Tulis Pengakuan Baru
              </h4>
              <p className="text-xs text-[#385244] mt-1 line-clamp-2">
                Akui kebiasaan yang membebani bumi tanpa rasa penghakiman.
              </p>
            </div>
            <span className="inline-flex items-center gap-1 text-xs font-mono font-bold text-[#34735a] group-hover:text-[#203028] mt-2">
              Buka Form <ChevronRight size={13} />
            </span>
          </a>

          <a
            href="/redeem"
            className="p-5 rounded-2xl bg-[#f8f6ea] border-2 border-[#4e9b7c]/40 hover:border-[#34735a] shadow-[0_4px_0_#34735a] hover:shadow-[0_6px_0_#34735a] hover:-translate-y-0.5 transition-all group flex flex-col justify-between h-40 cursor-pointer"
          >
            <div>
              <span className="text-[10px] font-mono text-[#556e60] tracking-wider uppercase block mb-1">
                AKSI PEMULIHAN
              </span>
              <h4 className="font-display text-lg text-[#203028] group-hover:text-[#4e9b7c] transition-colors">
                Putar Wheel &amp; Tebus Karma
              </h4>
              <p className="text-xs text-[#385244] mt-1 line-clamp-2">
                Dapatkan quest aksi lingkungan untuk menebus beban karma.
              </p>
            </div>
            <span className="inline-flex items-center gap-1 text-xs font-mono font-bold text-[#34735a] group-hover:text-[#203028] mt-2">
              Tebus Sekarang <ChevronRight size={13} />
            </span>
          </a>

          <a
            href="/history"
            className="p-5 rounded-2xl bg-[#f8f6ea] border-2 border-[#4e9b7c]/40 hover:border-[#34735a] shadow-[0_4px_0_#34735a] hover:shadow-[0_6px_0_#34735a] hover:-translate-y-0.5 transition-all group flex flex-col justify-between h-40 cursor-pointer"
          >
            <div>
              <span className="text-[10px] font-mono text-[#556e60] tracking-wider uppercase block mb-1">
                JEJAK PERJALANAN
              </span>
              <h4 className="font-display text-lg text-[#203028] group-hover:text-[#4e9b7c] transition-colors">
                Riwayat Pengakuan &amp; Aksi
              </h4>
              <p className="text-xs text-[#385244] mt-1 line-clamp-2">
                Periksa catatan pengakuan dan aksi baik yang telah terverifikasi.
              </p>
            </div>
            <span className="inline-flex items-center gap-1 text-xs font-mono font-bold text-[#34735a] group-hover:text-[#203028] mt-2">
              Buka Riwayat <ChevronRight size={13} />
            </span>
          </a>
        </section>

        {/* ── Privacy Guarantee ─── */}
        <aside
          aria-label="Jaminan privasi profil"
          className="p-5 rounded-2xl bg-[#f8f6ea] border-2 border-[#4e9b7c]/30 shadow-[0_4px_0_#34735a] flex items-center gap-4"
        >
          <div className="w-12 h-12 rounded-xl bg-[#dcf2eb] border border-[#4e9b7c]/40 flex items-center justify-center text-[#34735a] shrink-0">
            <ShieldCheck size={24} />
          </div>
          <div className="text-xs text-[#385244] leading-relaxed">
            <p className="font-mono font-bold text-[#203028] uppercase tracking-wide">
              PROFIL PRIBADI TERENKRIPSI LOKAL
            </p>
            <p className="mt-0.5">
              Data beban karma, quest selesai, dan koleksi pohonmu tersimpan
              aman di browser lokal ini. Kamu dapat mengekspor atau mengatur
              ulang akun kapan saja melalui menu Pengaturan.
            </p>
          </div>
        </aside>
      </main>

      {/* FOOTER */}
      <AnimatedFooter />
    </div>
  );
}
