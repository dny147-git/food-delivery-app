import React, { useState } from "react"
import logo from "../assets/logo.png"
import { CiSearch, CiShoppingCart } from "react-icons/ci"
import Button from "./Button"
import { Link } from "react-router-dom"
import Modal from "./Modal/Modal"
import SignUp from "../pages/Auth/SignUp"
import SignIn from "../pages/Auth/SignIn"

const CATEGORIES = [
  { id: "c1", title: "Home" },
  { id: "c2", title: "Menu" },
  { id: "c3", title: "Mobile App" },
  { id: "c4", title: "Contact Us" },
]
const Header = () => {
  const [active, setActive] = useState("c1")
  const [modalIsOpen, setModalIsOpen] = useState(false)
  const [currentState, setCurrentState] = useState("login")
  const handleOpenModal = () => setModalIsOpen(true)
  const handleCloseModal = () => setModalIsOpen(false)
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
              className={`text-[#585858] text-lg cursor-pointer hover:text-black transition-colors duration-200  ${
                active === category.id ? "border-b-2 black" : ""
              }`}
              key={category.id}
              onClick={() => setActive(category.id)}
            >
              {category.title}
            </li>
          )
        })}
      </ul>
      {/* icon + button */}
      <div className="flex items-center space-x-4">
        <CiSearch className="text-3xl cursor-pointer" />
        <Link to="cart">
          {" "}
          <CiShoppingCart className="text-3xl cursor-pointer" />
        </Link>
        <Button textOnly onClick={() => handleOpenModal()}>
          Sign In
        </Button>
        <Modal open={modalIsOpen} onClose={handleCloseModal}>
          {currentState === "login" ? (
            <SignIn onClose={handleCloseModal} onSwitchAuth={setCurrentState} />
          ) : (
            <SignUp onClose={handleCloseModal} onSwitchAuth={setCurrentState} />
          )}
        </Modal>
      </div>
    </header>
  )
}

export default Header
