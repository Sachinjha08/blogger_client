// src/api/axios.js
import axios from "axios";

const instance = axios.create({
  baseURL: "http://localhost:7000/api/v1", // match backend port
  withCredentials: true, // important for sending cookies
});

export default instance;
