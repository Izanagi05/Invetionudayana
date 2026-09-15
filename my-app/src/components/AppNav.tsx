import {
  Bell,
  ChevronRight,
  LogOut,
  Menu,
  Scale,
  Settings,
  X,
} from "lucide-react";
import { useEffect, useState } from "react";
import { logout } from "../lib/auth";

interface AppNavProps {
  username: string;
}

export default function AppNav({ username }: AppNavProps) {
  const initials = username.slice(0, 2).toUpperCase();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(() => window.scrollY > 20);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
  const isWallPage = window.location.pathname === "/confession-wall";
  const isHistoryPage = window.location.pathname === "/history";
  const isTreePage = window.location.pathname === "/tree";
  const isNotificationsPage = window.location.pathname === "/notifications";
  const isSettingsPage = window.location.pathname === "/settings";

  const handleLogout = () => {
    logout();
    window.location.assign("/");
  };

  const closeMenu = () => setIsMenuOpen(false);
  const overviewHref = "/home#overview";
  const links = [
    {
      label: "OVERVIEW",
      href: overviewHref,
      active:
        !isWallPage &&
        !isHistoryPage &&
        !isTreePage &&
        !isNotificationsPage &&
        !isSettingsPage,
    },
    { label: "WALL", href: "/confession-wall", active: isWallPage },
    {
      label: "HISTORY",
      href: "/history",
      active: isHistoryPage,
    },
    { label: "TREE", href: "/tree", active: isTreePage },
  ];

  return (
    <header
      className={`app-nav ${isScrolled ? "is-scrolled" : ""} ${isMenuOpen ? "is-menu-open" : ""}`}
    >
      <div className="app-nav-bar">
        <a
          className="app-brand"
          href="/"
          onClick={closeMenu}
          aria-label="Back to Karma Bumi landing page"
        >
          <Scale size={17} strokeWidth={1.5} />
          <span>KARMA BUMI</span>
        </a>
        <nav className="app-links" aria-label="Application navigation">
          {links.map((link) => (
            <a
              className={link.active ? "is-active" : undefined}
              href={link.href}
              key={link.href}
              onClick={closeMenu}
            >
              {link.label}
            </a>
          ))}
        </nav>
        <div className="app-account">
          <a
            className={`app-notification-link ${isNotificationsPage ? "is-active" : ""}`}
            href="/notifications"
            aria-label="Open notifications"
          >
            <Bell size={15} />
          </a>
          <a
            className={`app-settings-link ${isSettingsPage ? "is-active" : ""}`}
            href="/settings"
            aria-label="Open settings"
          >
            <Settings size={15} />
          </a>
          <span className="app-avatar" aria-hidden="true">
            {initials}
          </span>
          <span className="app-account-name">{username}</span>
          <button
            type="button"
            className="app-logout"
            onClick={handleLogout}
            aria-label="Log out"
          >
            <LogOut size={15} />
          </button>
          <button
            type="button"
            className="app-menu-toggle"
            aria-label={isMenuOpen ? "Tutup menu" : "Buka menu"}
            aria-expanded={isMenuOpen}
            onClick={() => setIsMenuOpen((open) => !open)}
          >
            {isMenuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>
      <div className="app-mobile-menu" aria-hidden={!isMenuOpen}>
        {links.map((link, index) => (
          <a
            className={link.active ? "is-active" : undefined}
            href={link.href}
            key={`mobile-${link.href}`}
            onClick={closeMenu}
            style={{ transitionDelay: isMenuOpen ? `${index * 35}ms` : "0ms" }}
          >
            {link.label}
            <ChevronRight size={13} />
          </a>
        ))}
        <a
          className={isNotificationsPage ? "is-active" : undefined}
          href="/notifications"
          onClick={closeMenu}
        >
          NOTIFICATIONS <ChevronRight size={13} />
        </a>
        <a
          className={isSettingsPage ? "is-active" : undefined}
          href="/settings"
          onClick={closeMenu}
        >
          SETTINGS <ChevronRight size={13} />
        </a>
        <div className="app-mobile-account">
          <span className="app-avatar" aria-hidden="true">
            {initials}
          </span>
          <span>
            <small>LOGGED IN AS</small>
            <strong>{username}</strong>
          </span>
          <button
            type="button"
            className="app-mobile-logout"
            onClick={handleLogout}
          >
            LOG OUT <LogOut size={13} />
          </button>
        </div>
      </div>
    </header>
  );
}
