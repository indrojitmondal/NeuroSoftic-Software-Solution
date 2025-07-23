import {
    createBrowserRouter,
    RouterProvider,
  } from "react-router";
import Root from "../layouts/Root/Root";
import Home from "../pages/Home/Home";
import About from "../pages/About/About/About";
import Services from "../pages/Services/Services";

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

        },
        {
          path: '/services',
          element: <Services></Services>
        }
      ]
    },
  ]);