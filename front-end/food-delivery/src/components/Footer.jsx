import { CiFacebook, CiLinkedin, CiTwitter } from "react-icons/ci"
import logo from "../assets/logo.png"

const Footer = () => {
  return (
    <div className="w-full bg-[#323232] px-4 sm:px-8 lg:px-[90px] pb-8 py-8">
      <div
        className="
          mt-8 
          grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 
          gap-8 lg:gap-16
        "
      >
        {/* left */}
        <div>
          <img src={logo} alt="logo" className="w-32 sm:w-40" />
          <p className="text-[#d9d9d9] mt-6 sm:mt-8 max-w-md text-sm sm:text-base">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Atque est
            architecto cum deserunt voluptatibus nulla nobis optio similique
            repellat dolorem impedit quisquam veniam sapiente labore omnis,
            deleniti dolorum. Esse, debitis.
          </p>
          <div className="flex space-x-4 mt-4">
            <CiFacebook className="text-[#d9d9d9] text-3xl sm:text-4xl lg:text-5xl cursor-pointer" />
            <CiTwitter className="text-[#d9d9d9] text-3xl sm:text-4xl lg:text-5xl cursor-pointer" />
            <CiLinkedin className="text-[#d9d9d9] text-3xl sm:text-4xl lg:text-5xl cursor-pointer" />
          </div>
        </div>

        {/* center */}
        <div>
          <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold mb-4 uppercase text-white">
            Company
          </h1>
          <ul className="text-[#d9d9d9] space-y-2 sm:space-y-3">
            <li className="text-sm sm:text-lg">Home</li>
            <li className="text-sm sm:text-lg">About us</li>
            <li className="text-sm sm:text-lg">Delivery</li>
            <li className="text-sm sm:text-lg">Privacy Policy</li>
          </ul>
        </div>

        {/* right */}
        <div>
          <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold mb-4 uppercase text-white">
            Get in touch
          </h1>
          <ul className="text-[#d9d9d9] space-y-2 sm:space-y-3 text-sm sm:text-base">
            <li>+84775869195</li>
            <li>nhutdny123@gmail.com</li>
          </ul>
        </div>
      </div>

      <hr className="border-1 border-[#ccc] mt-8" />
      <p className="text-sm sm:text-base lg:text-xl text-[#d9d9d9] text-center mt-4">
        Copyright 2024 &copy; Tomato.com - All Right Reversed.
      </p>
    </div>
  )
}

export default Footer
