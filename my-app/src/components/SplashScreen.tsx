import { useEffect, useState, useRef } from "react";
import { motion } from "framer-motion";
import PlantMascotUtama from "./PlantMascotUtama";

interface SplashScreenProps {
  onComplete: () => void;
  durationMs?: number;
}

export default function SplashScreen({
  onComplete,
  durationMs = 3000,
}: SplashScreenProps) {
  const [progress, setProgress] = useState(0);
  const [isDone, setIsDone] = useState(false);
  const completedRef = useRef(false);

  const handleFinish = () => {
    if (completedRef.current) return;
    completedRef.current = true;
    setIsDone(true);
    // Beri sedikit jeda mikro agar progress bar terlihat 100% sebelum tirai naik
    setTimeout(() => {
      onComplete();
    }, 150);
  };

  useEffect(() => {
    // Kunci scroll halaman selama splash aktif
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    // Progress bar animasi halus dari 0 sampai 100%
    const intervalMs = 25;
    const totalSteps = (durationMs - 400) / intervalMs;
    const increment = 100 / totalSteps;

    const timer = setInterval(() => {
      setProgress((prev) => {
        const next = prev + increment;
        if (next >= 100) {
          clearInterval(timer);
          setTimeout(handleFinish, 180);
          return 100;
        }
        return next;
      });
    }, intervalMs);

    // ESC shortcut untuk lewati seketika
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        clearInterval(timer);
        handleFinish();
      }
    };
    window.addEventListener("keydown", onKey);

    return () => {
      document.body.style.overflow = originalOverflow;
      clearInterval(timer);
      window.removeEventListener("keydown", onKey);
    };
  }, [durationMs]);

  // Partikel daun melayang dengan warna alam landing page
  const floatingLeaves = [
    { id: 1, left: "7%", top: "76%", size: 22, rot: 25, dur: 5.5, delay: 0 },
    { id: 2, left: "18%", top: "58%", size: 16, rot: -30, dur: 6.2, delay: 0.8 },
    { id: 3, left: "32%", top: "82%", size: 18, rot: 15, dur: 5.0, delay: 0.3 },
    { id: 4, left: "68%", top: "72%", size: 24, rot: -20, dur: 5.8, delay: 1.1 },
    { id: 5, left: "82%", top: "80%", size: 17, rot: 42, dur: 5.2, delay: 0.5 },
    { id: 6, left: "91%", top: "54%", size: 20, rot: -15, dur: 6.5, delay: 1.3 },
    { id: 7, left: "48%", top: "88%", size: 15, rot: 35, dur: 4.8, delay: 0.2 },
    { id: 8, left: "12%", top: "28%", size: 18, rot: -40, dur: 7.0, delay: 1.6 },
    { id: 9, left: "86%", top: "24%", size: 16, rot: 20, dur: 6.8, delay: 0.9 },
  ];

  return (
    <motion.div
      key="karma-splash-container"
      role="dialog"
      aria-label="Splash Screen Karma Bumi"
      initial={{ opacity: 0, y: 0 }}
      animate={{
        opacity: isDone ? 0 : 1,
        y: isDone ? "-100%" : 0,
        transition: {
          duration: isDone ? 0.85 : 0.4,
          ease: [0.76, 0, 0.24, 1], // Kurva halus mengangkat tirai ke atas
        },
      }}
      exit={{
        opacity: 0,
        y: "-100%",
        transition: {
          duration: 0.85,
          ease: [0.76, 0, 0.24, 1],
        },
      }}
      className="fixed inset-0 z-[9999] flex flex-col items-center justify-center overflow-hidden select-none pointer-events-auto"
      style={{
        // Palet harmonis dengan Landing Page (Sage green ke Warm cream)
        background:
          "linear-gradient(178deg, #d3eee0 0%, #e6f5ec 34%, #f8f6ea 74%, #f3eee0 100%)",
        boxShadow: "0 30px 60px -10px rgba(32, 48, 40, 0.25)",
      }}
    >
      {/* ── Ambient Radial Glows (Gaya Eco Pastoral) ────────────── */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(circle at 50% 0%, rgba(78, 155, 124, 0.22) 0%, transparent 60%)",
        }}
      />
      <div
        className="absolute pointer-events-none"
        style={{
          width: 580,
          height: 580,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(255, 255, 255, 0.9) 0%, rgba(210, 235, 222, 0.5) 45%, transparent 75%)",
          top: "48%",
          left: "50%",
          transform: "translate(-50%, -50%)",
        }}
      />
      <div
        className="absolute bottom-0 inset-x-0 h-40 pointer-events-none"
        style={{
          background:
            "linear-gradient(to top, rgba(248, 246, 234, 0.9) 0%, transparent 100%)",
        }}
      />

      {/* ── Daun Botani Mengambang ──────────────────────────────── */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {floatingLeaves.map((leaf) => (
          <motion.div
            key={leaf.id}
            initial={{ opacity: 0, y: 0, rotate: leaf.rot }}
            animate={{
              opacity: [0, 0.65, 0.35, 0.7, 0],
              y: [-15, -100],
              x: [0, leaf.id % 2 === 0 ? 24 : -24],
              rotate: [leaf.rot, leaf.rot + 25],
            }}
            transition={{
              duration: leaf.dur,
              delay: leaf.delay,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            style={{
              position: "absolute",
              left: leaf.left,
              top: leaf.top,
              width: leaf.size,
              height: leaf.size,
            }}
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              className="w-full h-full text-[#4e9b7c]/45 drop-shadow-sm"
            >
              <path
                d="M12 2C6.5 2 3 6.5 3 12c0 4.5 3 8 7 9 0-3 1-6 3-8 2-2 5-3 8-3 0-5.5-3.5-8-9-8z"
                fill="currentColor"
              />
            </svg>
          </motion.div>
        ))}
      </div>

      {/* ── Tombol Lewati (Pill Elegan) ─────────────────────────── */}
      <motion.div
        className="absolute top-6 right-6 z-30"
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.4 }}
      >
        <button
          type="button"
          onClick={handleFinish}
          className="group flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#4e9b7c]/25 bg-white/80 hover:bg-white text-[11px] font-mono tracking-widest text-[#385244] hover:text-[#203028] shadow-sm hover:shadow transition-all duration-300 backdrop-blur-md cursor-pointer"
          title="Tekan ESC untuk lewati"
        >
          <span>LEWATI</span>
          <svg
            className="w-3.5 h-3.5 text-[#4e9b7c] transition-transform group-hover:translate-x-0.5"
            viewBox="0 0 12 12"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.75"
          >
            <path
              d="M2 6h8M7 3l3 3-3 3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
      </motion.div>

      {/* ── Stage Konten Utama ──────────────────────────────────── */}
      <motion.div
        animate={{
          y: isDone ? -40 : 0,
          opacity: isDone ? 0.3 : 1,
        }}
        transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
        className="relative z-10 flex flex-col items-center justify-center px-6 max-w-lg text-center"
      >
        {/* Lingkaran ripple dekoratif di balik mascot */}
        <motion.div
          animate={{ scale: [0.94, 1.12, 0.94], opacity: [0.25, 0.45, 0.25] }}
          transition={{
            duration: 4.0,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute pointer-events-none"
          style={{
            width: 330,
            height: 330,
            borderRadius: "50%",
            border: "1.5px dashed rgba(78, 155, 124, 0.3)",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
          }}
        />

        {/* ── Judul KARMA BUMI (Font Display Stojam) ─────────────── */}
        <motion.h1
          initial={{ opacity: 0, scale: 0.92, y: 8 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.08, ease: "easeOut" }}
          className="font-display text-5xl sm:text-6xl md:text-7xl font-bold tracking-[0.14em] text-[#203028] uppercase leading-none drop-shadow-sm mb-4"
          style={{
            textShadow: "0 2px 24px rgba(78, 155, 124, 0.2)",
          }}
        >
          KARMA BUMI
        </motion.h1>

        {/* ── PlantMascotUtama ───────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, scale: 0.6, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{
            type: "spring",
            stiffness: 240,
            damping: 18,
            delay: 0.15,
          }}
          className="relative my-3 flex flex-col items-center"
        >
          {/* PlantMascotUtama Utama */}
          <motion.div
            animate={{ y: [0, -7, 0] }}
            transition={{
              duration: 2.6,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="relative cursor-pointer"
          >
            <PlantMascotUtama spriteWidth={136} />

            {/* Bayangan halus dan aura rumput di bawah mascot */}
            <motion.div
              animate={{
                scale: [0.9, 1.15, 0.9],
                opacity: [0.35, 0.6, 0.35],
              }}
              transition={{
                duration: 2.6,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              style={{
                width: 104,
                height: 14,
                margin: "-4px auto 0",
                background:
                  "radial-gradient(ellipse, rgba(52, 115, 90, 0.32) 0%, rgba(78, 155, 124, 0.1) 50%, transparent 75%)",
                borderRadius: "50%",
                filter: "blur(4px)",
              }}
            />
          </motion.div>
        </motion.div>

        {/* ── Subtitle / Tagline Inspiratif ──────────────────────── */}
        <motion.p
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.25, ease: "easeOut" }}
          className="text-sm sm:text-base font-body text-[#385244] mt-1 max-w-sm leading-relaxed"
        >
          Tebus jejak ekologismu, rawat harmoni alam bersama kami.{" "}
          <span className="text-[#34735a] font-bold">Mulai hari ini.</span>
        </motion.p>

        {/* ── Modern Progress Bar ───────────────────────────────── */}
        <motion.div
          className="w-56 sm:w-64 mt-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.35 }}
        >
          {/* Track Bar */}
          <div className="h-[5px] w-full bg-[#d2ebde] rounded-full overflow-hidden border border-[#4e9b7c]/20 p-[0.5px]">
            <motion.div
              style={{
                width: `${progress}%`,
                height: "100%",
                borderRadius: 9999,
                background:
                  "linear-gradient(90deg, #4e9b7c 0%, #34735a 80%, #203028 100%)",
                boxShadow: "0 0 10px rgba(78, 155, 124, 0.4)",
              }}
              transition={{ ease: "linear" }}
            />
          </div>
          <div className="flex justify-between items-center mt-2 px-0.5 text-[10px] font-mono tracking-widest text-[#4a6857]">
            <span className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#4e9b7c] animate-pulse" />
              {progress >= 100 ? "MEMBUKA SANCTUARY..." : "MEMPERSIAPKAN SANCTUARY"}
            </span>
            <span className="font-semibold text-[#34735a]">
              {Math.round(progress)}%
            </span>
          </div>
        </motion.div>
      </motion.div>

      {/* ── Lanskap Halus di Bagian Bawah ─────────────────────── */}
      <div className="absolute bottom-0 inset-x-0 pointer-events-none flex items-end justify-between px-6 sm:px-14 opacity-35">
        {/* Bukit/siluet tanaman kiri */}
        <div className="flex items-end gap-2.5">
          {[36, 56, 44].map((h, i) => (
            <div
              key={i}
              style={{ height: h }}
              className="w-4 sm:w-5 bg-[#4e9b7c]/25 rounded-t-full"
            />
          ))}
        </div>

        {/* Lingkaran lembut tengah */}
        <div className="hidden sm:block w-36 h-36 rounded-full border border-[#4e9b7c] -mb-18" />

        {/* Bukit/siluet tanaman kanan */}
        <div className="flex items-end gap-2.5">
          {[46, 58, 38].map((h, i) => (
            <div
              key={i}
              style={{ height: h }}
              className="w-4 sm:w-5 bg-[#4e9b7c]/25 rounded-t-full"
            />
          ))}
        </div>
      </div>
    </motion.div>
  );
}
