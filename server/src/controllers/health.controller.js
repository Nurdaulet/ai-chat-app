import { env, isOpenAIConfigured } from "../config/env.js";

export const getHealth = (_req, res) => {
  res.json({
    ok: true,
    model: env.openaiModel,
    openaiConfigured: isOpenAIConfigured,
    keyStatus: env.openaiKeyStatus,
  });
};
