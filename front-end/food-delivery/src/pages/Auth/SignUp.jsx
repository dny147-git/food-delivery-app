import React from "react"
import Button from "../../components/UI/Button"
import { HiXMark } from "react-icons/hi2"
import Input from "../../components/UI/Input"
const SignUp = ({ onClose, onSwitchAuth }) => {
  console.log("Sign Up")
  return (
    <div className="w-[30rem] bg-white">
      <div className="h-full px-8 py-3">
        <div className="flex justify-between items-center">
          <h1 className="text-3xl font-bold">Sign Up</h1>
          <HiXMark
            className="text-2xl cursor-pointer"
            onClick={() => onClose()}
          />
        </div>
        <form className="mt-4">
          <Input
            type="text"
            placeholder="Your name"
            className="px-2 py-2 w-full border-1 border-[#ccc] my-3"
          />
          <Input
            type="email"
            placeholder="Your email"
            className="px-2 py-2 w-full border-1 border-[#ccc] my-3"
          />
          <Input
            type="password"
            placeholder="Your password"
            className="px-2 py-2 w-full border-1 border-[#ccc] my-3"
          />
          <div className="flex space-x-2">
            <Input type="checkbox" className="h-8" />
            <p className="text-lg">
              By continuing, I agree to the terms of use & privacy policy
            </p>
          </div>
          <Button className="text-white mt-4 w-full rounded-sm text-lg">
            Create account
          </Button>
        </form>
        <p className="mt-8 text-[#747474]">
          Already have an account?{" "}
          <span
            to=""
            className="text-[tomato] hover:underline"
            onClick={() => onSwitchAuth("login")}
          >
            Login here
          </span>
        </p>
      </div>
    </div>
  )
}

export default SignUp
