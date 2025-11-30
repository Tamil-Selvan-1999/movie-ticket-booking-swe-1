import React, { useEffect, useState } from 'react';
import { Navigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { getUserDetails } from '../redux/actions/userActions';
import jwtDecode from 'jwt-decode';

const AdminRoute = ({ children }) => {
  const [isValidToken, setIsValidToken] = useState(true);
  const dispatch = useDispatch();
  const userLogin = useSelector((state) => state.userLogin);
  const { userInfo } = userLogin;

  useEffect(() => {
    // Check for token in localStorage on component mount
    const userInfoFromStorage = localStorage.getItem('userInfo')
      ? JSON.parse(localStorage.getItem('userInfo'))
      : null;

    if (userInfoFromStorage && userInfoFromStorage.token) {
      try {
        // Decode token to check expiration
        const decodedToken = jwtDecode(userInfoFromStorage.token);
        const currentTime = Date.now() / 1000;
        
        if (decodedToken.exp < currentTime) {
          // Token expired
          localStorage.removeItem('userInfo');
          setIsValidToken(false);
          return;
        }
        
        // If we have userInfo in Redux, check if it matches the stored token
        if (userInfo && userInfo._id !== decodedToken.id) {
          dispatch(getUserDetails());
        }
      } catch (error) {
        console.error('Error decoding token:', error);
        localStorage.removeItem('userInfo');
        setIsValidToken(false);
      }
    } else if (!userInfo) {
      setIsValidToken(false);
    }
  }, [dispatch, userInfo]);

  if (!isValidToken || !userInfo) {
    return <Navigate to="/login" state={{ from: window.location.pathname }} />;
  }

  if (userInfo.role !== 'admin') {
    return <Navigate to="/" />;
  }

  return children;
};

export default AdminRoute;
