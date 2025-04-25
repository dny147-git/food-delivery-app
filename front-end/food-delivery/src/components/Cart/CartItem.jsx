import React from "react"
import { HiXMark } from "react-icons/hi2"
import Button from "../UI/Button"
const CartItem = ({
  id,
  img,
  title,
  price,
  quantity,
  onRemoveItem,
  onIncreaseQuantity,
  onDecreaseQuantity,
}) => {
  return (
    <tr className="hover:bg-gray-50 transition">
      <td className="px-4 py-3">
        <img
          className="w-24 h-24 rounded object-cover"
          src={img}
          alt="Greek Salad"
        />
      </td>
      <td className="px-4 py-3 text-lg">{title}</td>
      <td className="px-4 py-3 text-[tomato] font-semibold text-lg">
        ${price}
      </td>
      <td className="px-4 py-3 text-lg">
        <div className="flex items-center">
          <Button
            custom
            className="w-8 h-8 text-white rounded bg-[tomato] hover:bg-red-600 flex items-center justify-center text-xl cursor-pointer"
            onClick={() => onDecreaseQuantity(id)}
          >
            -
          </Button>
          <span className="mx-2 min-w-[24px] text-center">{quantity}</span>
          <Button
            custom
            className="w-8 h-8 text-white rounded bg-[tomato] hover:bg-red-600 flex items-center justify-center text-xl cursor-pointer"
            onClick={() => onIncreaseQuantity(id)}
          >
            +
          </Button>
        </div>
      </td>
      <td className="px-4 py-3 font-semibold text-lg">{price * quantity}</td>
      <td className="px-4 py-3 text-red-500 hover:text-red-700 text-lg cursor-pointer">
        <HiXMark size={20} onClick={() => onRemoveItem(id)} />
      </td>
    </tr>
  )
}

export default CartItem
