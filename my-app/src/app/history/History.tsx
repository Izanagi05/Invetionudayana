import { ArrowLeft, Leaf, RotateCw, Sparkles } from "lucide-react";
import AppNav from "../../components/AppNav";
import { getCurrentUser } from "../../lib/auth";
import {
  getRedeemableConfessions,
  getSpinCount,
  getRedemptions,
  MAX_REDEMPTION_SPINS,
} from "../../lib/redemptions";
import HistoryItem from "./HistoryItem";

export default function History() {
  const user = getCurrentUser();

  if (!user) {
    window.location.assign("/login");
    return null;
  }

  const unredeemed = getRedeemableConfessions(user.username);
  const redeemedCount = getRedemptions(user.username).length;

  return (
    <main className="app-page unredeemed-history-page">
      <div className="app-grain" aria-hidden="true" />
      <AppNav username={user.username} />
      <div className="unredeemed-history-content">
        <a className="confess-back" href="/home">
          <ArrowLeft size={14} /> BACK TO OVERVIEW
        </a>
        <header className="unredeemed-history-heading">
          <div>
            <div className="app-kicker">
              <span /> KARMA ARCHIVE / UNREDEEMED
            </div>
            <p className="app-index">KARMA ENGINE / 05</p>
            <h1>
              THE WEIGHT
              <br />
              <span>REMAINS.</span>
            </h1>
            <p className="app-welcome-copy">
              Semua pengakuan yang belum menemukan aksi tinggal di sini. Pilih
              satu, biarkan orbit memilih jalan pulang, lalu kurangi bobotnya.
            </p>
          </div>
          <div className="unredeemed-history-count">
            <Leaf size={21} />
            <strong>{unredeemed.length}</strong>
            <span>
              OPEN
              <br />
              TRACES
            </span>
          </div>
        </header>
        <a className="history-redeemed-link" href="/history/redeemed">
          <span>OPEN REDEEMED HISTORY</span>
          <Leaf size={15} />
        </a>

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
          <span>
            <Leaf size={14} /> {redeemedCount} DEEDS IN THE ROOTS
          </span>
        </section>

        {unredeemed.length > 0 ? (
          <section
            className="history-orbit-list"
            aria-labelledby="unredeemed-list-title"
          >
            <div className="history-list-heading">
              <h2 id="unredeemed-list-title">UNREDEEMED HISTORY</h2>
              <span>THE SCALE REMEMBERS</span>
            </div>
            {unredeemed.map((confession) => (
              <HistoryItem
                key={confession.id}
                confession={confession}
                spinsUsed={getSpinCount(confession.id)}
                maxSpins={MAX_REDEMPTION_SPINS}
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
            <a className="app-primary-action" href="/confess">
              <span>MAKE A NEW CONFESSION</span>
            </a>
          </section>
        )}
      </div>
    </main>
  );
}
