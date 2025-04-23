import React from "react"

const MenuItem = ({ title, img, onSelected, id, isSelected }) => {
  return (
    <div
      className={`flex flex-col cursor-pointer animate-fadeIn`}
      onClick={() => onSelected(id)}
    >
      <img
        src={img}
        alt="image menu"
        className={`w-[150px] h-[150px] rounded-full object-cover ${
          isSelected === id ? "border-5 border-[tomato]" : ""
        }`}
      />
      <p className="text-[#747474] font-medium text-lg mt-2 text-center">
        {title}
      </p>
    </div>
  )
}

export default MenuItem
