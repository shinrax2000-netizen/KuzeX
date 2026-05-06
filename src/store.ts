// ============================================================
// Couche de persistance — localStorage
// Toutes les données sont stockées dans le navigateur
// ============================================================

import type { Order, ProductConfig, AdminCredentials } from "./types";

// ─── Clés localStorage ───────────────────────────────────────
const ORDERS_KEY = "ecom_orders";
const CONFIG_KEY = "ecom_config";
const CREDS_KEY = "ecom_credentials";
const SESSION_KEY = "ecom_admin_session";

// ─── Configuration par défaut ────────────────────────────────
const DEFAULT_CONFIG: ProductConfig = {
  storeName: "Ma Boutique DZ",
  productName: "Casque Bluetooth Pro X1",
  productDescription:
    "Casque sans fil premium avec réduction de bruit active, autonomie 40h, son Hi-Fi cristallin. Idéal pour le travail et les voyages.",
  price: 4500,
  imageUrl: "/product.jpg",
  whatsapp: "213xxxxxxxxx",
};

const DEFAULT_CREDS: AdminCredentials = {
  username: "admin",
  password: "admin123",
};

// ─── Commandes ────────────────────────────────────────────────
export function getOrders(): Order[] {
  const raw = localStorage.getItem(ORDERS_KEY);
  if (!raw) return [];
  try {
    return JSON.parse(raw) as Order[];
  } catch {
    return [];
  }
}

export function saveOrder(order: Order): void {
  const orders = getOrders();
  orders.unshift(order); // plus récent en premier
  localStorage.setItem(ORDERS_KEY, JSON.stringify(orders));
}

export function updateOrderStatus(
  id: string,
  status: "pending" | "delivered"
): void {
  const orders = getOrders();
  const idx = orders.findIndex((o) => o.id === id);
  if (idx !== -1) {
    orders[idx].status = status;
    localStorage.setItem(ORDERS_KEY, JSON.stringify(orders));
  }
}

export function deleteOrder(id: string): void {
  const orders = getOrders().filter((o) => o.id !== id);
  localStorage.setItem(ORDERS_KEY, JSON.stringify(orders));
}

// ─── Configuration produit ───────────────────────────────────
export function getConfig(): ProductConfig {
  const raw = localStorage.getItem(CONFIG_KEY);
  if (!raw) return DEFAULT_CONFIG;
  try {
    return { ...DEFAULT_CONFIG, ...JSON.parse(raw) };
  } catch {
    return DEFAULT_CONFIG;
  }
}

export function saveConfig(config: ProductConfig): void {
  localStorage.setItem(CONFIG_KEY, JSON.stringify(config));
}

// ─── Identifiants admin ───────────────────────────────────────
export function getCredentials(): AdminCredentials {
  const raw = localStorage.getItem(CREDS_KEY);
  if (!raw) return DEFAULT_CREDS;
  try {
    return JSON.parse(raw) as AdminCredentials;
  } catch {
    return DEFAULT_CREDS;
  }
}

export function saveCredentials(creds: AdminCredentials): void {
  localStorage.setItem(CREDS_KEY, JSON.stringify(creds));
}

// ─── Session admin ────────────────────────────────────────────
export function isAdminLoggedIn(): boolean {
  return sessionStorage.getItem(SESSION_KEY) === "true";
}

export function loginAdmin(): void {
  sessionStorage.setItem(SESSION_KEY, "true");
}

export function logoutAdmin(): void {
  sessionStorage.removeItem(SESSION_KEY);
}

// ─── Générer un ID unique ─────────────────────────────────────
export function generateId(): string {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
}
