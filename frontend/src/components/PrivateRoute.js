import { useEffect, useState } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { checkAuthStatus } from '../redux/actions/userActions';

const PrivateRoute = ({ children }) => {
  const [isCheckingAuth, setIsCheckingAuth] = useState(true);
  const dispatch = useDispatch();
  const location = useLocation();
  const { userInfo } = useSelector((state) => state.userLogin);

  useEffect(() => {
    const verifyAuth = async () => {
      await dispatch(checkAuthStatus());
      setIsCheckingAuth(false);
    };
    
    verifyAuth();
  }, [dispatch]);

  if (isCheckingAuth) {
    return <div>Loading...</div>; // Consider using a proper loading spinner
  }

  if (!userInfo) {
    return <Navigate to="/login" state={{ from: location.pathname }} replace />;
  }

  return children;
};

export default PrivateRoute;
