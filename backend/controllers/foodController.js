import foodModel from "../models/foodModel.js";
import fs from "fs";

// add food item
const addFood = async (req, res) => {
  let image_fileName = `${req.file.filename}`;
  if (!req.file) {
    return res
      .status(400)
      .json({ success: false, message: "Image is required" });
  }
  const food = new foodModel({
    name: req.body.name,
    description: req.body.description,
    price: req.body.price,
    category: req.body.category,
    image: image_fileName,
  });
  try {
    await food.save();
    res.status(201).json({ success: true, message: "Food added" });
  } catch (error) {
    console.log(error);
    res.status(500).json({ success: false, message: "Error" });
  }
};
const listFood = async (req, res) => {
  try {
    const foods = await foodModel.find({});
    res.status(200).json({
      success: true,
      data: foods,
    });
  } catch (error) {
    console.error("List Food Error:", error);
    res.status(500).json({
      success: false,
      message: "Failed to fetch food list",
    });
  }
};
const removeFood = async (req, res) => {
  const { id } = req.body;

  try {
    const food = await foodModel.findById(id);

    if (!food) {
      return res.status(404).json({
        success: false,
        message: "Food not found",
      });
    }

    // Xóa file ảnh (nếu có)
    if (food.image) {
      fs.unlink(`uploads/${food.image}`, (err) => {
        if (err) console.warn("Image deletion failed:", err.message);
      });
    }

    await foodModel.findByIdAndDelete(id);

    res.status(200).json({
      success: true,
      message: "Food removed successfully",
    });
  } catch (error) {
    console.error("Remove Food Error:", error);
    res.status(500).json({
      success: false,
      message: "Failed to remove food",
    });
  }
};
export { addFood, listFood, removeFood };
