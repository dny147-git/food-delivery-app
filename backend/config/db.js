import mongoose from "mongoose"

export const connectDB = async () => {
  await mongoose
    .connect(
      "mongodb+srv://nhutdny123:hoangnhutduy147@cluster0.gjqipo7.mongodb.net/food-delivery"
    )
    .then(() => {
      console.log("DB connected")
    })
}
