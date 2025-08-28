import { useEffect, useState } from "react"
import { CiSearch, CiShoppingCart } from "react-icons/ci"
import { useSelector } from "react-redux"
import { Link, useNavigate } from "react-router-dom"
import logo from "../assets/logo.png"
import { useAuth } from "../hooks/useAuth"
import SignIn from "../pages/Auth/SignIn"
import SignUp from "../pages/Auth/SignUp"
import Avatar from "./UI/Avatar"
import Button from "./UI/Button"
import Modal from "./UI/Modal/Modal"
import { CiLogout } from "react-icons/ci"
const CATEGORIES = [
  { id: "c1", title: "Home" },
  { id: "menu", title: "Menu" },
  { id: "c3", title: "Mobile App" },
  { id: "c4", title: "Contact Us" },
]
const Header = () => {
  const [active, setActive] = useState("c1")
  const [modalIsOpen, setModalIsOpen] = useState(false)
  const [currentState, setCurrentState] = useState("login")
  const handleOpenModal = () => setModalIsOpen(true)
  const handleCloseModal = () => setModalIsOpen(false)
  const totalQuantity = useSelector((state) => state.cart.totalQuantity)
  const { logout, me, userData } = useAuth()
  const token = localStorage.getItem("token") || null
  useEffect(() => {
    if (token) {
      me(token)
    }
  }, [])
  const navigate = useNavigate("/")

  const handleLogout = () => {
    logout()
    setModalIsOpen(false)
    navigate("/")
  }
  return (
    <header
      className="
    px-2 py-3 flex flex-wrap justify-between items-center gap-4 
    sm:justify-around
  "
    >
      {/* logo */}
      <Link to="">
        <img src={logo} alt="logo" className="w-24 sm:w-32" />
      </Link>

      {/* menu */}
      <ul className="hidden sm:flex items-center space-x-4">
        {CATEGORIES.map((category) => (
          <li
            key={category.id}
            className={`text-[#585858] text-base sm:text-lg cursor-pointer hover:text-black transition-colors duration-200 ${
              active === category.id ? "border-b-2 border-black" : ""
            }`}
            onClick={() => {
              setActive(category.id)
              const element = document.getElementById(category.id)
              if (element) {
                element.scrollIntoView({ behavior: "smooth" })
              }
            }}
          >
            {category.title}
          </li>
        ))}
      </ul>

      {/* icon + button */}
      <div className="flex items-center space-x-3 sm:space-x-4">
        <CiSearch className="text-2xl sm:text-3xl cursor-pointer" />
        <Link to="cart" className="relative">
          <CiShoppingCart className="text-2xl sm:text-3xl cursor-pointer" />
          {totalQuantity > 0 && (
            <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
              {totalQuantity}
            </span>
          )}
        </Link>
        {token ? (
          <div className="flex items-center gap-2">
            <Avatar name={userData?.name} />
            <Link to="/myorders">My orders</Link>
            <Button textOnly onClick={handleLogout}>
              <CiLogout />
            </Button>
          </div>
        ) : (
          <>
            <Button
              textOnly
              className="text-sm sm:text-base"
              onClick={() => handleOpenModal()}
            >
              Sign In
            </Button>
            <Modal open={modalIsOpen} onClose={handleCloseModal}>
              {currentState === "login" ? (
                <SignIn
                  onClose={handleCloseModal}
                  onSwitchAuth={setCurrentState}
                />
              ) : (
                <SignUp
                  onClose={handleCloseModal}
                  onSwitchAuth={setCurrentState}
                />
              )}
            </Modal>
          </>
        )}
      </div>
    </header>
  )
}

export default Header
