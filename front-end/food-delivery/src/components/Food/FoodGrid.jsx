import React from "react"
import { TOP_DISHES } from "../../data"
import FoodItem from "./FoodItem"
const FoodGrid = () => {
  return (
    <div>
      <h1 className="text-3xl font-bold">Top dishes near you</h1>
      <div className="grid grid-cols-4 gap-8">
        {TOP_DISHES.map((item) => {
          return (
            <FoodItem
              title={item.title}
              rate={item.rate}
              img={item.img}
              description={item.description}
              price={item.price}
            />
          )
        })}
      </div>
    </div>
  )
}

export default FoodGrid
