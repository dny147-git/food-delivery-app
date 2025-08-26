import React from "react";
import Header from "../components/Admin/Header";
import SideBar from "../components/Admin/SideBar/SideBar";
import { Outlet } from "react-router-dom";
import { ToastContainer } from "react-toastify";
const AdminLayout = () => {
  return (
    <div className="h-screen flex flex-col">
      <Header />
      <div className="flex flex-1">
        <SideBar />
        <div className="flex-1 overflow-auto">
          <Outlet />
          <ToastContainer />
        </div>
      </div>
    </div>
  );
};

export default AdminLayout;
