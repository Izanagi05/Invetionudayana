import Navbar from "../components/Navbar";
import BalanceScaleHero from "../components/BalanceScaleHero";
import Forestparallaxcard from "../components/Forestparallaxcard";
import CashMindSteps from "../components/Cashmindsteps";
import ScrollFillText from "../components/ScrollFillText";
import BottomHero from "../components/BottomHero";
import MissionFeed from "../components/MissionFeed";
import HeroParallax from "../components/HeroParallax";
import PlantMascot from "../components/PlantMascot";
import PlantMascotUtama from "../components/PlantMascotUtama";
import { CustomCard } from "../components/customCard";
import { CustomButton } from "../components/customButton";
import { CustomFont } from "../components/customFont";
import RedemptionTree from "../components/RedemptionTree";
// import './Index.css';

export default function Index() {
  return (
    <div className="light relative min-h-screen font-body text-text-primary overflow-x-hidden">
      <div className="hero">
        <div className="grain-overlay" />
        <PlantMascot
          size={160}
          margin={24}
          transitionMs={750}
          sections={[
            { sectionId: "#hero", dock: "bottom-right" },
            { sectionId: "#about", dock: "bottom-left" },
            { sectionId: "#features", dock: "top-right" },
            { sectionId: "#pricing", dock: "middle-right" },
            { sectionId: "#contact", dock: "bottom-center" },
          ]}
        />
        <Navbar />


        {/* ── Hero ─────────────────────────────────────────────────────────── */}
        <div className="relative" id="hero">

          <HeroParallax />
        </div>
        <div className="relative bg- z-99" id="about">

          <svg xmlns="http://www.w3.org/2000/svg" id="Calque_2" viewBox="0 0 2732 464" fill="white" className="w-full my-[-5px]"><defs></defs><g id="Home"><path class="cls-1" d="M2731,0h1v464H0V114.75c14.31-2.61,29.28,1.72,40.46,11,2.82,2.34,8.91,10.75,10.54,11.43,5.08,2.13,17.78-.56,24.24.75,5.9,1.2,8.97,7.01,13.71,8.75.11-1.76.94-3.15,2.01-4.5,18.1-22.87,57.65-31.77,84.98-23.95,27.58,7.89,47.62,34.9,57.99,60.37l14.72-8.74c17.76-6.61,39.66-9.7,57.47-1.97,2.51,1.09,11.35,7.61,12.72,6.68,21.43-44.87,73.53-68.15,119.99-78.3,68.63-15,153.67-15.42,206.45,37.42l9.47,11.98c10.3-36.71,38.71-71.02,76.78-80.53,31.4-7.84,64.83-3.57,91.49,14.86,2.84,1.96,9.85,9.07,12.13,8.85,1.11-.11,7.27-5.29,9.53-6.56,3.97-2.22,9.58-4.98,13.97-6.02,7.08-1.68,19.59-.38,24.99-3,3.04-1.48,11.45-11.81,15.03-14.93,54.08-47.05,123.08-58.49,186.62-21.61,44.11,25.61,63.88,68.96,47.8,118.89,36.5-14.73,76.31,2.29,97.16,33.86,12.21-5.7,24.81-10.92,38.11-13.57,30.06-5.99,60.99-1.76,87.55,13.6,2.78-3.77,4.23-8.01,7.18-11.83,9.87-12.77,27.77-19.53,43.27-22.17-5.18-61.52,50.58-115.41,112.49-98.87,15.59-20.05,38.92-25.93,62.26-14.93,26.72,12.59,27.79,48.79,23.32,74,9.81,1.28,20.2,7.41,26.39,15.07,1.46,1.81,3.32,6.62,3.6,6.89,1.74,1.68,1.68-.63,2.08-1.41,3.72-7.33,5.75-14.06,10.49-21.45,27.78-43.36,74.35-47.01,119.89-30.04,56.91,21.21,63.39,72.64,40.47,123.75,15.28-4.54,39.15-1.78,44.47,15.96,17.69-18.27,40.45-18.11,62.82-9.08,23.92-36.06,63.76-34.37,96.94-11.69,30.42,20.8,36.08,52.8,20.68,85.62l13.31-7.16c26.06-10.74,53.75-7.07,79.33,2.99,33.74,13.27,60.05,39.02,68.3,75.02,6.08-8.5,11.08-17.74,17.17-26.26,29.36-41.1,71.49-73.46,121.76-84.01,49.47-10.38,109.21-2.6,153.97,20.94,4.98,2.62,19.61,13.46,22.71,14.25,2.54.65,5.23-.16,7.66.34,10.79,2.2,15.63,6.26,22.28,14.78,9.22-3.94,17.74-9.18,27.34-12.35,45.21-14.91,100.19.86,111.46,51.32,2.5,11.19,1.9,20.38,2.46,31.48.06,1.12-.65,2.74.99,2.47,8.29-19.64,31.62-21.24,49.99-16.96V0Z"></path></g></svg>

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

          <svg xmlns="http://www.w3.org/2000/svg" id="Calque_2" viewBox="0 0 2732 464" fill="white" className="w-full my-[-5px]" style={{
            color: "#ffffff",
            transform: "scaleY(-1)",
          }}><defs></defs><g id="Home"><path class="cls-1" d="M2731,0h1v464H0V114.75c14.31-2.61,29.28,1.72,40.46,11,2.82,2.34,8.91,10.75,10.54,11.43,5.08,2.13,17.78-.56,24.24.75,5.9,1.2,8.97,7.01,13.71,8.75.11-1.76.94-3.15,2.01-4.5,18.1-22.87,57.65-31.77,84.98-23.95,27.58,7.89,47.62,34.9,57.99,60.37l14.72-8.74c17.76-6.61,39.66-9.7,57.47-1.97,2.51,1.09,11.35,7.61,12.72,6.68,21.43-44.87,73.53-68.15,119.99-78.3,68.63-15,153.67-15.42,206.45,37.42l9.47,11.98c10.3-36.71,38.71-71.02,76.78-80.53,31.4-7.84,64.83-3.57,91.49,14.86,2.84,1.96,9.85,9.07,12.13,8.85,1.11-.11,7.27-5.29,9.53-6.56,3.97-2.22,9.58-4.98,13.97-6.02,7.08-1.68,19.59-.38,24.99-3,3.04-1.48,11.45-11.81,15.03-14.93,54.08-47.05,123.08-58.49,186.62-21.61,44.11,25.61,63.88,68.96,47.8,118.89,36.5-14.73,76.31,2.29,97.16,33.86,12.21-5.7,24.81-10.92,38.11-13.57,30.06-5.99,60.99-1.76,87.55,13.6,2.78-3.77,4.23-8.01,7.18-11.83,9.87-12.77,27.77-19.53,43.27-22.17-5.18-61.52,50.58-115.41,112.49-98.87,15.59-20.05,38.92-25.93,62.26-14.93,26.72,12.59,27.79,48.79,23.32,74,9.81,1.28,20.2,7.41,26.39,15.07,1.46,1.81,3.32,6.62,3.6,6.89,1.74,1.68,1.68-.63,2.08-1.41,3.72-7.33,5.75-14.06,10.49-21.45,27.78-43.36,74.35-47.01,119.89-30.04,56.91,21.21,63.39,72.64,40.47,123.75,15.28-4.54,39.15-1.78,44.47,15.96,17.69-18.27,40.45-18.11,62.82-9.08,23.92-36.06,63.76-34.37,96.94-11.69,30.42,20.8,36.08,52.8,20.68,85.62l13.31-7.16c26.06-10.74,53.75-7.07,79.33,2.99,33.74,13.27,60.05,39.02,68.3,75.02,6.08-8.5,11.08-17.74,17.17-26.26,29.36-41.1,71.49-73.46,121.76-84.01,49.47-10.38,109.21-2.6,153.97,20.94,4.98,2.62,19.61,13.46,22.71,14.25,2.54.65,5.23-.16,7.66.34,10.79,2.2,15.63,6.26,22.28,14.78,9.22-3.94,17.74-9.18,27.34-12.35,45.21-14.91,100.19.86,111.46,51.32,2.5,11.19,1.9,20.38,2.46,31.48.06,1.12-.65,2.74.99,2.47,8.29-19.64,31.62-21.24,49.99-16.96V0Z"></path></g></svg>

        </div>
        <div className="scroltext-section">
        </div>
        <section className="hero-section" id="features">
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

      <section className="about-section" id="pricing">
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
      <CustomCard
  nama="SHALAT TAHAJUD"
  poin={200}
  side="tebusan"
  rotation={3}
  scale={0.7}
/>
<PlantMascotUtama />
<CustomFont
  as="h1"
  size="clamp(32px, 5vw, 72px)"
>
  ENVIRONMENTAL KARMA
</CustomFont>
<CustomButton
  name="RESET KARMA"
  onClick={() => {
    console.log("reset");
     variant="primary"
  }}
/>
<RedemptionTree />
      <BottomHero />
      <div className="grid grid-cols-12">
        <div className="col-span-6">
        </div>
        <div className="col-span-6">
          p
        </div>
      </div>
      
      <div className="tutor-section">
        <CashMindSteps />
      </div>
      <div className="mision-section">
        <MissionFeed />
      </div>
    </div>
  );
}
