// ============================================================
// Types partagés dans toute l'application
// ============================================================

export interface Order {
  id: string;
  customerName: string;
  phone: string;
  address: string;
  quantity: number;
  totalPrice: number;
  date: string;
  status: "pending" | "delivered";
  productName: string;
  productPrice: number;
}

export interface ProductConfig {
  storeName: string;
  productName: string;
  productDescription: string;
  price: number;
  imageUrl: string;
  whatsapp: string;
}

export interface AdminCredentials {
  username: string;
  password: string;
}
