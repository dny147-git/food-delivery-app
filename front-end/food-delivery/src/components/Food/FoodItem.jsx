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
    <div className="w-full rounded-xl mt-6 shadow-food-item animate-fadeIn bg-white flex flex-col">
      {/* Image */}
      <div className="w-full aspect-[4/3]">
        <img
          src={img}
          alt={title}
          className="w-full h-full rounded-t-xl object-cover"
        />
      </div>

      {/* Content */}
      <div className="flex flex-col flex-1 p-4">
        {/* Title + Rating */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
          <p className="text-lg md:text-xl font-medium">{title}</p>
          <div className="flex text-yellow-500">
            {[...Array(5)].map((_, i) => (
              <span key={i}>
                {i < rate ? (
                  <FaStar className="text-sm md:text-base" />
                ) : (
                  <FaRegStar className="text-sm md:text-base" />
                )}
              </span>
            ))}
          </div>
        </div>

        {/* Description */}
        <p className="text-sm md:text-base text-[#747474] mt-2 mb-4 line-clamp-3">
          {description}
        </p>

        {/* Price + Button */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mt-auto gap-3">
          <span className="text-xl md:text-2xl font-bold text-[tomato]">
            ${price}
          </span>
          <Button
            onClick={() => onAddTocCart({ img, title, price, quantity: 1, id })}
            className="text-white w-full sm:w-auto"
          >
            Add to cart
          </Button>
        </div>
      </div>
    </div>
  )
}

export default FoodItem
