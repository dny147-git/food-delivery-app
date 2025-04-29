import React from "react"
import parcelImg from "../../assets/parcel_icon.png"
import Button from "../UI/Button"

const OrderItem = ({ item }) => {
  return (
    <div className="my-8 flex items-center justify-between border border-[#000] py-3 px-5">
      <img src={parcelImg} alt="parcel" />
      <p className="text-lg text-[#747474]">{item.description}</p>
      <span className="text-lg text-[#747474]">${item.total}</span>
      <span className="text-lg text-[#747474]">Items: {item.quantity}</span>
      <div className="flex items-center space-x-1">
        <span className="block w-2 h-2 rounded-full bg-red-500"></span>
        <p>{item.status}</p>
      </div>
      <Button
        custom
        className="px-4 py-3 bg-[#ffe4e2] hover:bg-[#ffc1bc] text-[#747474] outline-none rounded-sm cursor-pointer transition-all duration-200"
      >
        Track Order
      </Button>
    </div>
  )
}

export default OrderItem
