import React from "react";
import Nav from "../features/shared/component/nav.jsx";
import { Outlet } from "react-router-dom";

const Applayout = () => {
  return (
    <div className="min-h-screen bg-[#F7F4EE]">
      <Nav />
      <main className="min-h-screen bg-[#F7F4EE]">
        <Outlet />
      </main>
    </div>
  );
};

export default Applayout;