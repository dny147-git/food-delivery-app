import useFood from "../../hooks/useFood";
import Button from "../UI/Button";

const FoodRow = ({ id, image, name, category, price, onRemoveFood }) => {
  return (
    <tr key={id}>
      <td className="px-6 py-4">
        <img
          src={image}
          alt={name}
          className="w-14 h-14 object-cover rounded"
        />
      </td>
      <td className="px-6 py-4 text-sm font-medium text-gray-900">{name}</td>
      <td className="px-6 py-4 text-sm text-gray-700">{category}</td>
      <td className="px-6 py-4 text-sm text-gray-700">{price}</td>
      <td className="px-6 py-4">
        <Button
          custom
          className="text-white bg-blue-500 hover:bg-blue-600 px-4 py-1 rounded text-sm transition-colors duration-200 ease-in-out cursor-pointer"
        >
          Edit
        </Button>
        <Button
          custom
          className="text-white bg-red-500 hover:bg-red-600 px-4 py-1 rounded text-sm ml-2 transition-colors duration-200 ease-in-out cursor-pointer"
          onClick={() => onRemoveFood(id)}
        >
          Delete
        </Button>
      </td>
    </tr>
  );
};

export default FoodRow;
