import { ArrowRight, Leaf, Plus, Scale } from "lucide-react";
import AppNav from "../components/AppNav";
import FeatureRail from "../components/FeatureRail";
import KarmaHistory from "../components/KarmaHistory";
import KarmaScoreCard from "../components/KarmaScoreCard";
import KarmaTree from "../components/KarmaTree";
import { KARMA_SUMMARY } from "../data/karma";
import { getCurrentUser } from "../lib/auth";

export default function Home() {
  const user = getCurrentUser();

  if (!user) {
    window.location.assign("/login");
    return null;
  }

  return (
    <main className="app-page">
      <div className="app-grain" aria-hidden="true" />
      <AppNav username={user.username} />
      <div className="app-content">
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

        <section className="app-dashboard-grid" aria-label="Karma overview">
          <div className="app-main-column">
            <KarmaScoreCard score={68} username={user.username} />
            <section
              className="confess-card"
              id="confess"
              aria-labelledby="confess-heading"
            >
              <div className="confess-card-copy">
                <div className="panel-kicker">
                  <span /> THE FIRST MOVE
                </div>
                <h2 id="confess-heading">
                  WHAT WEIGHS
                  <br />
                  <em>ON YOU?</em>
                </h2>
                <p>
                  Everyday choices are easier to face when they have a name. The
                  confession room opens next.
                </p>
                <a className="app-primary-action" href="/confess">
                  <span>
                    <Plus size={16} /> START A CONFESSION
                  </span>
                  <ArrowRight size={16} />
                </a>
              </div>
              <div className="confess-orbit" aria-hidden="true">
                <div className="confess-orbit-line" />
                <div className="confess-orbit-dot">
                  <Leaf size={18} />
                </div>
              </div>
            </section>
          </div>
          <div className="app-side-column">
            <KarmaTree progress={42} />
            <section className="summary-card" aria-labelledby="summary-heading">
              <div className="panel-heading-row">
                <div>
                  <div className="panel-kicker">
                    <span /> KARMA BREAKDOWN
                  </div>
                  <h2 id="summary-heading">WHAT IS TIPPING IT?</h2>
                </div>
                <span className="summary-total">83 PTS</span>
              </div>
              <div className="summary-list">
                {KARMA_SUMMARY.map((item) => (
                  <div className="summary-row" key={item.label}>
                    <div>
                      <span>{item.label}</span>
                      <strong>{item.value}</strong>
                    </div>
                    <div className="summary-bar">
                      <i
                        style={{
                          width: `${(item.value / 30) * 100}%`,
                          backgroundColor: item.color,
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
              <p className="summary-note">
                Most of the current weight comes from energy and transport.
              </p>
            </section>
          </div>
        </section>

        <section className="app-lower-grid">
          <KarmaHistory />
          <FeatureRail />
        </section>
      </div>
    </main>
  );
}
