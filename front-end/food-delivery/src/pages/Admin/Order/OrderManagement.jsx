import React from "react"
import OrderItem from "../../../components/Admin/OrderItem"

const OrderManagement = () => {
  return (
    <div className="px-24 py-8">
      <h1 className="text-[#747474] text-2xl font-bold mb-4">Order Page</h1>
      <OrderItem
        item={{
          title: "Greek salad x2, Peri Peri Rolls x3",
          total: 65,
          quantity: 2,
          status: "Food Processing",
        }}
      />
      <OrderItem
        item={{
          title: "Greek salad x2, Peri Peri Rolls x3",
          total: 65,
          quantity: 2,
          status: "Food Processing",
        }}
      />
    </div>
  )
}

export default OrderManagement
