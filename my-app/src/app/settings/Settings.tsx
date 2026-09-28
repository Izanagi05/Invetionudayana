import {
  AlertCircle,
  ArrowLeft,
  Check,
  LogOut,
  Moon,
  Save,
  Settings as SettingsIcon,
  ShieldCheck,
  Sun,
  TreePine,
  User,
} from "lucide-react";
import { useState } from "react";
import AppNav from "../../components/AppNav";
import { AnimatedFooter } from "../../components/ui/AnimatedFooter";
import PasswordField from "../../components/PasswordField";
import {
  changeStoredPassword,
  getCurrentUser,
  logout,
  updateStoredUser,
  type KarmaUser,
} from "../../lib/auth";
import { applyTheme, getTheme, type ThemeMode } from "./logic";
import "../../style/home.css";

export default function Settings() {
  const current = getCurrentUser();
  const [user, setUser] = useState<KarmaUser | null>(current);
  const [theme, setTheme] = useState<ThemeMode>(() => getTheme());
  const [username, setUsername] = useState(current?.username ?? "");
  const [email, setEmail] = useState(current?.email ?? "");
  const [profileMessage, setProfileMessage] = useState("");
  const [profileError, setProfileError] = useState("");
  const [oldPassword, setOldPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmation, setConfirmation] = useState("");
  const [passwordMessage, setPasswordMessage] = useState("");
  const [passwordError, setPasswordError] = useState("");

  if (!user) {
    window.location.assign("/login");
    return null;
  }

  const saveProfile = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (username.trim().length < 3 || !email.includes("@")) {
      setProfileError("Username minimal 3 karakter dan email harus valid.");
      setProfileMessage("");
      return;
    }
    const updated = updateStoredUser({ username, email });
    if (!updated) return;
    setUser(updated);
    setUsername(updated.username);
    setEmail(updated.email);
    setProfileError("");
    setProfileMessage("Profil berhasil diperbarui dan disimpan.");
  };

  const savePassword = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (newPassword !== confirmation) {
      setPasswordError("Password baru dan konfirmasi belum sama.");
      setPasswordMessage("");
      return;
    }
    const result = changeStoredPassword(oldPassword, newPassword);
    setPasswordError(result.error ?? "");
    setPasswordMessage(result.ok ? "Password berhasil diperbarui." : "");
    if (result.ok) {
      setOldPassword("");
      setNewPassword("");
      setConfirmation("");
    }
  };

  const toggleTheme = () => {
    const nextTheme: ThemeMode = theme === "dark" ? "light" : "dark";
    setTheme(nextTheme);
    applyTheme(nextTheme);
  };

  const handleLogout = () => {
    logout();
    window.location.assign("/");
  };

  const initials = user.username.slice(0, 2).toUpperCase();

  return (
    <div className="light relative min-h-screen font-body text-text-primary bg-[#d2ebde] overflow-x-hidden selection:bg-[#4e9b7c]/20">
      <div className="home-grain" aria-hidden="true" />

      {/* TOP NAVIGATION */}
      <AppNav username={user.username} />

      {/* ──────────────────────────────────────────────────────────────────
          HERO & CONCEPT SECTION
          ────────────────────────────────────────────────────────────────── */}
      <main className="relative z-10 pt-28 pb-16 md:pt-36 md:pb-24 w-[90%] max-w-5xl mx-auto">
        {/* Tombol Kembali ke Home */}
        <div className="mb-6 flex items-center justify-between">
          <a
            href="/home"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/80 hover:bg-white text-xs font-mono font-bold tracking-wider text-[#385244] hover:text-[#203028] border-2 border-[#4e9b7c]/30 shadow-[0_3px_0_#34735a] active:translate-y-0.5 active:shadow-[0_1px_0_#34735a] transition-all cursor-pointer"
          >
            <ArrowLeft size={14} /> KEMBALI KE BERANDA
          </a>

          <a
            href="/profile"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#f8f6ea] hover:bg-white text-xs font-mono font-bold tracking-wider text-[#203028] border-2 border-[#4e9b7c]/40 shadow-[0_3px_0_#34735a] active:translate-y-0.5 active:shadow-[0_1px_0_#34735a] transition-all cursor-pointer"
          >
            <User size={14} className="text-[#4e9b7c]" />
            <span>LIHAT PROFIL</span>
          </a>
        </div>

        {/* Header Kicker & Judul Besar Stojam */}
        <header className="mb-10">
          <div className="flex flex-wrap items-center gap-3 mb-3">
            <div className="inline-flex items-center gap-2 rounded-full border-2 border-[var(--green-glow)] bg-[#f8f6ea] px-4 py-1.5 text-xs font-black tracking-wider text-[var(--green-deep)] shadow-[0_3px_0_var(--green-deep)]">
              ⚙️ RUANG KENDALI / PRIVATE CONTROL ROOM
            </div>
            <span className="text-xs font-mono font-bold tracking-wider text-[#385244] uppercase">
              / TAHAP 07: PENGATURAN SISTEM
            </span>
          </div>

          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl text-[#203028] leading-[1.08] tracking-tight">
            PENGATURAN AKUN <br />
            <span className="text-[#4e9b7c]">DAN PRIVASI LOKAL.</span>
          </h1>
          <p className="mt-2 text-base sm:text-lg text-[#385244] leading-relaxed max-w-2xl font-medium">
            Pengaturanmu tinggal di browser ini. Tidak ada pelacak yang
            mengintip, hanya ruang nyaman untuk merapikan identitas dan
            perjalanan katarsis ekologismu.
          </p>
        </header>

        {/* ── Main Layout: Two Columns ─── */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Forms */}
          <div className="lg:col-span-7 flex flex-col gap-8">
            {/* Section 1: Profil Pengguna */}
            <section
              aria-labelledby="profile-heading"
              className="bg-[#f8f6ea] border-2 border-[#34735a] rounded-3xl p-6 sm:p-8 shadow-[0_6px_0_#34735a]"
            >
              <div className="flex items-center justify-between pb-4 mb-5 border-b border-[#4e9b7c]/20">
                <div>
                  <span className="text-[10px] font-mono font-bold text-[#556e60] uppercase tracking-wider block">
                    IDENTITAS DASAR
                  </span>
                  <h2
                    id="profile-heading"
                    className="font-display text-2xl text-[#203028]"
                  >
                    PROFIL AKUN
                  </h2>
                </div>
                <span className="text-xs font-mono font-bold text-[#34735a] bg-[#dcf2eb] px-3 py-1 rounded-full border border-[#4e9b7c]/30">
                  BAGIAN 01 / 02
                </span>
              </div>

              <form className="flex flex-col gap-4" onSubmit={saveProfile}>
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="settings-username"
                    className="text-xs font-mono font-bold text-[#385244] uppercase tracking-wider"
                  >
                    USERNAME
                  </label>
                  <input
                    id="settings-username"
                    value={username}
                    autoComplete="username"
                    onChange={(event) => setUsername(event.target.value)}
                    className="w-full bg-white border-2 border-[#4e9b7c]/35 focus:border-[#34735a] rounded-xl px-4 py-2.5 text-xs text-[#203028] placeholder:text-[#748c7d] transition-all focus:outline-none"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="settings-email"
                    className="text-xs font-mono font-bold text-[#385244] uppercase tracking-wider"
                  >
                    EMAIL PENGGUNA
                  </label>
                  <input
                    id="settings-email"
                    value={email}
                    type="email"
                    autoComplete="email"
                    onChange={(event) => setEmail(event.target.value)}
                    className="w-full bg-white border-2 border-[#4e9b7c]/35 focus:border-[#34735a] rounded-xl px-4 py-2.5 text-xs text-[#203028] placeholder:text-[#748c7d] transition-all focus:outline-none"
                  />
                </div>

                {profileError && (
                  <div
                    className="p-3 rounded-xl bg-[#fee2e2] border border-[#ef4444]/40 text-xs font-mono text-[#b91c1c] flex items-center gap-2"
                    role="alert"
                  >
                    <AlertCircle size={15} />
                    <span>{profileError}</span>
                  </div>
                )}

                {profileMessage && (
                  <div
                    className="p-3 rounded-xl bg-[#dcfce7] border border-[#16a34a]/40 text-xs font-mono text-[#15803d] flex items-center gap-2"
                    role="status"
                  >
                    <Check size={15} />
                    <span>{profileMessage}</span>
                  </div>
                )}

                <button
                  type="submit"
                  className="mt-2 py-3 px-5 rounded-2xl bg-[#4e9b7c] hover:bg-[#3d8568] text-white font-mono font-bold text-xs tracking-wider uppercase border-2 border-[#34735a] shadow-[0_3px_0_#2b5c49] active:translate-y-0.5 active:shadow-[0_1px_0_#2b5c49] transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Save size={15} />
                  <span>SIMPAN PERUBAHAN PROFIL</span>
                </button>
              </form>
            </section>

            {/* Section 2: Ganti Password */}
            <section
              aria-labelledby="password-heading"
              className="bg-[#f8f6ea] border-2 border-[#34735a] rounded-3xl p-6 sm:p-8 shadow-[0_6px_0_#34735a]"
            >
              <div className="flex items-center justify-between pb-4 mb-5 border-b border-[#4e9b7c]/20">
                <div>
                  <span className="text-[10px] font-mono font-bold text-[#556e60] uppercase tracking-wider block">
                    KEAMANAN AKSES
                  </span>
                  <h2
                    id="password-heading"
                    className="font-display text-2xl text-[#203028]"
                  >
                    GANTI PASSWORD
                  </h2>
                </div>
                <span className="text-xs font-mono font-bold text-[#34735a] bg-[#dcf2eb] px-3 py-1 rounded-full border border-[#4e9b7c]/30">
                  BAGIAN 02 / 02
                </span>
              </div>

              <form className="flex flex-col gap-4" onSubmit={savePassword}>
                <PasswordField
                  id="old-password"
                  label="PASSWORD LAMA"
                  value={oldPassword}
                  autoComplete="current-password"
                  error={passwordError}
                  onChange={setOldPassword}
                />
                <PasswordField
                  id="new-password"
                  label="PASSWORD BARU"
                  value={newPassword}
                  autoComplete="new-password"
                  onChange={setNewPassword}
                />
                <PasswordField
                  id="password-confirmation"
                  label="KONFIRMASI PASSWORD BARU"
                  value={confirmation}
                  autoComplete="new-password"
                  onChange={setConfirmation}
                />

                {passwordMessage && (
                  <div
                    className="p-3 rounded-xl bg-[#dcfce7] border border-[#16a34a]/40 text-xs font-mono text-[#15803d] flex items-center gap-2"
                    role="status"
                  >
                    <Check size={15} />
                    <span>{passwordMessage}</span>
                  </div>
                )}

                <button
                  type="submit"
                  className="mt-2 py-3 px-5 rounded-2xl bg-[#4e9b7c] hover:bg-[#3d8568] text-white font-mono font-bold text-xs tracking-wider uppercase border-2 border-[#34735a] shadow-[0_3px_0_#2b5c49] active:translate-y-0.5 active:shadow-[0_1px_0_#2b5c49] transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Check size={15} />
                  <span>PERBARUI PASSWORD</span>
                </button>
              </form>
            </section>
          </div>

          {/* Right Column: Account Summary & Preferences */}
          <aside className="lg:col-span-5 flex flex-col gap-6">
            {/* Account Card */}
            <section
              aria-labelledby="account-summary-heading"
              className="bg-[#f8f6ea] border-2 border-[#34735a] rounded-3xl p-6 shadow-[0_6px_0_#34735a] flex flex-col items-center text-center"
            >
              <div className="w-20 h-20 rounded-2xl bg-[#dcf2eb] border-2 border-[#34735a] flex items-center justify-center font-display text-2xl font-black text-[#2e6b52] shadow-[0_3px_0_#34735a] mb-4">
                {initials}
              </div>

              <h3
                id="account-summary-heading"
                className="font-display text-2xl text-[#203028]"
              >
                {user.username}
              </h3>
              <p className="text-xs font-mono text-[#556e60] mt-0.5 mb-3">
                {user.email}
              </p>

              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-bold bg-[#dcf2eb] text-[#2e6b52] border border-[#4e9b7c]/30 uppercase mb-5">
                <TreePine size={13} /> GUARDIAN AKTIF
              </span>

              <button
                type="button"
                onClick={handleLogout}
                className="w-full py-2.5 px-4 rounded-xl bg-white hover:bg-[#fee2e2] text-[#b91c1c] border-2 border-[#ef4444]/40 hover:border-[#b91c1c] font-mono text-xs font-bold tracking-wider uppercase transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <LogOut size={14} />
                <span>KELUAR DARI AKUN</span>
              </button>
            </section>

            {/* Atmosphere / Theme Toggle Card */}
            <section
              aria-labelledby="theme-heading"
              className="bg-[#f8f6ea] border-2 border-[#4e9b7c]/40 rounded-3xl p-6 shadow-[0_4px_0_#34735a]"
            >
              <span className="text-[10px] font-mono font-bold text-[#556e60] uppercase tracking-wider block mb-1">
                SUASANA REFLEKSI
              </span>
              <h3
                id="theme-heading"
                className="font-display text-xl text-[#203028] mb-3"
              >
                TEMA TAMPILAN
              </h3>

              <button
                type="button"
                role="switch"
                aria-checked={theme === "light"}
                onClick={toggleTheme}
                className="w-full p-4 rounded-2xl bg-white border-2 border-[#34735a] shadow-[0_3px_0_#34735a] flex items-center justify-between text-left transition-all hover:bg-[#f0faf4] cursor-pointer"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#dcf2eb] border border-[#4e9b7c]/40 flex items-center justify-center text-[#34735a]">
                    {theme === "dark" ? <Moon size={20} /> : <Sun size={20} />}
                  </div>
                  <div>
                    <strong className="text-xs font-mono font-bold text-[#203028] block">
                      {theme === "dark" ? "NIGHT FOREST (GELAP)" : "MORNING CANOPY (CERAH)"}
                    </strong>
                    <small className="text-[11px] text-[#556e60] block">
                      {theme === "dark"
                        ? "Suasana tenang hutan malam"
                        : "Suasana segar kanopi fajar"}
                    </small>
                  </div>
                </div>
                <span className="text-xs font-mono font-bold text-[#34735a] bg-[#dcf2eb] px-2.5 py-1 rounded-full border border-[#4e9b7c]/30">
                  UBAH
                </span>
              </button>
              <p className="text-[11px] font-mono text-[#556e60] mt-3 leading-relaxed">
                Tema berlaku di seluruh halaman aplikasi dan tersimpan di perangkat ini.
              </p>
            </section>

            {/* Privacy Card */}
            <aside
              aria-label="Jaminan privasi lokal"
              className="p-5 rounded-2xl bg-[#f8f6ea] border-2 border-[#4e9b7c]/30 shadow-[0_4px_0_#34735a] flex items-center gap-3.5"
            >
              <div className="w-10 h-10 rounded-xl bg-[#dcf2eb] border border-[#4e9b7c]/40 flex items-center justify-center text-[#34735a] shrink-0">
                <ShieldCheck size={20} />
              </div>
              <div className="text-xs text-[#385244] leading-relaxed">
                <p className="font-mono font-bold text-[#203028] uppercase tracking-wide">
                  PENGATURAN PRIVAT
                </p>
                <p className="mt-0.5">
                  Semua kredensial dan preferensi hanya hidup di browser ini
                  untuk ketenangan batinmu.
                </p>
              </div>
            </aside>
          </aside>
        </div>
      </main>

      {/* FOOTER */}
      <AnimatedFooter />
    </div>
  );
}
