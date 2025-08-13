import { createBrowserRouter, Navigate, RouterProvider } from "react-router";
import Layout from "./components/Layout";
import Home from "./components/Home";
import Lobby from "./components/Lobby";

const router = createBrowserRouter([
  {
    path: "",
    element: <Layout />,
    children: [
      { index: "/", element: <Navigate to="/home" replace/> },
      { path: "home", element: <Home /> },
      { path: "lobby", element: <Lobby /> },
    ],
  },
]);

const App = () => {
  return <RouterProvider router={router} />;
};

export default App;
