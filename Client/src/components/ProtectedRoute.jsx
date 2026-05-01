import { Navigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContent";
import AuthLoader from "./AuthLoader";

const ProtectedRoute = ({ children }) => {
  const { isAuth } = useAuth();

  if (isAuth === null) {
    return <AuthLoader />;
  }

  if (isAuth === false) {
    return <Navigate to={"/login"} />;
  }

  return <>{children}</>;
};

export default ProtectedRoute;
