import { ArrowRight, Feather, Scale, Sparkles, X } from "lucide-react";
import type { Confession } from "../../lib/confessions";

interface ConfessionResultModalProps {
  confession: Confession;
  onClose: () => void;
}

const CATEGORY_REAL_IMPACT: Record<
  string,
  { primary: string; secondary: string; ecoFact: string }
> = {
  energy: {
    primary: "±3,2 kWh energi terbuang",
    secondary: "±18 kg CO₂ emisi/tahun",
    ecoFact: "Setara menyalakan 15 bohlam LED terus-menerus selama 24 jam.",
  },
  water: {
    primary: "±420 L air bersih terbuang",
    secondary: "±2,8 kg CO₂ siklus air",
    ecoFact: "Cukup untuk memenuhi kebutuhan minum 1 orang selama 7 bulan.",
  },
  waste: {
    primary: "±12 kemasan/kantong sampah",
    secondary: "500 tahun proses terurai",
    ecoFact: "Plastik & limbah anorganik terfragmentasi menjadi mikroplastik yang meracuni tanah dan laut.",
  },
  plastic: {
    primary: "±12 kantong/botol plastik",
    secondary: "500 tahun proses terurai",
    ecoFact: "Plastik terfragmentasi menjadi mikroplastik yang masuk ke rantai makanan laut.",
  },
  food: {
    primary: "±1,4 kg limbah organik",
    secondary: "±3,5 kg gas metana ekuivalen",
    ecoFact: "Limbah makanan membusuk di TPA dan melepaskan metana yang 25× lebih kuat merusak ozon dibanding CO₂.",
  },
  transport: {
    primary: "±24 kg emisi karbon CO₂",
    secondary: "±9 L konsumsi bensin fosil",
    ecoFact: "Jarak dekat dengan kendaraan bermesin pembakaran membakar bahan bakar paling tidak efisien.",
  },
  consumption: {
    primary: "±32 kg jejak manufaktur produk",
    secondary: "±150 L air proses produksi",
    ecoFact: "Satu helai baju baru membutuhkan ribuan liter air dan menghasilkan limbah tekstil beracun.",
  },
  digital: {
    primary: "±1,8 kWh konsumsi data center",
    secondary: "±850 gram emisi karbon cloud",
    ecoFact: "Penyimpanan data cloud global menyumbang jejak karbon setara dengan seluruh industri penerbangan komersial.",
  },
  nature: {
    primary: "±1 m² degradasi area hijau",
    secondary: "Hilangnya daya serap oksigen",
    ecoFact: "Satu pohon dewasa mampu menyerap hingga 22 kg CO₂ per tahun dan menyediakan oksigen untuk 2 orang.",
  },
};

export default function ConfessionResultModal({
  confession,
  onClose,
}: ConfessionResultModalProps) {
  const impacts = CATEGORY_REAL_IMPACT[confession.categoryId] ?? {
    primary: "±15 kg beban karbon",
    secondary: "±300 L jejak air",
    ecoFact: "Setiap kebiasaan kecil jika diakumulasi memberi beban nyata pada biosfer.",
  };

  const levelColor =
    confession.level === "HIGH"
      ? "#f87171"
      : confession.level === "MEDIUM"
        ? "#fbbf24"
        : "#34d399";

  const levelText =
    confession.level === "HIGH"
      ? "TINGGI"
      : confession.level === "MEDIUM"
        ? "SEDANG"
        : "RENDAH";

  const handleRedeem = () => {
    window.location.assign(`/redeem?confession=${encodeURIComponent(confession.id)}`);
  };

  return (
    <div
      className="home-modal-overlay"
      role="dialog"
      aria-modal="true"
      aria-labelledby="confession-result-title"
      onClick={onClose}
    >
      <div
        className="home-modal-card"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          className="home-modal-close"
          onClick={onClose}
          type="button"
          aria-label="Tutup modal"
        >
          <X size={18} />
        </button>

        <div className="home-modal-header">
          <div className="home-modal-kicker">
            <Sparkles size={13} />
            <span>HASIL PENIMBANGAN KARMA</span>
          </div>
          <h2 id="confession-result-title">TIMBANGAN TELAH BERSUARA.</h2>
          <p className="home-modal-subtitle">
            Dosa lingkunganmu telah tercatat dan ditimbang ke dalam saldo karma pribadimu.
          </p>
        </div>

        {/* Confession box */}
        <div className="home-result-confession-box">
          <span className="home-result-cat-tag">{confession.categoryLabel}</span>
          <p className="home-result-quote">"{confession.confession}"</p>
        </div>

        {/* Karma Debt & Level Badges */}
        <div className="home-result-metrics-grid">
          <div className="home-result-metric-card">
            <span className="metric-label">UTANG KARMA</span>
            <strong className="metric-value text-accent-gold">
              +{confession.karmaDebt} PTS
            </strong>
            <span className="metric-sub">{confession.impactPercent}% Dampak Harian</span>
          </div>

          <div className="home-result-metric-card">
            <span className="metric-label">TINGKAT BEBAN</span>
            <strong className="metric-value" style={{ color: levelColor }}>
              {levelText}
            </strong>
            <span className="metric-sub">Berdasarkan jejak konsumsi</span>
          </div>
        </div>

        {/* Humorous Observation */}
        <div className="home-result-joke-card">
          <Scale size={20} className="joke-icon text-[#34735a] shrink-0" />
          <div>
            <strong>Catatan Timbangan:</strong>
            <p>{confession.joke}</p>
          </div>
        </div>

        {/* Realistic environmental impact */}
        <div className="home-result-impact-box">
          <div className="impact-box-title">
            <span>ESTIMASI DAMPAK LINGKUNGAN NYATA</span>
          </div>
          <div className="impact-pills">
            <span className="impact-pill">{impacts.primary}</span>
            <span className="impact-pill">{impacts.secondary}</span>
          </div>
          <p className="impact-fact">{impacts.ecoFact}</p>
        </div>

        {/* Action buttons */}
        <div className="home-modal-actions">
          <button
            type="button"
            className="home-btn-redeem"
            onClick={handleRedeem}
          >
            <span>TEBUS DOSA INI SEKARANG</span>
            <ArrowRight size={16} />
          </button>
          <button
            type="button"
            className="home-btn-later"
            onClick={onClose}
          >
            <Feather size={14} />
            <span>NANTI SAJA</span>
          </button>
        </div>
      </div>
    </div>
  );
}
