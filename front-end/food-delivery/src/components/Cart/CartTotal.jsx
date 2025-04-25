import React from "react"
import Button from "../UI/Button"

const CartTotal = ({ cart }) => {
  const totalAmount = cart.items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  )
  return (
    <div className="flex justify-center">
      <div className="flex justify-between w-[80%]">
        {/* left */}
        <div className="w-[45%]">
          <h1 className="text-xl font-bold">Cart Totals</h1>
          <div className="flex items-center justify-between">
            <span className="text-lg text-[#747474]">Subtotal</span>
            <p className="text-lg text-[#747474]">${totalAmount}</p>
          </div>
          <hr className="my-1 border-1 border-[#d9d9d9]" />
          <div className="flex items-center justify-between">
            <span className="text-lg text-[#747474]">Delivery Fee</span>
            <p className="text-lg text-[#747474]">$5</p>
          </div>
          <hr className="my-1 border-1 border-[#d9d9d9]" />
          <div className="flex items-center justify-between">
            <span className="text-lg text-[#747474] font-bold">Total</span>
            <p className="text-lg text-[#747474]">${totalAmount + 5}</p>
          </div>
          <Button className="px-16 py-2 rounded-sm my-2 text-white hover:bg-[#e64522] transition-colors duration-200 cursor-pointer ">
            Proceed to checkout
          </Button>
        </div>
        {/* right */}
        <div className="w-[40%] ">
          <p className="text-xl text-[#747474] mb-2">
            If you have a promo code. Enter it here
          </p>
          <form className="flex">
            <input
              type="text"
              placeholder="promo code"
              className="flex-1 py-2 outline-none px-2 bg-[#d9d9d9] rounded-sm text-lg"
            />
            <Button className="bg-black text-[white] px-16 py-2 rounded-sm cursor-pointer">
              Submit
            </Button>
          </form>
        </div>
      </div>
    </div>
  )
}

export default CartTotal
