import { createContext, useContext, useEffect, useState } from "react";
import PropTypes from "prop-types";
import { isAuthenticated } from "../api/authApi";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [isAuth, setIsAuth] = useState(null);
  const [user, setUser] = useState({});

  const checkAuthentication = async () => {
    try {
      const res = await isAuthenticated();
      if (res.success) {
        setIsAuth(true);
        setUser(res);
        // console.log(res);
      } else {
        setIsAuth(false);
      }
    } catch (error) {
      console.log("Error while checking Authentication: ", error);
    }
  };

  useEffect(() => {
    checkAuthentication();
  }, []);

  return (
    <AuthContext.Provider value={{ isAuth, user, setIsAuth }}>
      {children}
    </AuthContext.Provider>
  );
};

AuthProvider.propTypes = {
  children: PropTypes.node.isRequired,
};

export const useAuth = () => useContext(AuthContext);
