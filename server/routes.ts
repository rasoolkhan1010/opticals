import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";

declare module 'express-session' {
  interface SessionData {
    userId: number;
  }
}

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  // Seed initial products
  await seedDatabase();

  app.get(api.products.list.path, async (req, res) => {
    const products = await storage.getProducts();
    res.json(products);
  });

  app.get(api.products.get.path, async (req, res) => {
    const product = await storage.getProduct(Number(req.params.id));
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }
    res.json(product);
  });

  app.post(api.products.create.path, async (req, res) => {
    try {
      const input = api.products.create.input.parse(req.body);
      const product = await storage.createProduct(input);
      res.status(201).json(product);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({ message: err.errors[0].message, field: err.errors[0].path.join('.') });
      }
      throw err;
    }
  });

  app.put(api.products.update.path, async (req, res) => {
    try {
      const input = api.products.update.input.parse(req.body);
      const product = await storage.updateProduct(Number(req.params.id), input);
      if (!product) {
        return res.status(404).json({ message: 'Product not found' });
      }
      res.json(product);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({ message: err.errors[0].message, field: err.errors[0].path.join('.') });
      }
      throw err;
    }
  });

  app.delete(api.products.delete.path, async (req, res) => {
    await storage.deleteProduct(Number(req.params.id));
    res.status(204).end();
  });

  app.get(api.orders.list.path, async (req, res) => {
    const ordersList = await storage.getOrders();
    res.json(ordersList);
  });

  app.post(api.orders.create.path, async (req, res) => {
    try {
      const input = api.orders.create.input.parse(req.body);
      const order = await storage.createOrder(input);
      res.status(201).json(order);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({ message: err.errors[0].message, field: err.errors[0].path.join('.') });
      }
      throw err;
    }
  });

  app.get(api.messages.list.path, async (req, res) => {
    const msgs = await storage.getMessages();
    res.json(msgs);
  });

  app.post(api.messages.create.path, async (req, res) => {
    try {
      const input = api.messages.create.input.parse(req.body);
      const msg = await storage.createMessage(input);
      res.status(201).json(msg);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({ message: err.errors[0].message, field: err.errors[0].path.join('.') });
      }
      throw err;
    }
  });

  app.post(api.admin.login.path, async (req, res) => {
    const { username, password } = req.body;
    if (username === 'admin' && password === 'opticals2026') {
      if (req.session) {
        req.session.userId = 1;
        req.session.role = 'admin';
      }
      return res.json({ success: true });
    }
    if (username === 'master' && password === 'white_label_2026') {
      if (req.session) {
        req.session.userId = 2;
        req.session.role = 'master';
      }
      return res.json({ success: true });
    }
    return res.status(401).json({ message: 'Invalid credentials' });
  });

  app.get(api.admin.check.path, async (req, res) => {
    res.json({ 
      authenticated: !!req.session?.userId,
      role: req.session?.role || null
    });
  });

  app.get(api.settings.get.path, async (req, res) => {
    try {
      const settings = await storage.getSiteSettings();
      res.json(settings);
    } catch (err) {
      // Fallback settings if DB is not ready or settings not found
      res.json({
        storeName: "Optical Care",
        primaryColor: "180 80% 25%",
        secondaryColor: "195 60% 90%",
        accentColor: "180 40% 90%"
      });
    }
  });

  app.post(api.settings.update.path, async (req, res) => {
    if (req.session?.role !== 'master') {
      return res.status(401).json({ message: 'Unauthorized' });
    }
    try {
      const input = api.settings.update.input.parse(req.body);
      const settings = await storage.updateSiteSettings(input);
      res.json(settings);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({ message: err.errors[0].message });
      }
      throw err;
    }
  });

  return httpServer;
}

async function seedDatabase() {
  try {
    const existingProducts = await storage.getProducts();
    if (existingProducts.length === 0) {
      const seedData = [
        { name: "Lenskart Air Mini Frames", price: 1499, cost: 900, description: "black/gold, lightweight", image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=800&q=80", category: "frames", stock: 20 },
        { name: "Titan Eye+ Slim Sunglasses", price: 2200, cost: 1400, description: "UV400 lenses", image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=800&q=80", category: "sunglasses", stock: 15 },
        { name: "Ray-Ban Wayfarer RB2140", price: 8500, cost: 5500, description: "classic black", image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=800&q=80", category: "sunglasses", stock: 10 },
        { name: "Fastrack Trendy Frames", price: 1200, cost: 700, description: "matte finish", image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=800&q=80", category: "frames", stock: 25 },
        { name: "John Jacobs Boss Glasses", price: 3999, cost: 2500, description: "anti-glare", image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=800&q=80", category: "frames", stock: 12 },
        { name: "Vogue VO4080 Sunglasses", price: 4500, cost: 2800, description: "cat-eye", image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=800&q=80", category: "sunglasses", stock: 8 },
        { name: "Oakley Holbrook", price: 9999, cost: 6500, description: "polarized", image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=800&q=80", category: "sunglasses", stock: 5 },
        { name: "IDEE Blue Light Glasses", price: 899, cost: 500, description: "office use", image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=800&q=80", category: "lenses", stock: 40 },
        { name: "GKB Opticals Power Glasses", price: 1800, cost: 1100, description: "single vision", image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=800&q=80", category: "lenses", stock: 30 },
        { name: "Bausch + Lomb Contact Lenses", price: 1200, cost: 800, description: "30-pack daily disposable", image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=800&q=80", category: "lenses", stock: 50 },
        { name: "Essilor Varilux Lenses", price: 5500, cost: 3500, description: "progressive", image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=800&q=80", category: "lenses", stock: 20 },
        { name: "Crizac Metal Frames", price: 2499, cost: 1600, description: "lightweight", image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=800&q=80", category: "frames", stock: 15 },
        { name: "Polo Ralph Lauren Aviators", price: 6000, cost: 3800, description: "classic aviator", image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=800&q=80", category: "sunglasses", stock: 10 },
        { name: "Ray-Ban Erika RB4171", price: 7200, cost: 4600, description: "round frame", image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=800&q=80", category: "sunglasses", stock: 8 },
        { name: "Local Malakpet Special: Custom Acetate Frames", price: 950, cost: 550, description: "handmade", image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=800&q=80", category: "frames", stock: 20 }
      ];

      for (const product of seedData) {
        await storage.createProduct(product);
      }
    }
  } catch (err) {
    console.error("Failed to seed database:", err);
  }
}