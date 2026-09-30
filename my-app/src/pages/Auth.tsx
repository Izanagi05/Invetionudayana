import { useState, type FormEvent } from "react";
import {
  Ripple,
  AnimatedForm,
  BoxReveal,
} from "../components/ui/modern-animated-sign-in";
import PlantMascotUtama from "../components/PlantMascotUtama";
import {
  Scale,
  ArrowLeft,
  Check,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { loginUser, registerUser } from "../lib/auth";
import SEO from "@/components/SEO";
import { SEO_CONFIG } from "@/seo/seoConfig";

interface AuthProps {
  mode: "login" | "register";
}

type FieldErrors = Record<string, string>;

function goTo(path: string) {
  window.location.assign(path);
}

function validateEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export default function Auth({ mode: initialMode }: AuthProps) {
  const [currentMode, setCurrentMode] = useState<"login" | "register">(initialMode);

  // Login form state
  const [loginUsername, setLoginUsername] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [remember, setRemember] = useState(true);
  const [loginErrors, setLoginErrors] = useState<FieldErrors>({});
  const [loginSubmitting, setLoginSubmitting] = useState(false);

  // Register form state
  const [regUsername, setRegUsername] = useState("");
  const [regEmail, setRegEmail] = useState("");
  const [regPassword, setRegPassword] = useState("");
  const [regConfirmation, setRegConfirmation] = useState("");
  const [regErrors, setRegErrors] = useState<FieldErrors>({});
  const [regMessage, setRegMessage] = useState("");
  const [regSubmitting, setRegSubmitting] = useState(false);

  // Seamless in-page mode switch (no page reload)
  const switchMode = (target: "login" | "register") => {
    if (target === currentMode) return;
    setCurrentMode(target);
    window.history.replaceState(null, "", target === "login" ? "/login" : "/register");
    setLoginErrors({});
    setRegErrors({});
    setRegMessage("");
  };

  // Submit Login
  const handleLoginSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const nextErrors: FieldErrors = {};
    if (!loginUsername.trim()) nextErrors.username = "Username wajib diisi.";
    if (!loginPassword) nextErrors.password = "Password wajib diisi.";

    setLoginErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setLoginSubmitting(true);
    const result = loginUser(loginUsername, loginPassword, remember);
    if (!result.ok) {
      setLoginErrors({ form: result.error ?? "Username atau password belum cocok." });
      setLoginSubmitting(false);
      return;
    }

    // Success redirect to dashboard/home
    window.setTimeout(() => goTo("/home"), 400);
  };

  // Submit Register
  const handleRegisterSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const nextErrors: FieldErrors = {};

    if (regUsername.trim().length < 3)
      nextErrors.username = "Username minimal 3 karakter.";
    if (!validateEmail(regEmail))
      nextErrors.email = "Format email tidak valid.";
    if (regPassword.length < 8)
      nextErrors.password = "Password minimal 8 karakter.";
    if (regConfirmation !== regPassword)
      nextErrors.confirmation = "Konfirmasi password belum cocok.";

    setRegErrors(nextErrors);
    setRegMessage("");
    if (Object.keys(nextErrors).length > 0) return;

    setRegSubmitting(true);
    const result = registerUser({
      username: regUsername,
      email: regEmail,
      password: regPassword,
    });

    if (!result.ok) {
      setRegErrors({
        username: result.error ?? "Akun ini tidak dapat dibuat.",
      });
      setRegSubmitting(false);
      return;
    }

    setRegMessage("Akun berhasil dibuat! Silakan masuk dengan akun barumu.");
    setRegSubmitting(false);

    // Automatically transition to login form on the same page
    window.setTimeout(() => {
      setLoginUsername(regUsername);
      setLoginPassword("");
      switchMode("login");
    }, 700);
  };

  return (
    <>
     <SEO
        title={SEO_CONFIG.login.title}
        description={SEO_CONFIG.login.description}
        canonicalPath={SEO_CONFIG.login.canonicalPath}
      />
      <div className="relative min-h-screen w-full bg-[#d2ebde] text-[#203028] flex flex-col justify-between overflow-x-hidden selection:bg-[#4e9b7c] selection:text-[#f8f6ea]">
      {/* ── Top Navigation Bar ───────────────────────────────────────────── */}
      <header className="relative z-30 flex items-center justify-between px-6 py-4 md:px-12">
        <a
          href="/"
          className="group inline-flex items-center gap-2.5 rounded-full border-2 border-[#4e9b7c]/40 bg-[#f8f6ea] px-3.5 py-1.5 font-display text-sm font-black tracking-wider text-[#203028] shadow-[0_3px_0_#34735a] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#4e9b7c] hover:bg-[#dcf2eb]"
        >
          <img
            src="/Logo/Logo_KarmaBumi.png"
            alt="Karma Bumi Logo"
            className="h-6 w-auto object-contain shrink-0"
          />
          <span>KARMA BUMI</span>
        </a>

        <a
          href="/"
          className="inline-flex items-center justify-center w-10 h-10 rounded-full border-2 border-[#4e9b7c]/40 bg-[#f8f6ea] text-[#203028] shadow-[0_3px_0_#34735a] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#dcf2eb] hover:border-[#34735a] active:translate-y-0.5 active:shadow-[0_1px_0_#34735a] cursor-pointer"
          aria-label="Kembali ke Beranda"
          title="Kembali ke Beranda"
        >
          <ArrowLeft className="h-5 w-5 text-[#203028]" />
        </a>
      </header>

      {/* ── Main Layout: Mascot on Left + Animated Form on Right ─────────── */}
      <main className="relative z-10 flex-1 grid grid-cols-1 lg:grid-cols-12 items-center gap-8 lg:gap-14 px-4 sm:px-8 md:px-12 py-4 sm:py-6 max-w-6xl mx-auto w-full">
        {/* ── Left Column: Interactive Sprout Mascot (PlantMascotUtama) ───── */}
        <div className="hidden lg:flex lg:col-span-6 relative min-h-[560px] w-full flex-col items-center justify-center overflow-hidden">
          {/* Ripple ambient rings */}
          <Ripple mainCircleSize={150} mainCircleOpacity={0.25} numCircles={6} />

          {/* Sprout Habitat Container */}
          <div className="relative z-10 flex flex-col items-center text-center">
            {/* Interactive Speech Bubble */}
            <motion.div
              key={currentMode}
              initial={{ opacity: 0, y: -6, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              className="relative mb-3 rounded-2xl border-2 border-[#4e9b7c]/40 bg-[#f8f6ea] px-5 py-2.5 shadow-[0_3px_0_#34735a] text-center max-w-xs"
            >
              <div className="flex items-center justify-center gap-1.5 text-[10px] font-black tracking-widest text-[#34735a] uppercase mb-0.5">
                <Sparkles className="h-3 w-3 text-[#f5a623]" />
                <span>Pesan dari Sprout</span>
              </div>
              <p className="text-xs font-bold text-[#203028] leading-relaxed">
                {currentMode === "login"
                  ? "“Halo lagi! Arahkan kursormu ke aku atau masuk untuk melihat pohon karmamu.” 🌱"
                  : "“Wah, pejuang baru! Yuk daftar akun anonim biar kita bisa rawat bumi bareng.” ✨"}
              </p>
              {/* Bubble pointer caret */}
              <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-0 h-0 border-l-[6px] border-l-transparent border-r-[6px] border-r-transparent border-t-[7px] border-t-[#4e9b7c]" />
            </motion.div>

            {/* Interactive PlantMascotUtama (tracks mouse position and wobbles) */}
            <div className="relative flex justify-center items-center py-1 transition-transform duration-300 hover:scale-105">
              <PlantMascotUtama spriteWidth={290} />
            </div>

            {/* Info badge & quote */}
            <div className="mt-2 flex flex-col items-center">
              <div className="inline-flex items-center rounded-full border border-[#4e9b7c]/40 bg-[#dcf2eb] px-3.5 py-1 text-xs font-black tracking-wider text-[#34735a] shadow-[0_2px_0_#34735a]">
                SPROUT SIAP MENCATAT KARMAMU
              </div>
              <p className="mt-2 text-xs font-semibold text-[#385244] max-w-xs leading-relaxed">
                Platform interaktif pengakuan dosa ekologis. Mulai akui kebiasaan harianmu secara jujur dan anonim.
              </p>

              {/* Trust badges */}
              <div className="mt-3 flex items-center gap-2.5 text-[11px] font-bold text-[#385244]/80">
                <span>100% Anonim</span>
                <span>•</span>
                <span>Tanpa Menghakimi</span>
                <span>•</span>
                <span>Tebus Nyata</span>
              </div>
            </div>
          </div>
        </div>

        {/* ── Right Column: Animated Form Card ────────────────────────────── */}
        <div className="col-span-1 lg:col-span-6 flex justify-center w-full">
          <div className="w-full max-w-md rounded-[28px] border-2 border-[#4e9b7c]/40 bg-[#f8f6ea] p-5 sm:p-7 shadow-[0_8px_0_#34735a,0_20px_40px_rgba(32,48,40,0.12)] relative backdrop-blur-sm">
            {/* Mode Switch Tabs (In-place switch without reload) */}
            <div className="flex rounded-2xl bg-[#dcf2eb] p-1.5 border border-[#4e9b7c]/30 mb-5 shadow-inner">
              <button
                type="button"
                onClick={() => switchMode("login")}
                className={`flex-1 rounded-xl py-2 text-xs font-black tracking-wider transition-all duration-200 cursor-pointer ${
                  currentMode === "login"
                    ? "bg-[#4e9b7c] text-[#f8f6ea] shadow-[0_3px_0_#34735a]"
                    : "text-[#385244] hover:text-[#203028]"
                }`}
              >
                MASUK (LOGIN)
              </button>
              <button
                type="button"
                onClick={() => switchMode("register")}
                className={`flex-1 rounded-xl py-2 text-xs font-black tracking-wider transition-all duration-200 cursor-pointer ${
                  currentMode === "register"
                    ? "bg-[#4e9b7c] text-[#f8f6ea] shadow-[0_3px_0_#34735a]"
                    : "text-[#385244] hover:text-[#203028]"
                }`}
              >
                DAFTAR (REGISTER)
              </button>
            </div>

            {/* Success message banner for Register */}
            {regMessage && (
              <div className="mb-4 flex items-center gap-2 rounded-xl border border-[#4e9b7c] bg-[#dcf2eb] p-3 text-xs font-bold text-[#24634c]">
                <Check className="h-4 w-4 shrink-0" />
                <span>{regMessage}</span>
              </div>
            )}

            {/* ── SMOOTH ANIMATED TAB CONTENT (NO PAGE RELOAD) ── */}
            <AnimatePresence mode="wait">
              {currentMode === "login" ? (
                <motion.div
                  key="login-tab"
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 16 }}
                  transition={{ duration: 0.22, ease: "easeOut" }}
                >
                  <AnimatedForm
                    badge="PORTAL MASUK"
                    header="Selamat Datang"
                    subHeader="Masuk ke portal karma untuk melihat timbangan ekologis dan merawat pohon virtualmu."
                    errorField={loginErrors.form}
                    fields={[
                      {
                        label: "Username",
                        name: "username",
                        type: "text",
                        placeholder: "Masukkan username terdaftar",
                        value: loginUsername,
                        autoComplete: "username",
                        onChange: (e) => setLoginUsername(e.target.value),
                        error: loginErrors.username,
                        required: true,
                      },
                      {
                        label: "Password",
                        name: "password",
                        type: "password",
                        placeholder: "Masukkan kata sandi",
                        value: loginPassword,
                        autoComplete: "current-password",
                        onChange: (e) => setLoginPassword(e.target.value),
                        error: loginErrors.password,
                        required: true,
                      },
                    ]}
                    extraContent={
                      <div className="mb-4 flex items-center justify-between text-xs font-semibold text-[#385244]">
                        <label className="flex items-center gap-2 cursor-pointer select-none">
                          <input
                            type="checkbox"
                            checked={remember}
                            onChange={(e) => setRemember(e.target.checked)}
                            className="h-4 w-4 rounded border-[#4e9b7c] text-[#4e9b7c] accent-[#4e9b7c] focus:ring-[#4e9b7c]"
                          />
                          <span>Ingat perangkat ini</span>
                        </label>

                        <button
                          type="button"
                          onClick={() => alert("Silakan hubungi tim Karma Bumi atau daftarkan akun baru.")}
                          className="text-xs font-bold text-[#385244] hover:text-[#4e9b7c] underline underline-offset-2 cursor-pointer"
                        >
                          Lupa password?
                        </button>
                      </div>
                    }
                    submitButton={loginSubmitting ? "MEMERIKSA TIMBANGAN..." : "MASUK KE TIMBANGAN"}
                    isSubmitting={loginSubmitting}
                    textVariantButton="Belum punya akun? Buat akun di sini"
                    goTo={() => switchMode("register")}
                    onSubmit={handleLoginSubmit}
                    googleLogin="Masuk dengan Google"
                  />
                </motion.div>
              ) : (
                <motion.div
                  key="register-tab"
                  initial={{ opacity: 0, x: 16 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -16 }}
                  transition={{ duration: 0.22, ease: "easeOut" }}
                >
                  <AnimatedForm
                    badge="AKUN BARU"
                    header="Buat Akun Karma"
                    subHeader="Mulai perjalanan pengakuan dosamu. Seluruh data tercatat dengan aman dan anonim."
                    errorField={regErrors.form}
                    fields={[
                      {
                        label: "Username",
                        name: "username",
                        type: "text",
                        placeholder: "Pilih username unik",
                        value: regUsername,
                        autoComplete: "username",
                        onChange: (e) => setRegUsername(e.target.value),
                        error: regErrors.username,
                        required: true,
                      },
                      {
                        label: "Email",
                        name: "email",
                        type: "email",
                        placeholder: "nama@domain.com",
                        value: regEmail,
                        autoComplete: "email",
                        onChange: (e) => setRegEmail(e.target.value),
                        error: regErrors.email,
                        required: true,
                      },
                      {
                        label: "Password",
                        name: "password",
                        type: "password",
                        placeholder: "Minimal 8 karakter",
                        value: regPassword,
                        autoComplete: "new-password",
                        onChange: (e) => setRegPassword(e.target.value),
                        error: regErrors.password,
                        required: true,
                      },
                      {
                        label: "Konfirmasi Password",
                        name: "confirmation",
                        type: "password",
                        placeholder: "Ulangi kata sandi",
                        value: regConfirmation,
                        autoComplete: "new-password",
                        onChange: (e) => setRegConfirmation(e.target.value),
                        error: regErrors.confirmation,
                        required: true,
                      },
                    ]}
                    extraContent={
                      <div className="mb-3.5 flex items-center gap-2 text-xs font-medium text-[#385244]">
                        <ShieldCheck className="h-4 w-4 text-[#4e9b7c] shrink-0" />
                        <span>Identitasmu tersimpan secara terenkripsi dan terlindungi.</span>
                      </div>
                    }
                    submitButton={regSubmitting ? "MEMBUAT AKUN..." : "BUAT AKUN SEKARANG"}
                    isSubmitting={regSubmitting}
                    textVariantButton="Sudah punya akun? Masuk di sini"
                    goTo={() => switchMode("login")}
                    onSubmit={handleRegisterSubmit}
                    googleLogin="Daftar dengan Google"
                  />
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </main>

      {/* ── Footer ──────────────────────────────────────────────────────── */}
      <footer className="relative z-20 py-3 text-center text-xs font-medium text-[#385244]">
        © {new Date().getFullYear()} Karma Bumi • Invetion Udayana. Hak Cipta Dilindungi.
      </footer>
    </div>
    </>
    
  );
}
