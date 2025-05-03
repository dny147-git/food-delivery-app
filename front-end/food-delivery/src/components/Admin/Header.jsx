import React from "react"
import logo from "../../assets/logo.png"
import Avatar from "./Avatar"
import { Link } from "react-router-dom"
const Header = () => {
  return (
    <div className="py-4 px-16 flex justify-between border-b ">
      {/* left */}
      <div>
        <Link to={"/"}>
          {" "}
          <img src={logo} alt="logo" />
        </Link>
        <span className="px-2 text-xl py-1 font-medium text-[#747474]">
          Admin Panel
        </span>
      </div>
      {/* right */}
      <Avatar
        size={50}
        src={
          "https://cdn2.fptshop.com.vn/unsafe/1920x0/filters:format(webp):quality(75)/avatar_anh_gau_truc_cute_chibi_7a208fcbaa.jpg"
        }
      />
    </div>
  )
}

export default Header
