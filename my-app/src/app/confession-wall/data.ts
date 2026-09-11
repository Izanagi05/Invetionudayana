import type { Confession } from "../../lib/confessions";

export interface WallComment {
  id: string;
  confessionId: string;
  author: string;
  text: string;
  createdAt: string;
}

export interface WallNotification {
  id: string;
  confessionId: string;
  text: string;
  createdAt: string;
  type?: "reaction" | "comment";
}

export interface WallConfession extends Confession {
  isMock?: boolean;
}

export const MOCK_CONFESSIONS: WallConfession[] = [
  {
    id: "mock-ac-seharian",
    username: "nightjar",
    categoryId: "energy",
    categoryLabel: "ENERGY GOBLIN",
    confession:
      "Aku membiarkan AC menyala semalaman karena terlalu nyaman untuk bangun.",
    karmaDebt: 30,
    impactPercent: 78,
    level: "HIGH",
    joke: "Bumi ikut menikmati suhu kamarmu, sayangnya dari luar.",
    createdAt: new Date("2026-08-28T09:30:00.000Z").toISOString(),
    redeemed: false,
    isMock: true,
  },
  {
    id: "mock-kantong-plastik",
    username: "moss",
    categoryId: "plastic",
    categoryLabel: "PLASTIC HABIT",
    confession:
      "Aku mengambil tiga kantong plastik untuk belanja yang muat di satu tangan.",
    karmaDebt: 8,
    impactPercent: 25,
    level: "LOW",
    joke: "Satu tangan penuh, satu planet ikut menimbang.",
    createdAt: new Date("2026-08-31T14:10:00.000Z").toISOString(),
    redeemed: false,
    isMock: true,
  },
  {
    id: "mock-nasi-kulkas",
    username: "riverstone",
    categoryId: "food",
    categoryLabel: "FOOD WASTE",
    confession:
      "Sisa nasi itu masih kusimpan. Sudah tiga minggu, tapi kami belum siap berpisah.",
    karmaDebt: 20,
    impactPercent: 58,
    level: "MEDIUM",
    joke: "Kulkasmu sedang menjalankan program konservasi yang sangat personal.",
    createdAt: new Date("2026-09-02T07:45:00.000Z").toISOString(),
    redeemed: false,
    isMock: true,
  },
  {
    id: "mock-mobil-minimarket",
    username: "sunpatch",
    categoryId: "transport",
    categoryLabel: "CAR COMFORT",
    confession:
      "Aku naik mobil ke minimarket yang jaraknya dua menit jalan kaki.",
    karmaDebt: 25,
    impactPercent: 67,
    level: "HIGH",
    joke: "Mesin mobilmu tahu jalan pintas ke minimarket lebih baik dari sepatumu.",
    createdAt: new Date("2026-09-04T18:20:00.000Z").toISOString(),
    redeemed: false,
    isMock: true,
  },
];

export function getWallConfessions(
  confessions: Confession[],
): WallConfession[] {
  const own = confessions.map((confession) => ({
    ...confession,
    isMock: false,
  }));
  return [...own, ...MOCK_CONFESSIONS];
}
