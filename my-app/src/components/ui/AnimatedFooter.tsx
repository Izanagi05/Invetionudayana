import React from "react";
import { Scale } from "lucide-react";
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

// ─── Component ────────────────────────────────────────────────────────────────

export function AnimatedFooter({
  brandName = "KARMA BUMI",
  brandDescription = "Sistem Pengakuan Dosa Ekologis. Akui dosamu, tebus karmamu, rawat bumimu.",
  tagline = "✦ KAMI TIDAK MENGHAKIMI — AKUI • TEBUS • RAWAT",
  socialLinks = [],
  navLinks = [],
  creatorName,
  creatorUrl,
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

        {/* ── 5. Watermark Typography (Clean statement, tidak menimpa teks) ─── */}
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
