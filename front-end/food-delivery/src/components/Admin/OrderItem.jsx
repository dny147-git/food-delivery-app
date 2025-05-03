import React from "react"
import parcelImg from "../../assets/parcel_icon.png"

const OrderItem = ({ item }) => {
  return (
    <div className="my-8 flex items-baseline justify-between border border-[#c27d6f] py-3 px-5">
      <img
        src={parcelImg}
        alt="parcel"
        className="transform translate-y-[50px]"
      />
      <div className="flex flex-col space-y-2">
        <p className="text-xl font-medium text-[#747474] mb-4">{item.title}</p>
        <span className="text-lg text-[#747474] font-medium ">Duy Hoang</span>
        <span className="text-[#747474]">New York, USA</span>
        <span className="text-[#747474]">0775869195</span>
      </div>
      <span className="text-lg text-[#747474]">${item.total}</span>
      <span className="text-lg text-[#747474]">Items: {item.quantity}</span>
      <div className="flex items-center space-x-1">
        <select
          id="delivery"
          className="bg-[#feeae3] px-2 py-3 outline-none border border-[#c27d6f] cursor-pointer"
        >
          <option value="food-processing">Food Processing</option>
          <option value="food-processing">Out of delivery</option>
          <option value="food-processing">Delivered</option>
        </select>
      </div>
    </div>
  )
}

export default OrderItem
