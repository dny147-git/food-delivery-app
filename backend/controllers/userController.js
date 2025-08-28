import userModel from "../models/userModel.js"
import jwt from "jsonwebtoken"
import bcrypt from "bcrypt"
import validator from "validator"
// login user
const loginUser = async (req, res) => {
  const { email, password } = req.body

  try {
    const user = await userModel.findOne({ email })

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User does not exist",
      })
    }

    const isMatch = await bcrypt.compare(password, user.password)

    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: "Invalid credentials",
      })
    }

    const token = createToken(user._id) // Hoặc user.id nếu bạn dùng _id alias

    res.status(200).json({
      success: true,
      message: "Login successful",
      data: {
        token,
        user: {
          id: user._id,
          name: user.name,
          email: user.email,
        },
      },
    })
  } catch (error) {
    console.error("Login error:", error)
    res.status(500).json({
      success: false,
      message: "Internal server error",
    })
  }
}
const createToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET)
}
const registerUser = async (req, res) => {
  const { name, email, password } = req.body

  try {
    if (!validator.isEmail(email)) {
      return res.status(400).json({
        success: false,
        message: "Please enter a valid email",
      })
    }

    if (password.length < 6) {
      return res.status(400).json({
        success: false,
        message: "Password must be at least 6 characters",
      })
    }

    const exists = await userModel.findOne({ email })

    if (exists) {
      return res.status(409).json({
        success: false,
        message: "User already exists",
      })
    }

    const salt = await bcrypt.genSalt(10)
    const hashedPassword = await bcrypt.hash(password, salt)

    const newUser = new userModel({
      name,
      email,
      password: hashedPassword,
    })

    const user = await newUser.save()

    const token = createToken(user._id)

    res.status(201).json({
      success: true,
      message: "User registered successfully",
      data: {
        token,
        user: {
          id: user._id,
          name: user.name,
          email: user.email,
        },
      },
    })
  } catch (error) {
    console.error("Registration error:", error)
    res.status(500).json({
      success: false,
      message: "Internal server error",
    })
  }
}
const getUserProfile = async (req, res) => {
  try {
    const user = await userModel.findById(req.user.id).select("-password")
    if (!user) {
      return res.status(404).json({ success: false, message: "User not found" })
    }
    res.json({ success: true, data: user })
  } catch (error) {
    console.error("Get profile error:", error)
    res.status(500).json({ success: false, message: "Internal server error" })
  }
}
export { loginUser, registerUser, getUserProfile }
