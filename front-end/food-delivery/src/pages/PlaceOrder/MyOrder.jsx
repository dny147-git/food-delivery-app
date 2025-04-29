import OrderItem from "../../components/Order/OrderItem"
const dummyData = [
  {
    description: "Greek salad x2, Peri Peri Rolls x3",
    total: 65,
    quantity: 2,
    status: "Food Processing",
  },
]
const MyOrder = () => {
  return (
    <div className="px-46 py-[120px]">
      <h1 className="text-2xl font-bold">My Orders</h1>
      {dummyData.map((item, index) => (
        <OrderItem key={index} item={item} />
      ))}
    </div>
  )
}
export default MyOrder
