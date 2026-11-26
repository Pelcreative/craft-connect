import { z } from "zod";

export const userListQuerySchema = z.object({
  role: z.enum(["client", "artisan", "admin"]).optional(),
});

export const artisanParamsSchema = z.object({
  artisanId: z.string().uuid(),
});

export const verificationSchema = z.object({
  isVerified: z.boolean(),
});

export const categoryParamsSchema = z.object({
  categoryId: z.string().uuid(),
});

export const categoryInputSchema = z.object({
  name: z.string().trim().min(2).max(100),
  description: z.string().trim().max(1000).optional(),
});
