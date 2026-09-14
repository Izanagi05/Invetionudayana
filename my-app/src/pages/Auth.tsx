import { useState } from "react";
import { ArrowRight, Check } from "lucide-react";
import AuthShell from "../components/AuthShell";
import PasswordField from "../components/PasswordField";
import { loginUser, registerUser } from "../lib/auth";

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

export default function Auth({ mode }: AuthProps) {
  return mode === "register" ? <RegisterForm /> : <LoginForm />;
}

function RegisterForm() {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmation, setConfirmation] = useState("");
  const [errors, setErrors] = useState<FieldErrors>({});
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const submit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors: FieldErrors = {};

    if (username.trim().length < 3)
      nextErrors.username = "Use at least 3 characters.";
    if (!validateEmail(email))
      nextErrors.email = "Enter a valid email address.";
    if (password.length < 8) nextErrors.password = "Use at least 8 characters.";
    if (confirmation !== password)
      nextErrors.confirmation = "Passwords do not match.";

    setErrors(nextErrors);
    setMessage("");
    if (Object.keys(nextErrors).length > 0) return;

    setIsSubmitting(true);
    const result = registerUser({ username, email, password });
    if (!result.ok) {
      setErrors({
        username: result.error ?? "This account cannot be created.",
      });
      setIsSubmitting(false);
      return;
    }

    setMessage("Account created. Opening the login gate...");
    window.setTimeout(() => goTo("/login"), 650);
  };

  return (
    <AuthShell mode="register">
      <form className="auth-form" onSubmit={submit} noValidate>
        <div className="auth-fields">
          <div className="auth-field">
            <label htmlFor="username">USERNAME</label>
            <div
              className={`auth-input-wrap ${errors.username ? "has-error" : ""}`}
            >
              <input
                id="username"
                name="username"
                value={username}
                autoComplete="username"
                aria-invalid={Boolean(errors.username)}
                aria-describedby={
                  errors.username ? "username-error" : undefined
                }
                onChange={(event) => setUsername(event.target.value)}
              />
            </div>
            {errors.username && (
              <p id="username-error" className="auth-error">
                {errors.username}
              </p>
            )}
          </div>
          <div className="auth-field">
            <label htmlFor="email">EMAIL</label>
            <div
              className={`auth-input-wrap ${errors.email ? "has-error" : ""}`}
            >
              <input
                id="email"
                name="email"
                type="email"
                value={email}
                autoComplete="email"
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? "email-error" : undefined}
                onChange={(event) => setEmail(event.target.value)}
              />
            </div>
            {errors.email && (
              <p id="email-error" className="auth-error">
                {errors.email}
              </p>
            )}
          </div>
          <PasswordField
            id="password"
            label="Password"
            value={password}
            autoComplete="new-password"
            error={errors.password}
            onChange={setPassword}
          />
          <PasswordField
            id="confirmation"
            label="Confirm password"
            value={confirmation}
            autoComplete="new-password"
            error={errors.confirmation}
            onChange={setConfirmation}
          />
        </div>
        {message && (
          <p className="auth-success" role="status">
            <Check size={15} /> {message}
          </p>
        )}
        <button className="auth-submit" type="submit" disabled={isSubmitting}>
          <span>{isSubmitting ? "OPENING GATE..." : "CREATE ACCOUNT"}</span>
          <ArrowRight size={17} />
        </button>
        <p className="auth-switch">
          Already have an account? <a href="/login">LOG IN</a>
        </p>
      </form>
    </AuthShell>
  );
}

function LoginForm() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(true);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const submit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors: FieldErrors = {};
    if (!username.trim()) nextErrors.username = "Username is required.";
    if (!password) nextErrors.password = "Password is required.";
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setIsSubmitting(true);
    const result = loginUser(username, password, remember);
    if (!result.ok) {
      setErrors({ form: result.error ?? "Unable to enter the karma engine." });
      setIsSubmitting(false);
      return;
    }
    window.setTimeout(() => goTo("/home"), 450);
  };

  return (
    <AuthShell mode="login">
      <form className="auth-form" onSubmit={submit} noValidate>
        <div className="auth-fields">
          <div className="auth-field">
            <label htmlFor="login-username">USERNAME</label>
            <div
              className={`auth-input-wrap ${errors.username ? "has-error" : ""}`}
            >
              <input
                id="login-username"
                name="username"
                value={username}
                autoComplete="username"
                aria-invalid={Boolean(errors.username)}
                aria-describedby={
                  errors.username ? "login-username-error" : undefined
                }
                onChange={(event) => setUsername(event.target.value)}
              />
            </div>
            {errors.username && (
              <p id="login-username-error" className="auth-error">
                {errors.username}
              </p>
            )}
          </div>
          <PasswordField
            id="login-password"
            label="Password"
            value={password}
            autoComplete="current-password"
            error={errors.password}
            onChange={setPassword}
          />
        </div>
        <label className="auth-check">
          <input
            type="checkbox"
            checked={remember}
            onChange={(event) => setRemember(event.target.checked)}
          />
          <span>Remember this device</span>
        </label>
        {errors.form && (
          <p className="auth-error auth-form-error" role="alert">
            {errors.form}
          </p>
        )}
        <button className="auth-submit" type="submit" disabled={isSubmitting}>
          <span>{isSubmitting ? "CHECKING WEIGHT..." : "ENTER KARMA"}</span>
          <ArrowRight size={17} />
        </button>
        <p className="auth-switch">
          Don&apos;t have an account? <a href="/register">CREATE ONE</a>
        </p>
      </form>
    </AuthShell>
  );
}
