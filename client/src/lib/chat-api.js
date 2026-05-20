import axios from "axios";

const chatApi = axios.create({
  baseURL: "/api",
  headers: {
    "Content-Type": "application/json",
  },
});

export const getApiErrorMessage = (error, fallback = "Server error") => {
  return error.response?.data?.error || error.message || fallback;
};

export const sendChatMessage = async (message) => {
  const { data } = await chatApi.post("/chat", { message });

  return data.reply;
};
