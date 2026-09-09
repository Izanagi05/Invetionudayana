import { useEffect, useState } from "react";
import { Scale, ChevronRight } from "lucide-react";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);
  return (
    <nav
      className={`fixed top-0 w-full h-16 z-50 transition-all duration-300 ${
        isScrolled ? "glass-nav border-b border-white-border" : "bg-transparent"
      }`}
    >
      <div className="max-w-[1280px] mx-auto px-6 h-full flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-2 text-green-glow font-display font-bold text-lg">
          <Scale className="w-4 h-4" />
          <span>KARMA BUMI</span>
        </div> 
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-text-secondary">
          <a
            href="#cara-kerja"
            className="hover:text-text-primary hover:underline decoration-green-deep underline-offset-4 transition-colors"
          >
            Cara Kerja
          </a>
          <a
            href="#komunitas"
            className="hover:text-text-primary hover:underline decoration-green-deep underline-offset-4 transition-colors"
          >
            Komunitas
          </a>
          <a
            href="#tentang"
            className="hover:text-text-primary hover:underline decoration-green-deep underline-offset-4 transition-colors"
          >
            Tentang
          </a>
        </div>
        {/* Actions */}
        <div className="flex items-center gap-2">
          <button className="hidden md:block h-9 px-4 rounded-full border border-green-deep text-text-secondary text-sm hover:bg-white-glass transition-colors">
            Masuk
          </button>
          <button className="h-9 px-4 rounded-full bg-green-glow text-[#080C0A] text-sm font-medium glow-green hover:scale-105 transition-transform flex items-center gap-1">
            Mulai Mengaku
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </nav>
  );
}
