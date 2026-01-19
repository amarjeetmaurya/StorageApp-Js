import PublicOnlyRoute from "../components/PublicOnlyRoute";
import Login from "../pages/AuthPage/Login";
import Register from "../pages/AuthPage/Register";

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
