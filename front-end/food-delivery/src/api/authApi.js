import axios from "axios"

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
})
export const authApi = {
  login: (data) => api.post("/api/user/login", data),
  register: (data) => api.post("/api/user/register", data),
  me: (token) =>
    api.get("/api/user/me", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }),
}
