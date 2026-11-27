import { Router, type Router as ExpressRouter } from "express";

import { requireAuth } from "../../middleware/auth.js";
import { requireRole } from "../../middleware/authorize.js";
import { create, list, listMine, remove, update } from "./service.controller.js";

export const servicesRouter: ExpressRouter = Router();

servicesRouter.get("/", list);
servicesRouter.get("/mine", requireAuth, requireRole("artisan"), listMine);
servicesRouter.post("/", requireAuth, requireRole("artisan"), create);
servicesRouter.patch("/:serviceId", requireAuth, requireRole("artisan"), update);
servicesRouter.delete("/:serviceId", requireAuth, requireRole("artisan"), remove);
