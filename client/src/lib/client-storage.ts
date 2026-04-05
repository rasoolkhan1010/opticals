// Client-side storage using localStorage
// This replaces the backend database entirely

export interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  cost: number;
  image: string;
  category: string;
  stock: number;
}

export interface OrderItem {
  id: number;
  name: string;
  price: number;
  quantity: number;
}

export interface Order {
  id: number;
  items: OrderItem[];
  customerDetails: {
    name: string;
    email: string;
    phone: string;
    address: string;
  };
  total: number;
  status: string;
  createdAt: string;
}

export interface Message {
  id: number;
  name: string;
  phone: string;
  email: string;
  message: string;
  createdAt: string;
}

export interface SiteSettings {
  id: number;
  storeName: string;
  storeDescription?: string;
  primaryColor: string;
  secondaryColor: string;
  accentColor: string;
  logo?: string;
  address?: string;
  city?: string;
  state?: string;
  zipCode?: string;
  phone?: string;
  email?: string;
  whatsappNumber?: string;
  openingHours?: string;
  closingHours?: string;
  closedDays?: string;
  footerText?: string;
  facebookUrl?: string;
  instagramUrl?: string;
  twitterUrl?: string;
  linkedinUrl?: string;
  youtubeUrl?: string;
}

class ClientStorage {
  private readonly STORAGE_KEYS = {
    PRODUCTS: "optical_care_products",
    ORDERS: "optical_care_orders",
    MESSAGES: "optical_care_messages",
    SETTINGS: "optical_care_settings",
    NEXT_IDS: "optical_care_next_ids",
  };

  constructor() {
    this.initializeStorage();
  }

  private initializeStorage() {
    // Initialize with default values if empty
    if (!localStorage.getItem(this.STORAGE_KEYS.PRODUCTS)) {
      localStorage.setItem(this.STORAGE_KEYS.PRODUCTS, JSON.stringify(this.getDefaultProducts()));
    }
    if (!localStorage.getItem(this.STORAGE_KEYS.ORDERS)) {
      localStorage.setItem(this.STORAGE_KEYS.ORDERS, JSON.stringify([]));
    }
    if (!localStorage.getItem(this.STORAGE_KEYS.MESSAGES)) {
      localStorage.setItem(this.STORAGE_KEYS.MESSAGES, JSON.stringify([]));
    }
    if (!localStorage.getItem(this.STORAGE_KEYS.SETTINGS)) {
      localStorage.setItem(this.STORAGE_KEYS.SETTINGS, JSON.stringify(this.getDefaultSettings()));
    }
    if (!localStorage.getItem(this.STORAGE_KEYS.NEXT_IDS)) {
      localStorage.setItem(this.STORAGE_KEYS.NEXT_IDS, JSON.stringify({ products: 1, orders: 1, messages: 1 }));
    }
  }

  private getDefaultProducts(): Product[] {
    return [
      {
        id: 1,
        name: "Blue Light Glasses",
        description: "Protect your eyes from harmful blue light while using screens",
        price: 4999,
        cost: 2000,
        image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=500",
        category: "Eyewear",
        stock: 15,
      },
      {
        id: 2,
        name: "Sunglasses - UV Protection",
        description: "Premium quality sunglasses with 100% UV protection",
        price: 5999,
        cost: 2500,
        image: "https://images.unsplash.com/photo-1559907875-cd4628902249?w=500",
        category: "Sunglasses",
        stock: 20,
      },
      {
        id: 3,
        name: "Reading Glasses",
        description: "Comfortable reading glasses for clear vision at close distances",
        price: 3999,
        cost: 1500,
        image: "https://images.unsplash.com/photo-1591076482161-42ce6da69f67?w=500",
        category: "Eyewear",
        stock: 25,
      },
    ];
  }

  private getDefaultSettings(): SiteSettings {
    return {
      id: 1,
      storeName: "Optical Care",
      storeDescription: "Premium eyewear at affordable prices. Your most trusted optical store.",
      primaryColor: "180 80% 25%",
      secondaryColor: "195 60% 90%",
      accentColor: "180 40% 90%",
      address: "Shop No 14, Main Road",
      city: "Malakpet",
      state: "Hyderabad",
      zipCode: "500036",
      phone: "+91 98765 43210",
      email: "hello@opticalcare.in",
      whatsappNumber: "919876543210",
      openingHours: "10:00 AM",
      closingHours: "9:00 PM",
      closedDays: "Sunday",
      footerText: "© 2026 Optical Care. All rights reserved.",
      facebookUrl: "",
      instagramUrl: "",
      twitterUrl: "",
      linkedinUrl: "",
      youtubeUrl: "",
    };
  }

  private getNextId(type: "products" | "orders" | "messages"): number {
    const ids = JSON.parse(localStorage.getItem(this.STORAGE_KEYS.NEXT_IDS) || "{}");
    const nextId = (ids[type] || 1) + 1;
    ids[type] = nextId;
    localStorage.setItem(this.STORAGE_KEYS.NEXT_IDS, JSON.stringify(ids));
    return nextId;
  }

  // Products
  getProducts(): Product[] {
    return JSON.parse(localStorage.getItem(this.STORAGE_KEYS.PRODUCTS) || "[]");
  }

  getProduct(id: number): Product | null {
    const products = this.getProducts();
    return products.find((p) => p.id === id) || null;
  }

  createProduct(product: Omit<Product, "id">): Product {
    const products = this.getProducts();
    const newProduct: Product = {
      ...product,
      id: this.getNextId("products"),
    };
    products.push(newProduct);
    localStorage.setItem(this.STORAGE_KEYS.PRODUCTS, JSON.stringify(products));
    return newProduct;
  }

  updateProduct(id: number, updates: Partial<Omit<Product, "id">>): Product | null {
    const products = this.getProducts();
    const index = products.findIndex((p) => p.id === id);
    if (index === -1) return null;

    products[index] = { ...products[index], ...updates };
    localStorage.setItem(this.STORAGE_KEYS.PRODUCTS, JSON.stringify(products));
    return products[index];
  }

  deleteProduct(id: number): boolean {
    const products = this.getProducts();
    const filtered = products.filter((p) => p.id !== id);
    if (filtered.length === products.length) return false;

    localStorage.setItem(this.STORAGE_KEYS.PRODUCTS, JSON.stringify(filtered));
    return true;
  }

  // Orders
  getOrders(): Order[] {
    return JSON.parse(localStorage.getItem(this.STORAGE_KEYS.ORDERS) || "[]");
  }

  getOrder(id: number): Order | null {
    const orders = this.getOrders();
    return orders.find((o) => o.id === id) || null;
  }

  createOrder(order: Omit<Order, "id" | "createdAt">): Order {
    const orders = this.getOrders();
    const newOrder: Order = {
      ...order,
      id: this.getNextId("orders"),
      createdAt: new Date().toISOString(),
    };
    orders.push(newOrder);
    localStorage.setItem(this.STORAGE_KEYS.ORDERS, JSON.stringify(orders));
    return newOrder;
  }

  updateOrder(id: number, updates: Partial<Omit<Order, "id" | "createdAt">>): Order | null {
    const orders = this.getOrders();
    const index = orders.findIndex((o) => o.id === id);
    if (index === -1) return null;

    orders[index] = { ...orders[index], ...updates };
    localStorage.setItem(this.STORAGE_KEYS.ORDERS, JSON.stringify(orders));
    return orders[index];
  }

  deleteOrder(id: number): boolean {
    const orders = this.getOrders();
    const filtered = orders.filter((o) => o.id !== id);
    if (filtered.length === orders.length) return false;

    localStorage.setItem(this.STORAGE_KEYS.ORDERS, JSON.stringify(filtered));
    return true;
  }

  // Messages
  getMessages(): Message[] {
    return JSON.parse(localStorage.getItem(this.STORAGE_KEYS.MESSAGES) || "[]");
  }

  createMessage(message: Omit<Message, "id" | "createdAt">): Message {
    const messages = this.getMessages();
    const newMessage: Message = {
      ...message,
      id: this.getNextId("messages"),
      createdAt: new Date().toISOString(),
    };
    messages.push(newMessage);
    localStorage.setItem(this.STORAGE_KEYS.MESSAGES, JSON.stringify(messages));
    return newMessage;
  }

  deleteMessage(id: number): boolean {
    const messages = this.getMessages();
    const filtered = messages.filter((m) => m.id !== id);
    if (filtered.length === messages.length) return false;

    localStorage.setItem(this.STORAGE_KEYS.MESSAGES, JSON.stringify(filtered));
    return true;
  }

  // Site Settings
  getSettings(): SiteSettings {
    return JSON.parse(localStorage.getItem(this.STORAGE_KEYS.SETTINGS) || JSON.stringify(this.getDefaultSettings()));
  }

  updateSettings(updates: Partial<Omit<SiteSettings, "id">>): SiteSettings {
    const settings = this.getSettings();
    const updated = { ...settings, ...updates };
    localStorage.setItem(this.STORAGE_KEYS.SETTINGS, JSON.stringify(updated));
    return updated;
  }

  // Data Management
  exportData() {
    return {
      products: this.getProducts(),
      orders: this.getOrders(),
      messages: this.getMessages(),
      settings: this.getSettings(),
      exportedAt: new Date().toISOString(),
    };
  }

  importData(data: any) {
    try {
      if (data.products) localStorage.setItem(this.STORAGE_KEYS.PRODUCTS, JSON.stringify(data.products));
      if (data.orders) localStorage.setItem(this.STORAGE_KEYS.ORDERS, JSON.stringify(data.orders));
      if (data.messages) localStorage.setItem(this.STORAGE_KEYS.MESSAGES, JSON.stringify(data.messages));
      if (data.settings) localStorage.setItem(this.STORAGE_KEYS.SETTINGS, JSON.stringify(data.settings));
      return true;
    } catch (error) {
      console.error("Failed to import data:", error);
      return false;
    }
  }

  clearAllData() {
    localStorage.removeItem(this.STORAGE_KEYS.PRODUCTS);
    localStorage.removeItem(this.STORAGE_KEYS.ORDERS);
    localStorage.removeItem(this.STORAGE_KEYS.MESSAGES);
    localStorage.removeItem(this.STORAGE_KEYS.SETTINGS);
    localStorage.removeItem(this.STORAGE_KEYS.NEXT_IDS);
    this.initializeStorage();
  }
}

export const storage = new ClientStorage();
