import React from "react"
import Header from "../components/Header"
import { Outlet } from "react-router-dom"
import Footer from "../components/Footer"
import { ToastContainer } from "react-toastify"
const RootLayout = () => {
  return (
    <>
      <Header />
      <main>
        {" "}
        <Outlet />
        <ToastContainer />
      </main>
      <Footer />
    </>
  )
}

export default RootLayout
