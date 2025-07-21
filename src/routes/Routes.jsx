import {
    createBrowserRouter,
    RouterProvider,
  } from "react-router";
import Root from "../layouts/Root/Root";

export const router = createBrowserRouter([
    {
      path: "/",
      element: <Root></Root>,
    },
  ]);