import cors from "cors";
import express from "express";
import { createChatMessage } from "./controllers/chat.controller.js";
import { asyncHandler } from "./middleware/async-handler.js";
import { errorHandler, notFoundHandler } from "./middleware/error-handler.js";
import { apiRouter } from "./routes/api.routes.js";

export const createApp = () => {
  const app = express();

  app.use(cors());
  app.use(express.json({ limit: "1mb" }));

  app.use("/api", apiRouter);

  // Backward-compatible route for older client code.
  app.post("/chat", asyncHandler(createChatMessage));

  app.use(notFoundHandler);
  app.use(errorHandler);

  return app;
};

export const app = createApp();
