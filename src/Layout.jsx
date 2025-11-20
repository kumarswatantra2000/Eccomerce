import { ToastContainer } from "react-toastify";
import Footer from "./components/Footer";
import Navbar from "./components/Navbar";
import { Outlet } from "react-router";

const Layout = () => {
  return (
    <>
    <ToastContainer/>
      <Navbar />
      <Outlet />
      <Footer />
    </>
  );
};

export default Layout;
