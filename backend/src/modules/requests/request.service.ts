import { desc, eq } from "drizzle-orm";

import { db } from "../../db/index.js";
import {
  artisanProfiles,
  artisanServices,
  serviceRequests,
  users,
} from "../../db/schema.js";
import { AppError } from "../../middleware/error-handler.js";

type CreateRequestInput = {
  artisanId: string;
  serviceId: string;
  title: string;
  message: string;
  preferredDate: string;
};

type RequestStatus = "accepted" | "declined" | "completed";

export async function createServiceRequest(
  clientId: string,
  input: CreateRequestInput,
) {
  if (clientId === input.artisanId) {
    throw new AppError(400, "You cannot create a request for yourself.");
  }

  const [artisan] = await db
    .select({ userId: artisanProfiles.userId })
    .from(artisanProfiles)
    .where(eq(artisanProfiles.userId, input.artisanId))
    .limit(1);

  if (!artisan) {
    throw new AppError(404, "Artisan profile not found.");
  }

  const [service] = await db
    .select({
      artisanId: artisanServices.artisanId,
      isActive: artisanServices.isActive,
    })
    .from(artisanServices)
    .where(eq(artisanServices.id, input.serviceId))
    .limit(1);

  if (!service || !service.isActive) {
    throw new AppError(404, "This service is not available.");
  }

  if (service.artisanId !== input.artisanId) {
    throw new AppError(400, "Choose a service offered by this artisan.");
  }

  const [request] = await db
    .insert(serviceRequests)
    .values({
      clientId,
      artisanId: input.artisanId,
      serviceId: input.serviceId,
      title: input.title,
      message: input.message,
      preferredDate: input.preferredDate,
    })
    .returning();

  if (!request) {
    throw new AppError(500, "Could not create service request.");
  }

  return request;
}

export async function getMyServiceRequests(
  userId: string,
  role: "client" | "artisan" | "admin",
) {
  if (role === "artisan") {
    return db
      .select({
        id: serviceRequests.id,
        title: serviceRequests.title,
        message: serviceRequests.message,
        preferredDate: serviceRequests.preferredDate,
        status: serviceRequests.status,
        createdAt: serviceRequests.createdAt,
        updatedAt: serviceRequests.updatedAt,
        client: {
          id: users.id,
          name: users.name,
          email: users.email,
        },
        service: {
          id: artisanServices.id,
          name: artisanServices.name,
          priceInKobo: artisanServices.priceInKobo,
        },
      })
      .from(serviceRequests)
      .innerJoin(users, eq(serviceRequests.clientId, users.id))
      .leftJoin(artisanServices, eq(serviceRequests.serviceId, artisanServices.id))
      .where(eq(serviceRequests.artisanId, userId))
      .orderBy(desc(serviceRequests.createdAt));
  }

  return db
    .select({
      id: serviceRequests.id,
      title: serviceRequests.title,
      message: serviceRequests.message,
      preferredDate: serviceRequests.preferredDate,
      status: serviceRequests.status,
      createdAt: serviceRequests.createdAt,
      updatedAt: serviceRequests.updatedAt,
      artisan: {
        id: users.id,
        name: users.name,
        businessName: artisanProfiles.businessName,
        city: artisanProfiles.city,
      },
      service: {
        id: artisanServices.id,
        name: artisanServices.name,
        priceInKobo: artisanServices.priceInKobo,
      },
    })
    .from(serviceRequests)
    .innerJoin(artisanProfiles, eq(serviceRequests.artisanId, artisanProfiles.userId))
    .innerJoin(users, eq(serviceRequests.artisanId, users.id))
    .leftJoin(artisanServices, eq(serviceRequests.serviceId, artisanServices.id))
    .where(eq(serviceRequests.clientId, userId))
    .orderBy(desc(serviceRequests.createdAt));
}

export async function updateServiceRequestStatus(
  requestId: string,
  artisanId: string,
  status: RequestStatus,
) {
  const [existing] = await db
    .select({
      artisanId: serviceRequests.artisanId,
      status: serviceRequests.status,
    })
    .from(serviceRequests)
    .where(eq(serviceRequests.id, requestId))
    .limit(1);

  if (!existing) {
    throw new AppError(404, "Service request not found.");
  }

  if (existing.artisanId !== artisanId) {
    throw new AppError(403, "You cannot update this service request.");
  }

  const canUpdate =
    (existing.status === "pending" && ["accepted", "declined"].includes(status)) ||
    (existing.status === "accepted" && status === "completed");

  if (!canUpdate) {
    throw new AppError(400, "This status change is not allowed.");
  }

  const [request] = await db
    .update(serviceRequests)
    .set({ status, updatedAt: new Date() })
    .where(eq(serviceRequests.id, requestId))
    .returning();

  if (!request) {
    throw new AppError(500, "Could not update service request.");
  }

  return request;
}
