import React, { useEffect } from "react"
import { useNavigate, useSearchParams } from "react-router-dom"
import { useOrder } from "../../hooks/useOrder"

const Verify = () => {
  const [searchParams] = useSearchParams()
  const success = searchParams.get("success")
  const orderId = searchParams.get("orderId")
  const token = localStorage.getItem("token") || ""
  const { verifyOrder } = useOrder(token)
  const navigate = useNavigate()
  useEffect(() => {
    const verifyPayment = async () => {
      const data = {
        success,
        orderId,
      }
      const res = await verifyOrder(data)
      if (res.success) {
        navigate("/myorders")
      } else {
        navigate("/")
      }
    }
    verifyPayment()
  }, [navigate, orderId, success, verifyOrder])
  return (
    <div className="min-h-[60vh] grid">
      <div
        className="w-[100px] h-[100px] place-self-center border-[5px] 
      border-[#bdbdbd] border-t-[tomato] rounded-[50%] animate-spin"
      ></div>
    </div>
  )
}

export default Verify
