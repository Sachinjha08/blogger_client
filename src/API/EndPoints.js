// src/api/axios.js
import axios from "axios";

const instance = axios.create({
  baseURL:
    import.meta.env.VITE_API_URL ||
    "https://blogger-server-h35c.onrender.com/api/v1",
  withCredentials: true,
});

export default instance;
