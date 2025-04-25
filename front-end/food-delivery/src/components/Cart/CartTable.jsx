import React from "react"
import CartItem from "./CartItem"
import { useSelector, useDispatch } from "react-redux"
import emptyCart from "../../assets/empty_cart.png"
import { Link } from "react-router-dom"
import { cartActions } from "../../store/cart-slice"
const CartTable = () => {
  const cart = useSelector((state) => state.cart)
  const dispatch = useDispatch()
  const handleRemoveItem = (id) => {
    dispatch(cartActions.removeItem(id))
  }
  const handleIncreaseQuantityItem = (id) => {
    dispatch(cartActions.increaseQuantity(id))
  }
  const handleDecreaseQuantityItem = (id) => {
    dispatch(cartActions.decreaseQuantity(id))
  }
  if (cart.items.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-64 my-16">
        <img src={emptyCart} alt="Empty Cart" className="w-40 h-40 mb-4" />
        <p className="text-xl font-semibold text-gray-600 mb-2">
          Your cart is empty
        </p>
        <p className="text-gray-500 mb-4">
          Looks like you haven't added anything yet.
        </p>
        <Link
          to="/"
          className="px-4 py-2 bg-[tomato] text-white rounded-xl hover:bg-red-600 transition"
        >
          Browse dishes
        </Link>
      </div>
    )
  }
  return (
    <div className="my-8 py-4 ">
      <div className="w-full  flex justify-center">
        <table className="table text-sm text-left w-[80%] h-[300px] border border-gray-200 shadow-md rounded-xl">
          <thead className="bg-gray-100 text-gray-700 uppercase text-xs">
            <tr>
              <th className="px-4 py-3">Item</th>
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3">Price</th>
              <th className="px-4 py-3">Quantity</th>
              <th className="px-4 py-3">Total</th>
              <th className="px-4 py-3">Remove</th>
            </tr>
          </thead>
          <tbody>
            {cart.items.map((item) => {
              return (
                <CartItem
                  id={item.id}
                  title={item.title}
                  img={item.img}
                  price={item.price}
                  quantity={item.quantity}
                  onRemoveItem={handleRemoveItem}
                  onIncreaseQuantity={handleIncreaseQuantityItem}
                  onDecreaseQuantity={handleDecreaseQuantityItem}
                />
              )
            })}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default CartTable
