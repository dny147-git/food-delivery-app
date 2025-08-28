import { useEffect } from "react"
import { useDispatch } from "react-redux"
import { toast } from "react-toastify"
import { TOP_DISHES } from "../../data"
import { cartActions } from "../../store/cart-slice"
import FoodItem from "./FoodItem"
// import useFood from "../../hooks/useFood"
const FoodGrid = () => {
  const dispatch = useDispatch()
  // const { foods, getFoods } = useFood()

  useEffect(() => {}, [])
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
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 sm:gap-8">
        {TOP_DISHES.map((item) => {
          return (
            <FoodItem
              key={item.id}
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
