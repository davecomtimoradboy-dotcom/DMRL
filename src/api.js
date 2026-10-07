import axios from "axios";

const api = axios.create({
  baseURL: "/davcom-api",
  headers: {
    "Content-Type": "application/json",
  },
});

export default api;