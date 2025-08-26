import { yupResolver } from "@hookform/resolvers/yup";
import { useForm } from "react-hook-form";
import { HiXMark } from "react-icons/hi2";
import { toast } from "react-toastify";
import * as yup from "yup";
import Button from "../../components/UI/Button";
import Input from "../../components/UI/Input";
import { useAuth } from "../../hooks/useAuth";
import { registerUserThunk } from "../../store/auth-slice";

const schema = yup.object().shape({
  name: yup.string().required("Name is required"),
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

const SignUp = ({ onClose, onSwitchAuth }) => {
  const { registerUser, loading, authError } = useAuth();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
  });
  const onSubmit = async (data) => {
    const res = registerUser(data);
    if (registerUserThunk.fulfilled.match(res)) {
      onClose();
      toast.success("Registration successful! Please log in.");
    } else {
      console.log("❌ Fail");
    }
  };

  return (
    <div className="w-[30rem] bg-white">
      <div className="h-full px-8 py-3">
        <div className="flex justify-between items-center">
          <h1 className="text-3xl font-bold">Sign Up</h1>
          <HiXMark
            className="text-2xl cursor-pointer"
            onClick={() => onClose()}
          />
        </div>
        <form onSubmit={handleSubmit(onSubmit)} className="mt-4">
          <Input
            type="text"
            placeholder="Your name"
            {...register("name")}
            className="px-2 py-2 w-full border-1 border-[#ccc] my-3"
          />

          {errors.name && (
            <p className="text-red-500 text-sm">{errors.name.message}</p>
          )}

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

          <div className="flex space-x-2">
            <Input type="checkbox" {...register("agree")} className="h-8" />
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
            className="text-white mt-4 w-full rounded-sm text-lg"
            disabled={loading}
          >
            {loading ? "Loading..." : "Create account"}
          </Button>
        </form>

        <p className="mt-8 text-[#747474]">
          Already have an account?{" "}
          <span
            className="text-[tomato] cursor-pointer hover:underline"
            onClick={() => onSwitchAuth("login")}
          >
            Login here
          </span>
        </p>
      </div>
    </div>
  );
};

export default SignUp;
