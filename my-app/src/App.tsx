import "../src/style/default.css";
import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import SplashScreen from "./components/SplashScreen";
import Auth from "./pages/Auth";
import Confess from "./pages/Confess";
import Home from "./pages/Home";
import Index from "./pages/index";
import Redeem from "./pages/Redeem";
import Tentang from "./pages/Tentang";
import ConfessionWall from "./app/confession-wall/ConfessionWall";
import History from "./app/history/History";
import RedeemedHistory from "./app/history/redeemed/RedeemedHistory";
import Tree from "./app/tree2/Tree";
import Notifications from "./app/notifications/Notifications";
import Settings from "./app/settings/Settings";
import Profile from "./pages/Profile";
import { initializeTheme } from "./app/settings/logic";
import { isAuthenticated } from "./lib/auth";

function App() {
  if (isAuthenticated()) initializeTheme();
  const path = window.location.pathname.replace(/\/$/, "") || "/";

  // Splash screen hanya di landing page ("/"), muncul setiap refresh
  const isLandingPage = path === "/";
  const [showSplash, setShowSplash] = useState(isLandingPage);

  function handleSplashDone() {
    setShowSplash(false);
    // Scroll ke paling atas setelah splash selesai
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  // Untuk halaman non-landing, render langsung tanpa splash
  if (!isLandingPage) {
    if (path === "/register") return <Auth mode="register" />;
    if (path === "/login") return <Auth mode="login" />;
    if (path === "/confess") return <Confess />;
    if (path === "/redeem") return <Redeem />;
    if (path === "/confession-wall") return <ConfessionWall />;
    if (path === "/history") return <History initialTab="unredeemed" />;
    if (path === "/history/redeemed") return <History initialTab="redeemed" />;
    if (path === "/tree") return <Tree />;
    if (path === "/notifications") return <Notifications />;
    if (path === "/settings") return <Settings />;
    if (path === "/profile") return <Profile />;
    if (path === "/home") return <Home />;
    if (path === "/tentang") return <Tentang />;
  }

  // Landing page: tampilkan splash dulu, lalu Index
  return (
    <>
      <AnimatePresence>
        {showSplash && (
          <SplashScreen key="splash" onComplete={handleSplashDone} />
        )}
      </AnimatePresence>

      {/* Landing page tetap di-mount tapi tersembunyi di balik splash */}
      <div style={{ visibility: showSplash ? "hidden" : "visible" }}>
        <Index />
      </div>
    </>
  );
}

export default App;
