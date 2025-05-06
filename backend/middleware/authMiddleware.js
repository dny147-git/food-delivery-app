import jwt from "jsonwebtoken"

const authMiddleware = (req, res, next) => {
  const token = req.header("Authorization")

  if (!token) {
    return res.status(401).json({
      success: false,
      message: "Authorization token is missing",
    })
  }

  try {
    const decoded = jwt.verify(
      token.replace("Bearer ", ""),
      process.env.JWT_SECRET
    )

    req.user = decoded

    next()
  } catch (error) {
    console.error("Auth Middleware Error:", error)
    res.status(401).json({
      success: false,
      message: "Invalid or expired token",
    })
  }
}

export default authMiddleware
