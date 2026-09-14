export type ConfessionLevel = "LOW" | "MEDIUM" | "HIGH";

export interface Confession {
  id: string;
  username: string;
  categoryId: string;
  categoryLabel: string;
  confession: string;
  karmaDebt: number;
  impactPercent: number;
  level: ConfessionLevel;
  joke: string;
  createdAt: string;
  redeemed: boolean;
}

export interface ConfessionCategory {
  id: string;
  label: string;
  detail: string;
  karmaDebt: number;
  impactPercent: number;
  joke: string;
}

const CONFESSIONS_KEY = "karmaBumiConfessions";

export const CONFESSION_CATEGORIES: ConfessionCategory[] = [
  {
    id: "energy",
    label: "ENERGY GOBLIN",
    detail: "AC menyala sepanjang hari, bahkan saat ruangan kosong.",
    karmaDebt: 30,
    impactPercent: 78,
    joke: "AC-mu sudah punya hubungan yang lebih serius dengan listrik daripada kamu.",
  },
  {
    id: "water",
    label: "SHOWER EPIC",
    detail: "Mandi lama sampai playlist berubah jadi album penuh.",
    karmaDebt: 15,
    impactPercent: 42,
    joke: "Itu mandi atau audisi jadi putri duyung?",
  },
  {
    id: "food",
    label: "FOOD WASTE",
    detail: "Makanan tersisa di kulkas sampai ikut membangun peradaban.",
    karmaDebt: 20,
    impactPercent: 58,
    joke: "Kulkasmu bukan museum artefak makanan, tapi ia sangat meyakinkan.",
  },
  {
    id: "plastic",
    label: "PLASTIC HABIT",
    detail: "Mengambil plastik sekali pakai karena terasa paling praktis.",
    karmaDebt: 8,
    impactPercent: 25,
    joke: "Satu kantong kecil, satu drama besar untuk bumi.",
  },
  {
    id: "transport",
    label: "CAR COMFORT",
    detail:
      "Berkendara sendiri untuk jarak yang sebenarnya bisa ditempuh santai.",
    karmaDebt: 25,
    impactPercent: 67,
    joke: "Mesin mobilmu tahu rute ke minimarket lebih baik daripada kamu tahu jalan kaki.",
  },
];

function readConfessions(): Confession[] {
  const value = localStorage.getItem(CONFESSIONS_KEY);
  if (!value) return [];

  try {
    const parsed = JSON.parse(value) as unknown;
    return Array.isArray(parsed) ? (parsed as Confession[]) : [];
  } catch {
    localStorage.removeItem(CONFESSIONS_KEY);
    return [];
  }
}

function getLevel(karmaDebt: number): ConfessionLevel {
  if (karmaDebt >= 25) return "HIGH";
  if (karmaDebt >= 15) return "MEDIUM";
  return "LOW";
}

export function getConfessions(username?: string): Confession[] {
  const confessions = readConfessions();
  return username
    ? confessions.filter((confession) => confession.username === username)
    : confessions;
}

export function markConfessionRedeemed(
  confessionId: string,
  username: string,
): Confession | null {
  const confessions = readConfessions();
  const index = confessions.findIndex(
    (confession) =>
      confession.id === confessionId && confession.username === username,
  );

  if (index === -1) return null;

  const updated = { ...confessions[index], redeemed: true };
  confessions[index] = updated;
  localStorage.setItem(CONFESSIONS_KEY, JSON.stringify(confessions));
  return updated;
}

export function createConfession(input: {
  username: string;
  category: ConfessionCategory;
  customText?: string;
}): Confession {
  const category = input.category;
  const customText = input.customText?.trim();
  const confession =
    customText || `Aku mengaku: ${category.detail.toLowerCase()}`;
  const next: Confession = {
    id: `confession-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    username: input.username,
    categoryId: category.id,
    categoryLabel: category.label,
    confession,
    karmaDebt: category.karmaDebt,
    impactPercent: category.impactPercent,
    level: getLevel(category.karmaDebt),
    joke: category.joke,
    createdAt: new Date().toISOString(),
    redeemed: false,
  };

  localStorage.setItem(
    CONFESSIONS_KEY,
    JSON.stringify([next, ...readConfessions()]),
  );
  return next;
}
