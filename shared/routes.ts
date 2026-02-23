import { z } from 'zod';
import { insertReflectionSchema, reflections } from './schema';

export const errorSchemas = {
  validation: z.object({
    message: z.string(),
    field: z.string().optional(),
  }),
  internal: z.object({
    message: z.string(),
  }),
};

export const api = {
  reflections: {
    create: {
      method: 'POST' as const,
      path: '/api/reflections' as const,
      input: insertReflectionSchema,
      responses: {
        201: z.custom<typeof reflections.$inferSelect>(),
        400: errorSchemas.validation,
        500: errorSchemas.internal,
      },
    },
    get: {
      method: 'GET' as const,
      path: '/api/reflections/:id' as const,
      responses: {
        200: z.custom<typeof reflections.$inferSelect>(),
        404: z.object({ message: z.string() }),
      },
    }
  },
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
