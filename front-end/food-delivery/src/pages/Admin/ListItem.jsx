import { useEffect } from "react";
import FoodRow from "../../components/Admin/FoodRow";
import useFood from "../../hooks/useFood";
import { toast } from "react-toastify";

const ListItem = () => {
  const { foods, getFoods, removeFood } = useFood();
  const url = "http://localhost:4000";

  useEffect(() => {
    getFoods();
  }, []);
  const handleRemoveFood = async (id) => {
    try {
      await removeFood(id).unwrap();
      toast.success("remove successfully", {
        autoClose: 2000,
      });
      getFoods();
    } catch (error) {
      toast.error("failed", {
        autoClose: 2000,
      });
    }
  };
  return (
    <div className="px-24 py-8">
      <h1 className="text-[#747474] text-2xl mb-4">All Foods List</h1>

      {/* Container có scroll */}
      <div className="overflow-auto max-h-[500px] rounded-lg shadow-md">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-100 sticky top-0 z-10">
            <tr>
              <th className="px-6 py-3 text-left text-sm font-medium text-gray-700">
                Image
              </th>
              <th className="px-6 py-3 text-left text-sm font-medium text-gray-700">
                Name
              </th>
              <th className="px-6 py-3 text-left text-sm font-medium text-gray-700">
                Category
              </th>
              <th className="px-6 py-3 text-left text-sm font-medium text-gray-700">
                Price
              </th>
              <th className="px-6 py-3 text-left text-sm font-medium text-gray-700">
                Action
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {foods.map((food) => (
              <FoodRow
                key={food._id}
                id={food._id}
                image={`${url}/images/${food.image}`}
                name={food.name}
                category={food.category}
                price={food.price}
                onRemoveFood={handleRemoveFood}
              />
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ListItem;
