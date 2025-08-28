import { useMyOrders } from "../../hooks/useMyOrders"
import OrderItem from "../../components/Order/OrderItem"

const MyOrder = () => {
  const { orders, loading } = useMyOrders()

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <span className="animate-spin rounded-full h-8 w-8 border-4 border-gray-300 border-t-indigo-600"></span>
      </div>
    )
  }

  if (orders.length === 0) {
    return (
      <div className="px-4 sm:px-8 md:px-16 lg:px-32 py-10 md:py-20 text-center">
        <h1 className="text-2xl font-bold mb-4">My Orders</h1>
        <p className="text-gray-500">You don’t have any orders yet.</p>
      </div>
    )
  }

  return (
    <div className="px-4 sm:px-8 md:px-16 lg:px-32 py-10 md:py-20">
      <h1 className="text-2xl md:text-3xl font-bold mb-6 text-center md:text-left">
        My Orders
      </h1>

      {orders.map((order) => (
        <div
          key={order._id}
          className="border rounded-xl p-4 md:p-6 mb-6 shadow-sm bg-white"
        >
          <h2 className="font-semibold text-lg md:text-xl mb-3">
            Order #{order._id} -{" "}
            <span
              className={order.payment ? "text-green-600" : "text-yellow-600"}
            >
              {order.payment ? "Paid" : "Pending"}
            </span>
          </h2>

          <div className="flex flex-col gap-4">
            {order.items.map((item, i) => (
              <OrderItem key={i} item={item} status={order.status} />
            ))}
          </div>

          <div className="text-right mt-4 font-bold text-base md:text-lg">
            Total: $
            {order.items.reduce(
              (acc, item) => acc + item.price * item.quantity,
              0
            )}
          </div>
        </div>
      ))}
    </div>
  )
}

export default MyOrder
