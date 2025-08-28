import { createBrowserRouter, RouterProvider } from "react-router-dom"
import "./App.css"
import AdminLayout from "./layouts/AdminLayout"
import RootLayout from "./layouts/RootLayout"
import AddItem from "./pages/Admin/AddItem"
import ListItem from "./pages/Admin/ListItem"
import OrderManagement from "./pages/Admin/Order/OrderManagement"
import Cart from "./pages/Cart"
import Home from "./pages/Home"
import MyOrder from "./pages/PlaceOrder/MyOrder"
import Order from "./pages/PlaceOrder/Order"
import Verify from "./pages/PlaceOrder/Verify"

const router = createBrowserRouter([
  {
    path: "/",
    element: <RootLayout />,
    children: [
      { index: true, element: <Home /> },
      { path: "cart", element: <Cart /> },
      { path: "order", element: <Order /> },
      { path: "myorders", element: <MyOrder /> },
      { path: "verify", element: <Verify /> },
    ],
  },
  {
    path: "/admin",
    element: <AdminLayout />,
    children: [
      { path: "list", element: <ListItem /> },
      { path: "add", element: <AddItem /> },
      { path: "orders", element: <OrderManagement /> },
    ],
  },
])

function App() {
  return <RouterProvider router={router} />
}

export default App
