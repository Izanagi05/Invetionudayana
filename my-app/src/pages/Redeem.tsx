import { useEffect, useState } from "react";
import { ArrowLeft, Check, Leaf } from "lucide-react";
import AppNav from "../components/AppNav";
import RedemptionCard, {
  type RedemptionFlow,
} from "../components/app/RedemptionCard";
import RedemptionWheel from "../components/app/RedemptionWheel";
import { getCurrentUser } from "../lib/auth";
import { getConfessions } from "../lib/confessions";
import {
  completeRedemption,
  getRedeemableConfessions,
  getRedemptions,
  getSpinCount,
  MAX_REDEMPTION_SPINS,
  recordSpin,
  REDEMPTION_ACTIONS,
  type Redemption,
  type RedemptionAction,
} from "../lib/redemptions";
import { recordTreeGrowth, syncTreeHistory } from "../app/tree/logic";

function getRequestedConfessionId() {
  return new URLSearchParams(window.location.search).get("confession");
}

export default function Redeem() {
  const user = getCurrentUser();
  const [selectedConfessionId, setSelectedConfessionId] = useState(
    getRequestedConfessionId(),
  );
  const [selectedAction, setSelectedAction] = useState<RedemptionAction | null>(
    null,
  );
  const [flow, setFlow] = useState<RedemptionFlow | "idle">("idle");
  const [proofFile, setProofFile] = useState<File | null>(null);
  const [checkingProgress, setCheckingProgress] = useState(0);
  const [completedRedemption, setCompletedRedemption] =
    useState<Redemption | null>(null);
  const [, setRefreshKey] = useState(0);
  const pendingConfessions = user
    ? getRedeemableConfessions(user.username)
    : [];
  const allConfessions = user ? getConfessions(user.username) : [];
  const currentConfession =
    pendingConfessions.find((item) => item.id === selectedConfessionId) ??
    pendingConfessions[0] ??
    null;
  const currentSpinCount = currentConfession
    ? getSpinCount(currentConfession.id)
    : 0;
  const redeemedHistory = user ? getRedemptions(user.username) : [];

  if (!user) {
    window.location.assign("/login");
    return null;
  }

  const handleResult = (action: RedemptionAction) => {
    setSelectedAction(action);
    setCompletedRedemption(null);
    setProofFile(null);
    setCheckingProgress(0);
    setFlow("proof");
  };

  const completeVerifiedRedemption = () => {
    if (!user || !currentConfession || !selectedAction) return;
    const redemption = completeRedemption({
      username: user.username,
      confession: currentConfession,
      action: selectedAction,
    });
    const redeemedCount = getRedemptions(user.username).length;
    syncTreeHistory(user.username, redeemedCount);
    recordTreeGrowth(user.username, redeemedCount);
    setCompletedRedemption(redemption);
    setSelectedAction(null);
    setProofFile(null);
    setFlow("completed");
    setRefreshKey((key) => key + 1);
  };

  const handleSubmitProof = () => {
    if (!proofFile || !selectedAction || !currentConfession) return;
    setCheckingProgress(4);
    setFlow("checking");
  };

  const handleTryAgain = () => {
    setProofFile(null);
    setCheckingProgress(0);
    setFlow("proof");
  };

  useEffect(() => {
    if (flow !== "checking") return;

    const progressTimer = window.setInterval(() => {
      setCheckingProgress((progress) => Math.min(progress + 8, 94));
    }, 180);
    const outcomeTimer = window.setTimeout(() => {
      window.clearInterval(progressTimer);
      const isRejected = Math.random() < 0.15;

      if (isRejected) {
        setCheckingProgress(0);
        setFlow("rejected");
        return;
      }

      setCheckingProgress(100);
      setFlow("verified");
    }, 2200);

    return () => {
      window.clearInterval(progressTimer);
      window.clearTimeout(outcomeTimer);
    };
  }, [flow]);

  useEffect(() => {
    if (flow !== "verified") return;

    const completionTimer = window.setTimeout(completeVerifiedRedemption, 800);
    return () => window.clearTimeout(completionTimer);
  }, [flow, currentConfession, selectedAction]);

  return (
    <main className="app-page redeem-page">
      <div className="app-grain" aria-hidden="true" />
      <AppNav username={user.username} />
      <div className="redeem-content">
        <a className="confess-back" href="/home">
          <ArrowLeft size={14} /> BACK TO OVERVIEW
        </a>
        <header className="redeem-heading">
          <div>
            <div className="app-kicker">
              <span /> REDEMPTION ROOM / ACTION 02
            </div>
            <p className="app-index">KARMA ENGINE / 03</p>
            <h1>
              TURN WEIGHT
              <br />
              <span>INTO ROOTS.</span>
            </h1>
            <p className="app-welcome-copy">
              Dosa tidak hilang dengan dramatis. Ia mengecil sedikit demi
              sedikit, lewat aksi yang benar-benar dilakukan.
            </p>
          </div>
          <div className="redeem-deed-count">
            <Leaf size={22} />
            <strong>{redeemedHistory.length}</strong>
            <span>
              DEEDS
              <br />
              COMPLETED
            </span>
          </div>
        </header>

        {pendingConfessions.length > 0 ? (
          <>
            <section
              className="redeem-selection"
              aria-label="Choose confession to redeem"
            >
              <div className="redeem-section-label">
                <span>CHOOSE A CONFESSION</span>
                <small>
                  {pendingConfessions.length} WAITING FOR REDEMPTION
                </small>
              </div>
              <div className="redeem-confession-tabs">
                {pendingConfessions.map((confession) => (
                  <button
                    className={
                      currentConfession?.id === confession.id ? "is-active" : ""
                    }
                    type="button"
                    key={confession.id}
                    onClick={() => {
                      setSelectedConfessionId(confession.id);
                      setSelectedAction(null);
                      setCompletedRedemption(null);
                      setProofFile(null);
                      setCheckingProgress(0);
                      setFlow("idle");
                    }}
                  >
                    <span>{confession.categoryLabel}</span>
                    <strong>+{confession.karmaDebt}</strong>
                  </button>
                ))}
              </div>
            </section>
            <div className="redeem-stage">
              <RedemptionWheel
                key={currentConfession?.id ?? "empty-redemption-wheel"}
                actions={REDEMPTION_ACTIONS}
                onResult={handleResult}
                initialSpinCount={currentSpinCount}
                maxSpins={MAX_REDEMPTION_SPINS}
                isLocked={flow !== "idle" && flow !== "completed"}
                onSpin={() => {
                  if (currentConfession) recordSpin(currentConfession.id);
                }}
              />
              {selectedAction && currentConfession && (
                <RedemptionCard
                  confession={currentConfession}
                  action={selectedAction}
                  flow={flow === "idle" ? "proof" : flow}
                  proofFile={proofFile}
                  checkingProgress={checkingProgress}
                  onProofSelect={setProofFile}
                  onSubmitProof={handleSubmitProof}
                  onTryAgain={handleTryAgain}
                />
              )}
              {completedRedemption && (
                <div className="redemption-success" role="status">
                  <Check size={15} /> MISSION COMPLETED · +
                  {completedRedemption.karmaRecovered} karma moved into the
                  roots.
                </div>
              )}
            </div>
          </>
        ) : (
          <section
            className="redeem-empty"
            aria-labelledby="empty-redeem-title"
          >
            <Leaf size={28} />
            <h2 id="empty-redeem-title">THE SCALE IS QUIET.</h2>
            <p>
              {allConfessions.length > 0
                ? "Semua confession yang tersimpan sudah punya langkah penebusan. Tree of Life sedang tumbuh."
                : "Belum ada confession yang bisa ditebus. Setiap pohon dimulai dari satu pengakuan."}
            </p>
            <a
              className="app-primary-action"
              href={allConfessions.length > 0 ? "/home#redeem" : "/confess"}
            >
              <span>
                {allConfessions.length > 0
                  ? "RETURN TO OVERVIEW"
                  : "MAKE A CONFESSION"}
              </span>
            </a>
          </section>
        )}
        {redeemedHistory.length > 0 && (
          <section
            className="redeemed-history"
            aria-labelledby="redeemed-history-title"
          >
            <div className="redeem-section-label">
              <span id="redeemed-history-title">REDEEMED HISTORY</span>
              <small>THE ROOTS REMEMBER</small>
            </div>
            <div className="redeemed-list">
              {redeemedHistory.map((item) => (
                <div className="redeemed-item" key={item.id}>
                  <span className="redeemed-check">
                    <Check size={13} />
                  </span>
                  <div>
                    <strong>{item.actionLabel}</strong>
                    <small>{item.confession}</small>
                  </div>
                  <b>-{item.karmaRecovered}</b>
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
    </main>
  );
}
