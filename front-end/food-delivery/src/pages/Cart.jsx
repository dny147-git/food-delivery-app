import React from "react"
import CartTable from "../components/Cart/CartTable"
import CartTotal from "../components/Cart/CartTotal"
import { useSelector } from "react-redux"

const Cart = () => {
  const cart = useSelector((state) => state.cart)
  console.log(cart.totalQuantity)
  return (
    <div className="my-[120px]">
      <CartTable />
      {cart.items.length > 0 && <CartTotal cart={cart} />}
    </div>
  )
}

export default Cart
