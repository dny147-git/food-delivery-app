import React from "react"
import logo from "../assets/logo.png"
import { CiFacebook, CiTwitter, CiLinkedin } from "react-icons/ci"
const Footer = () => {
  return (
    <div className="w-full bg-[#323232] px-[90px] pb-8 ">
      <div className=" mt-8  h-[400px]  flex items-center ">
        {/* left */}
        <div className="w-[33%] h-[50%]">
          <img src={logo} alt="logo" />
          <p className="text-[#d9d9d9] mt-8 w-[70%]">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Atque est
            architecto cum deserunt voluptatibus nulla nobis optio similique
            repellat dolorem impedit quisquam veniam sapiente labore omnis,
            deleniti dolorum. Esse, debitis.
          </p>
          <div className="flex space-x-4 mt-4">
            <CiFacebook className="text-[#d9d9d9] text-5xl cursor-pointer" />
            <CiTwitter className="text-[#d9d9d9] text-5xl cursor-pointer" />
            <CiLinkedin className="text-[#d9d9d9] text-5xl cursor-pointer" />
          </div>
        </div>
        {/* right */}
        <div className="text-white w-[33%] h-[50%]">
          <h1 className="text-3xl font-bold mb-4 uppercase">Company</h1>
          <ul className="text-[#d9d9d9]">
            <li className="text-xl">Home</li>
            <li className="text-xl">About us</li>
            <li className="text-xl">Delivery</li>
            <li className="text-xl">Privacy Policy</li>
          </ul>
        </div>
        {/* center */}
        <div className="text-white w-[33%] h-[50%]">
          <h1 className="text-3xl font-bold mb-4 uppercase">Get in touch</h1>
          <ul className="text-[#d9d9d9]">
            <li>+84775869195</li>
            <li>nhutdny123@gmail.com</li>
          </ul>
        </div>
      </div>
      <hr className=" border-1 border-[#ccc]" />
      <p className="text-xl text-[#d9d9d9] text-center mt-4">
        Copyright 2024 &copy; Tomato.com - All Right Reversed.
      </p>
    </div>
  )
}

export default Footer
