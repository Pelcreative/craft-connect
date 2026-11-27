import { z } from "zod";

const serviceFields = z.object({
  categoryId: z.string().uuid(),
  name: z.string().trim().min(3).max(160),
  description: z.string().trim().max(2_000).optional(),
  priceInKobo: z.number().int().positive().max(100_000_000),
  durationMinutes: z.number().int().positive().max(10_080).optional(),
  isActive: z.boolean().optional(),
});

export const createArtisanServiceSchema = serviceFields;

export const updateArtisanServiceSchema = serviceFields
  .partial()
  .refine((input) => Object.keys(input).length > 0, {
    message: "Provide at least one field to update.",
  });

export const artisanServiceParamsSchema = z.object({
  serviceId: z.string().uuid(),
});

export const serviceListQuerySchema = z.object({
  artisanId: z.string().uuid(),
});
