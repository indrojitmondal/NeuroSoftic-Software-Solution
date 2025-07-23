import {
    createBrowserRouter,
    RouterProvider,
  } from "react-router";
import Root from "../layouts/Root/Root";
import Home from "../pages/Home/Home";
import About from "../pages/About/About/About";

export const router = createBrowserRouter([
    {
      path: "/",
      element: <Root></Root>,
      children: [
        {
            path: '',
            element: <Home></Home>
        },
        {
          path: '/about-us',
          element: <About></About>

        }
      ]
    },
  ]);