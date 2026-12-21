import api from "../api/axios";

export async function askCurtainAssistant(messages) {
  const response = await api.post("/chat/curtains", { messages }, { timeout: 80000 });
  return response.data.reply;
}
