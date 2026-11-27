import cors from "cors";
import express, { type Express } from "express";

import { env } from "./config/env.js";
import { errorHandler, notFound } from "./middleware/error-handler.js";
import { authRouter } from "./modules/auth/auth.routes.js";
import { categoriesRouter } from "./modules/categories/category.routes.js";
import { artisansRouter } from "./modules/artisans/artisan.routes.js";
import { requestsRouter } from "./modules/requests/request.routes.js";
import { adminRouter } from "./modules/admin/admin.routes.js";
import { servicesRouter } from "./modules/services/service.routes.js";

export const app: Express = express();

app.disable("x-powered-by");

app.use(
  cors({
    origin: env.CLIENT_URL,
    credentials: true,
  }),
);

app.use(express.json({ limit: "1mb" }));

app.get("/api/health", (_request, response) => {
  response.status(200).json({
    status: "ok",
    service: "craftinet-api",
  });
});

app.use("/api/auth", authRouter);
app.use("/api/categories", categoriesRouter);
app.use("/api/artisans", artisansRouter);
app.use("/api/requests", requestsRouter);
app.use("/api/services", servicesRouter);
app.use("/api/admin", adminRouter);

app.use(notFound);
app.use(errorHandler);
