import { Navigate } from "react-router-dom";
import { getToken, getUser } from "../utils/auth";

// <ProtectedRoutes>            -> sirf login user
// <ProtectedRoutes role="admin"> -> sirf admin
const ProtectedRoutes = ({ children, role }) => {
  const token = getToken();
  const user = getUser();

  const isLoggedin = token && user;
  const checkRole = role ? user?.role === role : true;

  if (!isLoggedin) return <Navigate to="/login" replace />;
  if (!checkRole) return <Navigate to="/" replace />;

  return children;
};

export default ProtectedRoutes;
