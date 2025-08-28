import { Link } from "react-router-dom"

const ButtonLink = ({ to, children, className = "", ...props }) => {
  return (
    <Link
      to={to}
      className={`w-[200px] py-2 rounded-sm my-2 text-white bg-[tomato] hover:bg-[#c0351b] transition-colors duration-200 cursor-pointer flex items-center justify-center ${className}`}
      {...props}
    >
      {children}
    </Link>
  )
}
export default ButtonLink
