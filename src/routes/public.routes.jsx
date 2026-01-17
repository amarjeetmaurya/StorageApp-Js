import PublicOnlyRoute from "../components/PublicOnlyRoute";
import Login from "../pages/Auth/Login";
import Register from "../pages/Auth/Register";

export const publicRoutes = [
  {
    path: "/login",
    element: <PublicOnlyRoute><Login /></PublicOnlyRoute>,
  },
  {
    path: "/register",
    element: <PublicOnlyRoute><Register /></PublicOnlyRoute>,
  },
];
