import {
  getConfessions,
  markConfessionRedeemed,
  type Confession,
} from "./confessions";

export interface RedemptionAction {
  id: string;
  categoryId: string;
  label: string;
  detail: string;
  impact: string;
  karmaRecovered: number;
  color: string;
  iconUrl?: string;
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
  // ── 1. Dosa Air ─────────────────────────────────────────────────────────────
  {
    id: "water-conserve",
    categoryId: "water",
    label: "MENGHEMAT PENGGUNAAN AIR",
    detail: "Tutup keran saat menyikat gigi atau menyabuni tangan, dan gunakan air seefisien mungkin.",
    impact: "Menghemat hingga 40 liter air bersih per hari.",
    karmaRecovered: 15,
    color: "#72b8ed",
    iconUrl: "/3d-assets/icon_water.jpg",
  },
  {
    id: "water-shower",
    categoryId: "water",
    label: "MENGURANGI DURASI MANDI",
    detail: "Pasang timer dan selesaikan mandi kilat dalam waktu kurang dari 5 menit.",
    impact: "Memangkas pemborosan air bersih mandi hingga 50%.",
    karmaRecovered: 12,
    color: "#4e9b7c",
    iconUrl: "/3d-assets/icon_water.jpg",
  },
  {
    id: "water-leak",
    categoryId: "water",
    label: "MEMPERBAIKI KEBOCORAN",
    detail: "Periksa seluruh keran, selang, dan toilet di rumah lalu pastikan tidak ada tetesan air bocor.",
    impact: "Mencegah ratusan liter air terbuang sia-sia dari tetesan.",
    karmaRecovered: 18,
    color: "#34735a",
    iconUrl: "/3d-assets/icon_water.jpg",
  },
  {
    id: "water-reuse",
    categoryId: "water",
    label: "GUNAKAN KEMBALI AIR TANAMAN",
    detail: "Tampung sisa air cucian beras, sayur, atau buah untuk menyiram tanaman pekarangan.",
    impact: "Membuat siklus pemanfaatan air ganda yang menyuburkan tanah.",
    karmaRecovered: 14,
    color: "#9ed36a",
    iconUrl: "/3d-assets/icon_water.jpg",
  },

  // ── 2. Dosa Energi ──────────────────────────────────────────────────────────
  {
    id: "energy-switchoff",
    categoryId: "energy",
    label: "MEMATIKAN ALAT ELEKTRONIK",
    detail: "Cabut steker charger dan matikan saklar alat elektronik setelah selesai digunakan.",
    impact: "Menghilangkan phantom load listrik dan cegah pemborosan daya.",
    karmaRecovered: 16,
    color: "#65d68b",
    iconUrl: "/3d-assets/icon_energy.jpg",
  },
  {
    id: "energy-reduce-ac",
    categoryId: "energy",
    label: "MENGURANGI PENGGUNAAN AC",
    detail: "Matikan AC selama 2 jam, buka ventilasi udara segar atau gunakan kipas angin.",
    impact: "Mengurangi konsumsi listrik kompresor dan emisi freon.",
    karmaRecovered: 20,
    color: "#4e9b7c",
    iconUrl: "/3d-assets/icon_energy.jpg",
  },
  {
    id: "energy-eco-mode",
    categoryId: "energy",
    label: "MODE HEMAT ENERGI",
    detail: "Aktifkan mode battery saver/eco mode pada gadget dan redupkan kecerahan layar monitor.",
    impact: "Menghemat 25-35% konsumsi baterai dan daya listrik harian.",
    karmaRecovered: 14,
    color: "#e8c66c",
    iconUrl: "/3d-assets/icon_energy.jpg",
  },

  // ── 3. Dosa Sampah ──────────────────────────────────────────────────────────
  {
    id: "waste-no-plastic",
    categoryId: "waste",
    label: "KURANGI PLASTIK SEKALI PAKAI",
    detail: "Tolak kantong kresek, sedotan plastik, dan sendok plastik sepanjang hari ini.",
    impact: "Mencegah sampah anorganik abadi mencemari ekosistem.",
    karmaRecovered: 15,
    color: "#77c6d4",
    iconUrl: "/3d-assets/icon_bottle.jpg",
  },
  {
    id: "waste-tumbler",
    categoryId: "waste",
    label: "MEMBAWA TUMBLER",
    detail: "Gunakan botol minum isi ulang (tumbler) sendiri saat bepergian dan beraktivitas.",
    impact: "Mengeliminasi sampah botol plastik kemasan sekali minum.",
    karmaRecovered: 12,
    color: "#4e9b7c",
    iconUrl: "/3d-assets/icon_bottle.jpg",
  },
  {
    id: "waste-sorting",
    categoryId: "waste",
    label: "MEMILAH SAMPAH",
    detail: "Pilah sampah organik (sisa makanan) dan anorganik kering di tempat terpisah.",
    impact: "Mencegah penumpukan bau gas metana dan permudah daur ulang.",
    karmaRecovered: 18,
    color: "#34735a",
    iconUrl: "/3d-assets/icon_bottle.jpg",
  },
  {
    id: "waste-recycle",
    categoryId: "waste",
    label: "DAUR ULANG BARANG BEKAS",
    detail: "Manfaatkan kembali wadah/kardus bekas atau kumpulkan ke bank sampah terdekat.",
    impact: "Mendukung ekonomi sirkular dan memperpanjang usia material.",
    karmaRecovered: 16,
    color: "#9ed36a",
    iconUrl: "/3d-assets/icon_bottle.jpg",
  },

  // ── 4. Dosa Transportasi ────────────────────────────────────────────────────
  {
    id: "transport-walk",
    categoryId: "transport",
    label: "BERJALAN KAKI",
    detail: "Ganti perjalanan jarak dekat di bawah 1 kilometer dengan berjalan kaki santai.",
    impact: "Nol emisi knalpot dan membakar kalori secara sehat.",
    karmaRecovered: 16,
    color: "#9ed36a",
    iconUrl: "/3d-assets/icon_walk.jpg",
  },
  {
    id: "transport-transit",
    categoryId: "transport",
    label: "TRANSPORTASI UMUM",
    detail: "Gunakan bus kota, angkutan umum, atau kereta untuk bepergian hari ini.",
    impact: "Memangkas emisi karbon per orang hingga 70% dibanding kendaraan pribadi.",
    karmaRecovered: 22,
    color: "#4e9b7c",
    iconUrl: "/3d-assets/icon_walk.jpg",
  },
  {
    id: "transport-cycle",
    categoryId: "transport",
    label: "BERSEPEDA",
    detail: "Gunakan sepeda untuk bepergian santai, berbelanja ke warung, atau berolahraga.",
    impact: "Transportasi ramah lingkungan dengan emisi karbon 0%.",
    karmaRecovered: 18,
    color: "#65d68b",
    iconUrl: "/3d-assets/icon_walk.jpg",
  },
  {
    id: "transport-carpool",
    categoryId: "transport",
    label: "BERBAGI KENDARAAN",
    detail: "Ajak rekan kerja atau teman untuk nebeng satu arah rute yang sama.",
    impact: "Mengurangi kepadatan jalan dan membagi jejak karbon perjalanan.",
    karmaRecovered: 15,
    color: "#e8c66c",
    iconUrl: "/3d-assets/icon_walk.jpg",
  },

  // ── 5. Dosa Makanan ─────────────────────────────────────────────────────────
  {
    id: "food-clean-plate",
    categoryId: "food",
    label: "MENGHABISKAN MAKANAN",
    detail: "Habiskan seluruh porsi makanan di piringmu tanpa menyisakan sebutir nasi pun.",
    impact: "Menghormati energi, air, dan jerih payah petani yang memproduksi makanan.",
    karmaRecovered: 16,
    color: "#e8c66c",
    iconUrl: "/3d-assets/icon_plate.jpg",
  },
  {
    id: "food-portion",
    categoryId: "food",
    label: "MENGATUR PORSI MAKAN",
    detail: "Ambil porsi makan secukupnya, dan simpan rapi di wadah tertutup bila ada sisa.",
    impact: "Mencegah timbunan food waste yang menghasilkan gas metana berbahaya.",
    karmaRecovered: 14,
    color: "#4e9b7c",
    iconUrl: "/3d-assets/icon_plate.jpg",
  },
  {
    id: "food-compost",
    categoryId: "food",
    label: "MEMBUAT KOMPOS MAKANAN",
    detail: "Kumpulkan sisa kulit buah dan potongan sayuran mentah untuk diolah jadi kompos tanah.",
    impact: "Mengembalikan nutrisi organik ke bumi tanpa berakhir di TPA.",
    karmaRecovered: 20,
    color: "#34735a",
    iconUrl: "/3d-assets/icon_plate.jpg",
  },

  // ── 6. Dosa Konsumsi ────────────────────────────────────────────────────────
  {
    id: "consumption-no-buy",
    categoryId: "consumption",
    label: "MENGURANGI BELANJA TIDAK PERLU",
    detail: "Terapkan tantangan 24 jam tanpa checkout barang online non-esensial.",
    impact: "Mencegah limbah kemasan bubble wrap dan emisi kurir pengiriman.",
    karmaRecovered: 18,
    color: "#72b8ed",
    iconUrl: "/3d-assets/icon_consumption.jpg",
  },
  {
    id: "consumption-reuse-old",
    categoryId: "consumption",
    label: "MENGGUNAKAN BARANG LAMA",
    detail: "Rawat, bersihkan, atau modifikasi pakaian dan barang lama agar nyaman dipakai kembali.",
    impact: "Menolak tren fast fashion dan memperpanjang daur hidup produk.",
    karmaRecovered: 15,
    color: "#9ed36a",
    iconUrl: "/3d-assets/icon_consumption.jpg",
  },
  {
    id: "consumption-donate",
    categoryId: "consumption",
    label: "MENDONASIKAN BARANG LAYAK",
    detail: "Pilah barang atau pakaian layak pakai di lemarimu lalu donasikan ke yang membutuhkan.",
    impact: "Memberikan nilai guna kedua pada barang melalui sirkulasi sosial.",
    karmaRecovered: 22,
    color: "#4e9b7c",
    iconUrl: "/3d-assets/icon_consumption.jpg",
  },

  // ── 7. Dosa Digital ─────────────────────────────────────────────────────────
  {
    id: "digital-clean-files",
    categoryId: "digital",
    label: "MEMBERSIHKAN FILE",
    detail: "Hapus file sampah, duplicate download, atau cache besar di cloud dan penyimpanan lokal.",
    impact: "Mengurangi konsumsi listrik server penyimpanan data center global.",
    karmaRecovered: 14,
    color: "#65d68b",
    iconUrl: "/3d-assets/icon_digital.jpg",
  },
  {
    id: "digital-spam-email",
    categoryId: "digital",
    label: "MENGHAPUS EMAIL SPAM",
    detail: "Hapus minimal 50 email spam/promosi lawas dan unsubscribe dari newsletter yang tak dibaca.",
    impact: "Memangkas emisi karbon tersembunyi dari lalu lintas server email.",
    karmaRecovered: 16,
    color: "#4e9b7c",
    iconUrl: "/3d-assets/icon_digital.jpg",
  },
  {
    id: "digital-detox",
    categoryId: "digital",
    label: "MENGURANGI KONSUMSI DIGITAL",
    detail: "Matikan gadget atau screen time 1 jam sebelum tidur untuk istirahat tanpa radiasi layar.",
    impact: "Menghemat baterai gadget dan mengistirahatkan pikiran dari stimulasi layar.",
    karmaRecovered: 18,
    color: "#34735a",
    iconUrl: "/3d-assets/icon_digital.jpg",
  },

  // ── 8. Dosa Alam ────────────────────────────────────────────────────────────
  {
    id: "nature-plant-tree",
    categoryId: "nature",
    label: "MENANAM POHON",
    detail: "Tanam bibit pohon, tanaman hias, atau tanaman herbal di pot maupun halaman rumah.",
    impact: "Menghadirkan penyerap karbon alami dan menyegarkan oksigen udara.",
    karmaRecovered: 25,
    color: "#34735a",
    iconUrl: "/3d-assets/icon_nature.jpg",
  },
  {
    id: "nature-care-plants",
    categoryId: "nature",
    label: "MERAWAT TANAMAN",
    detail: "Siram tanaman di sekitarmu, bersihkan daun kering, dan beri nutrisi pupuk alami.",
    impact: "Menjaga vegetasi hijau di sekitarmu tetap sehat dan berkembang mekar.",
    karmaRecovered: 16,
    color: "#4e9b7c",
    iconUrl: "/3d-assets/icon_nature.jpg",
  },
  {
    id: "nature-clean-env",
    categoryId: "nature",
    label: "MEMBERSIHKAN LINGKUNGAN",
    detail: "Pungut sampah di halaman, selokan, taman terdekat, atau ruang terbuka hijau sekitarmu.",
    impact: "Menyelamatkan tanah dan biota lokal dari pencemaran sampah liar.",
    karmaRecovered: 20,
    color: "#9ed36a",
    iconUrl: "/3d-assets/icon_nature.jpg",
  },
];

export function getRedemptionActionsForCategory(categoryId?: string): RedemptionAction[] {
  if (!categoryId) return REDEMPTION_ACTIONS;
  const normalizedId = categoryId === "plastic" ? "waste" : categoryId;
  const filtered = REDEMPTION_ACTIONS.filter(
    (action) => action.categoryId === normalizedId
  );
  return filtered.length > 0 ? filtered : REDEMPTION_ACTIONS;
}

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
