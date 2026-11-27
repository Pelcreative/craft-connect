import { and, desc, eq } from "drizzle-orm";

import { db } from "../../db/index.js";
import {
  artisanCategories,
  artisanProfiles,
  artisanServices,
  categories,
} from "../../db/schema.js";
import { AppError } from "../../middleware/error-handler.js";

type ServiceInput = {
  categoryId: string;
  name: string;
  description?: string | undefined;
  priceInKobo: number;
  durationMinutes?: number | undefined;
  isActive?: boolean | undefined;
};

type ServiceUpdateInput = {
  categoryId?: string | undefined;
  name?: string | undefined;
  description?: string | undefined;
  priceInKobo?: number | undefined;
  durationMinutes?: number | undefined;
  isActive?: boolean | undefined;
};

async function ensureArtisanCategory(artisanId: string, categoryId: string) {
  const [category] = await db
    .select({ id: artisanCategories.categoryId })
    .from(artisanCategories)
    .where(
      and(
        eq(artisanCategories.artisanId, artisanId),
        eq(artisanCategories.categoryId, categoryId),
      ),
    )
    .limit(1);

  if (!category) {
    throw new AppError(
      400,
      "Choose a category that is on your artisan profile.",
    );
  }
}

export async function listArtisanServices(artisanId: string) {
  return db
    .select({
      id: artisanServices.id,
      artisanId: artisanServices.artisanId,
      name: artisanServices.name,
      description: artisanServices.description,
      priceInKobo: artisanServices.priceInKobo,
      durationMinutes: artisanServices.durationMinutes,
      isActive: artisanServices.isActive,
      createdAt: artisanServices.createdAt,
      updatedAt: artisanServices.updatedAt,
      category: {
        id: categories.id,
        name: categories.name,
        slug: categories.slug,
      },
    })
    .from(artisanServices)
    .innerJoin(categories, eq(artisanServices.categoryId, categories.id))
    .where(
      and(
        eq(artisanServices.artisanId, artisanId),
        eq(artisanServices.isActive, true),
      ),
    )
    .orderBy(desc(artisanServices.createdAt));
}

export async function listMyArtisanServices(artisanId: string) {
  return db
    .select({
      id: artisanServices.id,
      artisanId: artisanServices.artisanId,
      categoryId: artisanServices.categoryId,
      name: artisanServices.name,
      description: artisanServices.description,
      priceInKobo: artisanServices.priceInKobo,
      durationMinutes: artisanServices.durationMinutes,
      isActive: artisanServices.isActive,
      createdAt: artisanServices.createdAt,
      updatedAt: artisanServices.updatedAt,
    })
    .from(artisanServices)
    .where(eq(artisanServices.artisanId, artisanId))
    .orderBy(desc(artisanServices.createdAt));
}

export async function createArtisanService(
  artisanId: string,
  input: ServiceInput,
) {
  const [profile] = await db
    .select({ userId: artisanProfiles.userId })
    .from(artisanProfiles)
    .where(eq(artisanProfiles.userId, artisanId))
    .limit(1);

  if (!profile) {
    throw new AppError(404, "Create your artisan profile before adding services.");
  }

  await ensureArtisanCategory(artisanId, input.categoryId);

  const [service] = await db
    .insert(artisanServices)
    .values({
      artisanId,
      categoryId: input.categoryId,
      name: input.name,
      description: input.description,
      priceInKobo: input.priceInKobo,
      durationMinutes: input.durationMinutes,
      isActive: input.isActive ?? true,
    })
    .returning();

  if (!service) {
    throw new AppError(500, "Could not create artisan service.");
  }

  return service;
}

export async function updateArtisanService(
  serviceId: string,
  artisanId: string,
  input: ServiceUpdateInput,
) {
  const [existing] = await db
    .select({ artisanId: artisanServices.artisanId })
    .from(artisanServices)
    .where(eq(artisanServices.id, serviceId))
    .limit(1);

  if (!existing) {
    throw new AppError(404, "Artisan service not found.");
  }

  if (existing.artisanId !== artisanId) {
    throw new AppError(403, "You cannot edit this artisan service.");
  }

  if (input.categoryId) {
    await ensureArtisanCategory(artisanId, input.categoryId);
  }

  const [service] = await db
    .update(artisanServices)
    .set({
      ...(input.categoryId !== undefined && { categoryId: input.categoryId }),
      ...(input.name !== undefined && { name: input.name }),
      ...(input.description !== undefined && { description: input.description }),
      ...(input.priceInKobo !== undefined && { priceInKobo: input.priceInKobo }),
      ...(input.durationMinutes !== undefined && {
        durationMinutes: input.durationMinutes,
      }),
      ...(input.isActive !== undefined && { isActive: input.isActive }),
      updatedAt: new Date(),
    })
    .where(eq(artisanServices.id, serviceId))
    .returning();

  if (!service) {
    throw new AppError(500, "Could not update artisan service.");
  }

  return service;
}

export async function deleteArtisanService(serviceId: string, artisanId: string) {
  const [service] = await db
    .delete(artisanServices)
    .where(
      and(
        eq(artisanServices.id, serviceId),
        eq(artisanServices.artisanId, artisanId),
      ),
    )
    .returning({ id: artisanServices.id });

  if (!service) {
    throw new AppError(404, "Artisan service not found.");
  }
}
