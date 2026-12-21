// src/api/axios.js
import axios from 'axios';
import { API_BASE_URL } from '../config';
import { auth } from '../firebase';

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 5000,
});

// Attach Firebase ID token (if user is logged in)
api.interceptors.request.use(async (config) => {
  const user = auth.currentUser;
  if (user) {
    const token = await user.getIdToken();
    config.headers = config.headers || {};
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;
