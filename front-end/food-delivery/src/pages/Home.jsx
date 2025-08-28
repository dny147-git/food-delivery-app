import Banner from "../assets/header_img.png"
import FoodGrid from "../components/Food/FoodGrid.jsx"
import Menu from "../components/Menu/Menu.jsx"
import Button from "../components/UI/Button.jsx"

const Home = () => {
  return (
    <div className="my-4">
      <div className="relative flex justify-center">
        <img src={Banner} alt="banner" className="w-[90%] rounded-2xl" />

        {/* Text overlay chỉ hiện từ lg trở lên */}
        <div
          className="
      hidden lg:block
      absolute top-[20%] left-[10%] w-[50%]
    "
        >
          <h1
            className="
        text-5xl lg:text-7xl xl:text-8xl 
        text-white font-bold animate-fadeIn leading-tight
      "
          >
            Order your favorite food here
          </h1>
          <p
            className="
        text-lg lg:text-xl 
        text-white my-6 lg:my-8 animate-fadeIn 
        max-w-xl
      "
          >
            Choose from a diverse menu featuring a delectable array of dishes
            crafted with the finest ingredients and culinary expertise. Our
            mission is to satisfy your cravings and elevate your dining
            experience, and delicious meal at time.
          </p>
          <Button
            custom
            className="
        px-6 lg:px-8 
        py-3 lg:py-4 
        bg-white text-[#747474] 
        rounded-3xl border-none cursor-pointer 
        transition hover:scale-105
      "
          >
            View Menu
          </Button>
        </div>
      </div>

      {/* Content Section */}
      <div className="mx-4 sm:mx-8 lg:mx-[90px]">
        <Menu />
        <hr className="my-8 border border-[#ccc]" />
        <FoodGrid />
      </div>
    </div>
  )
}

export default Home
