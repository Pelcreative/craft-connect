import type { Request, Response } from "express";

import {
  artisanParamsSchema,
  categoryInputSchema,
  categoryParamsSchema,
  userListQuerySchema,
  verificationSchema,
} from "./admin.schema.js";
import {
  createCategory,
  deleteCategory,
  getDashboardSummary,
  listArtisanProfiles,
  listServiceRequests,
  listUsers,
  setArtisanVerification,
  updateCategory,
} from "./admin.service.js";

export async function dashboard(_request: Request, response: Response) {
  response.status(200).json({ summary: await getDashboardSummary() });
}

export async function users(request: Request, response: Response) {
  const { role } = userListQuerySchema.parse(request.query);
  response.status(200).json({ users: await listUsers(role) });
}

export async function artisans(_request: Request, response: Response) {
  response.status(200).json({ artisans: await listArtisanProfiles() });
}

export async function updateArtisanVerification(request: Request, response: Response) {
  const { artisanId } = artisanParamsSchema.parse(request.params);
  const { isVerified } = verificationSchema.parse(request.body);
  response.status(200).json({ artisan: await setArtisanVerification(artisanId, isVerified) });
}

export async function requests(_request: Request, response: Response) {
  response.status(200).json({ requests: await listServiceRequests() });
}

export async function createCategoryHandler(request: Request, response: Response) {
  const input = categoryInputSchema.parse(request.body);
  response.status(201).json({ category: await createCategory(input) });
}

export async function updateCategoryHandler(request: Request, response: Response) {
  const { categoryId } = categoryParamsSchema.parse(request.params);
  const input = categoryInputSchema.parse(request.body);
  response.status(200).json({ category: await updateCategory(categoryId, input) });
}

export async function deleteCategoryHandler(request: Request, response: Response) {
  const { categoryId } = categoryParamsSchema.parse(request.params);
  await deleteCategory(categoryId);
  response.status(204).send();
}
