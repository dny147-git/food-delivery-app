import React from "react"
import FoodRow from "../../components/Admin/FoodRow"
import food1Img from "../../assets/food_1.png"
import food2Img from "../../assets/food_2.png"
const foods = [
  {
    id: 1,
    image: food1Img,
    name: "Pizza Margherita",
    category: "Italian",
    price: "$12.99",
  },
  {
    id: 2,
    image: food2Img,
    name: "Sushi Combo",
    category: "Japanese",
    price: "$18.50",
  },
]
const ListItem = () => {
  return (
    <div className="px-24 py-8">
      <h1 className="text-[#747474] text-2xl  mb-4">All Foods List</h1>
      <table class="min-w-full divide-y divide-gray-200 shadow-md rounded-lg overflow-hidden">
        <thead class="bg-gray-100">
          <tr>
            <th class="px-6 py-3 text-left text-sm font-medium text-gray-700">
              Image
            </th>
            <th class="px-6 py-3 text-left text-sm font-medium text-gray-700">
              Name
            </th>
            <th class="px-6 py-3 text-left text-sm font-medium text-gray-700">
              Category
            </th>
            <th class="px-6 py-3 text-left text-sm font-medium text-gray-700">
              Price
            </th>
            <th class="px-6 py-3 text-left text-sm font-medium text-gray-700">
              Action
            </th>
          </tr>
        </thead>
        <tbody class="bg-white divide-y divide-gray-200">
          {foods.map((food) => (
            <FoodRow
              key={food.id}
              image={food.image}
              name={food.name}
              category={food.category}
              price={food.price}
            />
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default ListItem
