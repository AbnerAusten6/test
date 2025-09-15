import React from "react";

import { Navigate, useRoutes } from "react-router-dom";

import Layout from "@/layout/layout";
import Error403 from "@/views/Error403";
import Error404 from "@/views/Error404";
import Login from "@/views/Login";
import Welcome from "@/views/Welcome";

const router = [
  {
    path: "/",
    element: <Navigate to={"/Welcome"}></Navigate>,
  },
  {
    path: "login",
    element: <Login />,
  },
  {
    path: "/",
    element: <Layout></Layout>,
    children: [
      {
        path: "/welcome",
        element: <Welcome></Welcome>,
      },
    ],
  },
  {
    path: "*",
    element: <Navigate to="/404"></Navigate>,
  },
  {
    path: "/404",
    element: <Error404></Error404>,
  },
  {
    path: "/403",
    element: <Error403></Error403>,
  },
];

export default function Router() {
  return useRoutes(router);
}
