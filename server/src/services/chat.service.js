import { env, getOpenAIKeySetupMessage } from "../config/env.js";
import { openaiClient } from "../config/openai.js";
import { HttpError } from "../utils/http-error.js";
import { logger } from "../utils/logger.js";

const CHAT_INSTRUCTIONS =
  "You are a helpful AI chat assistant. Answer clearly and keep the reply useful.";

const getOpenAIClientErrorMessage = (error) => {
  if (error?.status === 401) {
    return "OpenAI API key is missing or invalid.";
  }

  if (error?.status === 429) {
    return "OpenAI API rate limit reached. Please try again later.";
  }

  return "Unable to get a response from ChatGPT right now.";
};

const getOpenAIResponseStatus = (error) => {
  if (error?.status === 429) {
    return 429;
  }

  if (error?.status === 401) {
    return 500;
  }

  return 502;
};

export const createChatReply = async (prompt) => {
  if (!openaiClient) {
    throw new HttpError(500, getOpenAIKeySetupMessage());
  }

  try {
    const response = await openaiClient.responses.create({
      model: env.openaiModel,
      instructions: CHAT_INSTRUCTIONS,
      input: prompt,
    });

    const reply = response.output_text?.trim();

    if (!reply) {
      throw new HttpError(502, "ChatGPT returned an empty response");
    }

    return reply;
  } catch (error) {
    if (error instanceof HttpError) {
      throw error;
    }

    logger.error("OpenAI API error", {
      code: error?.code,
      message: error?.message,
      status: error?.status,
      type: error?.type,
    });

    throw new HttpError(
      getOpenAIResponseStatus(error),
      getOpenAIClientErrorMessage(error),
    );
  }
};
