import { ArrowLeft, Leaf, RotateCw, Sparkles, Crown } from "lucide-react";
import { useState } from "react";
import AppNav from "../../components/AppNav";
import { getCurrentUser } from "../../lib/auth";
import {
  getRedeemableConfessions,
  getSpinCount,
  getRedemptions,
  MAX_REDEMPTION_SPINS,
  type Redemption,
} from "../../lib/redemptions";
import { getConfessions, type Confession } from "../../lib/confessions";
import HistoryItem from "./HistoryItem";
import RedeemedItem from "./redeemed/RedeemedItem";
import RedeemedDetail from "./redeemed/RedeemedDetail";
import RedeemFlow from "../../components/app/RedeemFlow";

type Tab = "unredeemed" | "redeemed";

export default function History() {
  const user = getCurrentUser();
  const [activeTab, setActiveTab] = useState<Tab>("unredeemed");
  const [selectedRedemption, setSelectedRedemption] = useState<Redemption | null>(null);
  
  // State for inline redeem flow
  const [confessionToRedeem, setConfessionToRedeem] = useState<Confession | null>(null);

  if (!user) {
    window.location.assign("/login");
    return null;
  }

  const allConfessions = getConfessions(user.username);
  const unredeemed = getRedeemableConfessions(user.username);
  const redemptions = getRedemptions(user.username);
  const redeemedCount = redemptions.length;
  
  const confessionById = new Map<string, Confession>(
    allConfessions.map((confession) => [confession.id, confession]),
  );

  const selectedIndex = selectedRedemption
    ? redemptions.findIndex((redemption) => redemption.id === selectedRedemption.id)
    : -1;

  const handleStartRedeem = (confession: Confession) => {
    setConfessionToRedeem(confession);
  };

  const handleCloseRedeem = () => {
    setConfessionToRedeem(null);
    // Refresh might be needed here, or state will automatically update if we reload
    // For now, reload is easiest to ensure everything reflects correctly
    window.location.reload();
  };

  return (
    <main className="app-page history-page">
      <div className="app-grain" aria-hidden="true" />
      <AppNav username={user.username} />
      
      <div className="history-content">
        <a className="confess-back" href="/home">
          <ArrowLeft size={14} /> BACK TO OVERVIEW
        </a>
        
        <header className="history-heading">
          <div>
            <div className="app-kicker">
              <span /> KARMA ARCHIVE / RECORDS
            </div>
            <p className="app-index">KARMA ENGINE / 05</p>
            <h1>
              THE WEIGHT
              <br />
              <span>REMAINS.</span>
            </h1>
            <p className="app-welcome-copy">
              Jejak dosamu tersimpan di sini. Yang belum menemukan aksi, maupun yang sudah berubah menjadi akar.
            </p>
          </div>
          <div className="history-count">
            <Leaf size={21} />
            <strong>{unredeemed.length + redeemedCount}</strong>
            <span>
              TOTAL
              <br />
              TRACES
            </span>
          </div>
        </header>

        {/* Tab System */}
        <div className="history-tabs">
          <button 
            className={`history-tab ${activeTab === 'unredeemed' ? 'is-active' : ''}`}
            onClick={() => setActiveTab('unredeemed')}
          >
            BELUM DITEBUS ({unredeemed.length})
          </button>
          <button 
            className={`history-tab ${activeTab === 'redeemed' ? 'is-active' : ''}`}
            onClick={() => setActiveTab('redeemed')}
          >
            SUDAH DITEBUS ({redeemedCount})
          </button>
        </div>

        {/* Unredeemed Tab Content */}
        {activeTab === 'unredeemed' && (
          <div className="tab-content">
            <section
              className="history-ledger"
              aria-label="Unredeemed confession summary"
            >
              <span>
                <Sparkles size={14} /> {unredeemed.length} DOSA MENUNGGU LANGKAH
              </span>
              <span>
                <RotateCw size={14} /> 3 SPINS PER DOSA
              </span>
            </section>

            {unredeemed.length > 0 ? (
              <section
                className="history-orbit-list"
                aria-labelledby="unredeemed-list-title"
              >
                {unredeemed.map((confession) => (
                  <HistoryItem
                    key={confession.id}
                    confession={confession}
                    spinsUsed={getSpinCount(confession.id)}
                    maxSpins={MAX_REDEMPTION_SPINS}
                    onRedeem={() => handleStartRedeem(confession)}
                  />
                ))}
              </section>
            ) : (
              <section
                className="history-empty"
                aria-labelledby="history-empty-title"
              >
                <Leaf size={27} />
                <h2 id="history-empty-title">THE WEIGHT HAS MOVED.</h2>
                <p>
                  Semua confession sudah punya aksi penebusan. Akar kecil itu sedang
                  bekerja.
                </p>
                <a className="app-primary-action" href="/home">
                  <span>MAKE A NEW CONFESSION</span>
                </a>
              </section>
            )}
          </div>
        )}

        {/* Redeemed Tab Content */}
        {activeTab === 'redeemed' && (
          <div className="tab-content">
             <section
              className="redeemed-history-ledger"
              aria-label="Redeemed history summary"
            >
              <span>
                <Leaf size={14} /> {redemptions.length} ROOTED DEEDS
              </span>
              <span>
                <Crown size={14} /> COLLECTIBLE ARCHIVE
              </span>
            </section>

            {redemptions.length > 0 ? (
              <section
                className="redeemed-collection"
                aria-labelledby="redeemed-collection-title"
              >
                <div className="redeemed-collection-heading">
                  <div>
                    <h2 id="redeemed-collection-title">YOUR ACHIEVEMENTS</h2>
                  </div>
                  <span>CLICK A TRACE TO OPEN ITS KARMA CARD</span>
                </div>
                <div className="redeemed-collection-grid">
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
              <section
                className="redeemed-history-empty"
                aria-labelledby="redeemed-empty-title"
              >
                <div className="redeemed-empty-orbit" aria-hidden="true">
                  <Leaf size={30} />
                </div>
                <h2 id="redeemed-empty-title">NOTHING ROOTED YET.</h2>
                <p>
                  Belum ada dosa yang selesai ditebus. Pilih satu langkah kecil,
                  lalu koleksi achievement pertamamu.
                </p>
                <button className="app-primary-action" onClick={() => setActiveTab('unredeemed')}>
                  <span>FIND AN OPEN TRACE</span>
                </button>
              </section>
            )}
          </div>
        )}
      </div>
      
      {/* Pop-up Modals */}
      {selectedRedemption && (
        <RedeemedDetail
          redemption={selectedRedemption}
          confession={confessionById.get(selectedRedemption.confessionId)}
          achievementNumber={selectedIndex + 1}
          achievementTotal={redemptions.length}
          onClose={() => setSelectedRedemption(null)}
        />
      )}

      {confessionToRedeem && (
        <RedeemFlow 
          confession={confessionToRedeem}
          username={user.username}
          onClose={handleCloseRedeem}
        />
      )}
    </main>
  );
}
