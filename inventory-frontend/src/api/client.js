import axios from 'axios';
console.log("API Base URL:", process.env.REACT_APP_API_BASE_URL);
const client = axios.create({
  baseURL: process.env.REACT_APP_API_BASE_URL,
  headers: { 'Content-Type': 'application/json' }
});

// Optional: response and error logging for debugging
client.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error('API Error:', error?.response?.status, error?.response?.data || error.message);
    return Promise.reject(error);
  }
);

export default client;