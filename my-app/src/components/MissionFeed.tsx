import React, { useEffect, useRef, useState } from "react";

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
    role: "Customer Support Lead",
    mission: "Melakukan penebusan 400k hari ini. Rekor pribadi terbaru! 🔥",
    badge: "Rekor Harian",
    badgeColor: "#f97316",
    time: "2 menit lalu",
    points: 400,
  },
  {
    id: 2,
    user: "Bilal Ahmed",
    avatar: "BA",
    role: "IT Manager",
    mission: "Tidak berbuat dosa keuangan selama 30 hari berturut-turut. Konsisten!",
    badge: "Streak 30 Hari",
    badgeColor: "#6366f1",
    time: "8 menit lalu",
    points: 300,
  },
  {
    id: 3,
    user: "Aliza Khan",
    avatar: "AK",
    role: "Business Analyst",
    mission: "Berhasil menabung 1 juta bulan ini tanpa melebihi anggaran.",
    badge: "Misi Selesai",
    badgeColor: "#22c55e",
    time: "15 menit lalu",
    points: 500,
  },
  {
    id: 4,
    user: "Omar Raza",
    avatar: "OR",
    role: "CEO",
    mission: "Menyelesaikan misi 'Zero Hutang' dengan melunasi cicilan terakhir.",
    badge: "Bebas Hutang",
    badgeColor: "#ec4899",
    time: "22 menit lalu",
    points: 1000,
  },
  {
    id: 5,
    user: "Briana Patton",
    avatar: "BP",
    role: "Operations Manager",
    mission: "Investasi otomatis berjalan sempurna selama 7 minggu tanpa gangguan.",
    badge: "Auto Invest",
    badgeColor: "#818cf8",
    time: "31 menit lalu",
    points: 250,
  },
  {
    id: 6,
    user: "Farhan Siddiqui",
    avatar: "FS",
    role: "Marketing Director",
    mission: "Penebusan 250k reward points untuk cashback. Dipakai bijak!",
    badge: "Smart Redeem",
    badgeColor: "#f59e0b",
    time: "45 menit lalu",
    points: 250,
  },
  {
    id: 7,
    user: "Sana Sheikh",
    avatar: "SS",
    role: "Sales Manager",
    mission: "Dana darurat 6 bulan akhirnya tercapai setelah 11 bulan menabung.",
    badge: "Dana Darurat",
    badgeColor: "#14b8a6",
    time: "1 jam lalu",
    points: 600,
  },
  {
    id: 8,
    user: "Zainab Hussain",
    avatar: "ZH",
    role: "Project Manager",
    mission: "Tidak ada pengeluaran impulsif selama 2 minggu. Disiplin total.",
    badge: "Disiplin",
    badgeColor: "#8b5cf6",
    time: "1 jam lalu",
    points: 200,
  },
  {
    id: 9,
    user: "Hassan Ali",
    avatar: "HA",
    role: "E-commerce Manager",
    mission: "Misi tabungan liburan tercapai 3 bulan lebih cepat dari target.",
    badge: "Target Tercapai",
    badgeColor: "#06b6d4",
    time: "2 jam lalu",
    points: 350,
  },
  {
    id: 10,
    user: "Rina Dewi",
    avatar: "RD",
    role: "Financial Analyst",
    mission: "Laporan bulanan selesai dengan surplus 15% dari estimasi awal.",
    badge: "Surplus",
    badgeColor: "#84cc16",
    time: "2 jam lalu",
    points: 175,
  },
  {
    id: 11,
    user: "Kevin Santoso",
    avatar: "KS",
    role: "Freelancer",
    mission: "Pertama kali menebus reward di atas 100k dalam satu hari. Milestone!",
    badge: "Milestone",
    badgeColor: "#f97316",
    time: "3 jam lalu",
    points: 100,
  },
  {
    id: 12,
    user: "Maya Putri",
    avatar: "MP",
    role: "Content Creator",
    mission: "Berhasil melewati bulan tanpa utang kartu kredit untuk pertama kalinya.",
    badge: "Pertama Kali",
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
        background: "#fff",
        borderRadius: 18,
        padding: "18px 20px",
        border: "1px solid rgba(226,232,240,0.8)",
        boxShadow: "0 4px 20px rgba(15,23,42,0.06)",
        marginBottom: 12,
        width: "100%",
      }}
    >
      {/* Badge */}
      <div
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: 5,
          background: `${item.badgeColor}14`,
          border: `1px solid ${item.badgeColor}30`,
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
            fontWeight: 700,
            color: item.badgeColor,
            letterSpacing: "0.2px",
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
          color: "#334155",
          fontStyle: "italic",
          margin: "0 0 14px",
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
            <div style={{ fontSize: 13, fontWeight: 700, color: "#0f172a" }}>
              {item.user}
            </div>
            <div style={{ fontSize: 11, color: "#6366f1", fontWeight: 600 }}>
              {item.role}
            </div>
          </div>
        </div>

        {/* Points + time */}
        <div style={{ textAlign: "right" }}>
          <div
            style={{
              fontSize: 13,
              fontWeight: 800,
              color: "#22c55e",
            }}
          >
            +{item.points.toLocaleString()} pts
          </div>
          <div style={{ fontSize: 10, color: "#94a3b8", marginTop: 2 }}>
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
  speed = 40,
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
      style={{
        width: "100%",
        fontFamily: "system-ui, -apple-system, BlinkMacSystemFont, sans-serif",
        background: "#f8fafc",
        padding: "64px 20px",
      }}
    >
      {/* Header */}
      <div style={{ textAlign: "center", marginBottom: 48 }}>
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 6,
            background: "#fff",
            border: "1px solid #e0e7ff",
            borderRadius: 999,
            padding: "5px 14px",
            fontSize: 11,
            fontWeight: 700,
            color: "#6366f1",
            letterSpacing: "0.5px",
            marginBottom: 20,
          }}
        >
          <span
            style={{
              width: 6,
              height: 6,
              borderRadius: "50%",
              background: "#22c55e",
              display: "inline-block",
              boxShadow: "0 0 0 2px #dcfce7",
              animation: "livePulse 2s ease-in-out infinite",
            }}
          />
          Live Pencapaian
        </div>

        <h2
          style={{
            fontSize: "clamp(28px, 5vw, 44px)",
            fontWeight: 800,
            color: "#0f172a",
            margin: "0 0 14px",
            letterSpacing: "-0.8px",
            lineHeight: 1.15,
          }}
        >
          Ribuan misi diselesaikan
          <br />setiap harinya.
        </h2>

        <p
          style={{
            fontSize: 15,
            color: "#64748b",
            maxWidth: 460,
            margin: "0 auto",
            lineHeight: 1.7,
          }}
        >
          Lihat pencapaian nyata dari pengguna CashMind — penebusan, rekor, dan misi keuangan yang berhasil ditaklukkan.
        </p>
      </div>

      {/* Columns */}
      <div
        style={{
          maxWidth: 1060,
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
            background: "linear-gradient(to bottom, #f8fafc, transparent)",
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
            background: "linear-gradient(to top, #f8fafc, transparent)",
            zIndex: 10,
            pointerEvents: "none",
          }}
        />

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: 16,
            height: 580,
            overflow: "hidden",
          }}
        >
          <ScrollColumn items={col1} speed={38} reversed={false} />
          <ScrollColumn items={col2} speed={50} reversed={true} />
          <ScrollColumn items={col3} speed={43} reversed={false} />
        </div>
      </div>

      {/* Keyframes */}
      <style>{`
        @keyframes livePulse {
          0%, 100% { box-shadow: 0 0 0 2px #dcfce7; }
          50%       { box-shadow: 0 0 0 4px #bbf7d0; }
        }
      `}</style>
    </div>
  );
}