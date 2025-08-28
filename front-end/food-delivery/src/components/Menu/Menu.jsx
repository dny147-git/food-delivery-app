import { useState } from "react"
import FOODS from "../../data"
import MenuItem from "./MenuItem"
const Menu = () => {
  const [isSelected, setIsSelected] = useState("")
  const handleSelectedMenuItem = (id) => {
    setIsSelected(id)
  }
  return (
    <div className="mt-4" id="menu">
      {/* Heading */}
      <h1 className="text-2xl sm:text-3xl tracking-tighter">
        Explore our menu
      </h1>

      {/* Description */}
      <p
        className="
      text-base sm:text-lg text-[#747474] mt-4 
      w-full sm:w-[80%] lg:w-[55%]
    "
      >
        Choose from a diverse menu featuring a delectable array of dishes. Our
        mission is to satisfy your cravings and elevate your dining experience,
        one delicious meal at a time.
      </p>

      {/* Menu List */}
      <ul
        className="
      my-6 
      grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:flex lg:justify-between 
      gap-4 sm:gap-6
    "
      >
        {FOODS.map((food) => {
          return (
            <li key={food.id} className="flex justify-center">
              <MenuItem
                id={food.id}
                title={food.title}
                img={food.image}
                onSelected={handleSelectedMenuItem}
                isSelected={isSelected}
              />
            </li>
          )
        })}
      </ul>
    </div>
  )
}

export default Menu
