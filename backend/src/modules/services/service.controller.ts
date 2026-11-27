import type { Request, Response } from "express";

import type { AuthenticatedRequest } from "../../middleware/auth.js";
import {
  artisanServiceParamsSchema,
  createArtisanServiceSchema,
  serviceListQuerySchema,
  updateArtisanServiceSchema,
} from "./service.schema.js";
import {
  createArtisanService,
  deleteArtisanService,
  listArtisanServices,
  listMyArtisanServices,
  updateArtisanService,
} from "./service.service.js";

export async function list(request: Request, response: Response) {
  const { artisanId } = serviceListQuerySchema.parse(request.query);
  const services = await listArtisanServices(artisanId);

  response.status(200).json({ services });
}

export async function listMine(request: Request, response: Response) {
  const authenticatedRequest = request as AuthenticatedRequest;
  const services = await listMyArtisanServices(authenticatedRequest.user.sub);

  response.status(200).json({ services });
}

export async function create(request: Request, response: Response) {
  const input = createArtisanServiceSchema.parse(request.body);
  const authenticatedRequest = request as AuthenticatedRequest;
  const service = await createArtisanService(authenticatedRequest.user.sub, input);

  response.status(201).json({ service });
}

export async function update(request: Request, response: Response) {
  const { serviceId } = artisanServiceParamsSchema.parse(request.params);
  const input = updateArtisanServiceSchema.parse(request.body);
  const authenticatedRequest = request as AuthenticatedRequest;
  const service = await updateArtisanService(
    serviceId,
    authenticatedRequest.user.sub,
    input,
  );

  response.status(200).json({ service });
}

export async function remove(request: Request, response: Response) {
  const { serviceId } = artisanServiceParamsSchema.parse(request.params);
  const authenticatedRequest = request as AuthenticatedRequest;
  await deleteArtisanService(serviceId, authenticatedRequest.user.sub);

  response.status(204).send();
}
