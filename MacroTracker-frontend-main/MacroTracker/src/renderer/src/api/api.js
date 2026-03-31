import axios from "axios"

const API = axios.create({
  baseURL: "http://localhost:3000/api",
})

// If token exists, attach it to headers automatically
// Hook that runs before every request and adds a authoritation header
API.interceptors.request.use((config) => {
  const token = localStorage.getItem("token")
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

export default API
