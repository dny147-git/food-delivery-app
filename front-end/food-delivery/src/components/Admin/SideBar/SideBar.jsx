import React from "react"
import { IoIosAddCircleOutline } from "react-icons/io"
import { RiCheckboxCircleLine } from "react-icons/ri"

import SidebarItem from "./SideBarItem"

const SideBar = () => {
  return (
    <div className="w-[20%] h-screen border-r">
      <div className="flex flex-col space-y-8 py-16">
        <SidebarItem
          to="/admin/add"
          icon={IoIosAddCircleOutline}
          label="Add Items"
        />
        <SidebarItem
          to="/admin/list"
          icon={RiCheckboxCircleLine}
          label="List Items"
        />
        <SidebarItem
          to="/admin/orders"
          icon={RiCheckboxCircleLine}
          label="Orders"
        />
      </div>
    </div>
  )
}

export default SideBar
