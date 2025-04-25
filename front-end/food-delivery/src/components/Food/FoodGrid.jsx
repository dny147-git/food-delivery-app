import React from "react"
import { TOP_DISHES } from "../../data"
import FoodItem from "./FoodItem"
import { useDispatch } from "react-redux"
import { cartActions } from "../../store/cart-slice"
import { toast } from "react-toastify"
const FoodGrid = () => {
  const dispatch = useDispatch()

  const handleAddToCart = (data) => {
    dispatch(cartActions.addItemToCart(data))
    toast.success("Item added to cart!", {
      position: "top-right",
      autoClose: 3000,
      hideProgressBar: false,
      closeOnClick: true,
      pauseOnHover: true,
      draggable: true,
      progress: undefined,
    })
  }
  return (
    <div>
      <h1 className="text-3xl font-bold">Top dishes near you</h1>
      <div className="grid grid-cols-4 gap-8">
        {TOP_DISHES.map((item) => {
          return (
            <FoodItem
              id={item.id}
              title={item.title}
              rate={item.rate}
              img={item.img}
              description={item.description}
              price={item.price}
              onAddTocCart={handleAddToCart}
            />
          )
        })}
      </div>
    </div>
  )
}

export default FoodGrid
