import express from "express"
import { loginUser, registerUser } from "../controllers/userController.js"
import authMiddleware from "../middleware/authMiddleware.js"
import { getUserProfile } from "../controllers/userController.js"
const userRouter = express.Router()
userRouter.post("/register", registerUser)
userRouter.post("/login", loginUser)
userRouter.get("/me", authMiddleware, getUserProfile)
export default userRouter
