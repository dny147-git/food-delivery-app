import parcelImg from "../../assets/parcel_icon.png"
import Button from "../UI/Button"

const OrderItem = ({ item, status }) => {
  return (
    <div className="my-4 grid grid-cols-[60px_1fr_120px_120px_150px_150px] items-center gap-4 border border-[#000] py-3 px-5 rounded-md">
      {/* Hình ảnh */}
      <img src={parcelImg} alt="parcel" className="w-12 h-12" />

      {/* Tên sản phẩm */}
      <p className="text-lg text-[#747474] truncate">{item.title}</p>

      {/* Giá */}
      <span className="text-lg text-[#747474]">
        ${item.price * item.quantity}
      </span>

      {/* Số lượng */}
      <span className="text-lg text-[#747474]">Qty: {item.quantity}</span>

      {/* Trạng thái */}
      <div className="flex items-center space-x-2">
        <span
          className={`block w-2 h-2 rounded-full ${
            status === "delivered"
              ? "bg-green-500"
              : status === "pending"
              ? "bg-yellow-500"
              : "bg-red-500"
          }`}
        ></span>
        <p className="capitalize">{status}</p>
      </div>

      {/* Nút */}
      <Button
        custom
        className="px-4 py-2 bg-[#ffe4e2] hover:bg-[#ffc1bc] text-[#747474] outline-none rounded-sm cursor-pointer transition-all duration-200"
      >
        Track Order
      </Button>
    </div>
  )
}

export default OrderItem
