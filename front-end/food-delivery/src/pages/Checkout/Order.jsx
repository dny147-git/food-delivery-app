import React from "react"
import CartTotal from "../../components/Cart/CartTotal"
import { useSelector } from "react-redux"
import Input from "../../components/UI/Input"

const Order = () => {
  const cart = useSelector((state) => state.cart)
  return (
    <div className="py-30 px-48 w-full flex justify-between space-x-4">
      {/* left */}
      <div className="w-[40%]">
        <h1 className="text-3xl font-bold mb-8">Delivery Information</h1>
        <form className="mt-4">
          <div className="w-full flex space-x-4 my-2">
            <Input
              type="text"
              className="text-lg w-[50%] text-[#747474] border-1 border-[#ccc] px-2 py-2 outline-none rounded-sm placeholder:font-medium"
              placeholder="First name"
            />
            <Input
              type="text"
              className="text-lg w-[50%] text-[#747474] border-1 border-[#ccc] px-2 py-2 outline-none rounded-sm placeholder:font-medium"
              placeholder="Last name"
            />
          </div>
          <Input
            type="email"
            className="w-[100%] text-lg text-[#747474] border-1
             border-[#ccc] px-2 py-2 outline-none rounded-sm placeholder:font-medium my-2"
            placeholder="Email address"
          />
          <Input
            type="email"
            className="w-[100%] text-lg text-[#747474] border-1
             border-[#ccc] px-2 py-2 outline-none rounded-sm placeholder:font-medium my-2"
            placeholder="Street"
          />
          <div className="w-full flex space-x-4 my-2">
            <Input
              type="text"
              className="text-lg w-[50%] text-[#747474] border-1 border-[#ccc] px-2 py-2 outline-none rounded-sm placeholder:font-medium"
              placeholder="City"
            />
            <Input
              type="text"
              className="text-lg w-[50%] text-[#747474] border-1 border-[#ccc] px-2 py-2 outline-none rounded-sm placeholder:font-medium"
              placeholder="State"
            />
          </div>
          <div className="w-full flex space-x-4 my-2">
            <Input
              type="text"
              className="text-lg w-[50%] text-[#747474] border-1 border-[#ccc] px-2 py-2 outline-none rounded-sm placeholder:font-medium"
              placeholder="Zip code"
            />
            <Input
              type="text"
              className="text-lg w-[50%] text-[#747474] border-1 border-[#ccc] px-2 py-2 outline-none rounded-sm placeholder:font-medium"
              placeholder="Country"
            />
          </div>
          <Input
            type="text"
            className="text-lg w-full my-2 text-[#747474] border-1 border-[#ccc] px-2 py-2 outline-none rounded-sm placeholder:font-medium"
            placeholder="Phone"
          />
        </form>
      </div>
      {/* right */}
      <div className="w-[45%]">
        <CartTotal
          cart={cart}
          buttonText="Proceed To Payment"
          showPromoCode={false}
        />
      </div>
    </div>
  )
}

export default Order
