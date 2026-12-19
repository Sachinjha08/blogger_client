// src/api/axios.js
import axios from "axios";

const instance = axios.create({
  baseURL: "https://blogger-server-h35c.onrender.com/api/v1", // match backend port
  withCredentials: true, // important for sending cookies
});

export default instance;
