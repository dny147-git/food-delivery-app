import axios from "axios"

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  headers: {
    "Content-Type": "application/json",
  },
})
export const orderApi = {
  placeOrder: (orderData, token) =>
    api.post("/api/order/place", orderData, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }),
  verifyOrder: (data, token) =>
    api.post(`/api/order/verify`, data, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }),
  userOrders: (userId, token) =>
    api.post(
      "/api/order/user-orders",
      { userId },
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    ),
}
