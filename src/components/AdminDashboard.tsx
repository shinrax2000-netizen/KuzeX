// ============================================================
// Dashboard Admin — Commandes + Paramètres
// ============================================================

import { useState, useEffect } from "react";
import {
  getOrders,
  updateOrderStatus,
  deleteOrder,
  getConfig,
  saveConfig,
  getCredentials,
  saveCredentials,
  logoutAdmin,
} from "../store";
import type { Order, ProductConfig } from "../types";
import {
  ShoppingBag,
  Settings,
  LogOut,
  CheckCircle,
  Clock,
  Trash2,
  Phone,
  MapPin,
  User,
  Package,
  Calendar,
  TrendingUp,
  DollarSign,
  RefreshCw,
  Save,
  Eye,
  Lock,
  Image,
  AlertCircle,
  ChevronDown,
  ChevronUp,
} from "lucide-react";

type Tab = "orders" | "settings" | "credentials";

interface Props {
  onLogout: () => void;
}

// ─── Composant principal ─────────────────────────────────────
export default function AdminDashboard({ onLogout }: Props) {
  const [activeTab, setActiveTab] = useState<Tab>("orders");
  const [orders, setOrders] = useState<Order[]>([]);
  const [config, setConfig] = useState<ProductConfig>(getConfig());
  const [filterStatus, setFilterStatus] = useState<"all" | "pending" | "delivered">("all");
  const [expandedOrder, setExpandedOrder] = useState<string | null>(null);
  const [saveMsg, setSaveMsg] = useState("");
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);
  const [creds, setCreds] = useState(getCredentials());
  const [credMsg, setCredMsg] = useState("");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Charger les commandes
  const loadOrders = () => setOrders(getOrders());
  useEffect(() => {
    loadOrders();
    const interval = setInterval(loadOrders, 3000);
    return () => clearInterval(interval);
  }, []);

  // ─── Statistiques ─────────────────────────────────────────
  const totalOrders = orders.length;
  const pendingOrders = orders.filter((o) => o.status === "pending").length;
  const deliveredOrders = orders.filter((o) => o.status === "delivered").length;
  const totalRevenue = orders
    .filter((o) => o.status === "delivered")
    .reduce((sum, o) => sum + o.totalPrice, 0);

  // ─── Filtrage ─────────────────────────────────────────────
  const filteredOrders =
    filterStatus === "all"
      ? orders
      : orders.filter((o) => o.status === filterStatus);

  // ─── Actions commandes ────────────────────────────────────
  const toggleStatus = (id: string, current: "pending" | "delivered") => {
    const next = current === "pending" ? "delivered" : "pending";
    updateOrderStatus(id, next);
    loadOrders();
  };

  const handleDelete = (id: string) => {
    if (deleteConfirm === id) {
      deleteOrder(id);
      loadOrders();
      setDeleteConfirm(null);
    } else {
      setDeleteConfirm(id);
      setTimeout(() => setDeleteConfirm(null), 3000);
    }
  };

  // ─── Sauvegarde config ─────────────────────────────────────
  const handleSaveConfig = () => {
    saveConfig(config);
    setSaveMsg("✅ Modifications sauvegardées !");
    setTimeout(() => setSaveMsg(""), 3000);
  };

  // ─── Sauvegarde identifiants ──────────────────────────────
  const handleSaveCreds = () => {
    if (!creds.username || !creds.password) {
      setCredMsg("❌ Identifiants ne peuvent pas être vides.");
      return;
    }
    saveCredentials(creds);
    setCredMsg("✅ Identifiants mis à jour !");
    setTimeout(() => setCredMsg(""), 3000);
  };

  // ─── Déconnexion ──────────────────────────────────────────
  const handleLogout = () => {
    logoutAdmin();
    onLogout();
  };

  const navItems: { id: Tab; label: string; icon: React.ReactNode }[] = [
    {
      id: "orders",
      label: "Commandes",
      icon: <ShoppingBag className="w-5 h-5" />,
    },
    {
      id: "settings",
      label: "Paramètres boutique",
      icon: <Settings className="w-5 h-5" />,
    },
    {
      id: "credentials",
      label: "Mes identifiants",
      icon: <Lock className="w-5 h-5" />,
    },
  ];

  return (
    <div className="min-h-screen bg-slate-950 flex">
      {/* ── Sidebar ─────────────────────────────────────────── */}
      <aside
        className={`fixed lg:static z-40 inset-y-0 left-0 w-64 bg-slate-900 border-r border-slate-800 flex flex-col transition-transform duration-300 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        }`}
      >
        {/* Logo */}
        <div className="p-6 border-b border-slate-800">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-violet-600 to-indigo-600 rounded-xl flex items-center justify-center">
              <ShoppingBag className="w-5 h-5 text-white" />
            </div>
            <div>
              <p className="font-bold text-white text-sm">{config.storeName}</p>
              <p className="text-xs text-slate-400">Admin Panel</p>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-4 space-y-1">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => {
                setActiveTab(item.id);
                setSidebarOpen(false);
              }}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                activeTab === item.id
                  ? "bg-violet-600 text-white shadow-lg shadow-violet-900/50"
                  : "text-slate-400 hover:bg-slate-800 hover:text-white"
              }`}
            >
              {item.icon}
              {item.label}
              {item.id === "orders" && pendingOrders > 0 && (
                <span className="ml-auto bg-red-500 text-white text-xs font-bold px-2 py-0.5 rounded-full">
                  {pendingOrders}
                </span>
              )}
            </button>
          ))}
        </nav>

        {/* Déconnexion */}
        <div className="p-4 border-t border-slate-800">
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-red-400 hover:bg-red-500/10 transition-all"
          >
            <LogOut className="w-5 h-5" />
            Déconnexion
          </button>
        </div>
      </aside>

      {/* Overlay mobile */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-30 bg-black/50 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* ── Main content ────────────────────────────────────── */}
      <main className="flex-1 min-w-0 flex flex-col">
        {/* Topbar */}
        <div className="bg-slate-900 border-b border-slate-800 px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="lg:hidden text-slate-400 hover:text-white"
            >
              <Package className="w-6 h-6" />
            </button>
            <h1 className="text-white font-bold text-xl">
              {activeTab === "orders" && "Gestion des commandes"}
              {activeTab === "settings" && "Paramètres de la boutique"}
              {activeTab === "credentials" && "Mes identifiants"}
            </h1>
          </div>
          <a
            href="/"
            target="_blank"
            className="flex items-center gap-2 text-sm text-slate-400 hover:text-violet-400 transition-colors"
          >
            <Eye className="w-4 h-4" />
            <span className="hidden sm:inline">Voir la boutique</span>
          </a>
        </div>

        <div className="flex-1 p-6 overflow-auto">
          {/* ══ TAB COMMANDES ══════════════════════════════════ */}
          {activeTab === "orders" && (
            <div className="space-y-6">
              {/* Stats */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                  {
                    label: "Total commandes",
                    value: totalOrders,
                    icon: <ShoppingBag className="w-6 h-6" />,
                    color: "from-violet-600 to-indigo-600",
                    suffix: "",
                  },
                  {
                    label: "En attente",
                    value: pendingOrders,
                    icon: <Clock className="w-6 h-6" />,
                    color: "from-amber-500 to-orange-500",
                    suffix: "",
                  },
                  {
                    label: "Livrées",
                    value: deliveredOrders,
                    icon: <CheckCircle className="w-6 h-6" />,
                    color: "from-emerald-500 to-teal-500",
                    suffix: "",
                  },
                  {
                    label: "Chiffre d'affaires",
                    value: totalRevenue.toLocaleString("fr-DZ"),
                    icon: <TrendingUp className="w-6 h-6" />,
                    color: "from-pink-500 to-rose-500",
                    suffix: " DA",
                  },
                ].map((stat) => (
                  <div
                    key={stat.label}
                    className="bg-slate-900 border border-slate-800 rounded-2xl p-5"
                  >
                    <div
                      className={`w-12 h-12 bg-gradient-to-br ${stat.color} rounded-xl flex items-center justify-center text-white mb-3`}
                    >
                      {stat.icon}
                    </div>
                    <p className="text-slate-400 text-xs">{stat.label}</p>
                    <p className="text-white font-bold text-xl mt-1">
                      {stat.value}
                      {stat.suffix}
                    </p>
                  </div>
                ))}
              </div>

              {/* Filtre + Refresh */}
              <div className="flex flex-wrap items-center gap-3">
                <div className="flex bg-slate-900 border border-slate-800 rounded-xl overflow-hidden">
                  {(["all", "pending", "delivered"] as const).map((s) => (
                    <button
                      key={s}
                      onClick={() => setFilterStatus(s)}
                      className={`px-4 py-2 text-sm font-medium transition-all ${
                        filterStatus === s
                          ? "bg-violet-600 text-white"
                          : "text-slate-400 hover:text-white"
                      }`}
                    >
                      {s === "all"
                        ? "Toutes"
                        : s === "pending"
                        ? "En attente"
                        : "Livrées"}
                    </button>
                  ))}
                </div>
                <button
                  onClick={loadOrders}
                  className="flex items-center gap-2 text-sm text-slate-400 hover:text-white bg-slate-900 border border-slate-800 px-4 py-2 rounded-xl transition-all"
                >
                  <RefreshCw className="w-4 h-4" />
                  Actualiser
                </button>
                <span className="text-slate-500 text-sm ml-auto">
                  {filteredOrders.length} commande(s)
                </span>
              </div>

              {/* Liste commandes */}
              {filteredOrders.length === 0 ? (
                <div className="bg-slate-900 border border-slate-800 rounded-2xl p-12 text-center">
                  <ShoppingBag className="w-12 h-12 text-slate-600 mx-auto mb-4" />
                  <p className="text-slate-400 text-lg font-semibold">
                    Aucune commande
                  </p>
                  <p className="text-slate-600 text-sm mt-1">
                    Les nouvelles commandes apparaîtront ici.
                  </p>
                </div>
              ) : (
                <div className="space-y-3">
                  {filteredOrders.map((order) => (
                    <OrderCard
                      key={order.id}
                      order={order}
                      expanded={expandedOrder === order.id}
                      onToggleExpand={() =>
                        setExpandedOrder(
                          expandedOrder === order.id ? null : order.id
                        )
                      }
                      onToggleStatus={() =>
                        toggleStatus(order.id, order.status)
                      }
                      onDelete={() => handleDelete(order.id)}
                      confirmDelete={deleteConfirm === order.id}
                    />
                  ))}
                </div>
              )}
            </div>
          )}

          {/* ══ TAB PARAMÈTRES ══════════════════════════════════ */}
          {activeTab === "settings" && (
            <div className="max-w-2xl space-y-6">
              {saveMsg && (
                <div className="bg-emerald-500/10 border border-emerald-500/30 rounded-xl p-4 text-emerald-400 text-sm">
                  {saveMsg}
                </div>
              )}

              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-5">
                <h2 className="text-white font-bold text-lg flex items-center gap-2">
                  <Settings className="w-5 h-5 text-violet-400" />
                  Informations de la boutique
                </h2>

                {/* Nom boutique */}
                <SettingField
                  label="Nom de la boutique"
                  icon={<ShoppingBag className="w-4 h-4" />}
                >
                  <input
                    type="text"
                    value={config.storeName}
                    onChange={(e) =>
                      setConfig({ ...config, storeName: e.target.value })
                    }
                    className="admin-input"
                    placeholder="Ma Boutique DZ"
                  />
                </SettingField>

                {/* Nom produit */}
                <SettingField
                  label="Nom du produit"
                  icon={<Package className="w-4 h-4" />}
                >
                  <input
                    type="text"
                    value={config.productName}
                    onChange={(e) =>
                      setConfig({ ...config, productName: e.target.value })
                    }
                    className="admin-input"
                    placeholder="Nom du produit"
                  />
                </SettingField>

                {/* Description */}
                <SettingField
                  label="Description du produit"
                  icon={<Eye className="w-4 h-4" />}
                >
                  <textarea
                    value={config.productDescription}
                    onChange={(e) =>
                      setConfig({
                        ...config,
                        productDescription: e.target.value,
                      })
                    }
                    rows={4}
                    className="admin-input resize-none"
                    placeholder="Description détaillée..."
                  />
                </SettingField>

                {/* Prix */}
                <SettingField
                  label="Prix (DA)"
                  icon={<DollarSign className="w-4 h-4" />}
                >
                  <input
                    type="number"
                    value={config.price}
                    onChange={(e) =>
                      setConfig({
                        ...config,
                        price: parseInt(e.target.value) || 0,
                      })
                    }
                    min={0}
                    className="admin-input"
                    placeholder="4500"
                  />
                </SettingField>

                {/* URL image */}
                <SettingField
                  label="URL de l'image produit"
                  icon={<Image className="w-4 h-4" />}
                >
                  <input
                    type="text"
                    value={config.imageUrl}
                    onChange={(e) =>
                      setConfig({ ...config, imageUrl: e.target.value })
                    }
                    className="admin-input"
                    placeholder="/product.jpg ou https://..."
                  />
                  {config.imageUrl && (
                    <div className="mt-2 w-24 h-24 bg-slate-800 rounded-xl overflow-hidden border border-slate-700">
                      <img
                        src={config.imageUrl}
                        alt="Preview"
                        className="w-full h-full object-contain p-1"
                        onError={(e) =>
                          ((e.target as HTMLImageElement).src = "/product.jpg")
                        }
                      />
                    </div>
                  )}
                </SettingField>

                {/* Bouton sauvegarder */}
                <button
                  onClick={handleSaveConfig}
                  className="w-full bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white font-bold py-3.5 rounded-xl transition-all flex items-center justify-center gap-2 mt-2"
                >
                  <Save className="w-5 h-5" />
                  Sauvegarder les modifications
                </button>
              </div>
            </div>
          )}

          {/* ══ TAB IDENTIFIANTS ════════════════════════════════ */}
          {activeTab === "credentials" && (
            <div className="max-w-md space-y-6">
              {credMsg && (
                <div
                  className={`border rounded-xl p-4 text-sm ${
                    credMsg.startsWith("✅")
                      ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-400"
                      : "bg-red-500/10 border-red-500/30 text-red-400"
                  }`}
                >
                  {credMsg}
                </div>
              )}

              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-5">
                <h2 className="text-white font-bold text-lg flex items-center gap-2">
                  <Lock className="w-5 h-5 text-violet-400" />
                  Modifier mes identifiants
                </h2>

                <div className="bg-amber-500/10 border border-amber-500/30 rounded-xl p-4 flex gap-3">
                  <AlertCircle className="w-5 h-5 text-amber-400 flex-shrink-0 mt-0.5" />
                  <p className="text-amber-300 text-sm">
                    Notez bien vos nouveaux identifiants avant de sauvegarder.
                    Vous serez déconnecté et devrez vous reconnecter.
                  </p>
                </div>

                <SettingField
                  label="Nom d'utilisateur"
                  icon={<User className="w-4 h-4" />}
                >
                  <input
                    type="text"
                    value={creds.username}
                    onChange={(e) =>
                      setCreds({ ...creds, username: e.target.value })
                    }
                    className="admin-input"
                    placeholder="admin"
                  />
                </SettingField>

                <SettingField
                  label="Nouveau mot de passe"
                  icon={<Lock className="w-4 h-4" />}
                >
                  <input
                    type="password"
                    value={creds.password}
                    onChange={(e) =>
                      setCreds({ ...creds, password: e.target.value })
                    }
                    className="admin-input"
                    placeholder="••••••••"
                    autoComplete="new-password"
                  />
                </SettingField>

                <button
                  onClick={() => {
                    handleSaveCreds();
                    setTimeout(() => {
                      if (credMsg.startsWith("✅")) {
                        handleLogout();
                      }
                    }, 1500);
                  }}
                  className="w-full bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white font-bold py-3.5 rounded-xl transition-all flex items-center justify-center gap-2"
                >
                  <Save className="w-5 h-5" />
                  Mettre à jour les identifiants
                </button>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

// ─── Composant carte commande ──────────────────────────────
function OrderCard({
  order,
  expanded,
  onToggleExpand,
  onToggleStatus,
  onDelete,
  confirmDelete,
}: {
  order: Order;
  expanded: boolean;
  onToggleExpand: () => void;
  onToggleStatus: () => void;
  onDelete: () => void;
  confirmDelete: boolean;
}) {
  const date = new Date(order.date);
  const formattedDate = date.toLocaleDateString("fr-DZ", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });

  return (
    <div
      className={`bg-slate-900 border rounded-2xl overflow-hidden transition-all ${
        order.status === "delivered"
          ? "border-emerald-500/30"
          : "border-slate-800"
      }`}
    >
      {/* En-tête commande */}
      <div
        className="flex items-center gap-4 p-4 cursor-pointer hover:bg-slate-800/50 transition-colors"
        onClick={onToggleExpand}
      >
        {/* Badge statut */}
        <div
          className={`flex-shrink-0 w-10 h-10 rounded-xl flex items-center justify-center ${
            order.status === "delivered"
              ? "bg-emerald-500/20 text-emerald-400"
              : "bg-amber-500/20 text-amber-400"
          }`}
        >
          {order.status === "delivered" ? (
            <CheckCircle className="w-5 h-5" />
          ) : (
            <Clock className="w-5 h-5" />
          )}
        </div>

        {/* Infos principales */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-white font-semibold">{order.customerName}</span>
            <span
              className={`text-xs px-2 py-0.5 rounded-full font-medium ${
                order.status === "delivered"
                  ? "bg-emerald-500/20 text-emerald-400"
                  : "bg-amber-500/20 text-amber-400"
              }`}
            >
              {order.status === "delivered" ? "Livré" : "En attente"}
            </span>
          </div>
          <p className="text-slate-400 text-sm truncate">
            {order.quantity} × {order.productName} ·{" "}
            <span className="text-violet-400 font-semibold">
              {order.totalPrice.toLocaleString("fr-DZ")} DA
            </span>
          </p>
        </div>

        {/* Date */}
        <div className="hidden sm:block text-right flex-shrink-0">
          <p className="text-slate-500 text-xs">{formattedDate}</p>
        </div>

        <div className="text-slate-500">
          {expanded ? (
            <ChevronUp className="w-4 h-4" />
          ) : (
            <ChevronDown className="w-4 h-4" />
          )}
        </div>
      </div>

      {/* Détails commande (expanded) */}
      {expanded && (
        <div className="border-t border-slate-800 p-5 space-y-4">
          <div className="grid sm:grid-cols-2 gap-4">
            <InfoRow
              icon={<User className="w-4 h-4" />}
              label="Nom"
              value={order.customerName}
            />
            <InfoRow
              icon={<Phone className="w-4 h-4" />}
              label="Téléphone"
              value={order.phone}
            />
            <InfoRow
              icon={<MapPin className="w-4 h-4" />}
              label="Adresse"
              value={order.address}
            />
            <InfoRow
              icon={<Package className="w-4 h-4" />}
              label="Produit"
              value={`${order.quantity} × ${order.productName}`}
            />
            <InfoRow
              icon={<DollarSign className="w-4 h-4" />}
              label="Total"
              value={`${order.totalPrice.toLocaleString("fr-DZ")} DA`}
            />
            <InfoRow
              icon={<Calendar className="w-4 h-4" />}
              label="Date"
              value={formattedDate}
            />
          </div>

          {/* Actions */}
          <div className="flex gap-3 pt-2 flex-wrap">
            <button
              onClick={onToggleStatus}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-sm transition-all ${
                order.status === "pending"
                  ? "bg-emerald-500/20 text-emerald-400 hover:bg-emerald-500/30 border border-emerald-500/30"
                  : "bg-amber-500/20 text-amber-400 hover:bg-amber-500/30 border border-amber-500/30"
              }`}
            >
              {order.status === "pending" ? (
                <>
                  <CheckCircle className="w-4 h-4" />
                  Marquer comme livré
                </>
              ) : (
                <>
                  <Clock className="w-4 h-4" />
                  Remettre en attente
                </>
              )}
            </button>

            <button
              onClick={onDelete}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-sm transition-all border ${
                confirmDelete
                  ? "bg-red-500 text-white border-red-500"
                  : "bg-red-500/10 text-red-400 hover:bg-red-500/20 border-red-500/30"
              }`}
            >
              {confirmDelete ? (
                <>
                  <AlertCircle className="w-4 h-4" />
                  Confirmer la suppression
                </>
              ) : (
                <>
                  <Trash2 className="w-4 h-4" />
                  Supprimer
                </>
              )}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

// ─── Composant champ info ──────────────────────────────────
function InfoRow({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-start gap-3">
      <div className="text-slate-500 mt-0.5 flex-shrink-0">{icon}</div>
      <div>
        <p className="text-slate-500 text-xs">{label}</p>
        <p className="text-white text-sm font-medium">{value}</p>
      </div>
    </div>
  );
}

// ─── Composant champ settings ──────────────────────────────
function SettingField({
  label,
  icon,
  children,
}: {
  label: string;
  icon: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label className="flex items-center gap-2 text-sm font-semibold text-slate-300 mb-2">
        <span className="text-violet-400">{icon}</span>
        {label}
      </label>
      {children}
    </div>
  );
}
