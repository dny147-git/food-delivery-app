import OrderItem from "./OrderItem"

const OrderCard = ({ order }) => {
  const total = order.items.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  )

  return (
    <div className="border rounded-xl p-4 md:p-6 shadow-sm bg-white flex flex-col">
      <h2 className="font-semibold text-lg md:text-xl mb-4">
        Order #{order._id.slice(-6)} -{" "}
        <span className={order.payment ? "text-green-600" : "text-yellow-600"}>
          {order.payment ? "Paid" : "Pending"}
        </span>
      </h2>

      <div className="flex flex-col gap-4 flex-1">
        {order.items.map((item, i) => (
          <OrderItem key={i} item={item} status={order.status} />
        ))}
      </div>

      <div className="text-right mt-6 font-bold text-base md:text-lg">
        Total: ${total}
      </div>
    </div>
  )
}

export default OrderCard
