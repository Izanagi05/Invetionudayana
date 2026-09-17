import { useState, useMemo, useEffect } from "react";
import {
  ArrowRight,
  Heart,
  MessageCircle,
  Scale,
  Sparkles,
  TreePine,
  Zap,
} from "lucide-react";
import AppNav from "../components/AppNav";
import HomeKarmaScale from "../components/home/HomeKarmaScale";
import ConfessionResultModal from "../components/home/ConfessionResultModal";
import ConfessionDetail from "../app/confession-wall/ConfessionDetail";
import { getCurrentUser } from "../lib/auth";
import {
  CONFESSION_CATEGORIES,
  createConfession,
  getConfessions,
  type Confession,
} from "../lib/confessions";
import { getRedemptions } from "../lib/redemptions";
import { getTreeProgress } from "../app/tree/logic";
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
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [newResultModal, setNewResultModal] = useState<Confession | null>(null);
  const [selectedWallConfession, setSelectedWallConfession] =
    useState<WallConfession | null>(null);
  const [reactionIds, setReactionIds] = useState<string[]>(() =>
    getReactionIds(),
  );
  const [comments, setComments] = useState(() => getComments());
  const [dataVersion, setDataVersion] = useState(0);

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

  // Wall confessions (user's own + community mock)
  const wallItems = useMemo(() => {
    return getWallConfessions(userConfessions).slice(0, 6);
  }, [userConfessions]);

  // Dynamic scale tilt: higher debt tilts scale right (burden side)
  const scaleTilt = useMemo(() => {
    if (isSubmitting) return 15;
    if (currentKarmaDebt === 0) return -4; // tilted towards balance/earth
    return Math.min(14, Math.max(3, Math.round(currentKarmaDebt / 7)));
  }, [currentKarmaDebt, isSubmitting]);

  if (!user) {
    return null;
  }

  // Form submission
  const handleSubmitConfession = (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;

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
    <main className="home-editorial-page">
      <div className="home-grain" aria-hidden="true" />

      {/* NAVBAR EXISTING (LOCKED - DO NOT TOUCH) */}
      <AppNav username={user.username} />

      {/* ──────────────────────────────────────────────────────────────────
          1. LIGHT EDITORIAL HERO WITH KARMA SCALE
          ────────────────────────────────────────────────────────────────── */}
      <section className="home-hero-section" aria-label="Hero Timbangan Karma">
        <div className="home-hero-grid">
          {/* Left Editorial Content */}
          <div className="home-hero-content">
            <div className="home-kicker">
              <span className="home-kicker-line" />
              <span>TIMBANGAN KARMA LINGKUNGAN / V.01</span>
            </div>

            <h1 className="home-hero-headline">
              SEBERAPA BERAT{" "}
              <span className="headline-accent">DOSA LINGKUNGANMU?</span>
            </h1>

            <p className="home-hero-subtext">
              Akui kebiasaanmu. Biar timbangan yang menentukan Karma-mu. Setiap
              tindakan meninggalkan jejak; di sini, kita timbang dengan jujur
              tanpa penghakiman.
            </p>

            {/* In-Hero Confession Action Box */}
            <form
              className="home-confess-box"
              onSubmit={handleSubmitConfession}
            >
              <div className="home-cat-selector">
                {CONFESSION_CATEGORIES.map((cat) => {
                  const isActive = selectedCategory.id === cat.id;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      className={`home-cat-chip ${isActive ? "is-active" : ""}`}
                      onClick={() => setSelectedCategory(cat)}
                    >
                      <span>{cat.label}</span>
                      <small>+{cat.karmaDebt}</small>
                    </button>
                  );
                })}
              </div>

              <div className="home-input-wrap">
                <textarea
                  className="home-confess-textarea"
                  value={customText}
                  onChange={(e) => setCustomText(e.target.value)}
                  placeholder={`Ceritain kebiasaan lingkungan yang mau kamu akui... (contoh: "${selectedCategory.detail}")`}
                  maxLength={160}
                  rows={2}
                />

                <div className="home-form-bottom">
                  <span className="home-form-hint">
                    Kategori aktif: <strong>{selectedCategory.label}</strong> (
                    +{selectedCategory.karmaDebt} Karma)
                  </span>

                  <button
                    type="submit"
                    className="home-submit-btn"
                    disabled={isSubmitting}
                  >
                    <span>{isSubmitting ? "MENIMBANG..." : "AKUI DOSA"}</span>
                    <ArrowRight size={15} />
                  </button>
                </div>
              </div>
            </form>
          </div>

          {/* Right Hero Scale Visual */}
          <div className="home-hero-scale-wrap">
            <HomeKarmaScale
              tiltDeg={scaleTilt}
              isSubmitting={isSubmitting}
              activeSinDebt={currentKarmaDebt}
            />
          </div>
        </div>
      </section>

      {/* ──────────────────────────────────────────────────────────────────
          2. RINGKASAN KARMA SAYA (COMPACT STRIP)
          ────────────────────────────────────────────────────────────────── */}
      <section
        className="home-stats-strip-wrap"
        aria-label="Ringkasan Status Karma"
      >
        <div className="home-stats-strip">
          <div className="home-stat-cell">
            <div className="home-stat-header">
              <span>UTANG KARMA AKTIF</span>
              <Scale size={14} />
            </div>
            <div className="home-stat-val accent-gold">
              {currentKarmaDebt} PTS
            </div>
            <div className="home-stat-caption">
              {currentKarmaDebt > 0
                ? "Beban menanti ditebus"
                : "Timbangan dalam harmoni"}
            </div>
          </div>

          <div className="home-stat-cell">
            <div className="home-stat-header">
              <span>DOSA BELUM DITEBUS</span>
              <Zap size={14} />
            </div>
            <div className="home-stat-val">{pendingConfessions.length}</div>
            <div className="home-stat-caption">Pengakuan tercatat</div>
          </div>

          <div className="home-stat-cell">
            <div className="home-stat-header">
              <span>DOSA DITEBUS</span>
              <Sparkles size={14} />
            </div>
            <div className="home-stat-val accent-green">
              {userRedemptions.length}
            </div>
            <div className="home-stat-caption">Aksi hijau selesai</div>
          </div>

          <div className="home-stat-cell">
            <div className="home-stat-header">
              <span>POHON KARMA</span>
              <TreePine size={14} />
            </div>
            <div className="home-stat-val accent-green">
              {treeProgress.progressPercent}%
            </div>
            <div className="home-stat-caption">
              {TREE_STAGE_NAMES[treeProgress.stage] || "Tahap Benih"}
            </div>
          </div>
        </div>
      </section>

      {/* ──────────────────────────────────────────────────────────────────
          3. DARK ENVIRONMENTAL STORY SECTION (VISUAL BREAK)
          ────────────────────────────────────────────────────────────────── */}
      <section
        className="home-dark-story-section"
        aria-label="Cerita Lingkungan"
      >
        <div className="home-story-inner">
          <div className="home-story-left">
            <div className="home-kicker">
              <span className="home-kicker-line" />
              <span>FILOSOFI KARMA BUMI</span>
            </div>

            <h2 className="home-story-headline">
              SETIAP DOSA <span>PUNYA DAMPAK.</span>
            </h2>

            <p className="home-story-text">
              Bumi tidak pernah menghakimi lewat khotbah moral. Namun setiap
              watt listrik yang dibiarkan menyala, setiap sisa makanan yang
              terbuang, dan setiap kantong plastik sekali pakai adalah beban
              nyata pada biosfer.
            </p>

            <p className="home-story-text">
              Karma Bumi diciptakan bukan untuk menumbuhkan rasa bersalah,
              melainkan <strong>kesadaran tanpa stigma</strong>: apa yang kita
              ambil dari alam hari ini, dapat kita kembalikan melalui aksi nyata
              esok hari.
            </p>
          </div>

          <div className="home-story-visual-wrap">
            <div className="home-forest-silhouette">
              <div className="forest-card-header">
                <TreePine size={16} />
                <span>REFLEKSI KEBIASAAN</span>
              </div>
              <blockquote className="forest-card-quote">
                "Keseimbangan bukan tentang menjadi manusia tanpa jejak, tapi
                tentang kemauan untuk memulihkan apa yang telah kita pinjam dari
                bumi."
              </blockquote>
              <span className="forest-card-author">
                — Prinsip Karma Bumi / Balas Budi Alam
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* ──────────────────────────────────────────────────────────────────
          4. IMPACT ORGANIC BADGES & FLOATING CONFESSION WALL
          ────────────────────────────────────────────────────────────────── */}
      <section
        className="home-impact-section"
        aria-label="Dampak & Dinding Pengakuan"
      >
        <div className="home-impact-heading-wrap">
          <div className="home-kicker" style={{ justifyContent: "center" }}>
            <span className="home-kicker-line" />
            <span>JEJAK NYATA & SUARA KOMUNITAS</span>
            <span className="home-kicker-line" />
          </div>
          <h2>Beban Yang Dapat Kita Ringankan Bersama</h2>
          <p>
            Berikut estimasi jejak rata-rata dari kebiasaan sehari-hari yang
            sering kita sepelekan, serta bisikan pengakuan dari sesama peziarah
            lingkungan.
          </p>
        </div>

        {/* Floating organic badges */}
        <div className="home-impact-floating-grid">
          <div className="home-impact-badge">
            <div className="badge-icon-wrap">💨</div>
            <div className="badge-text-wrap">
              <span className="badge-val">±18 kg CO₂</span>
              <span className="badge-lbl">Emisi Karbon / Tahun</span>
            </div>
          </div>

          <div className="home-impact-badge">
            <div className="badge-icon-wrap">🛍️</div>
            <div className="badge-text-wrap">
              <span className="badge-val">±12 Botol Plastik</span>
              <span className="badge-lbl">Konsumsi Sekali Pakai</span>
            </div>
          </div>

          <div className="home-impact-badge">
            <div className="badge-icon-wrap">💧</div>
            <div className="badge-text-wrap">
              <span className="badge-val">±420 L Air</span>
              <span className="badge-lbl">Air Bersih Terbuang</span>
            </div>
          </div>

          <div className="home-impact-badge">
            <div className="badge-icon-wrap">⚡</div>
            <div className="badge-text-wrap">
              <span className="badge-val">±3,2 kWh Energi</span>
              <span className="badge-lbl">Daya Listrik Tanpa Henti</span>
            </div>
          </div>
        </div>

        {/* Floating Wall of Confessions Grid */}
        <div className="home-wall-cloud-container">
          {wallItems.map((item) => {
            const isReacted = reactionIds.includes(item.id);
            const itemComments = comments.filter(
              (c) => c.confessionId === item.id,
            );

            return (
              <article
                key={item.id}
                className="home-wall-cloud-card"
                onClick={() => setSelectedWallConfession(item)}
              >
                <div className="cloud-card-top">
                  <span className="cloud-cat-badge">{item.categoryLabel}</span>
                  <span className="cloud-debt-tag">+{item.karmaDebt} PTS</span>
                </div>

                <p className="cloud-card-text">"{item.confession}"</p>

                <div className="cloud-card-footer">
                  <button
                    type="button"
                    className={`cloud-action-btn ${isReacted ? "is-reacted" : ""}`}
                    onClick={(e) => {
                      e.stopPropagation();
                      handleToggleReaction(item);
                    }}
                  >
                    <Heart
                      size={13}
                      fill={isReacted ? "currentColor" : "none"}
                    />
                    <span>{isReacted ? "Terasa" : "Relate"}</span>
                  </button>

                  <span className="cloud-action-btn">
                    <MessageCircle size={13} />
                    <span>{itemComments.length}</span>
                  </span>
                </div>
              </article>
            );
          })}
        </div>

        {/* Link to full Confession Wall */}
        <div className="home-wall-footer-cta">
          <a href="/confession-wall" className="home-wall-link-btn">
            <span>BUKA DINDING PENGAKUAN LENGKAP</span>
            <ArrowRight size={14} />
          </a>
        </div>
      </section>

      {/* ──────────────────────────────────────────────────────────────────
          MODALS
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
    </main>
  );
}
