import React from "react"

const Input = ({ label, type, className, ...props }) => {
  return (
    <input placeholder={label} type={type} className={className} {...props} />
  )
}

export default Input
