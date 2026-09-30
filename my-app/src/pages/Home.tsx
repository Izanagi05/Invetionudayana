import { useState, useMemo, useEffect } from "react";
import {
  ArrowRight,
  Heart,
  MessageCircle,
  Scale,
  Sparkles,
  TreePine,
  Zap,
  CheckCircle2,
  Compass,
  History,
  GitBranch,
  Globe,
  Mail,
  X,
} from "lucide-react";
import AppNav from "../components/AppNav";
import HomeKarmaScale from "../components/home/HomeKarmaScale";
import ConfessionResultModal from "../components/home/ConfessionResultModal";
import ConfessionDetail from "../app/confession-wall/ConfessionDetail";
import { AnimatedFooter } from "../components/ui/AnimatedFooter";
import { getCurrentUser } from "../lib/auth";
import {
  CONFESSION_CATEGORIES,
  createConfession,
  detectCategoryFromText,
  getConfessions,
  type Confession,
} from "../lib/confessions";
import { getRedemptions } from "../lib/redemptions";
import { getTreeProgress } from "../app/tree2/logic";
import {
  getWallConfessions,
  type WallConfession,
} from "../app/confession-wall/data";
import {
  getReactionIds,
  toggleReaction,
  getComments,
  addComment,
  addReactionNotification,
} from "../app/confession-wall/logic";
import "../style/home.css";

const TREE_STAGE_NAMES: Record<string, string> = {
  seed: "Tahap Benih",
  sprout: "Tunas Baru",
  growing: "Pohon Bertumbuh",
  mature: "Pohon Rindang",
  bloom: "Mekar Harmoni",
};

const DUMMY_COMMUNITY_CONFESSIONS: WallConfession[] = [
  {
    id: "dummy-ac-seharian",
    username: "nightjar_eco",
    categoryId: "energy",
    categoryLabel: "DOSA ENERGI",
    confession:
      "Aku membiarkan AC menyala semalaman padahal cuaca sudah hujan dingin, karena selimut terasa terlalu nyaman.",
    karmaDebt: 30,
    impactPercent: 78,
    level: "HIGH",
    joke: "Bumi ikut menikmati suhu kamarmu, sayangnya dari luar atmosfer.",
    createdAt: new Date("2026-08-28T09:30:00.000Z").toISOString(),
    redeemed: false,
    isMock: true,
  },
  {
    id: "dummy-kantong-plastik",
    username: "moss_walker",
    categoryId: "plastic",
    categoryLabel: "DOSA SAMPAH",
    confession:
      "Aku mengambil tiga kantong kresek di minimarket untuk belanjaan yang sebenarnya cukup digenggam satu tangan.",
    karmaDebt: 8,
    impactPercent: 25,
    level: "LOW",
    joke: "Satu tangan penuh, satu samudera ikut menimbang beban mikroplastikmu.",
    createdAt: new Date("2026-08-31T14:10:00.000Z").toISOString(),
    redeemed: false,
    isMock: true,
  },
  {
    id: "dummy-nasi-kulkas",
    username: "riverstone_99",
    categoryId: "food",
    categoryLabel: "DOSA MAKANAN",
    confession:
      "Sisa nasi di kotak makan masih kusimpan di kulkas selama tiga minggu karena malas mencucinya.",
    karmaDebt: 20,
    impactPercent: 58,
    level: "MEDIUM",
    joke: "Kulkasmu sedang menjalankan program konservasi fosil yang sangat personal.",
    createdAt: new Date("2026-09-02T07:45:00.000Z").toISOString(),
    redeemed: false,
    isMock: true,
  },
  {
    id: "dummy-mobil-minimarket",
    username: "sunpatch_auto",
    categoryId: "transport",
    categoryLabel: "DOSA TRANSPORTASI",
    confession:
      "Aku menyalakan mesin mobil hanya untuk membeli kopi ke minimarket yang jaraknya 200 meter dari pagar rumah.",
    karmaDebt: 25,
    impactPercent: 67,
    level: "HIGH",
    joke: "Mesin mobilmu tahu jalan pintas ke minimarket lebih baik daripada sepatu olahragamu.",
    createdAt: new Date("2026-09-04T18:20:00.000Z").toISOString(),
    redeemed: false,
    isMock: true,
  },
  {
    id: "dummy-sedotan-boba",
    username: "bubble_tea_addict",
    categoryId: "waste",
    categoryLabel: "DOSA SAMPAH",
    confession:
      "Beli minuman boba tiga hari berturut-turut dan selalu minta sedotan plastik tebal baru setiap transaksi.",
    karmaDebt: 15,
    impactPercent: 42,
    level: "MEDIUM",
    joke: "Penyu di laut mengirimkan salam terima kasih yang sangat getir padamu.",
    createdAt: new Date("2026-09-06T11:15:00.000Z").toISOString(),
    redeemed: false,
    isMock: true,
  },
  {
    id: "dummy-shower-lama",
    username: "singing_shower",
    categoryId: "water",
    categoryLabel: "DOSA AIR",
    confession:
      "Mandi air panas 35 menit sambil melamun seolah sedang syuting video klip di bawah air terjun.",
    karmaDebt: 22,
    impactPercent: 60,
    level: "HIGH",
    joke: "Vokalis hebat, tapi meteran air bersih dan tabung pemanasmu sedang menangis.",
    createdAt: new Date("2026-09-08T06:50:00.000Z").toISOString(),
    redeemed: false,
    isMock: true,
  },
  {
    id: "dummy-flash-sale",
    username: "cart_hoarder",
    categoryId: "consumption",
    categoryLabel: "DOSA KONSUMSI",
    confession:
      "Checkout 4 baju diskon di toko online karena promo midnight sale, sampai sekarang belum pernah dipakai sama sekali.",
    karmaDebt: 22,
    impactPercent: 62,
    level: "HIGH",
    joke: "Keranjang belanjamu penuh kepuasan sesaat, tapi lemarimu sesak napas.",
    createdAt: new Date("2026-09-10T14:20:00.000Z").toISOString(),
    redeemed: false,
    isMock: true,
  },
  {
    id: "dummy-cloud-spam",
    username: "digital_clutter",
    categoryId: "digital",
    categoryLabel: "DOSA DIGITAL",
    confession:
      "Menimbun lebih dari 4.000 email promosi dan puluhan video rekaman lama tak terpakai di cloud drive.",
    karmaDebt: 15,
    impactPercent: 45,
    level: "MEDIUM",
    joke: "Data center di benua seberang bekerja lembur hanya untuk menyimpan email diskon tahun 2022.",
    createdAt: new Date("2026-09-12T09:10:00.000Z").toISOString(),
    redeemed: false,
    isMock: true,
  },
  {
    id: "dummy-tanaman-layu",
    username: "forgetful_gardener",
    categoryId: "nature",
    categoryLabel: "DOSA ALAM",
    confession:
      "Beli tanaman sukulen dan monstera cantik buat estetika meja kerja, tapi lupa disiram dua minggu sampai daunnya menguning kering.",
    karmaDebt: 20,
    impactPercent: 55,
    level: "MEDIUM",
    joke: "Tanamanmu di meja sudah mulai menulis surat wasiat minta pertolongan darurat.",
    createdAt: new Date("2026-09-14T16:45:00.000Z").toISOString(),
    redeemed: false,
    isMock: true,
  },
];

export default function Home() {
  const user = getCurrentUser();

  // Redirect if not logged in
  useEffect(() => {
    if (!user) {
      window.location.assign("/login");
    }
  }, [user]);

  // State
  const [selectedCategory, setSelectedCategory] = useState(
    CONFESSION_CATEGORIES[0],
  );
  const [customText, setCustomText] = useState("");
  const [autoDetectedCategory, setAutoDetectedCategory] = useState<string | null>(null);

  const handleCustomTextChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const text = e.target.value;
    setCustomText(text);

    if (text.trim().length >= 3) {
      const detected = detectCategoryFromText(text);
      if (detected) {
        setSelectedCategory(detected);
        setAutoDetectedCategory(detected.name);
        return;
      }
    }
    setAutoDetectedCategory(null);
  };
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [newResultModal, setNewResultModal] = useState<Confession | null>(null);
  const [selectedWallConfession, setSelectedWallConfession] =
    useState<WallConfession | null>(null);
  const [reactionIds, setReactionIds] = useState<string[]>(() =>
    getReactionIds(),
  );
  const [comments, setComments] = useState(() => getComments());
  const [dataVersion, setDataVersion] = useState(0);
  const [showAllWall, setShowAllWall] = useState(false);

  const username = user?.username ?? "";

  // Dynamic user data computed from localStorage
  const userConfessions = useMemo(() => {
    void dataVersion;
    return username ? getConfessions(username) : [];
  }, [username, dataVersion]);

  const userRedemptions = useMemo(() => {
    void dataVersion;
    return username ? getRedemptions(username) : [];
  }, [username, dataVersion]);

  const pendingConfessions = useMemo(
    () => userConfessions.filter((c) => !c.redeemed),
    [userConfessions],
  );

  const currentKarmaDebt = useMemo(() => {
    return pendingConfessions.reduce((sum, item) => sum + item.karmaDebt, 0);
  }, [pendingConfessions]);

  const treeProgress = useMemo(() => {
    return getTreeProgress(userRedemptions);
  }, [userRedemptions]);

  // Pure dummy community confessions for bottom reaction section (tidak mengambil dari input user)
  const wallItems = useMemo(() => {
    return showAllWall ? DUMMY_COMMUNITY_CONFESSIONS : DUMMY_COMMUNITY_CONFESSIONS.slice(0, 6);
  }, [showAllWall]);

  // Dynamic scale tilt: higher debt tilts scale right (burden side)
  const scaleTilt = useMemo(() => {
    if (isSubmitting) return 15;
    if (currentKarmaDebt === 0) return -4; // tilted towards balance/earth
    return Math.min(14, Math.max(3, Math.round(currentKarmaDebt / 7)));
  }, [currentKarmaDebt, isSubmitting]);

  if (!user) {
    return null;
  }

  const isMaxKarma = currentKarmaDebt >= 100;

  // Form submission
  const handleSubmitConfession = (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting || isMaxKarma) return;

    setIsSubmitting(true);

    // Give visual impact: scale responds with dynamic tilt
    window.setTimeout(() => {
      const created = createConfession({
        username: user.username,
        category: selectedCategory,
        customText: customText.trim(),
      });

      setDataVersion((v) => v + 1);
      setCustomText("");
      setIsSubmitting(false);
      setNewResultModal(created);
    }, 450);
  };

  // Wall interactions
  const handleToggleReaction = (confession: WallConfession) => {
    const updated = toggleReaction(confession.id);
    setReactionIds(updated);
    if (!reactionIds.includes(confession.id)) {
      addReactionNotification(confession.id, user.username);
    }
  };

  const handleAddComment = (text: string) => {
    if (!selectedWallConfession) return;
    const nextComments = addComment(selectedWallConfession.id, text);
    setComments(nextComments);
  };

  return (
    <div className="light relative min-h-screen font-body text-text-primary bg-[#d2ebde] overflow-x-hidden selection:bg-[#4e9b7c]/20">
      <div className="home-grain" aria-hidden="true" />

      {/* TOP NAVIGATION */}
      <AppNav username={user.username} />

      {/* ──────────────────────────────────────────────────────────────────
          1. HERO SECTION WITH KARMA SCALE & QUICK CONFESSION FORM
          ────────────────────────────────────────────────────────────────── */}
      <section id="confess" className="relative z-10 pt-28 pb-14 md:pt-36 md:pb-20 w-[90%] max-w-7xl mx-auto scroll-mt-24" aria-label="Hero Timbangan Karma">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          {/* Left Column: Greeting, Headline & Confession Box */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            
            {/* Top Badge & Kicker */}
            <div className="flex flex-wrap items-center gap-3">
              <div className="inline-flex items-center gap-2 rounded-full border-2 border-[var(--green-glow)] bg-[#f8f6ea] px-4 py-1.5 text-xs font-black tracking-wider text-[var(--green-deep)] shadow-[0_3px_0_var(--green-deep)]">
                🌱 PEZIARAH BUMI AKTIF
              </div>
              <span className="text-xs font-mono font-bold tracking-wider text-[#385244] uppercase">
                / TIMBANGAN V.01
              </span>
            </div>

            {/* Headline in Stojam Display Font */}
            <h1 className="font-display text-4xl sm:text-5xl md:text-6xl text-[#203028] leading-[1.08] tracking-tight">
              HALO, <span className="text-[#4e9b7c]">{username}!</span>
              <br />
              SEBERAPA BERAT <span className="text-[#4e9b7c]">DOSA LINGKUNGANMU?</span>
            </h1>

            {/* Editorial Subtext */}
            <p className="text-base sm:text-lg text-[#385244] leading-relaxed max-w-xl font-medium">
              Akui kebiasaanmu secara jujur tanpa penghakiman. Biar timbangan alam yang menentukan beban ekologismu hari ini dan mulailah aksi pemulihan untuk bumi kita.
            </p>

            {/* Quick Confession Box (Cream Neo-Brutalist Card) */}
            <form
              className="bg-[#f8f6ea] border-2 border-[#4e9b7c]/40 rounded-3xl p-5 sm:p-7 shadow-[0_6px_0_#34735a] flex flex-col gap-4 mt-1"
              onSubmit={handleSubmitConfession}
            >
              {/* PRD Section 9.6: Max Karma 100% Alert */}
              {isMaxKarma && (
                <div className="flex items-start gap-3 p-4 rounded-2xl bg-[#fee2e2] border-2 border-[#ef4444]/40 text-[#991b1b]">
                  <span className="text-xl shrink-0">⚠️</span>
                  <div className="flex flex-col gap-1 text-xs">
                    <strong className="font-bold text-sm tracking-wide text-[#b91c1c]">
                      TIMBANGAN MENCAPAI BATAS MAKSIMAL (100 PTS)!
                    </strong>
                    <p className="font-medium text-[#7f1d1d] leading-relaxed">
                      Sesuai aturan Karma Bumi, kamu tidak dapat menambahkan pengakuan baru sebelum menebus dosamu. Segera lakukan aksi pemulihan di menu Redeem!
                    </p>
                  </div>
                </div>
              )}

              <div className="flex items-center justify-between">
                <span className="text-xs font-mono font-bold tracking-wider text-[#34735a] uppercase">
                  PILIH KATEGORI DOSA
                </span>
                <span className="text-xs font-medium text-[#556e60]">
                  +{selectedCategory.karmaDebt} PTS
                </span>
              </div>

              {/* Category Pill Selector */}
              <div className="flex flex-wrap gap-2">
                {CONFESSION_CATEGORIES.map((cat) => {
                  const isActive = selectedCategory.id === cat.id;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      disabled={isSubmitting || isMaxKarma}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold transition-all ${
                        isMaxKarma
                          ? "bg-[#e2e8f0] text-[#94a3b8] border-2 border-[#cbd5e1] cursor-not-allowed opacity-60"
                          : isActive
                            ? "bg-[#4e9b7c] text-white border-2 border-[#34735a] shadow-[0_3px_0_#2b5c49] cursor-pointer"
                            : "bg-[#dcf2eb] text-[#203028] border-2 border-[#4e9b7c]/25 hover:border-[#4e9b7c] hover:bg-[#d5ede4] cursor-pointer"
                      }`}
                      onClick={() => {
                        setSelectedCategory(cat);
                        setAutoDetectedCategory(null);
                      }}
                    >
                      <span>{cat.label}</span>
                      <small className="opacity-80">+{cat.karmaDebt}</small>
                    </button>
                  );
                })}
              </div>

              {/* Auto-detected Keyword Indicator */}
              {autoDetectedCategory && (
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#dcf2eb] border border-[#4e9b7c]/40 text-[11px] font-bold text-[#34735a] self-start transition-all">
                  <Sparkles size={12} className="text-[#4e9b7c] animate-pulse" />
                  <span>Kategori terdeteksi dari kata kunci: <strong className="text-[#203028]">{autoDetectedCategory}</strong></span>
                </div>
              )}

              {/* Confession Textarea */}
              <div className="flex flex-col gap-3">
                <textarea
                  className={`w-full border-2 rounded-2xl p-4 text-sm font-medium outline-none transition-all resize-none shadow-inner ${
                    isMaxKarma
                      ? "bg-[#f1f5f9] border-[#cbd5e1] text-[#94a3b8] cursor-not-allowed"
                      : "bg-white/95 border-[#4e9b7c]/30 focus:border-[#4e9b7c] focus:ring-2 focus:ring-[#4e9b7c]/20 text-[#203028] placeholder-[#556e60]/60"
                  }`}
                  value={customText}
                  disabled={isSubmitting || isMaxKarma}
                  onChange={handleCustomTextChange}
                  placeholder={
                    isMaxKarma
                      ? "Timbangan penuh (100 PTS). Selesaikan aksi penebusan untuk membuka kembali form pengakuan."
                      : `Ceritain kebiasaan lingkungan yang mau kamu akui... (contoh: "${selectedCategory.detail}")`
                  }
                  maxLength={160}
                  rows={2}
                />

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
                  <span className="text-xs text-[#4a6857] font-medium">
                    {isMaxKarma ? (
                      <span className="text-[#b91c1c] font-bold">
                        Beban maksimal tercapai (100 PTS) · Redeem diperlukan
                      </span>
                    ) : (
                      <>
                        Kategori aktif: <strong className="text-[#203028]">{selectedCategory.label}</strong> (+{selectedCategory.karmaDebt} Karma)
                      </>
                    )}
                  </span>

                  {isMaxKarma ? (
                    <a
                      href="/redeem"
                      className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#ef4444] hover:bg-[#dc2626] text-white font-display text-sm tracking-wider border-2 border-[#b91c1c] shadow-[0_4px_0_#991b1b] active:translate-y-1 active:shadow-none transition-all cursor-pointer text-center"
                    >
                      <span>TEBUS DOSA SEKARANG</span>
                      <ArrowRight size={15} />
                    </a>
                  ) : (
                    <button
                      type="submit"
                      className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#4e9b7c] hover:bg-[#438a6e] text-white font-display text-sm tracking-wider border-2 border-[#34735a] shadow-[0_4px_0_#34735a] active:translate-y-1 active:shadow-none transition-all disabled:opacity-50 cursor-pointer"
                      disabled={isSubmitting}
                    >
                      <span>{isSubmitting ? "MENIMBANG..." : "AKUI DOSA"}</span>
                      <ArrowRight size={15} />
                    </button>
                  )}
                </div>
              </div>
            </form>
          </div>

          {/* Right Column: Sprout Greeting & Interactive Karma Scale Visual */}
          <div className="lg:col-span-5 flex flex-col items-center">
            
            {/* Sprout Speech Bubble Companion Card */}
            <div className="w-full max-w-[460px] bg-[#f8f6ea] border-2 border-[#4e9b7c]/35 rounded-3xl p-5 shadow-[0_6px_0_#34735a] flex flex-col gap-4 mb-3">
              
              {/* Top Sprout Dialogue */}
              <div className={`flex items-center gap-3.5 p-3.5 rounded-2xl border-2 ${
                isMaxKarma
                  ? "bg-[#fee2e2] border-[#ef4444]/30"
                  : "bg-[#dcf2eb] border-[#4e9b7c]/25"
              }`}>
                <div className="w-12 h-12 flex-shrink-0 bg-white rounded-full border-2 border-[#4e9b7c] flex items-center justify-center text-2xl shadow-[0_2px_0_#34735a]">
                  {isMaxKarma ? "⚖️" : "🌱"}
                </div>
                <div className="text-xs sm:text-sm font-semibold text-[#203028] leading-snug">
                  {isMaxKarma ? (
                    <span>
                      <strong className="text-[#b91c1c]">Sprout:</strong> "Timbanganmu sudah penuh di <strong>100 PTS</strong>! Segera lakukan penebusan di menu Redeem agar bumi tetap seimbang! 🌿"
                    </span>
                  ) : currentKarmaDebt === 0 ? (
                    <span>
                      <strong className="text-[#34735a]">Sprout:</strong> "Timbanganmu seimbang hari ini, {username}! Pertahankan kebiasaan hijaumu ✨"
                    </span>
                  ) : (
                    <span>
                      <strong className="text-[#34735a]">Sprout:</strong> "Terdeteksi utang <strong>{currentKarmaDebt} PTS</strong>. Yuk pulihkan dengan aksi nyata hari ini! ⚖️"
                    </span>
                  )}
                </div>
              </div>

              {/* The Interactive Karma Scale Visual */}
              <div className="w-full flex justify-center py-2">
                <HomeKarmaScale
                  tiltDeg={scaleTilt}
                  isSubmitting={isSubmitting}
                  activeSinDebt={currentKarmaDebt}
                />
              </div>

              {/* Status pill under scale */}
              <div className="flex items-center justify-between text-xs text-[#4a6857] pt-1 px-1">
                <span>Status Keseimbangan:</span>
                <span className={`font-bold ${isMaxKarma ? "text-[#b91c1c]" : "text-[#203028]"}`}>
                  {isMaxKarma
                    ? "100 PTS (Batas Maksimal 100% Penuh ⚠️)"
                    : currentKarmaDebt === 0
                      ? "Harmoni Hijau (0 PTS)"
                      : `${currentKarmaDebt} PTS Beban`}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ──────────────────────────────────────────────────────────────────
          2. RINGKASAN STATUS KARMA SAYA (4 RETRO 3D CREAM CARDS)
          ────────────────────────────────────────────────────────────────── */}
      <section className="relative z-10 py-10 w-[90%] max-w-7xl mx-auto" aria-label="Ringkasan Status Karma">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          
          {/* Card 1: Utang Karma Aktif */}
          <div className="bg-[#f8f6ea] border-2 border-[#4e9b7c]/35 rounded-2xl p-5 shadow-[0_4px_0_#34735a] hover:-translate-y-1 hover:shadow-[0_6px_0_#34735a] transition-all flex flex-col justify-between gap-3">
            <div className="flex items-center justify-between text-xs font-mono font-bold text-[#4a6857]">
              <span>UTANG KARMA AKTIF</span>
              <Scale size={16} className="text-[#d4880a]" />
            </div>
            <div>
              <div className="font-display text-3xl font-extrabold text-[#d4880a]">
                {currentKarmaDebt} <span className="text-lg">PTS</span>
              </div>
              <div className="text-xs font-medium text-[#4a6857] mt-1">
                {currentKarmaDebt > 0 ? "Beban menanti ditebus" : "Timbangan dalam harmoni ✨"}
              </div>
            </div>
          </div>

          {/* Card 2: Dosa Belum Ditebus */}
          <div className="bg-[#f8f6ea] border-2 border-[#4e9b7c]/35 rounded-2xl p-5 shadow-[0_4px_0_#34735a] hover:-translate-y-1 hover:shadow-[0_6px_0_#34735a] transition-all flex flex-col justify-between gap-3">
            <div className="flex items-center justify-between text-xs font-mono font-bold text-[#4a6857]">
              <span>DOSA BELUM DITEBUS</span>
              <Zap size={16} className="text-[#4e9b7c]" />
            </div>
            <div>
              <div className="font-display text-3xl font-extrabold text-[#203028]">
                {pendingConfessions.length}
              </div>
              <div className="text-xs font-medium text-[#4a6857] mt-1">
                Pengakuan tercatat
              </div>
            </div>
          </div>

          {/* Card 3: Dosa Telah Ditebus */}
          <div className="bg-[#f8f6ea] border-2 border-[#4e9b7c]/35 rounded-2xl p-5 shadow-[0_4px_0_#34735a] hover:-translate-y-1 hover:shadow-[0_6px_0_#34735a] transition-all flex flex-col justify-between gap-3">
            <div className="flex items-center justify-between text-xs font-mono font-bold text-[#4a6857]">
              <span>DOSA TELAH DITEBUS</span>
              <Sparkles size={16} className="text-[#34735a]" />
            </div>
            <div>
              <div className="font-display text-3xl font-extrabold text-[#34735a]">
                {userRedemptions.length}
              </div>
              <div className="text-xs font-medium text-[#4a6857] mt-1">
                Aksi hijau selesai
              </div>
            </div>
          </div>

          {/* Card 4: Pohon Karma */}
          <div className="bg-[#f8f6ea] border-2 border-[#4e9b7c]/35 rounded-2xl p-5 shadow-[0_4px_0_#34735a] hover:-translate-y-1 hover:shadow-[0_6px_0_#34735a] transition-all flex flex-col justify-between gap-3">
            <div className="flex items-center justify-between text-xs font-mono font-bold text-[#4a6857]">
              <span>POHON KARMA</span>
              <TreePine size={16} className="text-[#4e9b7c]" />
            </div>
            <div>
              <div className="font-display text-3xl font-extrabold text-[#203028]">
                {treeProgress.progressPercent}%
              </div>
              <div className="text-xs font-medium text-[#4a6857] mt-1">
                {TREE_STAGE_NAMES[treeProgress.stage] || "Tahap Benih"}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ──────────────────────────────────────────────────────────────────
          3. AKSI CEPAT & NAVIGASI FITUR EKOLOGIS
          ────────────────────────────────────────────────────────────────── */}
      <section className="relative z-10 py-10 w-[90%] max-w-7xl mx-auto" aria-label="Aksi Cepat & Navigasi Fitur">
        <div className="flex items-center gap-3 mb-6">
          <div className="inline-flex items-center gap-2 rounded-full border-2 border-[var(--green-glow)] bg-[#f8f6ea] px-3.5 py-1 text-xs font-black tracking-wider text-[var(--green-deep)] shadow-[0_2px_0_var(--green-deep)]">
            ⚡ AKSI CEPAT
          </div>
          <h2 className="font-display text-xl sm:text-2xl text-[#203028]">
            Langkah Nyata Berikutnya
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          
          {/* Action 1: Tebus Dosa Sekarang */}
          <a
            href="/redeem"
            className="group bg-[#f8f6ea] border-2 border-[#4e9b7c]/35 rounded-2xl p-5 shadow-[0_4px_0_#34735a] hover:-translate-y-1 hover:shadow-[0_6px_0_#34735a] transition-all flex flex-col justify-between gap-4"
          >
            <div className="flex items-center justify-between">
              <span className="text-2xl">🌿</span>
              <ArrowRight size={16} className="text-[#34735a] group-hover:translate-x-1 transition-transform" />
            </div>
            <div>
              <h3 className="font-display text-lg text-[#203028] group-hover:text-[#4e9b7c] transition-colors">
                Tebus Dosa Sekarang
              </h3>
              <p className="text-xs text-[#4a6857] mt-1 font-medium leading-relaxed">
                Pilih misi penebusan harian untuk mengurangi beban karmamu.
              </p>
            </div>
          </a>

          {/* Action 2: Pohon Karma Saya */}
          <a
            href="/tree"
            className="group bg-[#f8f6ea] border-2 border-[#4e9b7c]/35 rounded-2xl p-5 shadow-[0_4px_0_#34735a] hover:-translate-y-1 hover:shadow-[0_6px_0_#34735a] transition-all flex flex-col justify-between gap-4"
          >
            <div className="flex items-center justify-between">
              <span className="text-2xl">🪵</span>
              <ArrowRight size={16} className="text-[#34735a] group-hover:translate-x-1 transition-transform" />
            </div>
            <div>
              <h3 className="font-display text-lg text-[#203028] group-hover:text-[#4e9b7c] transition-colors">
                Pohon Karma Saya
              </h3>
              <p className="text-xs text-[#4a6857] mt-1 font-medium leading-relaxed">
                Rawat benih karmamu hingga bertumbuh menjadi pohon yang rindang.
              </p>
            </div>
          </a>

          {/* Action 3: Riwayat Penebusan */}
          <a
            href="/history"
            className="group bg-[#f8f6ea] border-2 border-[#4e9b7c]/35 rounded-2xl p-5 shadow-[0_4px_0_#34735a] hover:-translate-y-1 hover:shadow-[0_6px_0_#34735a] transition-all flex flex-col justify-between gap-4"
          >
            <div className="flex items-center justify-between">
              <span className="text-2xl">📜</span>
              <ArrowRight size={16} className="text-[#34735a] group-hover:translate-x-1 transition-transform" />
            </div>
            <div>
              <h3 className="font-display text-lg text-[#203028] group-hover:text-[#4e9b7c] transition-colors">
                Riwayat Penebusan
              </h3>
              <p className="text-xs text-[#4a6857] mt-1 font-medium leading-relaxed">
                Catatan dan transformasi aksi nyata yang telah kamu selesaikan.
              </p>
            </div>
          </a>

          {/* Action 4: Dinding Komunitas */}
          <a
            href="#wall"
            className="group bg-[#f8f6ea] border-2 border-[#4e9b7c]/35 rounded-2xl p-5 shadow-[0_4px_0_#34735a] hover:-translate-y-1 hover:shadow-[0_6px_0_#34735a] transition-all flex flex-col justify-between gap-4"
          >
            <div className="flex items-center justify-between">
              <span className="text-2xl">💬</span>
              <ArrowRight size={16} className="text-[#34735a] group-hover:translate-x-1 transition-transform" />
            </div>
            <div>
              <h3 className="font-display text-lg text-[#203028] group-hover:text-[#4e9b7c] transition-colors">
                Dinding Komunitas
              </h3>
              <p className="text-xs text-[#4a6857] mt-1 font-medium leading-relaxed">
                Lihat dan dukung pengakuan sesama pejuang lingkungan di bawah.
              </p>
            </div>
          </a>
        </div>
      </section>

      {/* ──────────────────────────────────────────────────────────────────
          4. FILOSOFI KARMA BUMI (WARM CREAM EDITORIAL SHOWCASE)
          Uses exact cloud curves from the landing page
          ────────────────────────────────────────────────────────────────── */}
      <section className="relative z-20 w-full mt-10" aria-label="Filosofi Karma Bumi">
        {/* Top Cloud Transition (Sage -> Cream) */}
        <div className="w-full relative -mb-1 pointer-events-none">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 2732 464"
            fill="#f8f6ea"
            className="w-full block"
            aria-hidden="true"
          >
            <path d="M2731,0h1v464H0V114.75c14.31-2.61,29.28,1.72,40.46,11,2.82,2.34,8.91,10.75,10.54,11.43,5.08,2.13,17.78-.56,24.24.75,5.9,1.2,8.97,7.01,13.71,8.75.11-1.76.94-3.15,2.01-4.5,18.1-22.87,57.65-31.77,84.98-23.95,27.58,7.89,47.62,34.9,57.99,60.37l14.72-8.74c17.76-6.61,39.66-9.7,57.47-1.97,2.51,1.09,11.35,7.61,12.72,6.68,21.43-44.87,73.53-68.15,119.99-78.3,68.63-15,153.67-15.42,206.45,37.42l9.47,11.98c10.3-36.71,38.71-71.02,76.78-80.53,31.4-7.84,64.83-3.57,91.49,14.86,2.84,1.96,9.85,9.07,12.13,8.85,1.11-.11,7.27-5.29,9.53-6.56,3.97-2.22,9.58-4.98,13.97-6.02,7.08-1.68,19.59-.38,24.99-3,3.04-1.48,11.45-11.81,15.03-14.93,54.08-47.05,123.08-58.49,186.62-21.61,44.11,25.61,63.88,68.96,47.8,118.89,36.5-14.73,76.31,2.29,97.16,33.86,12.21-5.7,24.81-10.92,38.11-13.57,30.06-5.99,60.99-1.76,87.55,13.6,2.78-3.77,4.23-8.01,7.18-11.83,9.87-12.77,27.77-19.53,43.27-22.17-5.18-61.52,50.58-115.41,112.49-98.87,15.59-20.05,38.92-25.93,62.26-14.93,26.72,12.59,27.79,48.79,23.32,74,9.81,1.28,20.2,7.41,26.39,15.07,1.46,1.81,3.32,6.62,3.6,6.89,1.74,1.68,1.68-.63,2.08-1.41,3.72-7.33,5.75-14.06,10.49-21.45,27.78-43.36,74.35-47.01,119.89-30.04,56.91,21.21,63.39,72.64,40.47,123.75,15.28-4.54,39.15-1.78,44.47,15.96,17.69-18.27,40.45-18.11,62.82-9.08,23.92-36.06,63.76-34.37,96.94-11.69,30.42,20.8,36.08,52.8,20.68,85.62l13.31-7.16c26.06-10.74,53.75-7.07,79.33,2.99,33.74,13.27,60.05,39.02,68.3,75.02,6.08-8.5,11.08-17.74,17.17-26.26,29.36-41.1,71.49-73.46,121.76-84.01,49.47-10.38,109.21-2.6,153.97,20.94,4.98,2.62,19.61,13.46,22.71,14.25,2.54.65,5.23-.16,7.66.34,10.79,2.2,15.63,6.26,22.28,14.78,9.22-3.94,17.74-9.18,27.34-12.35,45.21-14.91,100.19.86,111.46,51.32,2.5,11.19,1.9,20.38,2.46,31.48.06,1.12-.65,2.74.99,2.47,8.29-19.64,31.62-21.24,49.99-16.96V0Z" />
          </svg>
        </div>

        {/* Unified Cream Canvas Section */}
        <div className="w-full bg-[#f8f6ea] py-14 md:py-20">
          <div className="w-[90%] max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            
            {/* Left Story Text */}
            <div className="lg:col-span-7 flex flex-col gap-4">
              <div className="inline-flex items-center gap-2 rounded-full border-2 border-[var(--green-glow)] bg-white/70 px-4 py-1.5 text-xs font-black tracking-wider text-[var(--green-deep)] shadow-[0_3px_0_var(--green-deep)] w-fit">
                ⚖️ FILOSOFI KARMA BUMI
              </div>

              <h2 className="font-display text-3xl sm:text-4xl md:text-5xl text-[#203028] leading-tight">
                SETIAP DOSA <span className="text-[#4e9b7c]">PUNYA DAMPAK.</span>
              </h2>

              <p className="text-[#385244] text-base md:text-lg leading-relaxed font-medium">
                Bumi tidak pernah menghakimi lewat khotbah moral. Namun setiap watt listrik yang dibiarkan menyala, setiap sisa makanan yang terbuang, dan setiap kantong plastik sekali pakai adalah beban nyata pada biosfer kita.
              </p>

              <p className="text-[#385244] text-base md:text-lg leading-relaxed font-medium">
                Karma Bumi diciptakan bukan untuk menumbuhkan rasa bersalah, melainkan <strong>kesadaran tanpa stigma</strong>: apa yang kita ambil dari alam hari ini, dapat kita kembalikan melalui aksi nyata esok hari.
              </p>
            </div>

            {/* Right Quote Card with 3D Retro Shadow */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="bg-[#dcf2eb] border-2 border-[#4e9b7c]/40 rounded-3xl p-7 shadow-[0_8px_0_#34735a] flex flex-col gap-4 max-w-md">
                <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#34735a]">
                  <TreePine size={18} className="text-[#4e9b7c]" />
                  <span>REFLEKSI KEBIASAAN</span>
                </div>

                <blockquote className="text-base sm:text-lg font-bold text-[#203028] italic leading-relaxed">
                  "Keseimbangan bukan tentang menjadi manusia tanpa jejak, tapi tentang kemauan untuk memulihkan apa yang telah kita pinjam dari bumi."
                </blockquote>

                <span className="text-xs font-bold font-mono tracking-wider text-[#4a6857] pt-2 border-t border-[#4e9b7c]/20">
                  — PRINSIP KARMA BUMI / BALAS BUDI ALAM
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Cloud Transition (Cream -> Sage) */}
        <div className="w-full relative -mt-1 pointer-events-none">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 2732 464"
            fill="#f8f6ea"
            className="w-full block"
            style={{ transform: "scaleY(-1)" }}
            aria-hidden="true"
          >
            <path d="M2731,0h1v464H0V114.75c14.31-2.61,29.28,1.72,40.46,11,2.82,2.34,8.91,10.75,10.54,11.43,5.08,2.13,17.78-.56,24.24.75,5.9,1.2,8.97,7.01,13.71,8.75.11-1.76.94-3.15,2.01-4.5,18.1-22.87,57.65-31.77,84.98-23.95,27.58,7.89,47.62,34.9,57.99,60.37l14.72-8.74c17.76-6.61,39.66-9.7,57.47-1.97,2.51,1.09,11.35,7.61,12.72,6.68,21.43-44.87,73.53-68.15,119.99-78.3,68.63-15,153.67-15.42,206.45,37.42l9.47,11.98c10.3-36.71,38.71-71.02,76.78-80.53,31.4-7.84,64.83-3.57,91.49,14.86,2.84,1.96,9.85,9.07,12.13,8.85,1.11-.11,7.27-5.29,9.53-6.56,3.97-2.22,9.58-4.98,13.97-6.02,7.08-1.68,19.59-.38,24.99-3,3.04-1.48,11.45-11.81,15.03-14.93,54.08-47.05,123.08-58.49,186.62-21.61,44.11,25.61,63.88,68.96,47.8,118.89,36.5-14.73,76.31,2.29,97.16,33.86,12.21-5.7,24.81-10.92,38.11-13.57,30.06-5.99,60.99-1.76,87.55,13.6,2.78-3.77,4.23-8.01,7.18-11.83,9.87-12.77,27.77-19.53,43.27-22.17-5.18-61.52,50.58-115.41,112.49-98.87,15.59-20.05,38.92-25.93,62.26-14.93,26.72,12.59,27.79,48.79,23.32,74,9.81,1.28,20.2,7.41,26.39,15.07,1.46,1.81,3.32,6.62,3.6,6.89,1.74,1.68,1.68-.63,2.08-1.41,3.72-7.33,5.75-14.06,10.49-21.45,27.78-43.36,74.35-47.01,119.89-30.04,56.91,21.21,63.39,72.64,40.47,123.75,15.28-4.54,39.15-1.78,44.47,15.96,17.69-18.27,40.45-18.11,62.82-9.08,23.92-36.06,63.76-34.37,96.94-11.69,30.42,20.8,36.08,52.8,20.68,85.62l13.31-7.16c26.06-10.74,53.75-7.07,79.33,2.99,33.74,13.27,60.05,39.02,68.3,75.02,6.08-8.5,11.08-17.74,17.17-26.26,29.36-41.1,71.49-73.46,121.76-84.01,49.47-10.38,109.21-2.6,153.97,20.94,4.98,2.62,19.61,13.46,22.71,14.25,2.54.65,5.23-.16,7.66.34,10.79,2.2,15.63,6.26,22.28,14.78,9.22-3.94,17.74-9.18,27.34-12.35,45.21-14.91,100.19.86,111.46,51.32,2.5,11.19,1.9,20.38,2.46,31.48.06,1.12-.65,2.74.99,2.47,8.29-19.64,31.62-21.24,49.99-16.96V0Z" />
          </svg>
        </div>
      </section>

      {/* ──────────────────────────────────────────────────────────────────
          5. DAMPAK & DINDING PENGAKUAN KOMUNITAS
          ────────────────────────────────────────────────────────────────── */}
      <section id="wall" className="relative z-10 py-14 md:py-20 w-[90%] max-w-7xl mx-auto scroll-mt-24" aria-label="Dampak & Dinding Pengakuan">
        
        {/* Header Section */}
        <div className="flex flex-col items-center text-center gap-3 mb-12">
          <div className="inline-flex items-center gap-2 rounded-full border-2 border-[var(--green-glow)] bg-[#f8f6ea] px-4 py-1.5 text-xs font-black tracking-wider text-[var(--green-deep)] shadow-[0_3px_0_var(--green-deep)]">
            👥 JEJAK NYATA & SUARA KOMUNITAS
          </div>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl text-[#203028] leading-tight">
            Beban Yang Dapat Kita Ringankan Bersama
          </h2>
          <p className="text-base md:text-lg text-[#385244] max-w-2xl font-medium">
            Berikut estimasi jejak rata-rata dari kebiasaan sehari-hari yang sering kita sepelekan, serta bisikan pengakuan dari sesama peziarah lingkungan.
          </p>
        </div>

        {/* 4 Impact Metric Badges */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5 mb-12">
          <div className="bg-[#f8f6ea] border-2 border-[#4e9b7c]/35 rounded-2xl p-4 sm:p-5 shadow-[0_4px_0_#34735a] flex items-center gap-3.5">
            <span className="text-3xl">💨</span>
            <div>
              <strong className="block font-display text-lg text-[#203028]">±18 kg CO₂</strong>
              <span className="text-xs text-[#4a6857] font-medium">Emisi Karbon / Tahun</span>
            </div>
          </div>

          <div className="bg-[#f8f6ea] border-2 border-[#4e9b7c]/35 rounded-2xl p-4 sm:p-5 shadow-[0_4px_0_#34735a] flex items-center gap-3.5">
            <span className="text-3xl">🛍️</span>
            <div>
              <strong className="block font-display text-lg text-[#203028]">±12 Botol</strong>
              <span className="text-xs text-[#4a6857] font-medium">Konsumsi Plastik Sekali Pakai</span>
            </div>
          </div>

          <div className="bg-[#f8f6ea] border-2 border-[#4e9b7c]/35 rounded-2xl p-4 sm:p-5 shadow-[0_4px_0_#34735a] flex items-center gap-3.5">
            <span className="text-3xl">💧</span>
            <div>
              <strong className="block font-display text-lg text-[#203028]">±420 L Air</strong>
              <span className="text-xs text-[#4a6857] font-medium">Air Bersih Terbuang</span>
            </div>
          </div>

          <div className="bg-[#f8f6ea] border-2 border-[#4e9b7c]/35 rounded-2xl p-4 sm:p-5 shadow-[0_4px_0_#34735a] flex items-center gap-3.5">
            <span className="text-3xl">⚡</span>
            <div>
              <strong className="block font-display text-lg text-[#203028]">±3,2 kWh</strong>
              <span className="text-xs text-[#4a6857] font-medium">Daya Listrik Terbuang</span>
            </div>
          </div>
        </div>

        {/* Confession Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {wallItems.map((item) => {
            const isReacted = reactionIds.includes(item.id);
            const itemComments = comments.filter(
              (c) => c.confessionId === item.id,
            );

            return (
              <article
                key={item.id}
                className="bg-[#f8f6ea] border-2 border-[#4e9b7c]/35 rounded-2xl p-5 sm:p-6 shadow-[0_4px_0_#34735a] hover:-translate-y-1 hover:shadow-[0_6px_0_#34735a] transition-all flex flex-col justify-between gap-4 cursor-pointer"
                onClick={() => setSelectedWallConfession(item)}
              >
                {/* Header Tag */}
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#dcf2eb] border border-[#4e9b7c]/30 text-xs font-bold text-[#34735a]">
                    {item.categoryLabel}
                  </span>
                  <span className="text-xs font-mono font-bold text-[#d4880a]">
                    +{item.karmaDebt} PTS
                  </span>
                </div>

                {/* Confession Quote */}
                <p className="text-[#203028] text-sm sm:text-base font-semibold italic leading-relaxed">
                  "{item.confession}"
                </p>

                {/* Footer Actions */}
                <div className="flex items-center justify-between pt-2 border-t border-[#4e9b7c]/20">
                  <button
                    type="button"
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                      isReacted
                        ? "bg-[#fee2e2] text-[#ef4444] border border-[#fca5a5]"
                        : "bg-white/80 text-[#4a6857] hover:text-[#ef4444] border border-[#4e9b7c]/20"
                    }`}
                    onClick={(e) => {
                      e.stopPropagation();
                      handleToggleReaction(item);
                    }}
                  >
                    <Heart
                      size={14}
                      fill={isReacted ? "currentColor" : "none"}
                    />
                    <span>{isReacted ? "Terasa" : "Sepaham"}</span>
                  </button>

                  <span className="inline-flex items-center gap-1 text-xs text-[#556e60] font-medium">
                    <MessageCircle size={14} />
                    <span>{itemComments.length} balasan</span>
                  </span>
                </div>
              </article>
            );
          })}
        </div>

        {/* Toggle More Confessions / Scroll To Top Form */}
        <div className="flex flex-wrap items-center justify-center gap-4">
          <button
            type="button"
            onClick={() => setShowAllWall(!showAllWall)}
            className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-[#4e9b7c] hover:bg-[#438a6e] text-white font-display text-sm tracking-wider border-2 border-[#34735a] shadow-[0_4px_0_#34735a] active:translate-y-1 active:shadow-none transition-all cursor-pointer"
          >
            <span>{showAllWall ? "TAMPILKAN LEBIH SEDIKIT" : "TAMPILKAN SEMUA PENGAKUAN"}</span>
            <ArrowRight size={16} />
          </button>

          <a
            href="#confess"
            className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-full bg-[#f8f6ea] hover:bg-[#dcf2eb] text-[#203028] font-display text-sm tracking-wider border-2 border-[#4e9b7c]/40 shadow-[0_4px_0_#34735a] active:translate-y-1 active:shadow-none transition-all cursor-pointer"
          >
            <span>AKUI DOSA DI ATAS</span>
            <Scale size={16} className="text-[#4e9b7c]" />
          </a>
        </div>
      </section>

      {/* Cloud Transition to Footer (Sage -> Cream) */}
      <div className="w-full relative -mb-1 pointer-events-none mt-8">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 2732 464"
          fill="#f8f6ea"
          className="w-full block"
          aria-hidden="true"
        >
          <path d="M2731,0h1v464H0V114.75c14.31-2.61,29.28,1.72,40.46,11,2.82,2.34,8.91,10.75,10.54,11.43,5.08,2.13,17.78-.56,24.24.75,5.9,1.2,8.97,7.01,13.71,8.75.11-1.76.94-3.15,2.01-4.5,18.1-22.87,57.65-31.77,84.98-23.95,27.58,7.89,47.62,34.9,57.99,60.37l14.72-8.74c17.76-6.61,39.66-9.7,57.47-1.97,2.51,1.09,11.35,7.61,12.72,6.68,21.43-44.87,73.53-68.15,119.99-78.3,68.63-15,153.67-15.42,206.45,37.42l9.47,11.98c10.3-36.71,38.71-71.02,76.78-80.53,31.4-7.84,64.83-3.57,91.49,14.86,2.84,1.96,9.85,9.07,12.13,8.85,1.11-.11,7.27-5.29,9.53-6.56,3.97-2.22,9.58-4.98,13.97-6.02,7.08-1.68,19.59-.38,24.99-3,3.04-1.48,11.45-11.81,15.03-14.93,54.08-47.05,123.08-58.49,186.62-21.61,44.11,25.61,63.88,68.96,47.8,118.89,36.5-14.73,76.31,2.29,97.16,33.86,12.21-5.7,24.81-10.92,38.11-13.57,30.06-5.99,60.99-1.76,87.55,13.6,2.78-3.77,4.23-8.01,7.18-11.83,9.87-12.77,27.77-19.53,43.27-22.17-5.18-61.52,50.58-115.41,112.49-98.87,15.59-20.05,38.92-25.93,62.26-14.93,26.72,12.59,27.79,48.79,23.32,74,9.81,1.28,20.2,7.41,26.39,15.07,1.46,1.81,3.32,6.62,3.6,6.89,1.74,1.68,1.68-.63,2.08-1.41,3.72-7.33,5.75-14.06,10.49-21.45,27.78-43.36,74.35-47.01,119.89-30.04,56.91,21.21,63.39,72.64,40.47,123.75,15.28-4.54,39.15-1.78,44.47,15.96,17.69-18.27,40.45-18.11,62.82-9.08,23.92-36.06,63.76-34.37,96.94-11.69,30.42,20.8,36.08,52.8,20.68,85.62l13.31-7.16c26.06-10.74,53.75-7.07,79.33,2.99,33.74,13.27,60.05,39.02,68.3,75.02,6.08-8.5,11.08-17.74,17.17-26.26,29.36-41.1,71.49-73.46,121.76-84.01,49.47-10.38,109.21-2.6,153.97,20.94,4.98,2.62,19.61,13.46,22.71,14.25,2.54.65,5.23-.16,7.66.34,10.79,2.2,15.63,6.26,22.28,14.78,9.22-3.94,17.74-9.18,27.34-12.35,45.21-14.91,100.19.86,111.46,51.32,2.5,11.19,1.9,20.38,2.46,31.48.06,1.12-.65,2.74.99,2.47,8.29-19.64,31.62-21.24,49.99-16.96V0Z" />
        </svg>
      </div>

      <AnimatedFooter
        id="footer"
        brandName="KARMA BUMI"
        brandDescription="Sistem Pengakuan Dosa Ekologis. Mengubah refleksi kebiasaan lingkungan menjadi aksi nyata dan pertumbuhan pohon virtual."
        tagline="✦ KAMI TIDAK MENGHAKIMI — AKUI • TEBUS • RAWAT"
        socialLinks={[
          {
            icon: <X className="h-5 w-5" />,
            href: "https://twitter.com",
            label: "X (Twitter)",
          },
          {
            icon: <Globe className="h-5 w-5" />,
            href: "https://linkedin.com",
            label: "LinkedIn",
          },
          {
            icon: <GitBranch className="h-5 w-5" />,
            href: "https://github.com",
            label: "GitHub",
          },
          {
            icon: <Mail className="h-5 w-5" />,
            href: "mailto:hello@karmabumi.id",
            label: "Email",
          },
        ]}
        navLinks={[
          { label: "Beranda", href: "/home" },
          { label: "Tebus Dosa", href: "/redeem" },
          { label: "Pohon Virtual", href: "/tree" },
          { label: "Riwayat", href: "/history" },
          { label: "Pengaturan", href: "/settings" },
        ]}
        creatorName="Tim: Ketuanya ganti, Hokinya dah abis"
        creatorUrl="https://github.com"
      />

      {/* ──────────────────────────────────────────────────────────────────
          6. MODALS
          ────────────────────────────────────────────────────────────────── */}
      {/* 1. New Confession Result Modal */}
      {newResultModal && (
        <ConfessionResultModal
          confession={newResultModal}
          onClose={() => setNewResultModal(null)}
        />
      )}

      {/* 2. Confession Wall Detail Modal */}
      {selectedWallConfession && (
        <ConfessionDetail
          confession={selectedWallConfession}
          comments={comments.filter(
            (c) => c.confessionId === selectedWallConfession.id,
          )}
          isReacted={reactionIds.includes(selectedWallConfession.id)}
          onClose={() => setSelectedWallConfession(null)}
          onReact={() => handleToggleReaction(selectedWallConfession)}
          onComment={handleAddComment}
        />
      )}
    </div>
  );
}
