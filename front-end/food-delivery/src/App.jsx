import { createBrowserRouter, RouterProvider } from "react-router-dom"
import "./App.css"
import RootLayout from "./layouts/RootLayout"
import Home from "./pages/Home"
import Cart from "./pages/Cart"
import Order from "./pages/PlaceOrder/Order"
import MyOrder from "./pages/PlaceOrder/MyOrder"
import AdminLayout from "./layouts/AdminLayout"
import ListItem from "./pages/Admin/ListItem"
import AddItem from "./pages/Admin/AddItem"
import OrderManagement from "./pages/Admin/Order/OrderManagement"

const router = createBrowserRouter([
  {
    path: "/",
    element: <RootLayout />,
    children: [
      { index: true, element: <Home /> },
      { path: "cart", element: <Cart /> },
      { path: "order", element: <Order /> },
      { path: "myorders", element: <MyOrder /> },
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
