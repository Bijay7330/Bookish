import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/authProvider';  // use your auth context

const PublicRoute = ({ children }) => {
  const { authUser } = useAuth();  // ← use authUser from context, not localStorage

  if (authUser) {
    return <Navigate to="/Home" replace />;  // ← /Home matches your route
  }

  return children;
};

export default PublicRoute;