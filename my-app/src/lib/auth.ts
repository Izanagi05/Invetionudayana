export interface KarmaUser {
  username: string;
  email: string;
  password: string;
}

export interface KarmaAuth {
  isAuthenticated: true;
  username: string;
}

const USER_KEY = "karmaBumiUser";
const AUTH_KEY = "karmaBumiAuth";

function readStorage<T>(storage: Storage, key: string): T | null {
  const value = storage.getItem(key);
  if (!value) return null;

  try {
    return JSON.parse(value) as T;
  } catch {
    storage.removeItem(key);
    return null;
  }
}

export function getStoredUser(): KarmaUser | null {
  return readStorage<KarmaUser>(localStorage, USER_KEY);
}

export function updateStoredUser(input: {
  username: string;
  email: string;
}): KarmaUser | null {
  const current = getStoredUser();
  if (!current) return null;

  const updated = {
    ...current,
    username: input.username.trim(),
    email: input.email.trim().toLowerCase(),
  };
  localStorage.setItem(USER_KEY, JSON.stringify(updated));
  return updated;
}

export function changeStoredPassword(
  currentPassword: string,
  nextPassword: string,
): { ok: boolean; error?: string } {
  const current = getStoredUser();
  if (!current || current.password !== currentPassword) {
    return { ok: false, error: "Password lama belum cocok." };
  }
  if (nextPassword.length < 8) {
    return { ok: false, error: "Password baru minimal 8 karakter." };
  }
  localStorage.setItem(
    USER_KEY,
    JSON.stringify({ ...current, password: nextPassword }),
  );
  return { ok: true };
}

export function registerUser(user: KarmaUser): { ok: boolean; error?: string } {
  const existingUser = getStoredUser();
  const normalizedUsername = user.username.trim().toLowerCase();
  const normalizedEmail = user.email.trim().toLowerCase();

  if (existingUser?.username.toLowerCase() === normalizedUsername) {
    return { ok: false, error: "Username ini sudah dipakai." };
  }

  if (existingUser?.email.toLowerCase() === normalizedEmail) {
    return { ok: false, error: "Email ini sudah terdaftar." };
  }

  localStorage.setItem(
    USER_KEY,
    JSON.stringify({
      ...user,
      username: user.username.trim(),
      email: normalizedEmail,
    }),
  );

  return { ok: true };
}

export function loginUser(
  username: string,
  password: string,
  remember = true,
): { ok: boolean; error?: string } {
  const user = getStoredUser();

  if (
    !user ||
    user.username.toLowerCase() !== username.trim().toLowerCase() ||
    user.password !== password
  ) {
    return { ok: false, error: "Username atau password belum cocok." };
  }

  const auth: KarmaAuth = { isAuthenticated: true, username: user.username };
  const targetStorage = remember ? localStorage : sessionStorage;

  localStorage.removeItem(AUTH_KEY);
  sessionStorage.removeItem(AUTH_KEY);
  targetStorage.setItem(AUTH_KEY, JSON.stringify(auth));

  return { ok: true };
}

export function logout(): void {
  localStorage.removeItem(AUTH_KEY);
  sessionStorage.removeItem(AUTH_KEY);
}

export function getCurrentUser(): KarmaUser | null {
  return isAuthenticated() ? getStoredUser() : null;
}

export function isAuthenticated(): boolean {
  return Boolean(
    readStorage<KarmaAuth>(localStorage, AUTH_KEY) ??
    readStorage<KarmaAuth>(sessionStorage, AUTH_KEY),
  );
}
