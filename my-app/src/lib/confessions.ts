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
  name: string;
  detail: string;
  karmaDebt: number;
  impactPercent: number;
  joke: string;
  keywords: string[];
}

const CONFESSIONS_KEY = "karmaBumiConfessions";

export const CONFESSION_CATEGORIES: ConfessionCategory[] = [
  {
    id: "water",
    label: "DOSA AIR",
    name: "Dosa Air",
    detail: "Mandi berlebihan, keran bocor/dibiarkan mengalir, atau boros air bersih.",
    karmaDebt: 15,
    impactPercent: 42,
    joke: "Itu mandi atau lagi audisi jadi putri duyung?",
    keywords: [
      "air",
      "mandi",
      "keran",
      "kran",
      "wudhu",
      "cuci",
      "mencuci",
      "flush",
      "toilet",
      "kolam",
      "selang",
      "bocor",
      "kebocoran",
      "air mengalir",
      "air bersih",
      "pemborosan air",
    ],
  },
  {
    id: "energy",
    label: "DOSA ENERGI",
    name: "Dosa Energi",
    detail: "AC menyala di kamar kosong, charger menancap semalaman, atau boros listrik.",
    karmaDebt: 30,
    impactPercent: 78,
    joke: "AC-mu sudah punya hubungan yang lebih serius dengan listrik daripada kamu.",
    keywords: [
      "listrik",
      "lampu",
      "ac",
      "kipas",
      "charger",
      "cas",
      "baterai",
      "elektronik",
      "tv",
      "komputer",
      "monitor",
      "kulkas",
      "daya",
      "energi",
      "boros listrik",
    ],
  },
  {
    id: "waste",
    label: "DOSA SAMPAH",
    name: "Dosa Sampah",
    detail: "Pakai plastik sekali pakai, buang kemasan sembarangan, atau tidak memilah sampah.",
    karmaDebt: 12,
    impactPercent: 35,
    joke: "Satu kantong kresek kecil, satu abad drama mikroplastik untuk bumi.",
    keywords: [
      "sampah",
      "plastik",
      "kantong",
      "botol",
      "kemasan",
      "bungkus",
      "sedotan",
      "styrofoam",
      "limbah",
      "buang",
      "tempat sampah",
      "daur ulang",
      "recycle",
      "organik",
      "anorganik",
    ],
  },
  {
    id: "transport",
    label: "DOSA TRANSPORTASI",
    name: "Dosa Transportasi",
    detail: "Bawa kendaraan bermotor untuk jarak sangat dekat atau menyumbang emisi gas buang.",
    karmaDebt: 25,
    impactPercent: 67,
    joke: "Mesin motormu tahu jalan ke minimarket lebih baik daripada langkah kakimu.",
    keywords: [
      "motor",
      "mobil",
      "kendaraan",
      "bensin",
      "bbm",
      "solar",
      "ojek",
      "perjalanan",
      "macet",
      "asap kendaraan",
      "emisi",
      "jalan",
      "parkir",
      "transportasi",
    ],
  },
  {
    id: "food",
    label: "DOSA MAKANAN",
    name: "Dosa Makanan",
    detail: "Menyisakan makanan di piring, lapar mata pesan berlebih, atau membuang makanan busuk.",
    karmaDebt: 20,
    impactPercent: 58,
    joke: "Kulkasmu bukan museum artefak makanan purba, habiskan selagi berkah!",
    keywords: [
      "makanan",
      "nasi",
      "sisa makanan",
      "restoran",
      "kuliner",
      "daging",
      "sayur",
      "buah",
      "lapar mata",
      "membuang makanan",
      "food waste",
    ],
  },
  {
    id: "consumption",
    label: "DOSA KONSUMSI",
    name: "Dosa Konsumsi",
    detail: "Belanja impulsif barang yang tidak perlu, tren fashion sesaat, atau konsumtif.",
    karmaDebt: 22,
    impactPercent: 62,
    joke: "Keranjang belanjamu penuh, tapi lemari bajumu sudah menjerit sesak napas.",
    keywords: [
      "belanja",
      "beli",
      "barang",
      "shopping",
      "fashion",
      "baju",
      "sepatu",
      "gadget",
      "tren",
      "diskon",
      "produk",
      "kemasan baru",
      "barang baru",
    ],
  },
  {
    id: "digital",
    label: "DOSA DIGITAL",
    name: "Dosa Digital",
    detail: "Menimbun ribuan email spam, streaming video non-stop ditinggal tidur, atau beban cloud data.",
    karmaDebt: 15,
    impactPercent: 45,
    joke: "Server cloud di kutub utara harus mendinginkan ribuan email promosi tahun lalu.",
    keywords: [
      "internet",
      "server",
      "cloud",
      "file",
      "email",
      "storage",
      "data",
      "download",
      "streaming",
      "video",
      "game",
      "komputer",
      "digital",
    ],
  },
  {
    id: "nature",
    label: "DOSA ALAM",
    name: "Dosa Alam",
    detail: "Merusak vegetasi, mengabaikan tanaman kering, atau mencemari area terbuka hijau.",
    karmaDebt: 20,
    impactPercent: 55,
    joke: "Tanaman di sekitarmu sudah mulai layu dan menulis surat wasiat minta disiram.",
    keywords: [
      "pohon",
      "tanaman",
      "hutan",
      "hewan",
      "lingkungan",
      "sungai",
      "laut",
      "alam",
      "tanam",
      "penghijauan",
      "konservasi",
      "kebun",
    ],
  },
];

export function detectCategoryFromText(text: string): ConfessionCategory | null {
  if (!text || text.trim().length === 0) return null;
  const lower = text.toLowerCase();

  let bestMatch: { category: ConfessionCategory; score: number } | null = null;

  for (const cat of CONFESSION_CATEGORIES) {
    let score = 0;
    for (const kw of cat.keywords) {
      const kwLower = kw.toLowerCase().trim();
      if (!kwLower) continue;

      if (kwLower.includes(" ")) {
        if (lower.includes(kwLower)) {
          score += 4;
        }
      } else {
        const regex = new RegExp(`\\b${kwLower}`, "i");
        if (regex.test(lower)) {
          score += 1.5;
        } else if (lower.includes(kwLower) && kwLower.length >= 4) {
          score += 1;
        }
      }
    }

    if (score > 0 && (!bestMatch || score > bestMatch.score)) {
      bestMatch = { category: cat, score };
    }
  }

  return bestMatch ? bestMatch.category : null;
}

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
