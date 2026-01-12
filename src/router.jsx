import { createBrowserRouter } from "react-router-dom";
// import Landing from "./pages/Landing";
import Login from "./pages/Auth/Login";
import Register from "./pages/Auth/Register";
import DashboardLayout from "./layouts/DashboardLayout";
import DashboardHome from "./pages/DashboardHome";
import Profile from "./pages/Profile";
import AuthLayout from "./layouts/AuthLayout";
import ErrorPage from "./pages/ErrorPage";
import { requireAuth } from "./utils/auth";
import UsersPage from "./pages/UsersPage";
import DirectoryView from "./pages/DirectoryView";

// {
//     path: "/",
//     element: <Landing />,
//     errorElement: <ErrorPage />,
//   },

export const router = createBrowserRouter([
  // {
  //   path: "/",
  //   element: <DirectoryView />,
  // },
  // {
  //   path: "/login",
  //   element: <Login />,
  //   errorElement: <ErrorPage />,
  // },
  // {
  //   path: "/register",
  //   element: <Register />,
  //   errorElement: <ErrorPage />,
  // },
  // {
  //   path: "/users",
  //   element: <UsersPage />,
  // },
  // {
  //   path: "/directory/:dirId",
  //   element: <DirectoryView />,
  // },
  {
    path: "/",
    element: <DashboardLayout />, // layout wrapper
    children: [
      {
        index: true, // default child at "/"
        element: <DirectoryView />, // renders inside layout
      },
      {
        path: "directory/:dirId",
        element: <DirectoryView />, // also inside layout
      },
      {
        path: "users",
        element: <UsersPage />, // also inside layout
      },
    ],
  },
  {
    path: "/login",
    element: <Login />,
    errorElement: <ErrorPage />,
  },
  {
    path: "/register",
    element: <Register />,
    errorElement: <ErrorPage />,
  },
  {
    element: <AuthLayout />,
    errorElement: <ErrorPage />, // 🔐 auth errors land here
    children: [
      {
        path: "/dashboard",
        loader: requireAuth, // loader
        element: <DashboardLayout />,
        errorElement: <ErrorPage />, // dashboard-specific
        children: [
          { index: true, element: <DashboardHome /> },
          { path: "profile", element: <Profile /> },
        ],
      },
    ],
  },
]);
