// hooks/useOrder.js
import { useState } from "react"
import { orderApi } from "../api/orderApi"

export const useOrder = (token) => {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const placeOrder = async (orderData) => {
    setLoading(true)
    setError(null)
    try {
      const res = await orderApi.placeOrder(orderData, token)
      if (res.data.success) {
        window.location.href = res.data.session_url
      } else {
        setError(res.data.message || "Failed to place order")
      }
    } catch (err) {
      setError(err.response?.data?.message || err.message)
    } finally {
      setLoading(false)
    }
  }

  const verifyOrder = async (data) => {
    setLoading(true)
    setError(null)
    try {
      const res = await orderApi.verifyOrder(data, token)
      return res.data
    } catch (err) {
      setError(err.response?.data?.message || err.message)
      return { success: false }
    } finally {
      setLoading(false)
    }
  }
  const getUserOrders = async (userId) => {
    setLoading(true)
    setError(null)
    try {
      const res = await orderApi.userOrders(userId, token)
      return res.data
    } catch (err) {
      setError(err.response?.data?.message || err.message)
      return { success: false }
    } finally {
      setLoading(false)
    }
  }
  return {
    placeOrder,
    verifyOrder,
    getUserOrders,
    loading,
    error,
  }
}
