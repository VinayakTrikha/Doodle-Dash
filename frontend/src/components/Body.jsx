import { Outlet } from "react-router";


const Body = ({children}) => {
  return (
    <>
      <Outlet />
    </>
  );
};

export default Body;
