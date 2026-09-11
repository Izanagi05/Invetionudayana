import {
  ArrowLeft,
  ArrowRight,
  Check,
  Leaf,
  Sprout,
  TreePine,
} from "lucide-react";
import { useState } from "react";
import AppNav from "../../components/AppNav";
import { getCurrentUser } from "../../lib/auth";
import { getRedemptions } from "../../lib/redemptions";
import TreeAchievement from "./TreeAchievement";
import {
  getTreeHistory,
  getTreeProgress,
  REDEMPTIONS_PER_TREE,
  syncTreeHistory,
  type CompletedTree,
} from "./logic";
import TreeVisual from "./TreeVisual";

const STAGE_LABELS = {
  seed: "SEED",
  sprout: "SPROUT",
  young: "YOUNG TREE",
  mature: "MATURE TREE",
} as const;

export default function Tree() {
  const user = getCurrentUser();
  const username = user?.username;
  const redemptions = username ? getRedemptions(username) : [];
  const progress = getTreeProgress(redemptions);

  const [completedTrees] = useState<CompletedTree[]>(() =>
    username
      ? syncTreeHistory(username, progress.redeemedCount)
      : getTreeHistory(""),
  );

  if (!user) {
    window.location.assign("/login");
    return null;
  }

  const nextStage =
    progress.progress >= REDEMPTIONS_PER_TREE - 1
      ? "TREE COMPLETED"
      : STAGE_LABELS[
          progress.progress === 0
            ? "sprout"
            : progress.progress === 1
              ? "young"
              : "mature"
        ];
  const progressLabel =
    progress.progress === 0
      ? `1 redeemed sin awakens the ${nextStage.toLowerCase()}`
      : `${REDEMPTIONS_PER_TREE - progress.progress} more redeemed sin${REDEMPTIONS_PER_TREE - progress.progress === 1 ? "" : "s"} until the next growth`;

  return (
    <main className="app-page tree-page">
      <div className="app-grain" aria-hidden="true" />
      <AppNav username={user.username} />
      <div className="tree-page-content">
        <a className="confess-back" href="/home">
          <ArrowLeft size={14} /> BACK TO OVERVIEW
        </a>
        <header className="tree-page-heading">
          <div>
            <div className="app-kicker">
              <span /> GROWTH SYSTEM / LIVING ARCHIVE
            </div>
            <p className="app-index">KARMA ENGINE / 07</p>
            <h1>
              GROW WHAT
              <br />
              <span>YOU REDEEM.</span>
            </h1>
            <p className="app-welcome-copy">
              Setiap dosa yang ditebus menanam satu bagian baru. Tidak ada
              reset. Hanya akar yang semakin dalam dan ruang baru untuk tumbuh.
            </p>
          </div>
          <div className="tree-count-mark">
            <TreePine size={20} />
            <strong>{completedTrees.length}</strong>
            <span>
              COMPLETED
              <br />
              TREES
            </span>
          </div>
        </header>

        <section
          className="tree-current-stage"
          aria-labelledby="tree-current-title"
        >
          <div className="tree-stage-copy">
            <div className="tree-stage-kicker">
              <Sprout size={15} /> TREE{" "}
              {String(completedTrees.length + 1).padStart(2, "0")} / IN PROGRESS
            </div>
            <h2 id="tree-current-title">
              {STAGE_LABELS[progress.stage]}
              <br />
              <em>IN THE MAKING.</em>
            </h2>
            <p>
              {progress.redeemedCount === 0
                ? "Belum ada redemption yang menyentuh tanah. Satu langkah kecil akan membuka kehidupan pertama."
                : `${progress.progress} of ${REDEMPTIONS_PER_TREE} redeemed sins have become part of this tree.`}
            </p>
            <div className="tree-stage-progress">
              <div>
                <span>GROWTH TO NEXT STAGE</span>
                <strong>{progress.progressPercent}%</strong>
              </div>
              <i>
                <em style={{ width: `${progress.progressPercent}%` }} />
              </i>
              <small>{progressLabel}</small>
            </div>
            <a
              className="tree-action-link"
              href={
                progress.redeemedCount === 0 ? "/history" : "/history/redeemed"
              }
            >
              <span>
                {progress.redeemedCount === 0
                  ? "FIND A SIN TO REDEEM"
                  : "VISIT THE ROOTS"}
              </span>
              <ArrowRight size={15} />
            </a>
          </div>
          <div className="tree-stage-visual">
            <TreeVisual stage={progress.stage} />
            <div className="tree-stage-tag">
              <Leaf size={13} /> {progress.redeemedCount} REDEEMED SINS
            </div>
          </div>
        </section>

        <section className="tree-stages-guide" aria-label="Tree growth stages">
          <div className="tree-guide-heading">
            <div>
              <p className="app-kicker">
                <span /> THE GROWTH CYCLE
              </p>
              <h2>ONE DEED AT A TIME.</h2>
            </div>
            <span>4 DEEDS / TREE</span>
          </div>
          <div className="tree-stage-steps">
            {(["seed", "sprout", "young", "mature"] as const).map(
              (stage, index) => (
                <div
                  className={`tree-stage-step ${progress.progress >= index + 1 ? "is-grown" : ""}`}
                  key={stage}
                >
                  <span>
                    {progress.progress >= index + 1 ? (
                      <Check size={13} />
                    ) : (
                      String(index + 1).padStart(2, "0")
                    )}
                  </span>
                  <strong>{STAGE_LABELS[stage]}</strong>
                </div>
              ),
            )}
          </div>
        </section>

        {completedTrees.length > 0 && (
          <section
            className="tree-achievements"
            aria-labelledby="tree-achievements-title"
          >
            <div className="tree-guide-heading">
              <div>
                <p className="app-kicker">
                  <span /> COLLECTED ROOTS
                </p>
                <h2 id="tree-achievements-title">THE FOREST REMEMBERS.</h2>
              </div>
              <span>{completedTrees.length} COMPLETED</span>
            </div>
            <div className="tree-achievement-list">
              {completedTrees
                .slice()
                .reverse()
                .map((tree) => (
                  <TreeAchievement tree={tree} key={tree.id} />
                ))}
            </div>
          </section>
        )}

        <section className="tree-footer-note">
          <Check size={15} />
          <span>
            YOUR GROWTH STAYS IN THIS BROWSER.
            <br />
            <b>THE NEXT TREE IS ALREADY WAITING.</b>
          </span>
        </section>
      </div>
    </main>
  );
}
