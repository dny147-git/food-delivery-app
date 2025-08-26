import { useDispatch, useSelector } from "react-redux";
import {
  addFoodThunk,
  getFoodThunk,
  removeFoodThunk,
} from "../store/food-slice";

const useFood = () => {
  const { foods, loading, error, status } = useSelector((state) => state.food);
  const dispatch = useDispatch();
  return {
    foods,
    loading,
    error,
    status,
    getFoods: () => dispatch(getFoodThunk()),
    addFood: (data) => dispatch(addFoodThunk(data)),
    removeFood: (data) => dispatch(removeFoodThunk(data)),
  };
};

export default useFood;
