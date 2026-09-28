import { useEffect, useState } from "react";
import { ChevronRight, Menu, Moon, Scale, Sun, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";

const navLinks = [
  { label: "Tentang", id: "tentang" },
  { label: "Cara Kerja", id: "cara-kerja" },
  { label: "Komunitas", id: "komunitas" },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const [isLight, setIsLight] = useState(false);

  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const scrollableHeight =
            document.body.scrollHeight - window.innerHeight;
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
          ticking = false;
        });
        ticking = true;
      }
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
    setMenuOpen(false);

    setTimeout(() => {
      const lenis = (window as unknown as {
        __lenis?: {
          scrollTo: (
            target: string | HTMLElement,
            options?: { offset?: number; duration?: number },
          ) => void;
        };
      }).__lenis;

      if (lenis && typeof lenis.scrollTo === "function") {
        lenis.scrollTo(`#${id}`, { offset: -80, duration: 1.2 });
      } else {
        const el = document.getElementById(id);
        if (el) {
          const top = el.getBoundingClientRect().top + window.scrollY - 80;
          window.scrollTo({ top, behavior: "smooth" });
        }
      }
    }, 50);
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
        className={`fixed left-1/2 top-4 z-50 flex -translate-x-1/2 flex-col overflow-hidden transition-[border-radius,background-color,box-shadow,border-color] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          menuOpen
            ? "w-[calc(100%-32px)] rounded-[26px] md:w-max md:rounded-full"
            : "w-[calc(100%-32px)] rounded-full md:w-max"
        } ${isScrolled || menuOpen ? "border border-[#4e9b7c]/25 bg-[#f8f6ea]/92 shadow-[0_8px_30px_rgba(52,115,90,0.14)] backdrop-blur-xl" : "border border-[#4e9b7c]/15 bg-[#f8f6ea]/75 shadow-sm backdrop-blur-md"}`}
      >
        <div className="flex h-16 items-center justify-between gap-8 px-5 md:px-6">
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="flex items-center gap-2 whitespace-nowrap border-0 bg-transparent font-display text-sm font-bold tracking-[0.08em] text-[#203028]"
            aria-label="Kembali ke atas"
          >
            <Scale className="h-4 w-4 text-[#4e9b7c]" />
            <span>KARMA BUMI</span>
          </button>

          <div className="hidden items-center gap-7 md:flex">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <button
                  type="button"
                  key={link.id}
                  onClick={() => scrollTo(link.id)}
                  className={`group relative py-1.5 text-xs tracking-wide transition-colors ${
                    isActive
                      ? "font-bold text-[#203028]"
                      : "font-semibold text-[#385244] hover:text-[#203028]"
                  }`}
                >
                  <span>{link.label}</span>
                  {/* Underline indicator */}
                  <span
                    className={`absolute bottom-0 left-0 h-[2.5px] rounded-full bg-[#4e9b7c] transition-all duration-300 ${
                      isActive
                        ? "w-full opacity-100"
                        : "w-0 opacity-0 group-hover:w-full group-hover:opacity-40"
                    }`}
                  />
                </button>
              );
            })}
          </div>

          <div className="hidden items-center gap-4 md:flex">
            <button
              type="button"
              onClick={toggleTheme}
              className="flex items-center justify-center border-0 bg-transparent p-1 text-[#385244] transition-colors hover:text-[#203028]"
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
              className="flex items-center gap-1 rounded-full bg-[#4e9b7c] px-4 py-2 text-xs font-bold text-[#f8f6ea] shadow-[0_3px_0_#34735a] transition-all hover:bg-[#34735a] hover:scale-105 active:translate-y-0.5"
            >
              Mulai Mengaku
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>

          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            className="flex items-center justify-center border-0 bg-transparent p-1 text-[#385244] transition-colors hover:text-[#203028] md:hidden"
            aria-label={menuOpen ? "Tutup menu" : "Buka menu"}
            aria-expanded={menuOpen}
          >
            <motion.div
              animate={{ rotate: menuOpen ? 90 : 0, scale: menuOpen ? 1.05 : 1 }}
              transition={{ duration: 0.25, ease: "easeInOut" }}
            >
              {menuOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </motion.div>
          </button>
        </div>

        <AnimatePresence initial={false}>
          {menuOpen && (
            <motion.div
              key="mobile-menu-dropdown"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{
                height: { duration: 0.35, ease: [0.16, 1, 0.3, 1] },
                opacity: { duration: 0.25, ease: "easeInOut" },
              }}
              className="overflow-hidden md:hidden"
            >
              <motion.div
                initial={{ opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2, delay: 0.05 }}
                className="flex flex-col gap-1 px-5 pb-5"
              >
                {navLinks.map((link) => {
                  const isActive = activeSection === link.id;
                  return (
                    <button
                      type="button"
                      key={link.id}
                      onClick={() => scrollTo(link.id)}
                      className={`w-full rounded-xl px-4 py-3 text-left text-sm font-bold transition-all flex items-center justify-between ${
                        isActive
                          ? "text-[#203028] bg-[#dcf2eb] border-l-4 border-l-[#4e9b7c]"
                          : "text-[#385244] hover:bg-[#dcf2eb]/50 hover:text-[#203028]"
                      }`}
                    >
                      <span>{link.label}</span>
                      {isActive && (
                        <span className="w-2 h-2 rounded-full bg-[#4e9b7c]" />
                      )}
                    </button>
                  );
                })}
                <button
                  type="button"
                  onClick={toggleTheme}
                  className="mt-1 flex w-full items-center justify-center gap-2 rounded-xl border border-[#4e9b7c]/20 bg-[#dcf2eb] px-3 py-3 text-sm text-[#203028]"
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
                  className="mt-1 flex w-full items-center justify-center gap-1 rounded-full bg-[#4e9b7c] px-3 py-3 text-sm font-bold text-[#f8f6ea] shadow-[0_3px_0_#34735a]"
                >
                  Mulai Mengaku
                  <ChevronRight className="h-4 w-4" />
                </button>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </>
  );
}
