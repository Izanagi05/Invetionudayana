import React from "react";
import { Scale, Globe, GitBranch, Mail } from "lucide-react";
import { cn } from "@/lib/utils";

// ─── Types ────────────────────────────────────────────────────────────────────

interface FooterLink {
  label: string;
  href: string;
}

interface SocialLink {
  icon: React.ReactNode;
  href: string;
  label: string;
}

interface AnimatedFooterProps {
  brandName?: string;
  brandDescription?: string;
  tagline?: string;
  socialLinks?: SocialLink[];
  navLinks?: FooterLink[];
  creatorName?: string;
  creatorUrl?: string;
  brandIcon?: React.ReactNode;
  className?: string;
  id?: string;
}

// ─── Defaults (Matched exactly to Landing Page & PRD) ─────────────────────────

function XTwitterIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

const DEFAULT_SOCIAL_LINKS: SocialLink[] = [
  {
    icon: <XTwitterIcon className="h-4 w-4" />,
    href: "https://twitter.com",
    label: "X (Twitter)",
  },
  {
    icon: <Globe className="h-4 w-4" />,
    href: "https://linkedin.com",
    label: "LinkedIn",
  },
  {
    icon: <GitBranch className="h-4 w-4" />,
    href: "https://github.com",
    label: "GitHub",
  },
  {
    icon: <Mail className="h-4 w-4" />,
    href: "mailto:hello@karmabumi.id",
    label: "Email",
  },
];

const DEFAULT_NAV_LINKS: FooterLink[] = [
  { label: "Cara Kerja", href: "/#cara-kerja" },
  { label: "Dinding Pengakuan", href: "/confession-wall" },
  { label: "Pohon Virtual", href: "/tree" },
  { label: "Misi Penebusan", href: "/redeem" },
  { label: "Tentang Kami", href: "/tentang" },
];

// ─── Component ────────────────────────────────────────────────────────────────

export function AnimatedFooter({
  brandName = "KARMA BUMI",
  brandDescription = "Sistem Pengakuan Dosa Ekologis. Mengubah refleksi kebiasaan lingkungan menjadi aksi nyata dan pertumbuhan pohon virtual.",
  tagline = "✦ KAMI TIDAK MENGHAKIMI — AKUI • TEBUS • RAWAT",
  socialLinks = DEFAULT_SOCIAL_LINKS,
  navLinks = DEFAULT_NAV_LINKS,
  creatorName = "Tim: Ketuanya ganti, Hokinya dah abis",
  creatorUrl = "https://github.com",
  brandIcon,
  className,
  id,
}: AnimatedFooterProps) {
  return (
    <footer
      id={id}
      className={cn(
        "relative w-full overflow-hidden border-t border-[#4e9b7c]/25 bg-[#f8f6ea]",
        className
      )}
    >
      {/* ── Background Decorative Glow ────────────────────────────────────────── */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[600px] h-[300px] rounded-full bg-[#4e9b7c]/10 blur-[100px]"
      />

      {/* ── Left 3D Asset: Sprout Guardian (Desktop / Tablet) ──────────────── */}
      <div 
        className="hidden md:flex flex-col items-center absolute left-3 sm:left-6 lg:left-8 xl:left-14 top-1/2 -translate-y-1/2 select-none z-10 group"
        aria-hidden="true"
      >
        <div className="p-2 sm:p-2.5 bg-[#f8f6ea] border-2 border-[#34735a] rounded-2xl sm:rounded-3xl shadow-[0_5px_0_#34735a] flex flex-col items-center transition-all duration-300 group-hover:-translate-y-1.5 group-hover:shadow-[0_8px_0_#34735a]">
          <div className="w-18 h-18 sm:w-22 sm:h-22 lg:w-26 lg:h-26 xl:w-28 xl:h-28 rounded-xl sm:rounded-2xl overflow-hidden border-2 border-[#4e9b7c]/30 bg-gradient-to-br from-[#dcf2eb] to-[#f8f6ea] shadow-inner">
            <img
              src="/3d-assets/footer_sprout.jpg"
              alt="Penjaga Sprout 3D"
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              loading="lazy"
            />
          </div>
          <div className="mt-2 sm:mt-2.5 px-2.5 py-0.5 sm:px-3 sm:py-1 rounded-full bg-[#dcf2eb] border border-[#4e9b7c]/40 text-[9px] sm:text-[10px] xl:text-[11px] font-black tracking-wider text-[#34735a] uppercase shadow-xs">
            🌱 Penjaga Sprout
          </div>
          <span className="hidden sm:inline text-[9px] text-[#556e60] font-mono mt-1 font-semibold">
            Rawat Akar Alam
          </span>
        </div>
      </div>

      {/* ── Right 3D Asset: Justice Globe Terrarium (Desktop / Tablet) ──────── */}
      <div 
        className="hidden md:flex flex-col items-center absolute right-3 sm:right-6 lg:right-8 xl:right-14 top-1/2 -translate-y-1/2 select-none z-10 group"
        aria-hidden="true"
      >
        <div className="p-2 sm:p-2.5 bg-[#f8f6ea] border-2 border-[#34735a] rounded-2xl sm:rounded-3xl shadow-[0_5px_0_#34735a] flex flex-col items-center transition-all duration-300 group-hover:-translate-y-1.5 group-hover:shadow-[0_8px_0_#34735a]">
          <div className="w-18 h-18 sm:w-22 sm:h-22 lg:w-26 lg:h-26 xl:w-28 xl:h-28 rounded-xl sm:rounded-2xl overflow-hidden border-2 border-[#4e9b7c]/30 bg-gradient-to-br from-[#dcf2eb] to-[#f8f6ea] shadow-inner">
            <img
              src="/3d-assets/footer_globe.jpg"
              alt="Neraca Alam 3D"
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              loading="lazy"
            />
          </div>
          <div className="mt-2 sm:mt-2.5 px-2.5 py-0.5 sm:px-3 sm:py-1 rounded-full bg-[#dcf2eb] border border-[#4e9b7c]/40 text-[9px] sm:text-[10px] xl:text-[11px] font-black tracking-wider text-[#34735a] uppercase shadow-xs">
            ⚖️ Neraca Bumi
          </div>
          <span className="hidden sm:inline text-[9px] text-[#556e60] font-mono mt-1 font-semibold">
            Keseimbangan Alam
          </span>
        </div>
      </div>

      <div className="relative w-[80%] mx-auto pt-16 pb-12 flex flex-col items-center">
        {/* ── 1. Brand Emblem Badge ─────────────────────────────────────────── */}
        <div className="mb-6 rounded-2xl border-2 border-[#4e9b7c]/30 bg-[#f8f6ea] p-2 shadow-[0_6px_0_#34735a,0_12px_24px_rgba(32,48,40,0.12)] transition-transform duration-300 hover:scale-105">
          <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br from-[#34735a] to-[#4e9b7c] shadow-inner md:h-16 md:w-16">
            {brandIcon || (
              <Scale className="h-7 w-7 text-[#f8f6ea] md:h-8 md:w-8" />
            )}
          </div>
        </div>

        {/* ── 2. Brand Identity ─────────────────────────────────────────────── */}
        <h2 className="font-display text-3xl md:text-4xl font-black tracking-wider text-[#203028] text-center">
          {brandName}
        </h2>

        {brandDescription && (
          <p className="mt-3 max-w-md text-center text-sm md:text-base font-medium text-[#385244] leading-relaxed">
            {brandDescription}
          </p>
        )}

        {tagline && (
          <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-[#4e9b7c]/40 bg-[#dcf2eb]/70 px-4 py-1.5 text-xs font-bold tracking-wide text-[#34735a]">
            {tagline}
          </div>
        )}

        {/* ── 3. Social Media Links ─────────────────────────────────────────── */}
        {socialLinks.length > 0 && (
          <div className="mt-7 flex items-center justify-center gap-3">
            {socialLinks.map((link, i) => (
              <a
                key={i}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={link.label}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#4e9b7c]/30 bg-[#f8f6ea] text-[#385244] shadow-[0_2px_0_#34735a] transition-all duration-200 hover:-translate-y-1 hover:border-[#4e9b7c] hover:bg-[#dcf2eb] hover:text-[#203028]"
              >
                <div className="h-4 w-4">{link.icon}</div>
                <span className="sr-only">{link.label}</span>
              </a>
            ))}
          </div>
        )}

        {/* ── 4. Navigation Links ───────────────────────────────────────────── */}
        {navLinks.length > 0 && (
          <nav
            aria-label="Navigasi Footer"
            className="mt-8 flex flex-wrap justify-center gap-x-6 gap-y-2 text-xs md:text-sm font-semibold text-[#385244]"
          >
            {navLinks.map((link, i) => (
              <a
                key={i}
                href={link.href}
                className="rounded-lg px-2 py-1 transition-colors hover:text-[#4e9b7c] hover:bg-[#dcf2eb]/50"
              >
                {link.label}
              </a>
            ))}
          </nav>
        )}

        {/* ── Mobile Companion Badges (Visible on small screens) ─────────────── */}
        <div className="md:hidden flex items-center justify-center gap-3 mt-6">
          <div className="flex items-center gap-2 p-1.5 pr-2.5 bg-white/90 border border-[#4e9b7c]/30 rounded-2xl shadow-[0_2px_0_#34735a]">
            <img
              src="/3d-assets/footer_sprout.jpg"
              alt="Sprout"
              className="w-7 h-7 rounded-xl object-cover border border-[#4e9b7c]/30"
              loading="lazy"
            />
            <span className="text-[10px] font-bold text-[#34735a]">🌱 Sprout</span>
          </div>
          <div className="flex items-center gap-2 p-1.5 pr-2.5 bg-white/90 border border-[#4e9b7c]/30 rounded-2xl shadow-[0_2px_0_#34735a]">
            <img
              src="/3d-assets/footer_globe.jpg"
              alt="Neraca"
              className="w-7 h-7 rounded-xl object-cover border border-[#4e9b7c]/30"
              loading="lazy"
            />
            <span className="text-[10px] font-bold text-[#34735a]">⚖️ Neraca</span>
          </div>
        </div>

        {/* ── 5. Watermark Typography ───────────────────────────────────────── */}
        <div
          aria-hidden="true"
          className="mt-12 select-none text-center font-display font-extrabold tracking-tight leading-none text-[#203028]/[0.08]"
          style={{
            fontSize: "clamp(3.5rem, 14vw, 11rem)",
          }}
        >
          {brandName}
        </div>

        {/* ── 6. Bottom Bar (Border + Copyright & Creator) ──────────────────── */}
        <div className="mt-8 w-full border-t border-[#4e9b7c]/20 pt-6">
          <div className="flex flex-col items-center justify-between gap-3 text-xs font-semibold text-[#385244] md:flex-row md:gap-0">
            <p className="text-center md:text-left">
              © {new Date().getFullYear()} {brandName}. Invetion Udayana.
            </p>
            {creatorName && creatorUrl && (
              <a
                href={creatorUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-[#4e9b7c]"
              >
                Dibuat oleh <span className="text-[#385244] font-bold">{creatorName}</span>
              </a>
            )}
          </div>
        </div>
      </div>
    </footer>
  );
}
export default AnimatedFooter;
