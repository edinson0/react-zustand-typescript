import { Navigate, Outlet } from "react-router-dom";
import useAuthStore from "../store/auth";

interface Props {
    isAllowed?: boolean;
    children?: React.ReactNode;
}

const ProtectedRoute = ({isAllowed, children}: Props) => {
  const token = useAuthStore(state => state.token);
  
  const hasAccess = isAllowed !== undefined ? isAllowed : !!token;
  
  if (!hasAccess) {
    return <Navigate to='/login' replace />;
  }

  return children ? <>{children}</> : <Outlet />;
}

export default ProtectedRoute;