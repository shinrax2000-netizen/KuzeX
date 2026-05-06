// ============================================================
// Page de connexion Admin
// ============================================================

import { useState } from "react";
import { getCredentials, loginAdmin } from "../store";
import { Lock, User, ShieldCheck, Eye, EyeOff } from "lucide-react";

interface Props {
  onLogin: () => void;
}

export default function AdminLogin({ onLogin }: Props) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    // Simuler délai d'authentification
    setTimeout(() => {
      const creds = getCredentials();
      if (username === creds.username && password === creds.password) {
        loginAdmin();
        onLogin();
      } else {
        setError("Identifiants incorrects. Veuillez réessayer.");
      }
      setLoading(false);
    }, 600);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-violet-950 to-indigo-950 flex items-center justify-center p-4">
      {/* Cercles décoratifs */}
      <div className="absolute top-20 left-20 w-72 h-72 bg-violet-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-20 right-20 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative w-full max-w-md">
        {/* Card */}
        <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl shadow-2xl overflow-hidden">
          {/* Header */}
          <div className="bg-gradient-to-r from-violet-600 to-indigo-600 p-8 text-center">
            <div className="w-20 h-20 bg-white/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <ShieldCheck className="w-10 h-10 text-white" />
            </div>
            <h1 className="text-2xl font-bold text-white">Espace Admin</h1>
            <p className="text-violet-200 text-sm mt-1">
              Accès réservé à l'administrateur
            </p>
          </div>

          {/* Formulaire */}
          <div className="p-8 space-y-5">
            {/* Erreur */}
            {error && (
              <div className="bg-red-500/10 border border-red-500/30 rounded-xl p-4 text-red-400 text-sm text-center">
                🚫 {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Nom d'utilisateur */}
              <div>
                <label className="block text-sm font-semibold text-gray-300 mb-2">
                  Nom d'utilisateur
                </label>
                <div className="relative">
                  <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="text"
                    value={username}
                    onChange={(e) => {
                      setUsername(e.target.value);
                      setError("");
                    }}
                    placeholder="admin"
                    autoComplete="username"
                    className="w-full bg-white/5 border border-white/10 text-white placeholder-gray-500 rounded-xl pl-12 pr-4 py-3.5 focus:outline-none focus:border-violet-500 focus:bg-white/10 transition-all"
                  />
                </div>
              </div>

              {/* Mot de passe */}
              <div>
                <label className="block text-sm font-semibold text-gray-300 mb-2">
                  Mot de passe
                </label>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => {
                      setPassword(e.target.value);
                      setError("");
                    }}
                    placeholder="••••••••"
                    autoComplete="current-password"
                    className="w-full bg-white/5 border border-white/10 text-white placeholder-gray-500 rounded-xl pl-12 pr-12 py-3.5 focus:outline-none focus:border-violet-500 focus:bg-white/10 transition-all"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-200 transition-colors"
                  >
                    {showPassword ? (
                      <EyeOff className="w-5 h-5" />
                    ) : (
                      <Eye className="w-5 h-5" />
                    )}
                  </button>
                </div>
              </div>

              {/* Bouton connexion */}
              <button
                type="submit"
                disabled={loading || !username || !password}
                className="w-full bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold py-4 rounded-xl transition-all flex items-center justify-center gap-2 shadow-lg shadow-violet-900/50 mt-2"
              >
                {loading ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    Connexion...
                  </>
                ) : (
                  <>
                    <ShieldCheck className="w-5 h-5" />
                    Se connecter
                  </>
                )}
              </button>
            </form>

            <p className="text-center text-xs text-gray-500 pt-2">
              🔒 Accès restreint · Aucun compte public possible
            </p>
          </div>
        </div>

        {/* Lien retour boutique */}
        <div className="text-center mt-6">
          <a
            href="/"
            className="text-gray-400 hover:text-violet-400 text-sm transition-colors"
          >
            ← Retour à la boutique
          </a>
        </div>
      </div>
    </div>
  );
}
