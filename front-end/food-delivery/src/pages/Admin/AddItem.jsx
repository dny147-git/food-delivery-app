import { useState } from "react";
import { toast } from "react-toastify";
import Button from "../../components/UI/Button";
import useFood from "../../hooks/useFood";

const AddItem = () => {
  const [formData, setFormData] = useState({
    image: null,
    name: "",
    description: "",
    category: "salad",
    price: "",
  });
  const [previewUrl, setPreviewUrl] = useState(
    "https://static.vecteezy.com/system/resources/previews/004/640/699/non_2x/circle-upload-icon-button-isolated-on-white-background-vector.jpg"
  );
  const { addFood } = useFood();
  const handleChange = (e) => {
    const { name, value, files } = e.target;

    if (name === "image") {
      const file = files[0];
      if (file) {
        setFormData({ ...formData, image: file });
        setPreviewUrl(URL.createObjectURL(file));
      }
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
    const data = new FormData();
    data.append("image", formData.image);
    data.append("name", formData.name);
    data.append("description", formData.description);
    data.append("category", formData.category);
    data.append("price", formData.price);
    try {
      await addFood(data).unwrap(); // unwrap sẽ throw nếu thất bại
      setFormData({
        image: null,
        name: "",
        description: "",
        category: "salad",
        price: "",
      });
      setPreviewUrl(
        "https://static.vecteezy.com/system/resources/previews/004/640/699/non_2x/circle-upload-icon-button-isolated-on-white-background-vector.jpg"
      );
      toast.success("Success", { autoClose: 2000 });
    } catch (err) {
      toast.error("Failed to add food", { autoClose: 2000 });
      console.error("Error uploading food:", err);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="max-w-xl px-24 py-8 p-6 bg-white text-[#747474] space-y-4"
    >
      <h2 className="text-xl font-semibold">Add New Food Item</h2>

      {/* Upload Image */}
      <div>
        <label className="block mb-1 font-medium">Product Image</label>
        <div className="flex items-center gap-4">
          <label htmlFor="image-upload" className="cursor-pointer">
            <img
              src={previewUrl}
              alt="Preview"
              className="w-24 h-24 object-cover rounded border hover:opacity-80 transition"
            />
          </label>
          <input
            id="image-upload"
            type="file"
            name="image"
            accept="image/*"
            onChange={handleChange}
            className="hidden"
          />
        </div>
      </div>

      {/* Product Name */}
      <div>
        <label className="block mb-1 font-medium">Product Name</label>
        <input
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          className="w-full border border-gray-300 p-2 rounded"
          placeholder="e.g. Cheese Pizza"
          required
        />
      </div>

      {/* Product Description */}
      <div>
        <label className="block mb-1 font-medium">Product Description</label>
        <textarea
          name="description"
          value={formData.description}
          onChange={handleChange}
          rows={3}
          className="w-full border border-gray-300 p-2 rounded"
          placeholder="Enter a short description..."
          required
        />
      </div>

      {/* Product Category */}
      <div>
        <label className="block mb-1 font-medium">Category</label>
        <select
          name="category"
          value={formData.category}
          onChange={handleChange}
          className="w-full border border-gray-300 p-2 rounded"
          required
        >
          <option value="Salad">Salad</option>
          <option value="Rolls">Rolls</option>
          <option value="Desserts">Desserts</option>
          <option value="Sandwich">Sandwich</option>
          <option value="Cake">Cake</option>
          <option value="Pure Veg">Pure Veg</option>
          <option value="Pasta">Pasta</option>
          <option value="Noodles">Noodles</option>
        </select>
      </div>

      {/* Product Price */}
      <div>
        <label className="block mb-1 font-medium">Price ($)</label>
        <input
          type="number"
          name="price"
          value={formData.price}
          onChange={handleChange}
          className="w-full border border-gray-300 p-2 rounded"
          placeholder="e.g. 9.99"
          min="0"
          step="0.01"
          required
        />
      </div>

      {/* Submit Button */}
      <Button
        type="submit"
        className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-2 rounded transition-colors duration-200"
      >
        Add Item
      </Button>
    </form>
  );
};

export default AddItem;
