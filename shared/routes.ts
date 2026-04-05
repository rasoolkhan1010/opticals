import { z } from "zod";
import { insertProductSchema, insertOrderSchema, insertMessageSchema, insertSiteSettingsSchema, type SiteSettings, type Product, type Order, type Message } from "./schema";

export const errorSchemas = {
  validation: z.object({
    message: z.string(),
    field: z.string().optional(),
  }),
  notFound: z.object({
    message: z.string(),
  }),
  internal: z.object({
    message: z.string(),
  }),
  unauthorized: z.object({
    message: z.string(),
  }),
};

export const api = {
  products: {
    list: {
      method: "GET" as const,
      path: "/api/products" as const,
      responses: {
        200: z.array(z.custom<Product>()),
      }
    },
    get: {
      method: "GET" as const,
      path: "/api/products/:id" as const,
      responses: {
        200: z.custom<Product>(),
        404: errorSchemas.notFound,
      }
    },
    create: {
      method: "POST" as const,
      path: "/api/products" as const,
      input: insertProductSchema,
      responses: {
        201: z.custom<Product>(),
        400: errorSchemas.validation,
      }
    },
    update: {
      method: "PUT" as const,
      path: "/api/products/:id" as const,
      input: insertProductSchema.partial(),
      responses: {
        200: z.custom<Product>(),
        400: errorSchemas.validation,
        404: errorSchemas.notFound,
      }
    },
    delete: {
      method: "DELETE" as const,
      path: "/api/products/:id" as const,
      responses: {
        204: z.void(),
        404: errorSchemas.notFound,
      }
    }
  },
  orders: {
    list: {
      method: "GET" as const,
      path: "/api/orders" as const,
      responses: {
        200: z.array(z.custom<Order>()),
      }
    },
    create: {
      method: "POST" as const,
      path: "/api/orders" as const,
      input: insertOrderSchema,
      responses: {
        201: z.custom<Order>(),
        400: errorSchemas.validation,
      }
    }
  },
  messages: {
    list: {
      method: "GET" as const,
      path: "/api/messages" as const,
      responses: {
        200: z.array(z.custom<Message>()),
      }
    },
    create: {
      method: "POST" as const,
      path: "/api/messages" as const,
      input: insertMessageSchema,
      responses: {
        201: z.custom<Message>(),
        400: errorSchemas.validation,
      }
    }
  },
  admin: {
    login: {
      method: "POST" as const,
      path: "/api/admin/login" as const,
      input: z.object({
        username: z.string(),
        password: z.string()
      }),
      responses: {
        200: z.object({ success: z.boolean(), role: z.union([z.literal('admin'), z.literal('master')]) }),
        401: errorSchemas.unauthorized,
      }
    },
    logout: {
      method: "POST" as const,
      path: "/api/admin/logout" as const,
      responses: {
        200: z.object({ success: z.boolean() })
      }
    },
    check: {
      method: "GET" as const,
      path: "/api/admin/check" as const,
      responses: {
        200: z.object({
          authenticated: z.boolean(),
          role: z.union([z.literal('admin'), z.literal('master'), z.null()]),
        })
      }
    }
  },
  settings: {
    get: {
      method: "GET" as const,
      path: "/api/settings" as const,
      responses: {
        200: z.custom<SiteSettings>(),
      }
    },
    update: {
      method: "POST" as const,
      path: "/api/settings" as const,
      input: insertSiteSettingsSchema.partial(),
      responses: {
        200: z.custom<SiteSettings>(),
      }
    }
  }
};

export function buildUrl(path: string, params?: Record<string, string | number>): string {
  let url = path;
  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      if (url.includes(`:${key}`)) {
        url = url.replace(`:${key}`, String(value));
      }
    });
  }
  return url;
}
