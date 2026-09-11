import { useEffect, useState } from "react";
import { ChevronRight, Menu, Scale, X } from "lucide-react";

const navLinks = [
  { label: "Cara Kerja", href: "#cara-kerja" },
  { label: "Komunitas", href: "#komunitas" },
  { label: "Tentang", href: "#tentang" },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <nav
      className={`fixed left-1/2 top-4 z-50 -translate-x-1/2 overflow-hidden border transition-[width,background-color,border-color,border-radius,box-shadow] duration-300 ease-out md:top-6 md:w-max md:rounded-full ${
        isMenuOpen ? "w-[calc(100%-32px)] rounded-[24px]" : "w-max rounded-full"
      } ${
        isScrolled || isMenuOpen
          ? "border-white-border bg-bg-void/85 shadow-[0_8px_32px_rgba(0,0,0,0.24)] backdrop-blur-2xl"
          : "border-transparent bg-transparent"
      }`}
    >
      <div className="flex h-16 items-center justify-between gap-8 px-5 md:px-6">
        <a
          href="#top"
          onClick={closeMenu}
          className="flex items-center gap-2 whitespace-nowrap font-mono text-[11px] font-bold tracking-[0.16em] text-text-primary transition-colors hover:text-green-glow"
        >
          <Scale className="h-[15px] w-[15px]" />
          <span>KARMA BUMI</span>
        </a>

        <div className="hidden items-center gap-7 font-mono text-[10px] uppercase tracking-[0.14em] text-text-secondary md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap transition-colors hover:text-green-glow"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="hidden items-center gap-2 md:flex">
          <a
            href="/register"
            className="flex h-9 items-center gap-2 border border-green-glow bg-transparent px-4 font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-green-glow transition-colors hover:bg-green-glow hover:text-[#080C0A]"
          >
            Mulai Mengaku
            <ChevronRight className="h-4 w-4" />
          </a>
        </div>

        <button
          type="button"
          aria-label={isMenuOpen ? "Tutup menu" : "Buka menu"}
          aria-expanded={isMenuOpen}
          onClick={() => setIsMenuOpen((open) => !open)}
          className="flex items-center justify-center p-1 text-text-secondary transition-colors hover:text-green-glow md:hidden"
        >
          <span
            className={`flex transition-transform duration-300 ease-out ${isMenuOpen ? "rotate-90" : "rotate-0"}`}
          >
            {isMenuOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </span>
        </button>
      </div>

      <div
        className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out md:hidden ${isMenuOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}
      >
        <div className="overflow-hidden">
          <div
            className={`flex flex-col gap-2 px-5 pb-5 transition-transform duration-300 ease-out ${isMenuOpen ? "translate-y-0" : "-translate-y-3"}`}
          >
            {navLinks.map((link, index) => (
              <a
                key={link.href}
                href={link.href}
                onClick={closeMenu}
                style={{
                  transitionDelay: isMenuOpen ? `${index * 45}ms` : "0ms",
                }}
                className={`rounded-xl px-3 py-3 text-center font-mono text-[10px] uppercase tracking-[0.14em] text-text-secondary transition-[opacity,transform,background-color,color] duration-300 ease-out hover:bg-white-glass hover:text-green-glow ${isMenuOpen ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0"}`}
              >
                {link.label}
              </a>
            ))}
            <a
              href="/register"
              onClick={closeMenu}
              style={{
                transitionDelay: isMenuOpen
                  ? `${navLinks.length * 45}ms`
                  : "0ms",
              }}
              className={`mt-2 flex h-11 items-center justify-center gap-2 border border-green-glow bg-transparent font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-green-glow transition-[opacity,transform,background-color,color] duration-300 ease-out hover:bg-green-glow hover:text-[#080C0A] ${isMenuOpen ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0"}`}
            >
              Mulai Mengaku
              <ChevronRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
}
