import { createAsyncThunk, createSlice } from "@reduxjs/toolkit"
import { authApi } from "../api/authApi"
export const loginUserThunk = createAsyncThunk(
  "auth/loginUser",
  async ({ email, password }, { rejectWithValue }) => {
    try {
      const res = await authApi.login({ email, password })
      return res.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || "Login failed")
    }
  }
)
export const registerUserThunk = createAsyncThunk(
  "auth/registerUser",
  async (data, { rejectWithValue }) => {
    try {
      const res = await authApi.register(data)
      return res.data
    } catch (error) {
      return rejectWithValue(
        error?.response?.data?.message || "Register failed"
      )
    }
  }
)
export const fetchCurrentUserThunk = createAsyncThunk(
  "auth/fetchCurrentUser",
  async (token, { rejectWithValue }) => {
    try {
      const res = await authApi.me(token)
      return res.data
    } catch (error) {
      return rejectWithValue(
        error?.response?.data?.message || "Fetch user failed"
      )
    }
  }
)
const initialState = {
  user: null,
  token: localStorage.getItem("token") || null,
  loading: false,
  error: null,
}
const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    // eslint-disable-next-line no-unused-vars
    logout: (state, action) => {
      state.user = null
      state.token = null
      localStorage.removeItem("token")
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loginUserThunk.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(loginUserThunk.fulfilled, (state, action) => {
        state.loading = false
        state.user = action.payload?.data?.user
        state.token = action.payload?.data?.token
        localStorage.setItem("token", state.token)
      })
      .addCase(loginUserThunk.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })
      // Register
      // eslint-disable-next-line no-unused-vars
      .addCase(registerUserThunk.pending, (state, action) => {
        state.loading = true
        state.error = null
      })
      // eslint-disable-next-line no-unused-vars
      .addCase(registerUserThunk.fulfilled, (state, action) => {
        state.loading = false
      })
      .addCase(registerUserThunk.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })
      .addCase(fetchCurrentUserThunk.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(fetchCurrentUserThunk.fulfilled, (state, action) => {
        state.loading = false
        state.user = action.payload.data.user // API trả về user
      })
      .addCase(fetchCurrentUserThunk.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })
  },
})
export const authActions = authSlice.actions
export default authSlice
