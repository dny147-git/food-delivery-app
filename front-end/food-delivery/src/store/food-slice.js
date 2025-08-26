import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { foodApi } from "../api/foodApi";

export const getFoodThunk = createAsyncThunk(
  "food/list",
  async (args, { rejectWithValue }) => {
    try {
      const res = await foodApi.getFood();
      return res.data;
    } catch (error) {
      return rejectWithValue(
        error?.response?.data.message || "Failed to fetch foods"
      );
    }
  }
);
export const addFoodThunk = createAsyncThunk(
  "food/add",
  async (data, { rejectWithValue }) => {
    try {
      const res = await foodApi.addFood(data);
      return res.data;
    } catch (error) {
      return rejectWithValue(
        error?.response?.data?.message || "Failed to add food"
      );
    }
  }
);
export const removeFoodThunk = createAsyncThunk(
  "food/remove",
  async (id, { rejectWithValue }) => {
    try {
      const res = await foodApi.removeFood(id);
      return res.data;
    } catch (error) {
      return rejectWithValue(
        error?.response?.data?.message || "Failed to remove food"
      );
    }
  }
);
const initialState = {
  error: null,
  loading: false,
  status: "idle",
  foods: [],
};
const foodSlice = createSlice({
  name: "food",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(getFoodThunk.pending, (state, action) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getFoodThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.foods = action.payload.data;
      })
      .addCase(getFoodThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(addFoodThunk.pending, (state, action) => {
        state.loading = true;
        state.status = "loading";
        state.error = null;
      })
      .addCase(addFoodThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.error = null;
        state.status = "succeeded";
        if (action.payload?.data) {
          state.foods.push(action.payload.data);
        }
      })
      .addCase(addFoodThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
        state.status = "failed";
      })
      .addCase(removeFoodThunk.pending, (state, action) => {
        state.loading = true;
        state.status = "loading";
        state.error = null;
      })
      .addCase(removeFoodThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.status = "loading";

        const removedFood = action.payload;
        if (removedFood?._id) {
          state.foods = state.foods.filter(
            (food) => food._id !== removedFood._id
          );
        }
      })
      .addCase(removeFoodThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});
export default foodSlice;
