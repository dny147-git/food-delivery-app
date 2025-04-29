import React from "react"
import { Link } from "react-router-dom"

// eslint-disable-next-line no-unused-vars
const SidebarItem = ({ to = "#", icon: Icon, label }) => {
  return (
    <div className="flex justify-end">
      <Link
        to={to}
        className="flex items-center space-x-2 py-3 px-3 border border-[#747474] rounded-sm border-r-0 w-[70%]"
      >
        <Icon size={30} className="text-[#747474]" />
        <span className="text-lg text-[#747474]">{label}</span>
      </Link>
    </div>
  )
}

export default SidebarItem
