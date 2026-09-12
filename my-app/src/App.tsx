import "../src/style/default.css";
import Auth from "./pages/Auth";
import Confess from "./pages/Confess";
import Home from "./pages/Home";
import Index from "./pages/index";
import Redeem from "./pages/Redeem";
import Tentang from "./pages/Tentang";
import ConfessionWall from "./app/confession-wall/ConfessionWall";
import History from "./app/history/History";
import RedeemedHistory from "./app/history/redeemed/RedeemedHistory";
import Tree from "./app/tree/Tree";
import Notifications from "./app/notifications/Notifications";
import Settings from "./app/settings/Settings";
import { initializeTheme } from "./app/settings/logic";
import { isAuthenticated } from "./lib/auth";

function App() {
  if (isAuthenticated()) initializeTheme();
  const path = window.location.pathname.replace(/\/$/, "") || "/";

  if (path === "/register") return <Auth mode="register" />;
  if (path === "/login") return <Auth mode="login" />;
  if (path === "/confess") return <Confess />;
  if (path === "/redeem") return <Redeem />;
  if (path === "/confession-wall") return <ConfessionWall />;
  if (path === "/history") return <History />;
  if (path === "/history/redeemed") return <RedeemedHistory />;
  if (path === "/tree") return <Tree />;
  if (path === "/notifications") return <Notifications />;
  if (path === "/settings") return <Settings />;
  if (path === "/home") return <Home />;
  if (path === "/tentang") return <Tentang />;

  return <Index />;
}

export default App;
