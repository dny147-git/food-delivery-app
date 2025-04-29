import { createBrowserRouter, RouterProvider } from "react-router-dom"
import "./App.css"
import RootLayout from "./layouts/RootLayout"
import Home from "./pages/Home"
import Cart from "./pages/Cart"
import Order from "./pages/Checkout/Order"

const router = createBrowserRouter([
  {
    path: "/",
    element: <RootLayout />,
    children: [
      { index: true, element: <Home /> },
      { path: "cart", element: <Cart /> },
      { path: "order", element: <Order /> },
    ],
  },
])
function App() {
  return <RouterProvider router={router} />
}

export default App
