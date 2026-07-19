import React from "react";
import Layout from "./Layout/layout";
import Home from "./pages/Home";
import CreateTask from "./pages/CreateTask";
import Settings from "./pages/Settings";
import { createBrowserRouter, Router, RouterProvider } from "react-router-dom";

const App = () => {
  const router = createBrowserRouter([
    {
      path: "/",
      element: <Layout />,
      children: [
        {
          index: true,
          element: <Home />,
        },
        {
          path: "create",
          element: <CreateTask />,
        },
        {
          path: "settings",
          element: <Settings />,
        },
      ],
    },
  ]);
  return (
    <>
      <RouterProvider router={router} />
    </>
  );
};

export default App;
