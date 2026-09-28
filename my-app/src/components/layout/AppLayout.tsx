import React from "react";
import AppNav from "../AppNav";
import Navbar from "../Navbar";
import { Footer } from "./Footer";
import { getCurrentUser } from "../../lib/auth";

export interface AppLayoutProps {
  children: React.ReactNode;
  className?: string;
  requireAuth?: boolean;
  showFooter?: boolean;
  contentContainer?: boolean;
}

export function AppLayout({
  children,
  className = "",
  requireAuth = true,
  showFooter = true,
  contentContainer = true,
}: AppLayoutProps) {
  const user = getCurrentUser();

  if (requireAuth && !user) {
    if (typeof window !== "undefined") {
      window.location.assign("/login");
    }
    return null;
  }

  return (
    <div className="min-h-screen flex flex-col bg-[var(--bg-void)] text-[var(--text-primary)] transition-colors duration-200 relative overflow-x-hidden">
      {/* Background grain texture */}
      <div className="app-grain" aria-hidden="true" />

      {/* Navigation Header */}
      {user ? (
        <AppNav username={user.username} />
      ) : (
        <Navbar />
      )}

      {/* Main Content Area */}
      <main
        className={`flex-1 w-full ${
          contentContainer
            ? "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-[calc(var(--app-nav-top)+var(--app-nav-height)+var(--app-nav-content-gap))] pb-16"
            : "pt-[calc(var(--app-nav-top)+var(--app-nav-height)+var(--app-nav-content-gap))]"
        } ${className}`}
      >
        {children}
      </main>

      {/* Global Footer */}
      {showFooter && <Footer />}
    </div>
  );
}
