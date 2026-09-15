import { useState, useEffect } from "react";
import { ArrowRight, Feather, Scale } from "lucide-react";
import AppNav from "../components/AppNav";
import ImpactClouds from "../components/app/ImpactClouds";
import KarmaScale from "../components/app/KarmaScale";
import SinResultModal from "../components/app/SinResultModal";
import RedeemFlow from "../components/app/RedeemFlow";
import { getCurrentUser } from "../lib/auth";
import {
  CONFESSION_CATEGORIES,
  createConfession,
  getConfessions,
  type Confession,
} from "../lib/confessions";

const MAX_CUSTOM_LENGTH = 140;

export default function Home() {
  const user = getCurrentUser();
  const [confessions, setConfessions] = useState<Confession[]>([]);
  const [totalKarmaDebt, setTotalKarmaDebt] = useState(0);
  
  const [selectedId, setSelectedId] = useState("");
  const [customText, setCustomText] = useState("");
  const [error, setError] = useState("");
  
  const [resultConfession, setResultConfession] = useState<Confession | null>(null);
  const [showRedeemFlow, setShowRedeemFlow] = useState(false);

  useEffect(() => {
    if (user) {
      const userConfessions = getConfessions(user.username);
      setConfessions(userConfessions);
      
      const debt = userConfessions.reduce((sum, c) => sum + c.karmaDebt, 0);
      setTotalKarmaDebt(debt);
    }
  }, [user]);

  if (!user) {
    window.location.assign("/login");
    return null;
  }

  const handleConfess = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    let selectedCategory = CONFESSION_CATEGORIES.find(
      (category) => category.id === selectedId,
    );
    
    // If no preset category is selected but custom text exists, create a default custom category
    if (!selectedCategory && customText.trim().length > 0) {
      selectedCategory = {
        id: "custom-" + Date.now(),
        label: "Dosa Custom",
        detail: "Pengakuan tertulis dari pengguna.",
        karmaDebt: 50, // Default mid-weight
        impactPercent: 25,
        severity: "medium",
        joke: "Wow, dosa yang spesifik. Bumi mencatatnya secara khusus."
      };
    } else if (!selectedCategory) {
      setError(
        "Pilih satu dosa dulu, atau tulis pengakuanmu sendiri.",
      );
      return;
    }
    
    if (customText.trim().length > MAX_CUSTOM_LENGTH) {
      setError(
        `Pengakuan terlalu panjang. Maksimal ${MAX_CUSTOM_LENGTH} karakter.`,
      );
      return;
    }

    setError("");
    const newConfession = createConfession({
      username: user.username,
      category: selectedCategory,
      customText,
    });
    
    setConfessions([newConfession, ...confessions]);
    setTotalKarmaDebt(totalKarmaDebt + newConfession.karmaDebt);
    setResultConfession(newConfession);
  };

  const startRedeem = () => {
    setShowRedeemFlow(true);
  };

  const closeRedeem = () => {
    setShowRedeemFlow(false);
    setResultConfession(null); // Also close the modal
    setSelectedId("");
    setCustomText("");
  };

  const closeModal = () => {
    setResultConfession(null);
    setSelectedId("");
    setCustomText("");
  };

  return (
    <main className="app-page home-page">
      <div className="app-grain" aria-hidden="true" />
      <AppNav username={user.username} />
      
      {/* 1. Bagian Atas: Animasi Awan Dampak */}
      <ImpactClouds confessions={confessions} />
      
      <div className="app-content home-content">
        <section
          className="app-welcome"
          id="overview"
          aria-labelledby="home-title"
        >
          <div>
            <div className="app-kicker">
              <span /> PRIVATE KARMA RECORD / SESSION 01
            </div>
            <p className="app-index">OVERVIEW / 01</p>
            <h1 id="home-title">
              GOOD EVENING, <span>{user.username.toUpperCase()}.</span>
            </h1>
            <p className="app-welcome-copy">
              The scale is waiting. Start with one honest confession, then
              choose how you want to shift the weight.
            </p>
          </div>
          <div className="app-session-mark" aria-label="Current session status">
            <Scale size={21} />
            <span>
              SESSION
              <br />
              <strong>ACTIVE</strong>
            </span>
          </div>
        </section>

        <section className="home-dashboard-grid" aria-label="Karma Confession Area">
          {/* 2. Bagian Tengah: Form Input Dosa */}
          <div className="home-main-column">
            <div className="confess-form-wrap">
              <form className="confess-form" onSubmit={handleConfess}>
                <div className="confess-form-head">
                  <span>SELECT YOUR SUSPECT</span>
                  <span>01 / 03</span>
                </div>
                <fieldset>
                  <legend>WHAT KIND OF SIN ARE WE TALKING ABOUT?</legend>
                  <div className="category-grid">
                    {CONFESSION_CATEGORIES.map((category, index) => (
                      <label
                        className={`category-option ${selectedId === category.id ? "is-selected" : ""}`}
                        key={category.id}
                      >
                        <input
                          type="radio"
                          name="category"
                          value={category.id}
                          checked={selectedId === category.id}
                          onChange={() => {
                            setSelectedId(category.id);
                            setError("");
                          }}
                        />
                        <span className="category-number">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        <span className="category-copy">
                          <strong>{category.label}</strong>
                          <small>{category.detail}</small>
                        </span>
                        <span className="category-karma">+{category.karmaDebt}</span>
                      </label>
                    ))}
                  </div>
                </fieldset>
                <div className="custom-confession">
                  <label htmlFor="custom-confession">
                    <span>OR WRITE YOUR OWN CONFESSION</span>
                    <small>
                      {customText.length}/{MAX_CUSTOM_LENGTH}
                    </small>
                  </label>
                  <textarea
                    id="custom-confession"
                    value={customText}
                    maxLength={MAX_CUSTOM_LENGTH}
                    placeholder="Aku mengaku bahwa..."
                    onChange={(event) => {
                      setCustomText(event.target.value);
                      setError("");
                    }}
                  />
                  <p>Opsional. Pilihan kategori tetap menentukan bobot Karma Debt.</p>
                </div>
                {error && (
                  <p className="confess-error" role="alert">
                    {error}
                  </p>
                )}
                <button className="confess-submit" type="submit">
                  <span>SUBMIT CONFESSION</span>
                  <ArrowRight size={16} />
                </button>
                <p className="confess-privacy">
                  <Feather size={13} /> Saved privately in this browser. No one else is
                  watching.
                </p>
              </form>
            </div>
          </div>
          
          {/* 3. Bagian Samping: Timbangan Interaktif */}
          <div className="home-side-column">
             <div className="scale-panel">
               <div className="panel-heading-row">
                 <div>
                   <div className="panel-kicker">
                     <span /> LIVE TRACKING
                   </div>
                   <h2>YOUR KARMA BALANCE</h2>
                 </div>
                 <span className="summary-total">{totalKarmaDebt} DEBT</span>
               </div>
               
               <KarmaScale totalKarmaDebt={totalKarmaDebt} />
               
               <p className="scale-note">
                 Timbangan akan bereaksi terhadap setiap dosa yang kamu akui. Semakin berat dosanya, semakin condong ke bawah.
               </p>
             </div>
          </div>
        </section>
      </div>

      {/* Pop-up Modals */}
      {resultConfession && !showRedeemFlow && (
        <SinResultModal 
          confession={resultConfession}
          onClose={closeModal}
          onRedeem={startRedeem}
        />
      )}

      {showRedeemFlow && resultConfession && (
        <RedeemFlow 
          confession={resultConfession}
          username={user.username}
          onClose={closeRedeem}
        />
      )}
    </main>
  );
}
