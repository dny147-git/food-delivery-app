import React, { useState } from "react"
import FOODS from "../../data"
import MenuItem from "./MenuItem"
const Menu = () => {
  const [isSelected, setIsSelected] = useState("")
  const handleSelectedMenuItem = (id) => {
    setIsSelected(id)
  }
  return (
    <div className="mt-4 ">
      <h1 className="text-3xl tracking-tighter">Explore our menu</h1>
      <p className="text-lg w-[55%] text-[#747474] mt-4">
        Choose from a diverse menu featuring a delectable array of dishes. Our
        missions is to satisfy your cravings and elevate your dining experience,
        one delicious meal at a time.
      </p>
      <ul className="my-4 flex justify-between">
        {FOODS.map((food) => {
          return (
            <li key={food.id}>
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
