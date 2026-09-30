import { Scale, Heart } from "lucide-react";

export function Footer() {
  return (
    <footer className="w-full border-t border-[var(--color-border)]/60 bg-[var(--bg-surface)] py-12 px-4 sm:px-6 lg:px-8 mt-auto text-left">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
        <div className="space-y-3 max-w-md">
          <a
            href="/"
            className="flex items-center gap-2 font-display text-base font-bold tracking-wider text-[var(--green-glow)] select-none"
          >
            <img src="/Logo/Logo_KarmaBumi.png" alt="Karma Bumi Logo" className="h-6 w-auto object-contain shrink-0" />
            <span>KARMA BUMI</span>
          </a>
          <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
            The Eco-Confession Engine. Mengubah refleksi kebiasaan buruk lingkungan
            menjadi aksi nyata dan pertumbuhan pohon virtual.
          </p>
          <p className="text-[11px] font-mono text-[var(--amber-sin)] tracking-wide">
            ✦ WE DON'T JUDGE — AKUI &bull; TEBUS &bull; TUMBUHKAN
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-8 text-xs">
          <div>
            <span className="font-semibold text-[var(--text-primary)] uppercase tracking-wider block mb-3 font-mono">
              Eksplorasi
            </span>
            <ul className="space-y-2 text-[var(--text-secondary)]">
              <li>
                <a href="/home" className="hover:text-[var(--green-glow)] transition-colors">
                  Overview
                </a>
              </li>
              <li>
                <a href="/redeem" className="hover:text-[var(--green-glow)] transition-colors">
                  Redeem Quest
                </a>
              </li>
              <li>
                <a href="/tree" className="hover:text-[var(--green-glow)] transition-colors">
                  Pohon Virtual
                </a>
              </li>
              <li>
                <a href="/confession-wall" className="hover:text-[var(--green-glow)] transition-colors">
                  Confession Wall
                </a>
              </li>
            </ul>
          </div>

          <div>
            <span className="font-semibold text-[var(--text-primary)] uppercase tracking-wider block mb-3 font-mono">
              Informasi
            </span>
            <ul className="space-y-2 text-[var(--text-secondary)]">
              <li>
                <a href="/tentang" className="hover:text-[var(--green-glow)] transition-colors">
                  Tentang Kami
                </a>
              </li>
              <li>
                <a href="/#cara-kerja" className="hover:text-[var(--green-glow)] transition-colors">
                  Cara Kerja
                </a>
              </li>
              <li>
                <a href="/history" className="hover:text-[var(--green-glow)] transition-colors">
                  Riwayat Karma
                </a>
              </li>
            </ul>
          </div>

          <div>
            <span className="font-semibold text-[var(--text-primary)] uppercase tracking-wider block mb-3 font-mono">
              Akun
            </span>
            <ul className="space-y-2 text-[var(--text-secondary)]">
              <li>
                <a href="/profile" className="hover:text-[var(--green-glow)] transition-colors">
                  Profil Saya
                </a>
              </li>
              <li>
                <a href="/settings" className="hover:text-[var(--green-glow)] transition-colors">
                  Pengaturan
                </a>
              </li>
              <li>
                <a href="/notifications" className="hover:text-[var(--green-glow)] transition-colors">
                  Notifikasi
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto pt-8 mt-8 border-t border-[var(--color-border)]/40 flex flex-col sm:flex-row items-center justify-between text-[11px] text-[var(--text-muted)] gap-4">
        <p>&copy; {new Date().getFullYear()} Karma Bumi. Invetion Udayana.</p>
        <p className="flex items-center gap-1">
          Dibuat dengan cinta untuk bumi <Heart className="w-3 h-3 text-[var(--color-critical)] fill-current inline" aria-hidden="true" />
        </p>
      </div>
    </footer>
  );
}
