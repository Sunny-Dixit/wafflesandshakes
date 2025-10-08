// src/api.js
import axios from "axios";

// Create an Axios instance
const api = axios.create({
  baseURL: "http://localhost:1001/api", // Replace with your backend URL
  headers: {
    "Content-Type": "application/json",
  },
});


// Export the Axios instance for other custom requests if needed
export default api;
