import React from "react"
import Banner from "../assets/header_img.png"
import Button from "../components/UI/Button.jsx"
import Menu from "../components/Menu/Menu.jsx"
import FoodGrid from "../components/Food/FoodGrid.jsx"
const Home = () => {
  return (
    <div className="my-4">
      <div className="relative flex flex-column justify-center">
        {" "}
        <img src={Banner} alt="banner" className="w-[90%]" />
        <div className="absolute top-[200px] left-[200px] w-[50%]">
          <h1 className="text-8xl text-white animate-fadeIn">
            Order your favorite food here
          </h1>
          <p className="text-xl text-white my-8 animate-fadeIn">
            Choose from a diverse menu featuring a delectable array of dishes
            crafted with the finest ingredients and culinary expertise. Our
            mission is to satisfy your cravings and elevate your dining
            experience, and delicious meal at time.{" "}
          </p>
          <Button
            custom
            className="px-[30px] py-4 outline-none bg-white text-[#747474] rounded-3xl border-none cursor-pointer transition "
          >
            View Menu
          </Button>
        </div>
      </div>
      <div className="mx-[90px]">
        <Menu />
        <hr className="my-8 border-1 border-[#ccc]" />
        <FoodGrid />
      </div>
    </div>
  )
}

export default Home
