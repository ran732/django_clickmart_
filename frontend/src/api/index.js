import axios from "axios";

const rawBaseUrl = (
  import.meta.env.VITE_SERVER_BASE_URL || "http://127.0.0.1:8000/api/v1"
).replace(/\/+$/, "");

export const API_BASE_URL = rawBaseUrl.endsWith("/api/v1")
  ? rawBaseUrl
  : `${rawBaseUrl}/api/v1`;

export const api = axios.create({
  baseURL: API_BASE_URL,
});
