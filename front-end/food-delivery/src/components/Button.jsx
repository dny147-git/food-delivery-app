import React from "react"

const Button = ({ textOnly, children, className = "", ...props }) => {
  const defaultClasses =
    "bg-[tomato] px-4 py-4 outline-none focus:none " + className
  console.log(props)
  return (
    <>
      {textOnly ? (
        <button
          className="px-[30px] py-[10px] outline-none border bg-transparent border-[tomato] rounded-2xl cursor-pointer hover:bg-[#fff4f2]"
          {...props}
        >
          {children}
        </button>
      ) : (
        <button className={defaultClasses} {...props}>
          {children}
        </button>
      )}
    </>
  )
}

export default Button
