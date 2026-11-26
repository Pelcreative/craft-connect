import { Router, type Router as ExpressRouter } from "express";

import { requireAuth } from "../../middleware/auth.js";
import { requireRole } from "../../middleware/authorize.js";
import {
  artisans,
  createCategoryHandler,
  dashboard,
  deleteCategoryHandler,
  requests,
  updateArtisanVerification,
  updateCategoryHandler,
  users,
} from "./admin.controller.js";

export const adminRouter: ExpressRouter = Router();

adminRouter.use(requireAuth, requireRole("admin"));

adminRouter.get("/dashboard", dashboard);
adminRouter.get("/users", users);
adminRouter.get("/artisans", artisans);
adminRouter.patch("/artisans/:artisanId/verification", updateArtisanVerification);
adminRouter.get("/requests", requests);
adminRouter.post("/categories", createCategoryHandler);
adminRouter.patch("/categories/:categoryId", updateCategoryHandler);
adminRouter.delete("/categories/:categoryId", deleteCategoryHandler);
