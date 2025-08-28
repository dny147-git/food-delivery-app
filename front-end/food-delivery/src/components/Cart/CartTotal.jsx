import React from "react"
import Button from "../UI/Button"
import { Link } from "react-router-dom"
import PromoCodeForm from "./PromoCodeForm"
import ButtonLink from "../UI/ButtonLink"

const CartTotal = ({
  cart,
  buttonText = "Proceed to checkout",
  showPromoCode = true,
  onSubmit,
}) => {
  const totalAmount = cart.items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  )
  return (
    <div className="flex justify-center">
      <div
        className={`${
          showPromoCode ? "flex justify-between w-[80%]" : "w-full"
        }`}
      >
        {/* left */}
        <div className={`${showPromoCode ? "w-[45%]" : "w-full"}`}>
          <h1 className="text-3xl font-bold">Cart Totals</h1>
          <div className="flex items-center justify-between">
            <span className="text-lg text-[#747474] mt-4 mb-1">Subtotal</span>
            <p className="text-lg text-[#747474]">${totalAmount}</p>
          </div>
          <hr className="my-1 border-1 border-[#d9d9d9]" />
          <div className="flex items-center justify-between">
            <span className="text-lg text-[#747474] mb-1">Delivery Fee</span>
            <p className="text-lg text-[#747474]">$5</p>
          </div>
          <hr className="my-1 border-1 border-[#d9d9d9]" />
          <div className="flex items-center justify-between">
            <span className="text-lg text-[#747474] font-bold">Total</span>
            <p className="text-lg text-[#747474]">${totalAmount + 5}</p>
          </div>
          <ButtonLink onClick={onSubmit} to="/order">
            {buttonText}
          </ButtonLink>
        </div>
        {/* right */}
        {showPromoCode && <PromoCodeForm />}
      </div>
    </div>
  )
}

export default CartTotal
