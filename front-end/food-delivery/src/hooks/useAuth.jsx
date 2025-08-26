import { useDispatch, useSelector } from "react-redux";
import { loginUserThunk, registerUserThunk } from "../store/auth-slice";

export const useAuth = () => {
  const { user, token, loading, error } = useSelector((state) => state.auth);

  const dispatch = useDispatch();
  return {
    user,
    token,
    loading,
    authError: error,
    isAuthenticated: !!token,
    login: (credentials) => dispatch(loginUserThunk(credentials)),
    registerUser: (data) => dispatch(registerUserThunk(data)),
  };
};
