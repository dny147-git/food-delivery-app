// hooks/useMyOrders.js
import { useEffect, useState } from "react"
import { useAuth } from "./useAuth"
import { useOrder } from "./useOrder"

export const useMyOrders = () => {
  const token = localStorage.getItem("token") || ""
  const { getUserOrders } = useOrder(token)
  const { me } = useAuth()
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const user = await me()
        if (!user?._id) return

        const res = await getUserOrders(user._id)
        if (res?.success) {
          setOrders(res.data)
        }
      } catch (error) {
        console.error("Fetch orders failed:", error)
      } finally {
        setLoading(false)
      }
    }
    fetchOrders()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return { orders, loading }
}
