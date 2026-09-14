import { ArrowLeft, ArrowUpRight, Crown, Leaf, Sparkles } from "lucide-react";
import { useState } from "react";
import AppNav from "../../../components/AppNav";
import { getCurrentUser } from "../../../lib/auth";
import { getConfessions, type Confession } from "../../../lib/confessions";
import { getRedemptions, type Redemption } from "../../../lib/redemptions";
import RedeemedDetail from "./RedeemedDetail";
import RedeemedItem from "./RedeemedItem";

export default function RedeemedHistory() {
  const user = getCurrentUser();
  const [selected, setSelected] = useState<Redemption | null>(null);

  if (!user) {
    window.location.assign("/login");
    return null;
  }

  const redemptions = getRedemptions(user.username);
  const confessions = getConfessions(user.username);
  const confessionById = new Map<string, Confession>(
    confessions.map((confession) => [confession.id, confession]),
  );
  const selectedIndex = selected
    ? redemptions.findIndex((redemption) => redemption.id === selected.id)
    : -1;
  const totalRecovered = redemptions.reduce(
    (total, redemption) => total + redemption.karmaRecovered,
    0,
  );

  return (
    <main className="app-page redeemed-history-page">
      <div className="app-grain" aria-hidden="true" />
      <AppNav username={user.username} />
      <div className="redeemed-history-content">
        <div className="redeemed-history-topnav">
          <a className="confess-back" href="/history">
            <ArrowLeft size={14} /> BACK TO UNREDEEMED
          </a>
          <a className="redeemed-history-link" href="/home#overview">
            OVERVIEW <ArrowUpRight size={14} />
          </a>
        </div>
        <header className="redeemed-history-heading">
          <div>
            <div className="app-kicker">
              <span /> KARMA ARCHIVE / COLLECTED
            </div>
            <p className="app-index">KARMA ENGINE / 06</p>
            <h1>
              THE ROOTS
              <br />
              <span>REMEMBER.</span>
            </h1>
            <p className="app-welcome-copy">
              Setiap dosa yang ditebus menjadi bukti kecil bahwa bobot bisa
              dipindahkan. Simpan jejakmu, lalu biarkan ia mengingatkanmu.
            </p>
          </div>
          <div className="redeemed-history-totals">
            <Crown size={20} />
            <strong>{redemptions.length}</strong>
            <span>
              DEEDS
              <br />
              COLLECTED
            </span>
          </div>
        </header>
        <section
          className="redeemed-history-ledger"
          aria-label="Redeemed history summary"
        >
          <span>
            <Leaf size={14} /> {redemptions.length} ROOTED DEEDS
          </span>
          <span>
            <Sparkles size={14} /> -{totalRecovered} KARMA MOVED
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
                <p className="app-kicker">
                  <span /> YOUR ACHIEVEMENTS
                </p>
                <h2 id="redeemed-collection-title">REDEEMED HISTORY</h2>
              </div>
              <span>CLICK A TRACE TO OPEN ITS KARMA CARD</span>
            </div>
            <div className="redeemed-collection-grid">
              {redemptions.map((redemption) => (
                <RedeemedItem
                  key={redemption.id}
                  redemption={redemption}
                  confession={confessionById.get(redemption.confessionId)}
                  onOpen={setSelected}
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
            <a className="app-primary-action" href="/history">
              <span>FIND AN OPEN TRACE</span>
              <ArrowUpRight size={15} />
            </a>
          </section>
        )}
      </div>
      {selected && (
        <RedeemedDetail
          redemption={selected}
          confession={confessionById.get(selected.confessionId)}
          achievementNumber={selectedIndex + 1}
          achievementTotal={redemptions.length}
          onClose={() => setSelected(null)}
        />
      )}
    </main>
  );
}
