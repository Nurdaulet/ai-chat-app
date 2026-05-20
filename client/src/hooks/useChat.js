import { useCallback, useState } from "react";
import { getApiErrorMessage, sendChatMessage } from "../lib/chat-api";
import { createMessage } from "../utils/create-message";

export const useChat = () => {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const sendMessage = useCallback(
    async (message) => {
      const prompt = message.trim();

      if (!prompt || loading) {
        return false;
      }

      setError("");
      setLoading(true);
      setMessages((current) => [...current, createMessage("user", prompt)]);

      try {
        const reply = await sendChatMessage(prompt);

        setMessages((current) => [
          ...current,
          createMessage("assistant", reply || "No response received."),
        ]);

        return true;
      } catch (error) {
        setError(getApiErrorMessage(error));
        return false;
      } finally {
        setLoading(false);
      }
    },
    [loading],
  );

  return {
    error,
    hasMessages: messages.length > 0,
    loading,
    messages,
    sendMessage,
    setError,
  };
};
