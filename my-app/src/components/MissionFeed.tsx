import { useEffect, useRef, useState } from "react";

// ─── Types ────────────────────────────────────────────────────────────────────

interface Achievement {
  id: number;
  user: string;
  avatar: string;
  role: string;
  mission: string;
  badge: string;
  badgeColor: string;
  time: string;
  points: number;
}

// ─── Data ─────────────────────────────────────────────────────────────────────

const ACHIEVEMENTS: Achievement[] = [
  {
    id: 1,
    user: "Saman Malik",
    avatar: "SM",
    role: "Aktivis Komunitas",
    mission: "Melakukan penebusan 400 poin hari ini dengan memungut sampah di pantai! 🔥",
    badge: "Rekor Harian",
    badgeColor: "#f97316",
    time: "2 menit lalu",
    points: 400,
  },
  {
    id: 2,
    user: "Bilal Ahmed",
    avatar: "BA",
    role: "Spesialis Konservasi",
    mission: "Konsisten 30 hari tanpa sedotan dan kantong plastik sekali pakai!",
    badge: "Streak 30 Hari",
    badgeColor: "#6366f1",
    time: "8 menit lalu",
    points: 300,
  },
  {
    id: 3,
    user: "Aliza Khan",
    avatar: "AK",
    role: "Relawan Lingkungan",
    mission: "Berhasil mengolah 15kg sampah organik dapur menjadi kompos subur.",
    badge: "Misi Selesai",
    badgeColor: "#22c55e",
    time: "15 menit lalu",
    points: 500,
  },
  {
    id: 4,
    user: "Omar Raza",
    avatar: "OR",
    role: "Koordinator Gerakan",
    mission: "Menyelesaikan misi 'Bebas Emisi' dengan bersepeda ke tempat kerja selama 2 minggu.",
    badge: "Pahlawan Hijau",
    badgeColor: "#ec4899",
    time: "22 menit lalu",
    points: 1000,
  },
  {
    id: 5,
    user: "Briana Patton",
    avatar: "BP",
    role: "Penggiat Daur Ulang",
    mission: "Bank sampah lingkungan berhasil mengumpulkan 80kg plastik daur ulang.",
    badge: "Daur Ulang",
    badgeColor: "#818cf8",
    time: "31 menit lalu",
    points: 250,
  },
  {
    id: 6,
    user: "Farhan Siddiqui",
    avatar: "FS",
    role: "Duta Pohon",
    mission: "Menukar 250 poin karma untuk penanaman 5 bibit mangrove di pesisir.",
    badge: "Tebus Cerdas",
    badgeColor: "#f59e0b",
    time: "45 menit lalu",
    points: 250,
  },
  {
    id: 7,
    user: "Sana Sheikh",
    avatar: "SS",
    role: "Penyuluh Kehutanan",
    mission: "Target adopsi 20 bibit pohon lokal akhirnya tercapai bulan ini!",
    badge: "Adopsi Pohon",
    badgeColor: "#14b8a6",
    time: "1 jam lalu",
    points: 600,
  },
  {
    id: 8,
    user: "Zainab Hussain",
    avatar: "ZH",
    role: "Penghemat Energi",
    mission: "Hemat listrik 35% bulan ini dengan memanfaatkan ventilasi alami dan mematikan AC.",
    badge: "Hemat Energi",
    badgeColor: "#8b5cf6",
    time: "1 jam lalu",
    points: 200,
  },
  {
    id: 9,
    user: "Hassan Ali",
    avatar: "HA",
    role: "Penggerak Pemuda",
    mission: "Aksi bersih aliran sungai sukses melibatkan 50 warga sekitar.",
    badge: "Aksi Kolektif",
    badgeColor: "#06b6d4",
    time: "2 jam lalu",
    points: 350,
  },
  {
    id: 10,
    user: "Rina Dewi",
    avatar: "RD",
    role: "Analis Lingkungan",
    mission: "Audit jejak karbon pribadi turun 20% dibandingkan bulan sebelumnya.",
    badge: "Karbon Rendah",
    badgeColor: "#84cc16",
    time: "2 jam lalu",
    points: 175,
  },
  {
    id: 11,
    user: "Kevin Santoso",
    avatar: "KS",
    role: "Pecinta Alam",
    mission: "Pertama kali menuntaskan tantangan 'Zero Waste' selama satu pekan penuh!",
    badge: "Pencapaian Baru",
    badgeColor: "#f97316",
    time: "3 jam lalu",
    points: 100,
  },
  {
    id: 12,
    user: "Maya Putri",
    avatar: "MP",
    role: "Kreator Peduli Bumi",
    mission: "Mengajak 100 pengikut media sosial mulai membawa wadah makan dan tumbler sendiri.",
    badge: "Inspirasi Hijau",
    badgeColor: "#e11d48",
    time: "3 jam lalu",
    points: 450,
  },
];

// Avatar colors per initials
const AVATAR_COLORS = [
  "#6366f1", "#f97316", "#22c55e", "#ec4899",
  "#818cf8", "#f59e0b", "#14b8a6", "#8b5cf6",
  "#06b6d4", "#84cc16", "#e11d48", "#0ea5e9",
];

// ─── Card ─────────────────────────────────────────────────────────────────────

function AchievementCard({ item, index }: { item: Achievement; index: number }) {
  const avatarColor = AVATAR_COLORS[index % AVATAR_COLORS.length];

  return (
    <div
      style={{
        background: "#f8f6ea",
        borderRadius: 18,
        padding: "18px 20px",
        border: "2px solid #4e9b7c",
        boxShadow: "0 5px 0 #34735a, 0 10px 24px rgba(32,48,40,0.08)",
        marginBottom: 16,
        width: "100%",
      }}
    >
      {/* Badge */}
      <div
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: 5,
          background: "#dcf2eb",
          border: `1.5px solid ${item.badgeColor}`,
          borderRadius: 999,
          padding: "3px 10px",
          marginBottom: 10,
        }}
      >
        <span
          style={{
            width: 6,
            height: 6,
            borderRadius: "50%",
            background: item.badgeColor,
            display: "inline-block",
          }}
        />
        <span
          style={{
            fontSize: 10,
            fontWeight: 800,
            color: item.badgeColor,
            fontFamily: "var(--font-mono, 'Space Mono', monospace)",
            letterSpacing: "0.5px",
          }}
        >
          {item.badge}
        </span>
      </div>

      {/* Mission text */}
      <p
        style={{
          fontSize: 13,
          lineHeight: 1.6,
          color: "#203028",
          fontStyle: "italic",
          margin: "0 0 14px",
          fontWeight: 500,
        }}
      >
        "{item.mission}"
      </p>

      {/* Footer */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          {/* Avatar */}
          <div
            style={{
              width: 36,
              height: 36,
              borderRadius: "50%",
              background: avatarColor,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 12,
              fontWeight: 800,
              color: "#fff",
              flexShrink: 0,
            }}
          >
            {item.avatar}
          </div>
          <div>
            <div style={{ fontSize: 13, fontWeight: 800, color: "#203028" }}>
              {item.user}
            </div>
            <div style={{ fontSize: 11, color: "#385244", fontWeight: 600 }}>
              {item.role}
            </div>
          </div>
        </div>

        {/* Points + time */}
        <div style={{ textAlign: "right" }}>
          <div
            style={{
              fontSize: 13,
              fontWeight: 900,
              color: "#24634c",
              fontFamily: "var(--font-mono, 'Space Mono', monospace)",
            }}
          >
            +{item.points.toLocaleString()} poin
          </div>
          <div style={{ fontSize: 10, color: "#405c4d", marginTop: 2, fontWeight: 600, fontFamily: "var(--font-mono, 'Space Mono', monospace)" }}>
            {item.time}
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Scrolling Column ─────────────────────────────────────────────────────────

function ScrollColumn({
  items,
  speed = 14,
  reversed = false,
}: {
  items: Achievement[];
  speed?: number;
  reversed?: boolean;
}) {
  const colRef = useRef<HTMLDivElement>(null);
  const posRef = useRef(0);
  const frameRef = useRef<number | null>(null);
  const [paused, setPaused] = useState(false);

  // Duplicate for infinite loop
  const doubled = [...items, ...items];

  useEffect(() => {
    const el = colRef.current;
    if (!el) return;

    const half = el.scrollHeight / 2;

    const tick = () => {
      if (!paused) {
        posRef.current += reversed ? -speed / 60 : speed / 60;

        if (posRef.current >= half) posRef.current -= half;
        if (posRef.current < 0) posRef.current += half;

        el.style.transform = `translateY(-${posRef.current}px)`;
      }
      frameRef.current = requestAnimationFrame(tick);
    };

    frameRef.current = requestAnimationFrame(tick);
    return () => {
      if (frameRef.current) cancelAnimationFrame(frameRef.current);
    };
  }, [paused, speed, reversed]);

  return (
    <div
      style={{ overflow: "hidden", flex: 1, minWidth: 0 }}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={() => setPaused(true)}
      onTouchEnd={() => setPaused(false)}
    >
      <div ref={colRef} style={{ willChange: "transform" }}>
        {doubled.map((item, i) => (
          <AchievementCard key={`${item.id}-${i}`} item={item} index={item.id - 1} />
        ))}
      </div>
    </div>
  );
}

// ─── Main Component ───────────────────────────────────────────────────────────

export default function MissionFeed() {
  // Split into 3 columns
  const col1 = ACHIEVEMENTS.slice(0, 4);
  const col2 = ACHIEVEMENTS.slice(4, 8);
  const col3 = ACHIEVEMENTS.slice(8, 12);

  return (
    <div
      className="w-full py-8 sm:py-12 md:py-16 px-4 sm:px-6 md:px-[10%]"
      style={{
        fontFamily: "var(--font-body, system-ui, sans-serif)",
        background: "#d2ebde",
      }}
    >
      {/* Header */}
      <div style={{ textAlign: "center", marginBottom: 48 }}>
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 6,
            background: "#f8f6ea",
            border: "2px solid #4e9b7c",
            borderRadius: 999,
            padding: "6px 16px",
            fontSize: 10,
            fontWeight: 900,
            color: "#24634c",
            letterSpacing: "1.2px",
            boxShadow: "0 3px 0 #34735a",
            marginBottom: 16,
          }}
        >
          <span
            style={{
              width: 7,
              height: 7,
              borderRadius: "50%",
              background: "#4e9b7c",
              display: "inline-block",
              boxShadow: "0 0 0 2px #dcf2eb",
              animation: "livePulse 2s ease-in-out infinite",
            }}
          />
          LIVE PENCAPAIAN KOMUNITAS
        </div>

        <h2
          className="font-display"
          style={{
            fontSize: "clamp(28px, 4.5vw, 48px)",
            color: "#203028",
            margin: "0 0 14px",
            lineHeight: 1.15,
            textTransform: "uppercase",
          }}
        >
          RIBUAN PENEBUSAN DISELESAIKAN
          <br /><span style={{ color: "#4e9b7c" }}>SETIAP HARINYA.</span>
        </h2>

        <p
          style={{
            fontSize: 16,
            color: "#385244",
            maxWidth: 480,
            margin: "0 auto",
            lineHeight: 1.65,
            fontWeight: 500,
          }}
        >
          Lihat aksi nyata penebusan dosa dan misi lingkungan yang berhasil diselesaikan oleh para penggiat Karma Bumi.
        </p>
      </div>

      {/* Columns */}
      <div
        style={{
          maxWidth: "100%",
          margin: "0 auto",
          position: "relative",
        }}
      >
        {/* Top fade */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: 80,
            background: "linear-gradient(to bottom, #d2ebde, transparent)",
            zIndex: 10,
            pointerEvents: "none",
          }}
        />
        {/* Bottom fade */}
        <div
          style={{
            position: "absolute",
            bottom: 0,
            left: 0,
            right: 0,
            height: 80,
            background: "linear-gradient(to top, #d2ebde, transparent)",
            zIndex: 10,
            pointerEvents: "none",
          }}
        />

        <div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
          style={{
            height: 580,
            overflow: "hidden",
          }}
        >
          <div className="h-full overflow-hidden flex flex-col">
            <ScrollColumn items={col1} speed={14} reversed={false} />
          </div>
          <div className="hidden md:flex h-full overflow-hidden flex-col">
            <ScrollColumn items={col2} speed={18} reversed={true} />
          </div>
          <div className="hidden lg:flex h-full overflow-hidden flex-col">
            <ScrollColumn items={col3} speed={15} reversed={false} />
          </div>
        </div>
      </div>

      {/* Keyframes */}
      <style>{`
        @keyframes livePulse {
          0%, 100% { box-shadow: 0 0 0 2px #dcf2eb; }
          50%       { box-shadow: 0 0 0 4px #82c3aa; }
        }
      `}</style>
    </div>
  );
}