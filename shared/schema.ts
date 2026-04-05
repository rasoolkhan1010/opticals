import { z } from "zod";

// Product Schema
export const productSchema = z.object({
  id: z.number(),
  name: z.string().min(1, "Product name is required"),
  description: z.string().min(1, "Description is required"),
  price: z.number().min(0, "Price must be positive"),
  cost: z.number().min(0, "Cost must be positive"),
  image: z.string().url("Invalid image URL"),
  category: z.string().min(1, "Category is required"),
  stock: z.number().min(0, "Stock must be non-negative").default(10),
});

export const insertProductSchema = productSchema.omit({ id: true });

export type Product = z.infer<typeof productSchema>;
export type InsertProduct = z.infer<typeof insertProductSchema>;

// Site Settings Schema
export const siteSettingsSchema = z.object({
  id: z.number(),
  storeName: z.string().default("Optical Care"),
  storeDescription: z.string().optional(),
  primaryColor: z.string().default("180 80% 25%"),
  secondaryColor: z.string().default("195 60% 90%"),
  accentColor: z.string().default("180 40% 90%"),
  logo: z.string().optional(),
  address: z.string().optional(),
  city: z.string().optional(),
  state: z.string().optional(),
  zipCode: z.string().optional(),
  phone: z.string().optional(),
  email: z.string().optional(),
  whatsappNumber: z.string().optional(),
  openingHours: z.string().optional(),
  closingHours: z.string().optional(),
  closedDays: z.string().optional(),
  footerText: z.string().optional(),
  facebookUrl: z.string().optional(),
  instagramUrl: z.string().optional(),
  twitterUrl: z.string().optional(),
  linkedinUrl: z.string().optional(),
  youtubeUrl: z.string().optional(),
});

export const insertSiteSettingsSchema = siteSettingsSchema.omit({ id: true });

export type SiteSettings = z.infer<typeof siteSettingsSchema>;
export type InsertSiteSettings = z.infer<typeof insertSiteSettingsSchema>;

// Order Schema
export const orderItemSchema = z.object({
  id: z.number(),
  name: z.string(),
  price: z.number(),
  quantity: z.number().min(1),
});

export const orderSchema = z.object({
  id: z.number(),
  items: z.array(orderItemSchema),
  customerDetails: z.object({
    name: z.string().min(1, "Customer name is required"),
    email: z.string().email("Invalid email"),
    phone: z.string().min(1, "Phone is required"),
    address: z.string().min(1, "Address is required"),
  }),
  total: z.number().min(0),
  status: z.string().default("pending"),
  createdAt: z.string(),
});

export const insertOrderSchema = orderSchema.omit({ id: true, createdAt: true });

export type Order = z.infer<typeof orderSchema>;
export type InsertOrder = z.infer<typeof insertOrderSchema>;

// Message Schema
export const messageSchema = z.object({
  id: z.number(),
  name: z.string().min(1, "Name is required"),
  phone: z.string().min(1, "Phone is required"),
  email: z.string().email("Invalid email"),
  message: z.string().min(1, "Message is required"),
  createdAt: z.string(),
});

export const insertMessageSchema = messageSchema.omit({ id: true, createdAt: true });

export type Message = z.infer<typeof messageSchema>;
export type InsertMessage = z.infer<typeof insertMessageSchema>;
