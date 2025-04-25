import React from "react"
import { FaStar, FaRegStar } from "react-icons/fa"
import Button from "../UI/Button"
const FoodItem = ({
  title,
  img,
  rate,
  id,
  description,
  price,
  onAddTocCart,
}) => {
  return (
    <div className="pb-4 w-full  rounded-xl mt-8 shadow-food-item animate-fadeIn">
      <div>
        <img
          src={img}
          alt={title}
          className="w-full h-[60%] rounded-t-xl object-cover"
        />
        <div className="flex justify-between items-center mt-2 px-4">
          {" "}
          <p className="text-xl font-medium ">{title}</p>
          <div className="flex text-yellow-500 text-xl">
            {[...Array(5)].map((_, i) => (
              <span key={i}>
                {i < rate ? (
                  <FaStar className="text-sm" />
                ) : (
                  <FaRegStar className="text-sm" />
                )}
              </span>
            ))}
          </div>
        </div>
        <div className="px-4">
          <p className="text-xl text-[#747474] mt-2 mb-4">{description}</p>
          <div className="flex justify-between items-center">
            <span className="text-2xl font-bold text-[tomato]">${price}</span>
            <Button
              onClick={() =>
                onAddTocCart({ img, title, price, quantity: 1, id })
              }
              className="text-white"
            >
              Add to cart
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default FoodItem
