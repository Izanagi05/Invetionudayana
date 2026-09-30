import type { ReactNode } from "react";
import { ArrowLeft, Scale } from "lucide-react";

interface AuthShellProps {
  mode: "login" | "register";
  children: ReactNode;
}

export default function AuthShell({ mode, children }: AuthShellProps) {
  const isRegister = mode === "register";

  return (
    <main className="auth-page">
      <div className="auth-grain" aria-hidden="true" />
      <header className="auth-header">
        <a className="auth-brand" href="/" aria-label="Karma Bumi home" style={{ display: "inline-flex", alignItems: "center", gap: "8px" }}>
          <img src="/Logo/Logo_KarmaBumi.png" alt="Karma Bumi Logo" style={{ height: "24px", width: "auto" }} />
          <span>KARMA BUMI</span>
        </a>
        <a
          className="auth-back"
          href="/"
          aria-label="Kembali ke Beranda"
          title="Kembali ke Beranda"
          style={{ padding: "8px 12px", width: "36px", height: "36px", display: "flex", alignItems: "center", justifyContent: "center", borderRadius: "9999px" }}
        >
          <ArrowLeft size={16} />
        </a>
      </header>

      <div className="auth-layout">
        <section className="auth-intro" aria-labelledby="auth-title">
          <div className="auth-kicker">
            <span className="auth-kicker-line" />
            <span>KARMA ENGINE / ACCESS NODE 01</span>
          </div>
          <p className="auth-index">0{isRegister ? "1" : "2"} / 02</p>
          <h1 id="auth-title" className="auth-title">
            {isRegister ? (
              <>
                START YOUR <span>KARMA</span> JOURNEY.
              </>
            ) : (
              <>
                WELCOME BACK, <span>SINNER.</span>
              </>
            )}
          </h1>
          <p className="auth-intro-copy">
            {isRegister
              ? "Build your anonymous karma record. No lectures. Just a clearer view of what your choices leave behind."
              : "The scale remembers the door you opened. Step back in when you are ready to face the weight."}
          </p>
          <div className="auth-mark" aria-hidden="true">
            <span className="auth-mark-beam" />
            <span className="auth-mark-orb" />
            <span className="auth-mark-caption">WEIGH YOUR WAY FORWARD</span>
          </div>
        </section>

        <section
          className="auth-form-panel"
          aria-label={isRegister ? "Create account" : "Log in"}
        >
          <div className="auth-form-heading">
            <span>{isRegister ? "NEW CONFESSION" : "RETURNING SOUL"}</span>
            <span>LOCAL PROTOTYPE</span>
          </div>
          {children}
        </section>
      </div>
    </main>
  );
}
