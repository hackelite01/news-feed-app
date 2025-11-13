import { Navigate, Outlet } from "react-router-dom";
import { isAuthenticated, isTokenExpired } from "./utils";

const PrivateRoutes = ({ children, ...rest }) => {
  const userToken = window.localStorage.getItem("token");
  
  // Check if token exists and is not expired
  if (!isAuthenticated()) {
    return <Navigate to="/login" />;
  }
  
  // If token is expired, clear it and redirect to login
  if (isTokenExpired()) {
    window.localStorage.removeItem("token");
    return <Navigate to="/login" />;
  }
  
  return <Outlet />;
};

export default PrivateRoutes;
