import React from "react"

const Button = ({
  textOnly = false,
  children,
  custom,
  className = "",
  ...props
}) => {
  const baseStyles =
    "rounded-md px-6 py-2 font-medium transition-colors duration-200 outline-none cursor-pointer"

  const textOnlyStyles =
    "bg-transparent border border-[tomato] text-[tomato] hover:bg-[#fff4f2]"

  const filledStyles = "bg-[tomato] hover:bg-[#e64522]"
  const finalClasses = custom
    ? className
    : `${baseStyles} ${textOnly ? textOnlyStyles : filledStyles} ${className}`
  return (
    <button className={finalClasses} {...props}>
      {children}
    </button>
  )
}

export default Button
