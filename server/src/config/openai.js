import OpenAI from "openai";
import { env, isOpenAIConfigured } from "./env.js";

export const openaiClient = isOpenAIConfigured
  ? new OpenAI({ apiKey: env.openaiApiKey })
  : null;
