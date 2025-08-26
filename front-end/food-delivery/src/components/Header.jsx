import { useState } from "react";
import { CiSearch, CiShoppingCart } from "react-icons/ci";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import logo from "../assets/logo.png";
import SignIn from "../pages/Auth/SignIn";
import SignUp from "../pages/Auth/SignUp";
import Avatar from "./UI/Avatar";
import Button from "./UI/Button";
import Modal from "./UI/Modal/Modal";
import { useAuth } from "../hooks/useAuth";

const CATEGORIES = [
  { id: "c1", title: "Home" },
  { id: "c2", title: "Menu" },
  { id: "c3", title: "Mobile App" },
  { id: "c4", title: "Contact Us" },
];
const Header = () => {
  const [active, setActive] = useState("c1");
  const [modalIsOpen, setModalIsOpen] = useState(false);
  const [currentState, setCurrentState] = useState("login");
  const handleOpenModal = () => setModalIsOpen(true);
  const handleCloseModal = () => setModalIsOpen(false);
  const totalQuantity = useSelector((state) => state.cart.totalQuantity);
  const { isAuthenticated, user } = useAuth();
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
          );
        })}
      </ul>
      {/* icon + button */}
      <div className="flex items-center space-x-4">
        <CiSearch className="text-3xl cursor-pointer" />
        <Link to="cart" className="relative">
          {" "}
          <CiShoppingCart className="text-3xl cursor-pointer" />
          {totalQuantity > 0 && (
            <span className="absolute top-[-5px] right-[-5px] bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
              {totalQuantity}
            </span>
          )}
        </Link>
        {isAuthenticated ? (
          <div className="flex items-center gap-2">
            {" "}
            <Avatar name={user?.name} />
          </div>
        ) : (
          <>
            {" "}
            <Button textOnly onClick={() => handleOpenModal()}>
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
  );
};

export default Header;
