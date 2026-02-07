const axios = require("axios");

const httpClient = axios.create({
  timeout: 30000, // 30 seconds timeout
  headers: {
    "Content-Type": "application/json"
  }
});

// Optional: basic logging (safe for evaluation)
httpClient.interceptors.response.use(
  response => response,
  error => {
    if (error.code === "ECONNABORTED") {
      console.error("⏱️ Request timed out");
    }
    return Promise.reject(error);
  }
);

module.exports = httpClient;
