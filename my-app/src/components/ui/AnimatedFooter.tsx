"use client";

import React, { useState } from "react";
import { Scale, Globe, GitBranch, Mail, Check, ArrowRight } from "lucide-react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
// import { Button } from "@/components/ui/button";
// import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Toaster } from "@/components/ui/sonner";
import { Input } from "./modern-animated-sign-in";
import { Button } from "./Button";

// ─── Types ────────────────────────────────────────────────────────────────────

export interface FooterLink {
  label: string;
  href: string;
}

export interface FooterColumn {
  title: string;
  links: FooterLink[];
}

export interface SocialLink {
  icon: React.ReactNode;
  href: string;
  label: string;
}

export interface AnimatedFooterProps {
  brandName?: string;
  brandDescription?: string;
  socialLinks?: SocialLink[];
  columns?: FooterColumn[];
  creatorName?: string;
  creatorUrl?: string;
  brandIcon?: React.ReactNode;
  className?: string;
  id?: string;
}

// ─── Defaults (Karma Bumi Neo-Brutalist Organic Sanctuary) ────────────────────

function XTwitterIcon({ className = "size-4" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

const DEFAULT_SOCIAL_LINKS: SocialLink[] = [
  {
    icon: <GitBranch className="size-4" />,
    href: "https://github.com",
    label: "GitHub",
  },
  {
    icon: <XTwitterIcon className="size-4" />,
    href: "https://twitter.com",
    label: "X (Twitter)",
  },
  {
    icon: <Globe className="size-4" />,
    href: "https://linkedin.com",
    label: "LinkedIn",
  },
  {
    icon: <Mail className="size-4" />,
    href: "mailto:hello@karmabumi.id",
    label: "Email",
  },
];

const DEFAULT_COLUMNS: FooterColumn[] = [
  {
    title: "Fitur Utama",
    links: [
      { label: "Dinding Pengakuan", href: "/confession-wall" },
      { label: "Pohon Virtual", href: "/tree" },
      { label: "Misi Penebusan", href: "/redeem" },
      { label: "Riwayat Karma", href: "/history" },
      { label: "Notifikasi", href: "/notifications" },
    ],
  },
  {
    title: "Jelajahi",
    links: [
      { label: "Cara Kerja", href: "/#cara-kerja" },
      { label: "Tentang Kami", href: "/tentang" },
      { label: "Komunitas Pejuang", href: "/#komunitas" },
      { label: "Timbang Neraca", href: "/#hero" },
      { label: "Profil Kamu", href: "/profile" },
    ],
  },
  {
    title: "Dukungan & Privasi",
    links: [
      { label: "Kebijakan Privasi", href: "/#tentang" },
      { label: "Panduan Ekologis", href: "/#cara-kerja" },
      { label: "Hubungi Tim", href: "mailto:hello@karmabumi.id" },
      { label: "Repositori Proyek", href: "https://github.com" },
    ],
  },
];

// ─── Component ────────────────────────────────────────────────────────────────

export function AnimatedFooter({
  brandName = "KARMA BUMI",
  brandDescription = "Platform Pengakuan Dosa Ekologis. Menimbang beban kebiasaan harian dan memulihkan bumi lewat aksi nyata serta pohon virtual.",

  socialLinks = DEFAULT_SOCIAL_LINKS,
  columns = DEFAULT_COLUMNS,
  creatorName = "Tim: Ketuanya ganti, Hokinya dah abis",
  creatorUrl = "https://github.com",
  brandIcon,
  className,
  id = "footer",
}: AnimatedFooterProps) {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  function handleSubscribe(e: React.FormEvent) {
    e.preventDefault();
    if (!email) return;
    setSubscribed(true);
    toast.success("Berhasil berlangganan!", {
      description: `Wawasan mingguan bumi akan dikirimkan ke ${email}.`,
    });
  }

  return (
    <section
      id={id}
      className={cn(
        "relative w-full overflow-hidden font-body border-[#4e9b7c]/25 bg-[#f8f6ea] py-12 sm:py-16 md:py-20 text-[#203028]",
        className
      )}
    >
      <Toaster />

      {/* Decorative Glow Background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[700px] h-[350px] rounded-full bg-[#4e9b7c]/10 blur-[110px]"
      />

      <footer className="relative mx-auto w-[92%] sm:w-[88%] md:w-[80%] font-body">
        <div className="grid gap-12 lg:grid-cols-[1.3fr_2fr] lg:gap-16">
          {/* ── Left Column: Brand & Newsletter ── */}
          <div className="max-w-md flex flex-col justify-between">
            <div>
              {/* Brand Header */}
              <div className="flex items-center gap-3">
                <div className="flex size-11 items-center justify-center rounded-xl border-2 border-[#203028] bg-[#f8f6ea] shadow-[0_3px_0_#203028] p-1 shrink-0">
                  {brandIcon || (
                    <img
                      src="/Logo/Logo_KarmaBumi.png"
                      alt="Karma Bumi Logo"
                      className="size-full object-contain"
                    />
                  )}
                </div>
                <span className="font-display text-2xl font-black tracking-wider text-[#203028]">
                  {brandName}
                </span>
              </div>

              <h2 className="mt-6 font-display text-xl sm:text-2xl text-[#203028] tracking-tight uppercase">
                Langkah kecilmu, nafas segar untuk bumi
              </h2>
              <p className="mt-2 font-body text-sm text-[#385244] leading-relaxed">
                {brandDescription}
              </p>

              {/* Newsletter Form */}
              <form onSubmit={handleSubscribe} className="mt-5">
                <Label htmlFor="footer-email" className="sr-only">
                  Alamat email
                </Label>
                <div className="flex flex-col gap-2 sm:flex-row">
                  <Input
                    id="footer-email"
                    type="email"
                    placeholder="masukan emailmu"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="h-11 rounded-xl border-2 border-[#4e9b7c]/35 bg-white/90 font-body text-sm font-medium text-[#203028] placeholder:text-[#385244]/60 focus-visible:border-[#34735a] focus-visible:ring-[#34735a]/30 sm:flex-1 shadow-xs"
                    required
                  />
                  <Button
                    type="submit"
                    disabled={subscribed}
                    className="h-11 rounded-xl border-2 border-[#203028] bg-[#34735a] px-5 font-mono text-xs font-bold tracking-wider uppercase text-[#f8f6ea] shadow-[0_3px_0_#203028] transition-all hover:bg-[#203028] hover:shadow-[0_4px_0_#203028] active:translate-y-0.5 active:shadow-none disabled:opacity-70 cursor-pointer"
                  >
                    {subscribed ? (
                      <>
                        <Check className="size-4 mr-1 text-[#86efac]" />
                        Terdaftar
                      </>
                    ) : (
                      <>
                        Kirim
                        <ArrowRight className="size-4 ml-1" />
                      </>
                    )}
                  </Button>
                </div>
              </form>

              <p
                className={cn(
                  "mt-3 font-body text-xs text-[#556e60] transition-colors",
                  subscribed && "text-[#34735a] font-semibold"
                )}
              >
                {subscribed
                  ? "Terima kasih telah bergabung! Cek emailmu untuk update berkala."
                  : "Satu wawasan seminggu. Tanpa spam, murni aksi untuk bumi."}
              </p>
            </div>

          </div>

          {/* ── Right Column: Links Grid ── */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
            {columns.map((col) => (
              <div key={col.title}>
                <h3 className="font-mono text-xs font-bold tracking-wider text-[#203028] uppercase border-b border-[#4e9b7c]/30 pb-2">
                  {col.title}
                </h3>
                <ul className="mt-4 flex flex-col gap-3">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        className="font-body text-sm font-medium text-[#385244] transition-colors hover:text-[#34735a] hover:underline hover:underline-offset-4"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* ── Separator Line ── */}
        <Separator className="mt-14 bg-[#4e9b7c]/25" />

        {/* ── Bottom Bar: Copyright & Socials ── */}
        <div className="flex flex-col items-center justify-between gap-4 pt-8 font-mono text-xs text-[#556e60] sm:flex-row">
          <div className="flex flex-col items-center gap-1 sm:items-start font-mono text-xs">
            <p>© {new Date().getFullYear()} {brandName}. Hak Cipta Dilindungi.</p>
            {creatorName && creatorUrl && (
              <a
                href={creatorUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-[#34735a]"
              >
                Dibuat oleh <span className="font-bold text-[#203028]">{creatorName}</span>
              </a>
            )}
          </div>

          {/* Social Icons */}
          <div className="flex items-center gap-2">
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                className="rounded-xl border-2 border-[#4e9b7c]/30 bg-white/80 p-2 text-[#385244] shadow-[0_2px_0_#34735a] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#34735a] hover:bg-[#dcf2eb] hover:text-[#203028]"
              >
                {social.icon}
              </a>
            ))}
          </div>
        </div>
      </footer>
    </section>
  );
}

export default AnimatedFooter;
