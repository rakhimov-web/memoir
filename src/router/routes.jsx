import React from "react";
import { createBrowserRouter } from "react-router-dom";
import DashboardLayout from "../layouts/DashboardLayout";
import Home from "../pages/home/Home";
import About from "../pages/about/About";
import BlogPage from "../pages/blog/BlogPage";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <DashboardLayout />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: "about",
        element: <About />,
      },
      {
        path: "insights",
        element: <BlogPage />,
      },
    ],
  },
]);
