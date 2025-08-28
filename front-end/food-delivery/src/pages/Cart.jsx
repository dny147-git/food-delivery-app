import { useSelector } from "react-redux"
import CartTable from "../components/Cart/CartTable"
import CartTotal from "../components/Cart/CartTotal"

const Cart = () => {
  const cart = useSelector((state) => state.cart)
  return (
    <div className="my-[120px]">
      <CartTable />
      {cart.items.length > 0 && <CartTotal cart={cart} />}
    </div>
  )
}

export default Cart
