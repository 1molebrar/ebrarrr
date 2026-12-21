import api from "../api/axios";

export const getProductQuestions = async (productId) => (await api.get(`/products/${productId}/questions`)).data;
export const askProductQuestion = async (productId, question) => (await api.post(`/products/${productId}/questions`, { question })).data;
export const adminGetQuestions = async () => (await api.get("/admin/questions")).data;
export const adminAnswerQuestion = async (id, answer) => (await api.put(`/admin/questions/${id}/answer`, { answer })).data;
