import { yupResolver } from "@hookform/resolvers/yup";
import { useForm } from "react-hook-form";
import { HiXMark } from "react-icons/hi2";
import * as yup from "yup";
import Button from "../../components/UI/Button";
import Input from "../../components/UI/Input";
import { useAuth } from "../../hooks/useAuth";
import { loginUserThunk } from "../../store/auth-slice";
const schema = yup.object().shape({
  email: yup
    .string()
    .email("Invalid email address")
    .matches(
      /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
      "Email format is not valid"
    )
    .required("Email is required"),
  password: yup
    .string()
    .min(6, "Password must be at least 6 characters")
    .required("Password is required"),
  agree: yup.boolean().oneOf([true], "You must agree to the terms").required(),
});
const SignIn = ({ onClose, onSwitchAuth }) => {
  const { loading, login, authError } = useAuth();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
  });

  const onSubmit = (data) => {
    const res = login(data);
    if (loginUserThunk.fulfilled.match(res)) {
      onClose();
    }
  };

  return (
    <div className="w-[30rem] bg-white">
      <div className="h-full px-8 py-3">
        <div className="flex justify-between items-center">
          <h1 className="text-3xl font-bold">Login</h1>
          <HiXMark
            className="text-2xl cursor-pointer"
            onClick={() => onClose()}
          />
        </div>
        <form onSubmit={handleSubmit(onSubmit)} className="mt-4">
          <Input
            type="email"
            placeholder="Your email"
            {...register("email")}
            className="px-2 py-2 w-full border-1 border-[#ccc] my-3"
          />

          {errors.email && (
            <p className="text-red-500 text-sm">{errors.email.message}</p>
          )}

          <Input
            type="password"
            placeholder="Your password"
            {...register("password")}
            className="px-2 py-2 w-full border-1 border-[#ccc] my-3"
          />

          {errors.password && (
            <p className="text-red-500 text-sm">{errors.password.message}</p>
          )}

          {/* Checkbox */}
          <div className="flex space-x-2">
            <Input type="checkbox" className="h-8" {...register("agree")} />
            <p className="text-lg">
              By continuing, I agree to the terms of use & privacy policy
            </p>
          </div>

          {errors.agree && (
            <p className="text-red-500 text-sm">{errors.agree.message}</p>
          )}
          {authError && <p className="text-red-500 text-lg">{authError}</p>}
          <Button
            type="submit"
            className="text-white mt-4 w-full rounded-sm text-lg cursor-pointer"
            disabled={loading}
          >
            {loading ? "Loading..." : "Login"}
          </Button>
        </form>

        <p className="mt-8 text-[#747474]">
          Create a new account?{" "}
          <span
            to=""
            className="text-[tomato] cursor-pointer hover:underline"
            onClick={() => onSwitchAuth("signup")}
          >
            Click here
          </span>
        </p>
      </div>
    </div>
  );
};

export default SignIn;
