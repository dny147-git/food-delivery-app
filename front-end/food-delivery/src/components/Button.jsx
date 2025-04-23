import React from "react"

const Button = ({ textOnly, children, ...props }) => {
  return (
    <>
      {textOnly ? (
        <button className="px-[30px] py-[10px] outline-none border bg-transparent border-[tomato] rounded-2xl cursor-pointer hover:bg-[#fff4f2]">
          {children}
        </button>
      ) : (
        <button {...props}>{children}</button>
      )}
    </>
  )
}

export default Button
