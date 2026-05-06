// ============================================================
// Page Client — Affichage produit + formulaire de commande
// ============================================================

import { useState, useEffect } from "react";
import { getConfig, saveOrder, generateId } from "../store";
import type { ProductConfig } from "../types";
import {
  ShoppingCart,
  Phone,
  MapPin,
  User,
  Package,
  CheckCircle,
  Star,
  Shield,
  Truck,
  ChevronDown,
} from "lucide-react";

export default function ClientPage() {
  const [config, setConfig] = useState<ProductConfig | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    customerName: "",
    phone: "",
    address: "",
    quantity: 1,
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  // Charger la configuration au montage
  useEffect(() => {
    setConfig(getConfig());
    // Écouter les changements de config en temps réel
    const interval = setInterval(() => setConfig(getConfig()), 2000);
    return () => clearInterval(interval);
  }, []);

  if (!config) return null;

  // ─── Validation du formulaire ─────────────────────────────
  const validate = () => {
    const e: Record<string, string> = {};
    if (!form.customerName.trim()) e.customerName = "Nom requis";
    if (!form.phone.trim() || !/^0[5-7]\d{8}$/.test(form.phone))
      e.phone = "Numéro algérien invalide (ex: 0555123456)";
    if (!form.address.trim()) e.address = "Adresse requise";
    if (form.quantity < 1) e.quantity = "Quantité minimum : 1";
    if (form.quantity > 99) e.quantity = "Quantité maximum : 99";
    return e;
  };

  // ─── Soumission de la commande ────────────────────────────
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    setLoading(true);
    // Simuler un délai réseau
    setTimeout(() => {
      saveOrder({
        id: generateId(),
        customerName: form.customerName,
        phone: form.phone,
        address: form.address,
        quantity: form.quantity,
        totalPrice: config.price * form.quantity,
        date: new Date().toISOString(),
        status: "pending",
        productName: config.productName,
        productPrice: config.price,
      });
      setLoading(false);
      setSubmitted(true);
    }, 800);
  };

  const handleChange = (field: string, value: string | number) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: "" }));
  };

  // ─── Écran de succès ──────────────────────────────────────
  if (submitted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-emerald-50 to-teal-100 flex items-center justify-center p-4">
        <div className="bg-white rounded-3xl shadow-2xl p-10 max-w-md w-full text-center animate-bounce-in">
          <div className="w-24 h-24 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="w-14 h-14 text-emerald-500" />
          </div>
          <h2 className="text-3xl font-bold text-gray-900 mb-3">
            Commande confirmée !
          </h2>
          <p className="text-gray-500 mb-2">
            Merci <strong>{form.customerName}</strong> 🎉
          </p>
          <p className="text-gray-500 mb-6">
            Votre commande de{" "}
            <strong>
              {form.quantity} × {config.productName}
            </strong>{" "}
            a bien été enregistrée.
          </p>
          <div className="bg-emerald-50 rounded-2xl p-4 mb-6 text-left space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-gray-500">Total</span>
              <span className="font-bold text-emerald-600">
                {(config.price * form.quantity).toLocaleString("fr-DZ")} DA
              </span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-500">Livraison</span>
              <span className="text-gray-700">Sous 2-4 jours ouvrés</span>
            </div>
          </div>
          <button
            onClick={() => {
              setSubmitted(false);
              setShowForm(false);
              setForm({ customerName: "", phone: "", address: "", quantity: 1 });
            }}
            className="w-full bg-emerald-500 hover:bg-emerald-600 text-white font-semibold py-3 rounded-2xl transition-all"
          >
            Retour à la boutique
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* ── Header ─────────────────────────────────────────── */}
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-gradient-to-br from-violet-600 to-indigo-600 rounded-xl flex items-center justify-center">
              <ShoppingCart className="w-5 h-5 text-white" />
            </div>
            <span className="font-bold text-xl text-gray-900">
              {config.storeName}
            </span>
          </div>
          <div className="flex items-center gap-2 text-sm text-gray-500">
            <Shield className="w-4 h-4 text-emerald-500" />
            <span className="hidden sm:inline">Paiement sécurisé</span>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-10">
        {/* ── Fiche produit ──────────────────────────────────── */}
        <div className="grid lg:grid-cols-2 gap-10 items-start">
          {/* Image */}
          <div className="relative">
            <div className="bg-white rounded-3xl overflow-hidden shadow-xl aspect-square flex items-center justify-center p-6">
              <img
                src={config.imageUrl}
                alt={config.productName}
                className="w-full h-full object-contain rounded-2xl"
                onError={(e) =>
                  ((e.target as HTMLImageElement).src = "/product.jpg")
                }
              />
            </div>
            {/* Badge */}
            <div className="absolute top-4 left-4 bg-red-500 text-white text-xs font-bold px-3 py-1.5 rounded-full shadow">
              🔥 Offre Limitée
            </div>
          </div>

          {/* Infos produit */}
          <div className="space-y-6">
            {/* Étoiles */}
            <div className="flex items-center gap-1">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className="w-5 h-5 fill-amber-400 text-amber-400"
                />
              ))}
              <span className="text-sm text-gray-500 ml-2">(128 avis)</span>
            </div>

            <h1 className="text-4xl font-extrabold text-gray-900 leading-tight">
              {config.productName}
            </h1>

            <p className="text-gray-600 text-lg leading-relaxed">
              {config.productDescription}
            </p>

            {/* Prix */}
            <div className="bg-gradient-to-r from-violet-50 to-indigo-50 rounded-2xl p-5">
              <div className="flex items-end gap-3">
                <span className="text-5xl font-black text-violet-700">
                  {config.price.toLocaleString("fr-DZ")}
                </span>
                <span className="text-2xl font-bold text-violet-500 mb-1">
                  DA
                </span>
                <span className="text-gray-400 line-through text-xl mb-1">
                  {Math.round(config.price * 1.3).toLocaleString("fr-DZ")} DA
                </span>
              </div>
              <p className="text-emerald-600 text-sm font-semibold mt-1">
                ✅ Économisez{" "}
                {Math.round(config.price * 0.3).toLocaleString("fr-DZ")} DA
              </p>
            </div>

            {/* Garanties */}
            <div className="grid grid-cols-3 gap-3">
              {[
                { icon: Truck, label: "Livraison rapide", sub: "2-4 jours" },
                { icon: Shield, label: "Garantie", sub: "12 mois" },
                { icon: Package, label: "Retour", sub: "7 jours" },
              ].map(({ icon: Icon, label, sub }) => (
                <div
                  key={label}
                  className="bg-white rounded-2xl p-3 text-center shadow-sm border border-gray-100"
                >
                  <Icon className="w-6 h-6 text-violet-500 mx-auto mb-1" />
                  <p className="text-xs font-semibold text-gray-800">{label}</p>
                  <p className="text-xs text-gray-400">{sub}</p>
                </div>
              ))}
            </div>

            {/* Bouton commander */}
            {!showForm && (
              <button
                onClick={() => setShowForm(true)}
                className="w-full bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-700 hover:to-indigo-700 text-white font-bold py-5 rounded-2xl text-xl shadow-lg shadow-indigo-200 hover:shadow-indigo-300 transition-all transform hover:scale-[1.02] flex items-center justify-center gap-3"
              >
                <ShoppingCart className="w-6 h-6" />
                Commander maintenant
                <ChevronDown className="w-5 h-5" />
              </button>
            )}
          </div>
        </div>

        {/* ── Formulaire de commande ──────────────────────────── */}
        {showForm && (
          <div
            id="order-form"
            className="mt-12 max-w-2xl mx-auto bg-white rounded-3xl shadow-2xl overflow-hidden"
          >
            {/* En-tête formulaire */}
            <div className="bg-gradient-to-r from-violet-600 to-indigo-600 p-6 text-white">
              <h2 className="text-2xl font-bold flex items-center gap-3">
                <ShoppingCart className="w-7 h-7" />
                Finaliser la commande
              </h2>
              <p className="text-violet-200 text-sm mt-1">
                Remplissez vos informations pour recevoir votre colis
              </p>
            </div>

            <form onSubmit={handleSubmit} className="p-8 space-y-6">
              {/* Récapitulatif */}
              <div className="bg-gray-50 rounded-2xl p-4 flex items-center gap-4">
                <img
                  src={config.imageUrl}
                  alt={config.productName}
                  className="w-16 h-16 object-contain rounded-xl bg-white p-1"
                  onError={(e) =>
                    ((e.target as HTMLImageElement).src = "/product.jpg")
                  }
                />
                <div className="flex-1">
                  <p className="font-semibold text-gray-800">
                    {config.productName}
                  </p>
                  <p className="text-violet-600 font-bold">
                    {config.price.toLocaleString("fr-DZ")} DA / unité
                  </p>
                </div>
              </div>

              {/* Nom */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  <User className="w-4 h-4 inline mr-1" />
                  Nom complet
                </label>
                <input
                  type="text"
                  value={form.customerName}
                  onChange={(e) => handleChange("customerName", e.target.value)}
                  placeholder="Ex: Mohamed Amine Benali"
                  className={`w-full border-2 rounded-xl px-4 py-3 text-gray-800 placeholder-gray-400 focus:outline-none focus:border-violet-500 transition-colors ${
                    errors.customerName
                      ? "border-red-400 bg-red-50"
                      : "border-gray-200 bg-gray-50"
                  }`}
                />
                {errors.customerName && (
                  <p className="text-red-500 text-xs mt-1">
                    {errors.customerName}
                  </p>
                )}
              </div>

              {/* Téléphone */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  <Phone className="w-4 h-4 inline mr-1" />
                  Numéro de téléphone
                </label>
                <input
                  type="tel"
                  value={form.phone}
                  onChange={(e) => handleChange("phone", e.target.value)}
                  placeholder="Ex: 0555123456"
                  maxLength={10}
                  className={`w-full border-2 rounded-xl px-4 py-3 text-gray-800 placeholder-gray-400 focus:outline-none focus:border-violet-500 transition-colors ${
                    errors.phone
                      ? "border-red-400 bg-red-50"
                      : "border-gray-200 bg-gray-50"
                  }`}
                />
                {errors.phone && (
                  <p className="text-red-500 text-xs mt-1">{errors.phone}</p>
                )}
              </div>

              {/* Adresse */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  <MapPin className="w-4 h-4 inline mr-1" />
                  Adresse de livraison
                </label>
                <textarea
                  value={form.address}
                  onChange={(e) => handleChange("address", e.target.value)}
                  placeholder="Rue, quartier, ville, wilaya..."
                  rows={3}
                  className={`w-full border-2 rounded-xl px-4 py-3 text-gray-800 placeholder-gray-400 focus:outline-none focus:border-violet-500 transition-colors resize-none ${
                    errors.address
                      ? "border-red-400 bg-red-50"
                      : "border-gray-200 bg-gray-50"
                  }`}
                />
                {errors.address && (
                  <p className="text-red-500 text-xs mt-1">{errors.address}</p>
                )}
              </div>

              {/* Quantité */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  <Package className="w-4 h-4 inline mr-1" />
                  Quantité
                </label>
                <div className="flex items-center gap-4">
                  <button
                    type="button"
                    onClick={() =>
                      handleChange("quantity", Math.max(1, form.quantity - 1))
                    }
                    className="w-12 h-12 bg-gray-100 hover:bg-gray-200 rounded-xl font-bold text-xl text-gray-700 transition-colors"
                  >
                    −
                  </button>
                  <input
                    type="number"
                    value={form.quantity}
                    onChange={(e) =>
                      handleChange("quantity", parseInt(e.target.value) || 1)
                    }
                    min={1}
                    max={99}
                    className="w-20 text-center border-2 border-gray-200 rounded-xl px-3 py-3 font-bold text-lg focus:outline-none focus:border-violet-500"
                  />
                  <button
                    type="button"
                    onClick={() =>
                      handleChange("quantity", Math.min(99, form.quantity + 1))
                    }
                    className="w-12 h-12 bg-gray-100 hover:bg-gray-200 rounded-xl font-bold text-xl text-gray-700 transition-colors"
                  >
                    +
                  </button>
                  <div className="flex-1 bg-violet-50 rounded-xl p-3 text-right">
                    <p className="text-xs text-gray-500">Total</p>
                    <p className="text-xl font-black text-violet-700">
                      {(config.price * form.quantity).toLocaleString("fr-DZ")}{" "}
                      DA
                    </p>
                  </div>
                </div>
                {errors.quantity && (
                  <p className="text-red-500 text-xs mt-1">{errors.quantity}</p>
                )}
              </div>

              {/* Boutons */}
              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="flex-1 border-2 border-gray-200 text-gray-600 hover:bg-gray-50 font-semibold py-4 rounded-2xl transition-colors"
                >
                  Annuler
                </button>
                <button
                  type="submit"
                  disabled={loading}
                  className="flex-2 flex-grow-[2] bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-700 hover:to-indigo-700 disabled:opacity-70 text-white font-bold py-4 rounded-2xl transition-all flex items-center justify-center gap-2 shadow-lg shadow-indigo-200"
                >
                  {loading ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      Traitement...
                    </>
                  ) : (
                    <>
                      <CheckCircle className="w-5 h-5" />
                      Confirmer la commande
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        )}

        {/* ── Section avis ───────────────────────────────────── */}
        <div className="mt-16">
          <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">
            Avis clients ⭐
          </h3>
          <div className="grid md:grid-cols-3 gap-4">
            {[
              {
                name: "Karim B.",
                city: "Alger",
                text: "Produit excellent, livraison rapide ! Je recommande vivement.",
                stars: 5,
              },
              {
                name: "Amina L.",
                city: "Oran",
                text: "Très bonne qualité, conforme à la description. Satisfaite.",
                stars: 5,
              },
              {
                name: "Youcef M.",
                city: "Constantine",
                text: "Super rapport qualité-prix, emballage soigné. Parfait !",
                stars: 5,
              },
            ].map((review) => (
              <div
                key={review.name}
                className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100"
              >
                <div className="flex items-center gap-1 mb-3">
                  {[...Array(review.stars)].map((_, i) => (
                    <Star
                      key={i}
                      className="w-4 h-4 fill-amber-400 text-amber-400"
                    />
                  ))}
                </div>
                <p className="text-gray-600 text-sm mb-3 italic">
                  "{review.text}"
                </p>
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 bg-violet-100 rounded-full flex items-center justify-center text-violet-700 font-bold text-sm">
                    {review.name[0]}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-800">
                      {review.name}
                    </p>
                    <p className="text-xs text-gray-400">{review.city}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>

      {/* ── Footer ─────────────────────────────────────────── */}
      <footer className="mt-16 bg-white border-t border-gray-100 py-8 text-center text-gray-400 text-sm">
        <p>
          © 2025 {config.storeName} · Livraison dans toute l'Algérie 🇩🇿
        </p>
      </footer>
    </div>
  );
}
