import Navbar from "../components/Navbar";
import BalanceScaleHero from "../components/BalanceScaleHero";
import Forestparallaxcard from "../components/Forestparallaxcard";
import CashMindSteps from "../components/Cashmindsteps";
import ScrollFillText from "../components/ScrollFillText";
import ScrollExpand from "../components/ScrollExpand";
import KarmaActionWheel from "../components/KarmaActionWheel";
import BottomHero from "../components/BottomHero";
// import './Index.css';

export default function Index() {
  return (
    <div className="relative min-h-screen font-body text-text-primary overflow-x-clip">
      <div className="hero">
        <div className="grain-overlay" />
        <Navbar />

        {/* ── Hero ─────────────────────────────────────────────────────────── */}
        <section className="hero-section">
          {/* Left column */}
          <div className="hero-copy">
            <div className="hero-eyebrow">
              <span className="hero-eyebrow-line" />
              <span className="hero-eyebrow-text">
                ENVIRONMENTAL KARMA ENGINE — V.01
              </span>
            </div>

            <h1 className="hero-headline text-headline-xl">
              HOW <span className="accent">HEAVY</span>
              <br />
              IS YOUR
              <br />
              ENVIRONMENTAL
              <br /> <span className="accent">KARMA?</span>
            </h1>

            <p className="hero-body">
              Every choice leaves a weight. We track the environmental cost of
              your daily habits — from showers to plastic bags — and put it on
              the scale. Face your impact. Balance it.
            </p>

            <div className="flex flex-wrap gap-3 sm:gap-4">
              <a href="/register" className="hero-cta btn-primary">
                CONFESS YOUR SINS
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 14 14"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                >
                  <path
                    d="M2 7h10M8 3l4 4-4 4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </a>

              <a href="#confess" className="hero-cta-bottom btn-secondary">
                HOW IT WORKS
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 14 14"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                >
                  <path
                    d="M7 2v10M3 8l4 4 4-4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </a>
            </div>
          </div>

          {/* Right column — scale */}
          <div className="hero-scale">
            <BalanceScaleHero />
          </div>
        </section>

        {/* other sections go here */}
      </div>
      <div className="scroltext-section">
        <ScrollFillText
          height={80}
          scrollRoom={120}
          eyebrow="ABOUT"
          lines={[
            "Powered by intelligent insights,",
            "CashMind monitors every financial flow",
            "across your accounts — helping you",
            "save smarter, spend wiser,",
            "and take full control of your financial future.",
          ]}
        />
      </div>{" "}
      <ScrollExpand
        useWindowScroll
        scrollDistance={1.35}
        holdDistance={0}
        smoothing={0.1}
      >
        <p className="karma-scroll-message">
          What we take from the Earth always leaves something behind. Karma
          Bumi turns everyday choices into actions that give back.
        </p>
      </ScrollExpand>
      <section className="about-section">
        <div className="grid grid-cols-1 items-center gap-10 md:grid-cols-12 md:gap-4">
          <div className="col-span-1 min-w-0 md:col-span-6">
            <Forestparallaxcard />
          </div>
          <div className="col-span-1 flex min-w-0 items-center md:col-span-6">
            <div className="max-w-2xl">
              <h1 className="hero-headline text-headline-lg">
                WE DON'T JUDGE.
                <br />
                <span className="accent">THE SCALE DOES.</span>
              </h1>
              <p className="hero-body mt-4">
                Karma Bumi turns everyday environmental habits into an
                interactive confession experience. Instead of another lecture
                about saving the planet, you get a scale, a score, and a chance
                to make things right.
              </p>
            </div>
          </div>
        </div>
      </section>
      <KarmaActionWheel />
      <BottomHero />
      <div className="tutor-section">
        <CashMindSteps />
      </div>
    </div>
  );
}
