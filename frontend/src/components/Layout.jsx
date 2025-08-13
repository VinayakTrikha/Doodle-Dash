import Header from "./Header";
import Body from "./Body";
import { Outlet } from "react-router";

const Layout = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-blue-100 via-purple-100 to-pink-100">
      <Header />
      <Body />
    </div>
  );
};

export default Layout;
