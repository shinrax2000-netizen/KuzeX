// ============================================================
// App.tsx — Routeur principal de l'application
// Gère : Page Client / Page Admin (Login + Dashboard)
// ============================================================

import { useState, useEffect } from "react";
import ClientPage from "./components/ClientPage";
import AdminLogin from "./components/AdminLogin";
import AdminDashboard from "./components/AdminDashboard";
import { isAdminLoggedIn } from "./store";

type View = "client" | "admin-login" | "admin-dashboard";

export default function App() {
  const [view, setView] = useState<View>("client");

  // Déterminer la vue initiale en fonction de l'URL
  useEffect(() => {
    const path = window.location.pathname;
    const isAdmin = path.includes("admin") || window.location.hash === "#admin";

    if (isAdmin) {
      if (isAdminLoggedIn()) {
        setView("admin-dashboard");
      } else {
        setView("admin-login");
      }
    } else {
      setView("client");
    }

    // Écouter les changements d'URL (hashchange)
    const handleHashChange = () => {
      const hash = window.location.hash;
      if (hash === "#admin") {
        if (isAdminLoggedIn()) {
          setView("admin-dashboard");
        } else {
          setView("admin-login");
        }
      } else {
        setView("client");
      }
    };

    window.addEventListener("hashchange", handleHashChange);
    return () => window.removeEventListener("hashchange", handleHashChange);
  }, []);

  // ─── Handlers de navigation ─────────────────────────────
  const goToAdmin = () => {
    window.location.hash = "#admin";
    if (isAdminLoggedIn()) {
      setView("admin-dashboard");
    } else {
      setView("admin-login");
    }
  };

  const handleLogin = () => {
    setView("admin-dashboard");
  };

  const handleLogout = () => {
    setView("admin-login");
  };

  // Lien admin discret (Ctrl+Shift+A ou lien caché)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.ctrlKey && e.shiftKey && e.key === "A") {
        goToAdmin();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  // ─── Rendu des vues ─────────────────────────────────────
  return (
    <>
      {view === "client" && (
        <div className="relative">
          <ClientPage />
          {/* Lien admin caché dans le footer */}
          <button
            onClick={goToAdmin}
            className="fixed bottom-4 right-4 w-8 h-8 opacity-0 hover:opacity-100 bg-slate-800 rounded-full flex items-center justify-center transition-opacity duration-300 z-50"
            title="Admin"
            aria-label="Accès admin"
          >
            <span className="text-white text-xs">⚙</span>
          </button>
        </div>
      )}

      {view === "admin-login" && <AdminLogin onLogin={handleLogin} />}

      {view === "admin-dashboard" && (
        <AdminDashboard onLogout={handleLogout} />
      )}
    </>
  );
}
