import { and, count, desc, eq } from "drizzle-orm";

import { db } from "../../db/index.js";
import {
  artisanCategories,
  artisanProfiles,
  categories,
  serviceRequests,
  users,
} from "../../db/schema.js";
import { AppError } from "../../middleware/error-handler.js";

function slugify(name: string) {
  return name
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export async function getDashboardSummary() {
  const [userCount, artisanCount, requestCount, pendingRequestCount] = await Promise.all([
    db.select({ count: count() }).from(users),
    db.select({ count: count() }).from(artisanProfiles),
    db.select({ count: count() }).from(serviceRequests),
    db
      .select({ count: count() })
      .from(serviceRequests)
      .where(eq(serviceRequests.status, "pending")),
  ]);

  return {
    totalUsers: userCount[0]?.count ?? 0,
    totalArtisans: artisanCount[0]?.count ?? 0,
    totalRequests: requestCount[0]?.count ?? 0,
    pendingRequests: pendingRequestCount[0]?.count ?? 0,
  };
}

export async function listUsers(role?: "client" | "artisan" | "admin") {
  return db
    .select({
      id: users.id,
      name: users.name,
      email: users.email,
      role: users.role,
      emailVerifiedAt: users.emailVerifiedAt,
      createdAt: users.createdAt,
    })
    .from(users)
    .where(role ? eq(users.role, role) : undefined)
    .orderBy(desc(users.createdAt));
}

export async function listArtisanProfiles() {
  return db
    .select({
      id: users.id,
      name: users.name,
      email: users.email,
      businessName: artisanProfiles.businessName,
      city: artisanProfiles.city,
      state: artisanProfiles.state,
      isVerified: artisanProfiles.isVerified,
      createdAt: artisanProfiles.createdAt,
    })
    .from(artisanProfiles)
    .innerJoin(users, eq(artisanProfiles.userId, users.id))
    .orderBy(desc(artisanProfiles.createdAt));
}

export async function setArtisanVerification(
  artisanId: string,
  isVerified: boolean,
) {
  const [artisan] = await db
    .update(artisanProfiles)
    .set({ isVerified, updatedAt: new Date() })
    .where(eq(artisanProfiles.userId, artisanId))
    .returning({
      id: artisanProfiles.userId,
      isVerified: artisanProfiles.isVerified,
    });

  if (!artisan) {
    throw new AppError(404, "Artisan profile not found.");
  }

  return artisan;
}

export async function listServiceRequests() {
  return db
    .select({
      id: serviceRequests.id,
      clientId: serviceRequests.clientId,
      artisanId: serviceRequests.artisanId,
      title: serviceRequests.title,
      message: serviceRequests.message,
      status: serviceRequests.status,
      createdAt: serviceRequests.createdAt,
      updatedAt: serviceRequests.updatedAt,
    })
    .from(serviceRequests)
    .orderBy(desc(serviceRequests.createdAt));
}

export async function createCategory(input: {
  name: string;
  description?: string | undefined;
}) {
  const slug = slugify(input.name);
  const [category] = await db
    .insert(categories)
    .values({ name: input.name, slug, description: input.description })
    .returning();

  if (!category) {
    throw new AppError(500, "Could not create category.");
  }

  return category;
}

export async function updateCategory(
  categoryId: string,
  input: { name: string; description?: string | undefined },
) {
  const slug = slugify(input.name);
  const [category] = await db
    .update(categories)
    .set({ name: input.name, slug, description: input.description })
    .where(eq(categories.id, categoryId))
    .returning();

  if (!category) {
    throw new AppError(404, "Category not found.");
  }

  return category;
}

export async function deleteCategory(categoryId: string) {
  const [inUse] = await db
    .select({ artisanId: artisanCategories.artisanId })
    .from(artisanCategories)
    .where(eq(artisanCategories.categoryId, categoryId))
    .limit(1);

  if (inUse) {
    throw new AppError(409, "This category is assigned to an artisan and cannot be deleted.");
  }

  const [category] = await db
    .delete(categories)
    .where(eq(categories.id, categoryId))
    .returning({ id: categories.id });

  if (!category) {
    throw new AppError(404, "Category not found.");
  }
}
