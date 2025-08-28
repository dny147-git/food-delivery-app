import { yupResolver } from "@hookform/resolvers/yup"
import { useEffect, useState } from "react"
import { useForm } from "react-hook-form"
import { useSelector } from "react-redux"
import { useNavigate } from "react-router-dom"
import { toast } from "react-toastify"
import * as yup from "yup"
import CartTotal from "../../components/Cart/CartTotal"
import Input from "../../components/UI/Input"
import { useAuth } from "../../hooks/useAuth"
import { useOrder } from "../../hooks/useOrder"
const schema = yup.object().shape({
  firstName: yup.string().required("First name is required"),
  lastName: yup.string().required("Last name is required"),
  email: yup
    .string()
    .required("Email is required")
    .email("Invalid email format"),
  street: yup.string().required("Street is required"),
  city: yup.string().required("City is required"),
  state: yup.string().required("State is required"),
  zip: yup
    .string()
    .required("Zip code is required")
    .matches(/^[0-9]{4,6}$/, "Invalid zip code"),
  country: yup.string().required("Country is required"),
  phone: yup
    .string()
    .required("Phone number is required")
    .matches(/^[0-9]{9,11}$/, "Invalid phone number"),
})
const Order = () => {
  const cart = useSelector((state) => state.cart)
  const token = localStorage.getItem("token") || ""
  const { placeOrder } = useOrder(token)
  const navigate = useNavigate()
  const { me } = useAuth()
  const [user, setUser] = useState(null)
  useEffect(() => {
    if (!token) {
      toast.error("You must log in")
      navigate("/")
      return
    }
    const fetchMe = async () => {
      const res = await me(token)
      setUser(res)
      console.log(res)
    }
    fetchMe()
  }, [])
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
  })

  const onSubmit = async (data) => {
    const totalAmount = cart.items.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    )
    const orderData = {
      userId: user?._id,
      items: cart.items,
      amount: totalAmount,
      address: data,
    }
    await placeOrder(orderData)
  }
  return (
    <div className="py-30 px-48 w-full flex justify-between space-x-4">
      {/* left */}
      <div className="w-[40%]">
        <h1 className="text-3xl font-bold mb-8">Delivery Information</h1>
        <form className="mt-4" onSubmit={handleSubmit(onSubmit)}>
          <div className="w-full flex space-x-4 my-2">
            <div className="w-[50%]">
              <Input
                type="text"
                placeholder="First name"
                {...register("firstName")}
                className="text-lg w-full border border-[#ccc] px-2 py-2 rounded-sm"
              />
              {errors.firstName && (
                <p className="text-red-500 text-sm">
                  {errors.firstName.message}
                </p>
              )}
            </div>
            <div className="w-[50%]">
              <Input
                type="text"
                placeholder="Last name"
                {...register("lastName")}
                className="text-lg w-full border border-[#ccc] px-2 py-2 rounded-sm"
              />
              {errors.lastName && (
                <p className="text-red-500 text-sm">
                  {errors.lastName.message}
                </p>
              )}
            </div>
          </div>

          <Input
            type="email"
            placeholder="Email address"
            {...register("email")}
            className="w-full text-lg border border-[#ccc] px-2 py-2 rounded-sm my-2"
          />
          {errors.email && (
            <p className="text-red-500 text-sm">{errors.email.message}</p>
          )}

          <Input
            type="text"
            placeholder="Street"
            {...register("street")}
            className="w-full text-lg border border-[#ccc] px-2 py-2 rounded-sm my-2"
          />
          {errors.street && (
            <p className="text-red-500 text-sm">{errors.street.message}</p>
          )}

          <div className="w-full flex space-x-4 my-2">
            <div className="w-[50%]">
              <Input
                type="text"
                placeholder="City"
                {...register("city")}
                className="text-lg w-full border border-[#ccc] px-2 py-2 rounded-sm"
              />
              {errors.city && (
                <p className="text-red-500 text-sm">{errors.city.message}</p>
              )}
            </div>
            <div className="w-[50%]">
              <Input
                type="text"
                placeholder="State"
                {...register("state")}
                className="text-lg w-full border border-[#ccc] px-2 py-2 rounded-sm"
              />
              {errors.state && (
                <p className="text-red-500 text-sm">{errors.state.message}</p>
              )}
            </div>
          </div>

          <div className="w-full flex space-x-4 my-2">
            <div className="w-[50%]">
              <Input
                type="text"
                placeholder="Zip code"
                {...register("zip")}
                className="text-lg w-full border border-[#ccc] px-2 py-2 rounded-sm"
              />
              {errors.zip && (
                <p className="text-red-500 text-sm">{errors.zip.message}</p>
              )}
            </div>
            <div className="w-[50%]">
              <Input
                type="text"
                placeholder="Country"
                {...register("country")}
                className="text-lg w-full border border-[#ccc] px-2 py-2 rounded-sm"
              />
              {errors.country && (
                <p className="text-red-500 text-sm">{errors.country.message}</p>
              )}
            </div>
          </div>

          <Input
            type="text"
            placeholder="Phone"
            {...register("phone")}
            className="text-lg w-full border border-[#ccc] px-2 py-2 rounded-sm my-2"
          />
          {errors.phone && (
            <p className="text-red-500 text-sm">{errors.phone.message}</p>
          )}
        </form>
      </div>
      {/* right */}
      <div className="w-[45%]">
        <CartTotal
          cart={cart}
          buttonText="Proceed To Payment"
          showPromoCode={false}
          onSubmit={handleSubmit(onSubmit)}
        />
      </div>
    </div>
  )
}

export default Order
