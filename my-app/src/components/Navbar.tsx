import { useEffect, useState } from "react";
import { ChevronRight, Menu, Moon, Scale, Sun, X } from "lucide-react";

const navLinks = [
  { label: "Cara Kerja", id: "cara-kerja" },
  { label: "Komunitas", id: "komunitas" },
  { label: "Tentang", id: "tentang" },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const [isLight, setIsLight] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollableHeight = document.body.scrollHeight - window.innerHeight;
      setIsScrolled(window.scrollY > 30);
      setScrollProgress(
        scrollableHeight > 0 ? window.scrollY / scrollableHeight : 0,
      );

      let currentSection = "";
      for (let index = navLinks.length - 1; index >= 0; index -= 1) {
        const section = document.getElementById(navLinks[index].id);
        if (section && section.getBoundingClientRect().top <= 240) {
          currentSection = navLinks[index].id;
          break;
        }
      }
      setActiveSection(currentSection);
    };

    const savedTheme = window.localStorage.getItem("karma-bumi-theme");
    const prefersLight = window.matchMedia(
      "(prefers-color-scheme: light)",
    ).matches;
    const shouldUseLight =
      savedTheme === "light" || (!savedTheme && prefersLight);
    document.documentElement.classList.toggle("light", shouldUseLight);
    setIsLight(shouldUseLight);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleTheme = () => {
    const nextIsLight = !isLight;
    document.documentElement.classList.toggle("light", nextIsLight);
    window.localStorage.setItem(
      "karma-bumi-theme",
      nextIsLight ? "light" : "dark",
    );
    setIsLight(nextIsLight);
  };

  const scrollTo = (id: string) => {
    document
      .getElementById(id)
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
    setMenuOpen(false);
  };

  const goToLogin = () => {
    setMenuOpen(false);
    window.location.assign("/login");
  };

  return (
    <>
      <div
        aria-hidden="true"
        className="fixed left-0 right-0 top-0 z-[60] h-0.5 origin-left bg-green-glow"
        style={{ transform: `scaleX(${Math.min(scrollProgress, 1)})` }}
      />
      <nav
        className={`fixed left-1/2 top-4 z-50 flex -translate-x-1/2 flex-col overflow-hidden transition-[width,background-color,border-radius,box-shadow] duration-300 ${
          menuOpen
            ? "w-[calc(100%-32px)] rounded-[24px] md:w-max md:rounded-full"
            : "w-[calc(100%-32px)] rounded-full md:w-max"
        } ${isScrolled || menuOpen ? "border border-white-border bg-bg-surface/85 shadow-[0_12px_40px_rgba(0,0,0,0.22)] backdrop-blur-xl" : "bg-transparent"}`}
      >
        <div className="flex h-16 items-center justify-between gap-8 px-5 md:px-6">
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="flex items-center gap-2 whitespace-nowrap border-0 bg-transparent font-display text-sm font-bold tracking-[0.08em] text-green-glow"
            aria-label="Kembali ke atas"
          >
            <Scale className="h-4 w-4" />
            <span>KARMA BUMI</span>
          </button>

          <div className="hidden items-center gap-7 md:flex">
            {navLinks.map((link) => (
              <button
                type="button"
                key={link.id}
                onClick={() => scrollTo(link.id)}
                className={`border-0 bg-transparent text-xs font-medium tracking-wide transition-colors ${activeSection === link.id ? "text-text-primary" : "text-text-secondary hover:text-text-primary"}`}
              >
                {link.label}
              </button>
            ))}
          </div>

          <div className="hidden items-center gap-4 md:flex">
            <button
              type="button"
              onClick={toggleTheme}
              className="flex items-center justify-center border-0 bg-transparent p-1 text-text-secondary transition-colors hover:text-text-primary"
              aria-label={
                isLight ? "Aktifkan mode gelap" : "Aktifkan mode terang"
              }
            >
              {isLight ? (
                <Moon className="h-[18px] w-[18px]" />
              ) : (
                <Sun className="h-[18px] w-[18px]" />
              )}
            </button>
            <button
              type="button"
              onClick={goToLogin}
              className="flex items-center gap-1 rounded-full bg-green-glow px-4 py-2 text-xs font-semibold text-[#080C0A] transition-transform hover:scale-105"
            >
              Mulai Mengaku
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>

          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            className="flex items-center justify-center border-0 bg-transparent p-1 text-text-secondary md:hidden"
            aria-label={menuOpen ? "Tutup menu" : "Buka menu"}
            aria-expanded={menuOpen}
          >
            {menuOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>

        {menuOpen && (
          <div className="flex flex-col gap-2 px-5 pb-5 md:hidden">
            {navLinks.map((link) => (
              <button
                type="button"
                key={link.id}
                onClick={() => scrollTo(link.id)}
                className={`w-full rounded-xl border-0 bg-transparent px-3 py-3 text-center text-sm transition-colors hover:bg-white-glass ${activeSection === link.id ? "text-text-primary" : "text-text-secondary"}`}
              >
                {link.label}
              </button>
            ))}
            <button
              type="button"
              onClick={toggleTheme}
              className="mt-1 flex w-full items-center justify-center gap-2 rounded-xl border border-white-border bg-white-glass px-3 py-3 text-sm text-text-primary"
            >
              {isLight ? (
                <Moon className="h-4 w-4" />
              ) : (
                <Sun className="h-4 w-4" />
              )}
              {isLight ? "Mode Gelap" : "Mode Terang"}
            </button>
            <button
              type="button"
              onClick={goToLogin}
              className="mt-1 flex w-full items-center justify-center gap-1 rounded-full bg-green-glow px-3 py-3 text-sm font-semibold text-[#080C0A]"
            >
              Mulai Mengaku
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        )}
      </nav>
    </>
  );
}
