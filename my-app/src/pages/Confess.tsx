import { useState } from "react";
import { ArrowLeft, ArrowRight, Feather, Scale } from "lucide-react";
import AppNav from "../components/AppNav";
import ConfessionResult from "../components/ConfessionResult";
import {
  CONFESSION_CATEGORIES,
  createConfession,
  type Confession,
} from "../lib/confessions";
import { getCurrentUser } from "../lib/auth";

const MAX_CUSTOM_LENGTH = 140;

export default function Confess() {
  const user = getCurrentUser();
  const [result, setResult] = useState<Confession | null>(null);

  if (!user) {
    window.location.assign("/login");
    return null;
  }

  const reset = () => {
    setResult(null);
  };

  return (
    <main className="app-page confess-page">
      <div className="app-grain" aria-hidden="true" />
      <AppNav username={user.username} />
      <div className="confess-content">
        <a className="confess-back" href="/home">
          <ArrowLeft size={14} /> BACK TO OVERVIEW
        </a>
        <div className="confess-layout">
          <section className="confess-intro" aria-labelledby="confess-title">
            <div className="app-kicker">
              <span /> CONFESSION ROOM / INPUT 01
            </div>
            <p className="app-index">KARMA ENGINE / 02</p>
            <h1 id="confess-title">
              NAME THE
              <br />
              <span>WEIGHT.</span>
            </h1>
            <p className="app-welcome-copy">
              Tidak ada pengadilan di sini. Cukup satu pilihan jujur untuk
              melihat seberapa berat kebiasaanmu hari ini.
            </p>
            <div className="confess-scale-mark" aria-hidden="true">
              <Scale size={32} />
              <div>
                <span>THE SCALE IS LISTENING</span>
                <strong>NO LECTURES / JUST KARMA</strong>
              </div>
            </div>
          </section>

          <section
            className="confess-form-wrap"
            aria-label="Create a confession"
          >
            {result ? (
              <ConfessionResult confession={result} onReset={reset} />
            ) : (
              <ConfessionForm
                username={user.username}
                onSubmit={(confession) => setResult(confession)}
              />
            )}
          </section>
        </div>
      </div>
    </main>
  );
}

interface ConfessionFormProps {
  username: string;
  onSubmit: (confession: Confession) => void;
}

function ConfessionForm({ username, onSubmit }: ConfessionFormProps) {
  const [selectedId, setSelectedId] = useState("");
  const [customText, setCustomText] = useState("");
  const [error, setError] = useState("");

  const submit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const selectedCategory = CONFESSION_CATEGORIES.find(
      (category) => category.id === selectedId,
    );
    if (!selectedCategory) {
      setError(
        "Pilih satu dosa dulu. Timbangannya butuh sesuatu untuk ditimbang.",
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
    onSubmit(
      createConfession({
        username,
        category: selectedCategory,
        customText,
      }),
    );
  };

  return (
    <form className="confess-form" onSubmit={submit}>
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
  );
}
