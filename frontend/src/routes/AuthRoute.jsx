import { useSelector } from "react-redux";
import { Navigate } from "react-router";

function AuthRoute({ children }) {
  const token = useSelector((state) => state.auth.token);
  if (!token) {
    <Navigate to="/login" replace />;
  }
  return children;
}

export default AuthRoute;
