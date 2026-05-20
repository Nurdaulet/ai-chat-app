import { createChatReply } from "../services/chat.service.js";
import { HttpError } from "../utils/http-error.js";

export const createChatMessage = async (req, res) => {
  const prompt = typeof req.body?.message === "string" ? req.body.message.trim() : "";

  if (!prompt) {
    throw new HttpError(400, "Message is required");
  }

  const reply = await createChatReply(prompt);

  res.json({ reply });
};
