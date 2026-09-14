import {
  getConfessions,
  markConfessionRedeemed,
  type Confession,
} from "./confessions";

export interface RedemptionAction {
  id: string;
  label: string;
  detail: string;
  impact: string;
  karmaRecovered: number;
  color: string;
}

export interface Redemption {
  id: string;
  username: string;
  confessionId: string;
  confession: string;
  actionId: string;
  actionLabel: string;
  actionDetail: string;
  karmaRecovered: number;
  completedAt: string;
}

const REDEMPTIONS_KEY = "karmaBumiRedemptions";
const REDEMPTION_SPINS_KEY = "karmaBumiRedemptionSpins";
export const MAX_REDEMPTION_SPINS = 3;

export const REDEMPTION_ACTIONS: RedemptionAction[] = [
  {
    id: "energy-reset",
    label: "THE SWITCH-OFF RITUAL",
    detail:
      "Matikan AC dan perangkat yang tidak sedang bekerja selama satu jam.",
    impact: "Mengurangi kebiasaan boros energi hari ini.",
    karmaRecovered: 18,
    color: "#65d68b",
  },
  {
    id: "walk-it-out",
    label: "WALK THE TALK",
    detail: "Ganti satu perjalanan pendek dengan jalan kaki atau sepeda.",
    impact: "Membayar sedikit utang dari roda dan bahan bakar.",
    karmaRecovered: 15,
    color: "#9ed36a",
  },
  {
    id: "clean-plate",
    label: "CLEAN PLATE PACT",
    detail: "Habiskan, simpan, atau bagikan makanan sebelum memesan lagi.",
    impact: "Menjaga makanan tetap menjadi makanan, bukan sampah.",
    karmaRecovered: 12,
    color: "#e8c66c",
  },
  {
    id: "refill-mode",
    label: "REFILL MODE",
    detail: "Bawa wadah atau botol pakai ulang untuk satu hari penuh.",
    impact: "Satu hari tanpa tambahan plastik sekali pakai.",
    karmaRecovered: 10,
    color: "#77c6d4",
  },
  {
    id: "water-aware",
    label: "THE SHORTER SHOWER",
    detail: "Potong waktu mandi lima menit dan biarkan air bernapas.",
    impact: "Menghemat air tanpa menghapus ritual bersih-bersih.",
    karmaRecovered: 9,
    color: "#72b8ed",
  },
];

function readRedemptions(): Redemption[] {
  const value = localStorage.getItem(REDEMPTIONS_KEY);
  if (!value) return [];

  try {
    const parsed = JSON.parse(value) as unknown;
    return Array.isArray(parsed) ? (parsed as Redemption[]) : [];
  } catch {
    localStorage.removeItem(REDEMPTIONS_KEY);
    return [];
  }
}

function readSpinCounts(): Record<string, number> {
  const value = localStorage.getItem(REDEMPTION_SPINS_KEY);
  if (!value) return {};

  try {
    const parsed = JSON.parse(value) as unknown;
    return parsed && typeof parsed === "object" && !Array.isArray(parsed)
      ? (parsed as Record<string, number>)
      : {};
  } catch {
    localStorage.removeItem(REDEMPTION_SPINS_KEY);
    return {};
  }
}

export function getSpinCount(confessionId: string): number {
  return Math.min(
    Math.max(readSpinCounts()[confessionId] ?? 0, 0),
    MAX_REDEMPTION_SPINS,
  );
}

export function recordSpin(confessionId: string): number {
  const counts = readSpinCounts();
  const nextCount = Math.min(
    (counts[confessionId] ?? 0) + 1,
    MAX_REDEMPTION_SPINS,
  );
  counts[confessionId] = nextCount;
  localStorage.setItem(REDEMPTION_SPINS_KEY, JSON.stringify(counts));
  return nextCount;
}

export function getRedeemableConfessions(username: string): Confession[] {
  return getConfessions(username).filter((confession) => !confession.redeemed);
}

export function getRedemptions(username?: string): Redemption[] {
  const redemptions = readRedemptions();
  return username
    ? redemptions.filter((redemption) => redemption.username === username)
    : redemptions;
}

export function completeRedemption(input: {
  username: string;
  confession: Confession;
  action: RedemptionAction;
}): Redemption {
  const karmaRecovered = Math.min(
    input.action.karmaRecovered,
    input.confession.karmaDebt,
  );
  const redemption: Redemption = {
    id: `redemption-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    username: input.username,
    confessionId: input.confession.id,
    confession: input.confession.confession,
    actionId: input.action.id,
    actionLabel: input.action.label,
    actionDetail: input.action.detail,
    karmaRecovered,
    completedAt: new Date().toISOString(),
  };

  markConfessionRedeemed(input.confession.id, input.username);
  localStorage.setItem(
    REDEMPTIONS_KEY,
    JSON.stringify([redemption, ...readRedemptions()]),
  );
  return redemption;
}
