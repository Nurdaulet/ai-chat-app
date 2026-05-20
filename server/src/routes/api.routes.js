import { Router } from "express";
import { createChatMessage } from "../controllers/chat.controller.js";
import { getHealth } from "../controllers/health.controller.js";
import { asyncHandler } from "../middleware/async-handler.js";

export const apiRouter = Router();

apiRouter.get("/health", getHealth);
apiRouter.post("/chat", asyncHandler(createChatMessage));
