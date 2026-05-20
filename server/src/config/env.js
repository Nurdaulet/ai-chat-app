import "dotenv/config";

const DEFAULT_PORT = 5050;
const DEFAULT_OPENAI_MODEL = "gpt-5.2";

const parsePort = (value) => {
  const port = Number.parseInt(value ?? "", 10);

  return Number.isInteger(port) && port > 0 ? port : DEFAULT_PORT;
};

const getOpenAIKeyStatus = (apiKey) => {
  if (!apiKey) {
    return "missing";
  }

  if (!/^[\x00-\x7F]+$/.test(apiKey)) {
    return "invalid-characters";
  }

  if (!apiKey.startsWith("sk-")) {
    return "invalid-prefix";
  }

  return "configured";
};

const openaiApiKey = process.env.OPENAI_API_KEY?.trim() ?? "";
const openaiKeyStatus = getOpenAIKeyStatus(openaiApiKey);

export const env = Object.freeze({
  nodeEnv: process.env.NODE_ENV || "development",
  openaiApiKey,
  openaiKeyStatus,
  openaiModel: process.env.OPENAI_MODEL?.trim() || DEFAULT_OPENAI_MODEL,
  port: parsePort(process.env.PORT),
});

export const isOpenAIConfigured = env.openaiKeyStatus === "configured";

export const getOpenAIKeySetupMessage = () => {
  if (env.openaiKeyStatus === "missing") {
    return "OPENAI_API_KEY is not configured.";
  }

  if (env.openaiKeyStatus === "invalid-characters") {
    return "OPENAI_API_KEY contains invalid characters. Add a real OpenAI API key.";
  }

  if (env.openaiKeyStatus === "invalid-prefix") {
    return "OPENAI_API_KEY does not look like an OpenAI API key.";
  }

  return "";
};
