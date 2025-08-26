import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
});
export const foodApi = {
  getFood: () => api.get("/api/food/list"),
  addFood: (data) => api.post("/api/food/add", data),
  removeFood: (id) => api.post("/api/food/remove", { id }),
};
