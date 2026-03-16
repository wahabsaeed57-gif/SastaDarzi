import TipBar from "./TipBar";
import { Outlet } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";
import React from "react";

const Layout = () => {
  return (
    <>
      <div className="min-h-screen flex flex-col">
        <TipBar />
        <Navbar />
        <main className="flex-grow">
          <Outlet />
        </main>
        <Footer className="mt-auto" />
      </div>
    </>
  );
};

export default Layout;
