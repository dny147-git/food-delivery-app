import React from "react"
import Button from "../UI/Button"

const PromoCodeForm = () => {
  return (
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
  )
}

export default PromoCodeForm
