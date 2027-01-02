import axios from "axios";

const baseURL =
  String(import.meta.env.VITE_BASE_URL).replace(/\/api\/v1\/?$/, "") + "/api";

export const sendChatMsg = async (payload) => {
  return axios.post(baseURL + "/chat/send", payload);
};

export const getWelcomeMenu = async () => {
  const { data } = await axios.get(baseURL + "/chat/welcome");
  return data?.data || data;
};

export const getChatHistory = async (sessionId) => {
  const { data } = await axios.get(baseURL + `/chat/history/${sessionId}`);
  return data?.data || data;
};

export const rateChatMessage = async ({ messageId, helpful }) => {
  return axios.post(baseURL + `/chat/messages/${messageId}/rate`, {
    helpful,
  });
};

export const retryChatMessage = async (messageId) => {
  return axios.post(baseURL + `/chat/messages/${messageId}/retry`);
};
