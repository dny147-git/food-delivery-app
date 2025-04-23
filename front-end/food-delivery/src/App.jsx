import { createBrowserRouter, RouterProvider } from "react-router-dom"
import "./App.css"
import RootLayout from "./layouts/RootLayout"

const router = createBrowserRouter([{ path: "/", element: <RootLayout /> }])
function App() {
  return <RouterProvider router={router} />
}

export default App
