import { useCallback, useState } from "react";
import OptionWheel from "./OptionWheel";
import rainforestImage from "../assets/karma-rainforest.jpg";

const STORIES = [
  {
    label: "VISI & MISI",
    eyebrow: "01 / A SHARED DIRECTION",
    title: <>A lighter life,<br /><em>lived honestly.</em></>,
    body: "Karma Bumi is built for people who want to see their everyday impact clearly, then turn awareness into a practical act of care.",
    points: ["Awareness without shame", "Small actions that compound", "A more reciprocal relationship with Earth"],
  },
  {
    label: "MENGAPA KAMI ADA",
    eyebrow: "02 / WHY KARMA BUMI",
    title: <>Because intention<br /><em>needs a ritual.</em></>,
    body: "Environmental care often feels too large to start. We make it personal: name the habit, understand the weight, and choose what you can return.",
    points: ["No moral lecture", "A moment to reflect", "One clear next step"],
  },
  {
    label: "DIBALIK KARMA BUMI",
    eyebrow: "03 / THE LAND WE BORROW",
    title: <>The forest never<br /><em>stops giving.</em></>,
    body: "This is the quiet reminder behind every interaction: the things we take are real, and so are the ways we can give back.",
    image: true,
  },
  {
    label: "THE CONFESSION ENGINE",
    eyebrow: "04 / HOW IT WORKS",
    title: <>Name it. Weigh it.<br /><em>Return it.</em></>,
    body: "Karma Bumi turns a familiar habit into a reflection, a visible impact, and an achievable act of repair.",
    points: ["Confess a habit", "See its environmental weight", "Choose a restorative action"],
  },
  {
    label: "THE RETURN LOOP",
    eyebrow: "05 / A PRACTICE, NOT A PROMISE",
    title: <>Better marks,<br /><em>made daily.</em></>,
    body: "The goal is not perfection. It is noticing, returning, and coming back tomorrow with a little more care than before.",
    points: ["Reflect", "Repair", "Repeat"],
  },
];
const STORY_LABELS = STORIES.map((story) => story.label);

export default function KarmaActionWheel() {
  const [active, setActive] = useState(0);
  const story = STORIES[active];
  const handleChange = useCallback((index: number) => setActive(index), []);

  return (
    <section className="karma-action-section" aria-label="Pilih aksi kecil untuk Bumi">
      <div className="karma-action-orb" aria-hidden="true" />
      <div className="karma-action-copy" aria-live="polite">
        <div className="karma-action-content" key={story.label}>
          <span className="karma-action-kicker">{story.eyebrow}</span>
          <h2>{story.title}</h2>
          <p className="karma-action-detail">{story.body}</p>
          {story.image ? (
            <figure className="karma-action-image">
              <img src={rainforestImage} alt="Kanopi hutan yang menjadi pengingat hubungan manusia dengan Bumi" />
              <figcaption>WE ARE VISITORS IN A LIVING SYSTEM.</figcaption>
            </figure>
          ) : (
            <ul className="karma-action-points">
              {story.points?.map((point) => <li key={point}>{point}</li>)}
            </ul>
          )}
        </div>
      </div>
      <div className="karma-action-wheel-wrap">
        <span className="karma-action-wheel-label">EXPLORE KARMA BUMI</span>
        <OptionWheel
          items={STORY_LABELS}
          defaultSelected={0}
          onChange={handleChange}
          side="right"
          fontSize={2.1}
          spacing={1.45}
          curve={0.95}
          tilt={6}
          blur={1.8}
          fade={0.22}
          smoothing={200}
          inset={32}
          draggable
          className="karma-action-wheel"
        />
      </div>
    </section>
  );
}
