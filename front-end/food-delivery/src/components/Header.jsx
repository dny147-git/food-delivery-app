import React, { useState } from "react"
import logo from "../assets/logo.png"
import { CiSearch, CiShoppingCart } from "react-icons/ci"
import Button from "./Button"
import { Link } from "react-router-dom"

const CATEGORIES = [
  { id: "c1", title: "Home" },
  { id: "c2", title: "Menu" },
  { id: "c3", title: "Mobile App" },
  { id: "c4", title: "Contact Us" },
]
const Header = () => {
  const [active, setActive] = useState("c1")
  return (
    <header className="px-2 py-3 flex justify-around items-center">
      {/* logo */}
      <Link to="">
        <img src={logo} alt="logo" />
      </Link>
      <ul className="flex items-center space-x-4">
        {CATEGORIES.map((category) => {
          return (
            <li
              className={`text-[#585858] text-lg cursor-pointer  ${
                active === category.id ? "border-b-2 black" : null
              }`}
              key={category.id}
              onClick={() => setActive(category.id)}
            >
              {category.title}
            </li>
          )
        })}
      </ul>
      {/* nav link */}
      {/* icon + button */}
      <div className="flex items-center space-x-4">
        <CiSearch className="text-3xl cursor-pointer" />
        <CiShoppingCart className="text-3xl cursor-pointer" />
        <Button textOnly>Sign In</Button>
      </div>
    </header>
  )
}

export default Header
