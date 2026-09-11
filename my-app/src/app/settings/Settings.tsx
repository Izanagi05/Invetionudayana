import {
  ArrowLeft,
  Check,
  LogOut,
  Moon,
  Save,
  Settings as SettingsIcon,
  Sun,
} from "lucide-react";
import { useState } from "react";
import AppNav from "../../components/AppNav";
import PasswordField from "../../components/PasswordField";
import {
  changeStoredPassword,
  getCurrentUser,
  logout,
  updateStoredUser,
  type KarmaUser,
} from "../../lib/auth";
import { applyTheme, getTheme, type ThemeMode } from "./logic";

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
    setProfileMessage("Profile saved in this browser.");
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
    setPasswordMessage(result.ok ? "Password updated locally." : "");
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

  return (
    <main className="app-page settings-page">
      <div className="app-grain" aria-hidden="true" />
      <AppNav username={user.username} />
      <div className="settings-content">
        <a className="confess-back" href="/home">
          <ArrowLeft size={14} /> BACK TO OVERVIEW
        </a>
        <header className="settings-heading">
          <div>
            <div className="app-kicker">
              <span /> PRIVATE CONTROL ROOM / PROFILE
            </div>
            <p className="app-index">KARMA ENGINE / 09</p>
            <h1>
              KEEP THE
              <br />
              <span>BALANCE.</span>
            </h1>
            <p className="app-welcome-copy">
              Pengaturanmu tinggal di browser ini. Tidak ada server yang
              mengintip, hanya ruang kecil untuk merapikan perjalanan.
            </p>
          </div>
          <div className="settings-mark">
            <SettingsIcon size={20} />
            <span>
              LOCAL
              <br />
              <b>ONLY</b>
            </span>
          </div>
        </header>
        <div className="settings-layout">
          <div className="settings-main">
            <section
              className="settings-section"
              aria-labelledby="profile-title"
            >
              <div className="settings-section-heading">
                <div>
                  <p className="app-kicker">
                    <span /> IDENTITY TRACE
                  </p>
                  <h2 id="profile-title">PROFILE</h2>
                </div>
                <span>01 / 03</span>
              </div>
              <form className="settings-form" onSubmit={saveProfile}>
                <label>
                  <span>USERNAME</span>
                  <input
                    value={username}
                    autoComplete="username"
                    onChange={(event) => setUsername(event.target.value)}
                  />
                </label>
                <label>
                  <span>EMAIL</span>
                  <input
                    value={email}
                    type="email"
                    autoComplete="email"
                    onChange={(event) => setEmail(event.target.value)}
                  />
                </label>
                {profileError && (
                  <p className="settings-error" role="alert">
                    {profileError}
                  </p>
                )}
                {profileMessage && (
                  <p className="settings-success" role="status">
                    <Check size={14} /> {profileMessage}
                  </p>
                )}
                <button className="settings-submit" type="submit">
                  <Save size={15} /> SAVE PROFILE
                </button>
              </form>
            </section>
            <section
              className="settings-section"
              aria-labelledby="password-title"
            >
              <div className="settings-section-heading">
                <div>
                  <p className="app-kicker">
                    <span /> ACCESS RITUAL
                  </p>
                  <h2 id="password-title">CHANGE PASSWORD</h2>
                </div>
                <span>02 / 03</span>
              </div>
              <form className="settings-form" onSubmit={savePassword}>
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
                  label="KONFIRMASI PASSWORD"
                  value={confirmation}
                  autoComplete="new-password"
                  onChange={setConfirmation}
                />
                {passwordMessage && (
                  <p className="settings-success" role="status">
                    <Check size={14} /> {passwordMessage}
                  </p>
                )}
                <button className="settings-submit" type="submit">
                  <Check size={15} /> UPDATE PASSWORD
                </button>
              </form>
            </section>
          </div>
          <aside className="settings-side">
            <section className="settings-theme" aria-labelledby="theme-title">
              <div className="settings-section-heading">
                <div>
                  <p className="app-kicker">
                    <span /> ATMOSPHERE
                  </p>
                  <h2 id="theme-title">DARK MODE</h2>
                </div>
                <span>03 / 03</span>
              </div>
              <button
                className={`theme-toggle ${theme === "light" ? "is-light" : ""}`}
                type="button"
                role="switch"
                aria-checked={theme === "light"}
                onClick={toggleTheme}
              >
                <span className="theme-toggle-icon">
                  {theme === "dark" ? <Moon size={18} /> : <Sun size={18} />}
                </span>
                <span>
                  <strong>
                    {theme === "dark" ? "NIGHT FOREST" : "MORNING CANOPY"}
                  </strong>
                  <small>
                    {theme === "dark"
                      ? "The familiar dark Karma Bumi"
                      : "A softer light for daylight"}
                  </small>
                </span>
                <i />
              </button>
              <p className="settings-side-note">
                Theme applies across the authenticated experience and stays on
                this device.
              </p>
            </section>
            <section className="settings-account-card">
              <span className="settings-account-avatar">
                {user.username.slice(0, 2).toUpperCase()}
              </span>
              <strong>{user.username}</strong>
              <small>{user.email}</small>
              <button type="button" onClick={handleLogout}>
                <LogOut size={14} /> LOG OUT
              </button>
            </section>
          </aside>
        </div>
      </div>
    </main>
  );
}
