import { useEffect, useRef, useState } from "react";
import {
  Bell,
  ChevronDown,
  ChevronRight,
  LogOut,
  Menu,
  Scale,
  Settings,
  User,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { getCurrentUser, logout } from "../lib/auth";

interface AppNavProps {
  username: string;
}

export default function AppNav({ username }: AppNavProps) {
  const initials = username.slice(0, 2).toUpperCase();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const [isScrolled, setIsScrolled] = useState(() => window.scrollY > 20);
  const [scrollProgress, setScrollProgress] = useState(0);

  const currentUser = getCurrentUser();
  const userEmail = currentUser?.email || `${username.toLowerCase()}@karmabumi.id`;

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setUserDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const scrollableHeight =
            document.body.scrollHeight - window.innerHeight;
          setIsScrolled(window.scrollY > 20);
          setScrollProgress(
            scrollableHeight > 0 ? window.scrollY / scrollableHeight : 0,
          );
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const isRedeemPage = window.location.pathname === "/redeem";
  const isTreePage = window.location.pathname === "/tree";
  const isHistoryPage =
    window.location.pathname === "/history" ||
    window.location.pathname === "/history/redeemed";
  const isNotificationsPage = window.location.pathname === "/notifications";
  const isSettingsPage = window.location.pathname === "/settings";
  const isProfilePage = window.location.pathname === "/profile";

  const handleLogout = () => {
    logout();
    window.location.assign("/");
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
    setUserDropdownOpen(false);
  };

  const links = [
    {
      label: "Overview",
      href: "/home",
      active:
        !isRedeemPage &&
        !isTreePage &&
        !isHistoryPage &&
        !isNotificationsPage &&
        !isSettingsPage &&
        !isProfilePage,
    },
    { label: "Redeem", href: "/redeem", active: isRedeemPage },
    { label: "Tree", href: "/tree", active: isTreePage },
    {
      label: "History",
      href: "/history",
      active: isHistoryPage,
    },
  ];

  return (
    <>
      {/* Top Scroll Indicator Line */}
      <div
        aria-hidden="true"
        className="fixed left-0 right-0 top-0 z-[60] h-0.5 origin-left bg-[#4e9b7c]"
        style={{ transform: `scaleX(${Math.min(scrollProgress, 1)})` }}
      />

      {/* Floating Dynamic Island Navbar */}
      <nav
        className={`fixed left-1/2 top-4 z-50 flex -translate-x-1/2 flex-col transition-[border-radius,background-color,box-shadow,border-color] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          isMenuOpen
            ? "w-[calc(100%-32px)] rounded-[26px] overflow-hidden md:w-max md:rounded-full md:overflow-visible"
            : "w-[calc(100%-32px)] rounded-full overflow-hidden md:w-max md:overflow-visible"
        } ${
          isScrolled || isMenuOpen
            ? "border border-[#4e9b7c]/25 bg-[#f8f6ea]/92 shadow-[0_8px_30px_rgba(52,115,90,0.14)] backdrop-blur-xl"
            : "border border-[#4e9b7c]/15 bg-[#f8f6ea]/75 shadow-sm backdrop-blur-md"
        }`}
      >
        <div className="flex h-16 items-center justify-between gap-8 px-5 md:px-6">
          {/* Brand Logo */}
          <a
            href="/home"
            onClick={closeMenu}
            className="flex items-center gap-2 whitespace-nowrap border-0 bg-transparent font-display text-sm font-bold tracking-[0.08em] text-[#203028]"
            aria-label="Kembali ke beranda"
          >
            <Scale className="h-4 w-4 text-[#4e9b7c]" />
            <span>KARMA BUMI</span>
          </a>

          {/* Desktop Navigation Links (Matched to Landing Page Navbar) */}
          <div className="hidden items-center gap-7 md:flex">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={closeMenu}
                className={`group relative py-1.5 text-xs tracking-wide transition-colors ${
                  link.active
                    ? "font-bold text-[#203028]"
                    : "font-semibold text-[#385244] hover:text-[#203028]"
                }`}
              >
                <span>{link.label}</span>
                <span
                  className={`absolute bottom-0 left-0 h-[2.5px] rounded-full bg-[#4e9b7c] transition-all duration-300 ${
                    link.active
                      ? "w-full opacity-100"
                      : "w-0 opacity-0 group-hover:w-full group-hover:opacity-40"
                  }`}
                />
              </a>
            ))}
          </div>

          {/* Desktop Account Controls */}
          <div className="hidden items-center gap-3 md:flex">
            {/* Notifications Button */}
            <a
              href="/notifications"
              className={`relative flex items-center justify-center p-1.5 rounded-full transition-colors ${
                isNotificationsPage
                  ? "bg-[#dcf2eb] text-[#34735a]"
                  : "text-[#385244] hover:text-[#203028] hover:bg-[#dcf2eb]/50"
              }`}
              aria-label="Notifikasi"
              title="Notifikasi"
            >
              <Bell className="h-4 w-4" />
              <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-[#4e9b7c] ring-2 ring-[#f8f6ea]" />
            </a>

            {/* PRD Section 8.1: Desktop User Dropdown */}
            <div className="relative" ref={dropdownRef}>
              <button
                type="button"
                onClick={() => setUserDropdownOpen(!userDropdownOpen)}
                className={`flex items-center gap-2 pl-1.5 pr-2.5 py-1 rounded-full border transition-all cursor-pointer shadow-xs ${
                  userDropdownOpen || isProfilePage
                    ? "bg-[#dcf2eb] border-[#4e9b7c] text-[#203028]"
                    : "bg-[#dcf2eb]/70 border-[#4e9b7c]/25 hover:bg-[#dcf2eb] hover:border-[#4e9b7c]/50 text-[#203028]"
                }`}
                aria-expanded={userDropdownOpen}
                aria-haspopup="true"
                aria-label="Menu Pengguna"
              >
                <span className="w-6 h-6 rounded-full bg-[#4e9b7c] text-white flex items-center justify-center font-mono text-[10px] font-bold shadow-xs">
                  {initials}
                </span>
                <span className="text-xs font-bold text-[#203028] max-w-[100px] truncate">
                  {username}
                </span>
                <ChevronDown
                  className={`h-3.5 w-3.5 text-[#385244] transition-transform duration-200 ${
                    userDropdownOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {/* User Dropdown Menu Card */}
              <AnimatePresence>
                {userDropdownOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 8, scale: 0.96 }}
                    transition={{ duration: 0.16, ease: "easeOut" }}
                    className="absolute right-0 top-full mt-2 w-60 rounded-2xl bg-[#f8f6ea] border-2 border-[#4e9b7c]/35 shadow-[0_12px_32px_rgba(52,115,90,0.18)] p-2 z-[70] flex flex-col gap-1 backdrop-blur-2xl"
                  >
                    {/* User Info Header */}
                    <div className="px-3 py-2.5 rounded-xl bg-[#dcf2eb]/60 border border-[#4e9b7c]/20">
                      <div className="flex items-center gap-2.5">
                        <span className="w-8 h-8 rounded-full bg-[#4e9b7c] text-white flex items-center justify-center font-mono text-xs font-bold shadow-xs shrink-0">
                          {initials}
                        </span>
                        <div className="flex flex-col min-w-0">
                          <strong className="text-xs font-bold text-[#203028] truncate">
                            {username}
                          </strong>
                          <span className="text-[11px] text-[#4a6857] truncate font-medium">
                            {userEmail}
                          </span>
                        </div>
                      </div>
                      <div className="mt-2 pt-1.5 border-t border-[#4e9b7c]/15 flex items-center justify-between text-[10px] font-mono">
                        <span className="text-[#4a6857]">ROLE:</span>
                        <span className="font-bold text-[#34735a] bg-[#dcf2eb] px-1.5 py-0.5 rounded">
                          🌱 Peziarah Bumi
                        </span>
                      </div>
                    </div>

                    {/* Menu Items */}
                    <div className="py-1 flex flex-col gap-0.5">
                      <a
                        href="/profile"
                        onClick={closeMenu}
                        className={`flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-bold transition-all ${
                          isProfilePage
                            ? "bg-[#dcf2eb] text-[#203028]"
                            : "text-[#385244] hover:bg-[#dcf2eb]/60 hover:text-[#203028]"
                        }`}
                      >
                        <User className="h-4 w-4 text-[#4e9b7c]" />
                        <span>Profil Saya</span>
                      </a>

                      <a
                        href="/settings"
                        onClick={closeMenu}
                        className={`flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-bold transition-all ${
                          isSettingsPage
                            ? "bg-[#dcf2eb] text-[#203028]"
                            : "text-[#385244] hover:bg-[#dcf2eb]/60 hover:text-[#203028]"
                        }`}
                      >
                        <Settings className="h-4 w-4 text-[#4e9b7c]" />
                        <span>Pengaturan</span>
                      </a>
                    </div>

                    {/* Divider */}
                    <div className="h-px bg-[#4e9b7c]/20 my-0.5" />

                    {/* Logout Button */}
                    <button
                      type="button"
                      onClick={handleLogout}
                      className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-bold text-[#e11d48] hover:bg-[#fee2e2] transition-colors w-full text-left cursor-pointer"
                    >
                      <LogOut className="h-4 w-4 text-[#e11d48]" />
                      <span>Keluar (Logout)</span>
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Mobile Hamburger Button */}
          <button
            type="button"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="flex items-center justify-center border-0 bg-transparent p-1 text-[#385244] transition-colors hover:text-[#203028] md:hidden cursor-pointer"
            aria-label={isMenuOpen ? "Tutup menu" : "Buka menu"}
            aria-expanded={isMenuOpen}
          >
            <motion.div
              animate={{ rotate: isMenuOpen ? 90 : 0, scale: isMenuOpen ? 1.05 : 1 }}
              transition={{ duration: 0.25, ease: "easeInOut" }}
            >
              {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </motion.div>
          </button>
        </div>

        {/* Mobile Menu Dropdown with Framer Motion */}
        <AnimatePresence initial={false}>
          {isMenuOpen && (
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
                {links.map((link) => (
                  <a
                    key={`mobile-${link.href}`}
                    href={link.href}
                    onClick={closeMenu}
                    className={`w-full rounded-xl px-4 py-3 text-left text-sm font-bold transition-all flex items-center justify-between ${
                      link.active
                        ? "text-[#203028] bg-[#dcf2eb] border-l-4 border-l-[#4e9b7c]"
                        : "text-[#385244] hover:bg-[#dcf2eb]/50 hover:text-[#203028]"
                    }`}
                  >
                    <span>{link.label}</span>
                    {link.active ? (
                      <span className="w-2 h-2 rounded-full bg-[#4e9b7c]" />
                    ) : (
                      <ChevronRight className="h-4 w-4 opacity-50" />
                    )}
                  </a>
                ))}

                {/* Mobile Extra Links: Profile, Notifications, Settings */}
                <div className="grid grid-cols-3 gap-2 mt-2 pt-2 border-t border-[#4e9b7c]/15">
                  <a
                    href="/profile"
                    onClick={closeMenu}
                    className={`flex flex-col items-center justify-center gap-1 rounded-xl p-2.5 text-[11px] font-bold ${
                      isProfilePage
                        ? "bg-[#dcf2eb] text-[#203028]"
                        : "bg-[#f8f6ea] text-[#385244] hover:bg-[#dcf2eb]/50"
                    }`}
                  >
                    <User className="h-4 w-4 text-[#4e9b7c]" />
                    <span>Profil</span>
                  </a>
                  <a
                    href="/notifications"
                    onClick={closeMenu}
                    className={`flex flex-col items-center justify-center gap-1 rounded-xl p-2.5 text-[11px] font-bold ${
                      isNotificationsPage
                        ? "bg-[#dcf2eb] text-[#203028]"
                        : "bg-[#f8f6ea] text-[#385244] hover:bg-[#dcf2eb]/50"
                    }`}
                  >
                    <Bell className="h-4 w-4 text-[#4e9b7c]" />
                    <span>Notifikasi</span>
                  </a>
                  <a
                    href="/settings"
                    onClick={closeMenu}
                    className={`flex flex-col items-center justify-center gap-1 rounded-xl p-2.5 text-[11px] font-bold ${
                      isSettingsPage
                        ? "bg-[#dcf2eb] text-[#203028]"
                        : "bg-[#f8f6ea] text-[#385244] hover:bg-[#dcf2eb]/50"
                    }`}
                  >
                    <Settings className="h-4 w-4 text-[#4e9b7c]" />
                    <span>Pengaturan</span>
                  </a>
                </div>

                {/* Mobile User Profile & Log Out */}
                <div className="mt-3 flex items-center justify-between p-3 rounded-2xl bg-[#dcf2eb]/70 border border-[#4e9b7c]/25">
                  <div className="flex items-center gap-2.5">
                    <span className="w-8 h-8 rounded-full bg-[#4e9b7c] text-white flex items-center justify-center font-mono text-xs font-bold">
                      {initials}
                    </span>
                    <div className="flex flex-col">
                      <span className="text-[10px] font-mono font-bold tracking-wider text-[#4a6857] uppercase">
                        TERHUBUNG SEBAGAI
                      </span>
                      <strong className="text-xs font-bold text-[#203028]">
                        {username}
                      </strong>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={handleLogout}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#fee2e2] text-[#ef4444] border border-[#fca5a5] text-xs font-bold cursor-pointer"
                  >
                    <LogOut className="h-3.5 w-3.5" />
                    <span>Keluar</span>
                  </button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </>
  );
}

