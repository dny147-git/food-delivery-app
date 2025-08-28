import { useDispatch, useSelector } from "react-redux"
import { authApi } from "../api/authApi"
import {
  authActions,
  loginUserThunk,
  registerUserThunk,
} from "../store/auth-slice"
import { useState } from "react"

export const useAuth = () => {
  const { user, token, loading, error } = useSelector((state) => state.auth)
  const dispatch = useDispatch()
  const [userData, setUserData] = useState(null)
  return {
    user,
    token,
    loading,
    authError: error,
    isAuthenticated: !!token,
    userData,
    login: (credentials) => dispatch(loginUserThunk(credentials)),
    registerUser: (data) => dispatch(registerUserThunk(data)),
    me: async () => {
      if (!token) return null
      try {
        const res = await authApi.me(token)
        setUserData(res.data.data)
        return res.data.data
      } catch (err) {
        console.error("Fetch me failed:", err)
        return null
      }
    },
    logout: () => dispatch(authActions.logout()),
  }
}
