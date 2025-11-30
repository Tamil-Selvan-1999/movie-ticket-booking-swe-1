import jwtDecode from 'jwt-decode';
import api from '../../utils/axios';
import {
  USER_LOGIN_REQUEST,
  USER_LOGIN_SUCCESS,
  USER_LOGIN_FAIL,
  USER_LOGOUT,
  USER_REGISTER_REQUEST,
  USER_REGISTER_SUCCESS,
  USER_REGISTER_FAIL,
  USER_DETAILS_REQUEST,
  USER_DETAILS_SUCCESS,
  USER_DETAILS_FAIL,
} from '../constants/userConstants';

// Login action with token expiration handling
export const login = (email, password) => async (dispatch) => {
  try {
    dispatch({ type: USER_LOGIN_REQUEST });

    const { data } = await api.post('/auth/login', { email, password });

    // Decode token to check expiration
    const decodedToken = jwtDecode(data.token);
    const userData = {
      ...data,
      tokenExpiration: decodedToken.exp * 1000, // Convert to milliseconds
    };

    dispatch({
      type: USER_LOGIN_SUCCESS,
      payload: userData,
    });

    localStorage.setItem('userInfo', JSON.stringify(userData));
    return userData;
  } catch (error) {
    dispatch({
      type: USER_LOGIN_FAIL,
      payload: error.response?.data?.message || error.message,
    });
    throw error;
  }
};

// Check authentication status
export const checkAuthStatus = () => async (dispatch, getState) => {
  try {
    const { userLogin: { userInfo } } = getState();
    const userInfoFromStorage = JSON.parse(localStorage.getItem('userInfo'));

    if (!userInfoFromStorage?.token) {
      return { isAuthenticated: false };
    }

    // Check if token is expired
    const currentTime = Date.now();
    if (userInfoFromStorage.tokenExpiration < currentTime) {
      dispatch(logout());
      return { isAuthenticated: false };
    }

    // If we have a valid token but no user info in Redux, fetch it
    if (!userInfo && userInfoFromStorage.token) {
      await dispatch(getUserDetails());
    }

    return { isAuthenticated: true };
  } catch (error) {
    console.error('Auth check failed:', error);
    dispatch(logout());
    return { isAuthenticated: false };
  }
};

// Get user details (profile)
export const getUserDetails = () => async (dispatch, getState) => {
  try {
    dispatch({ type: USER_DETAILS_REQUEST });

    const { data } = await api.get('/auth/profile');
    
    // Update the stored user info with fresh data
    const userInfo = JSON.parse(localStorage.getItem('userInfo'));
    if (userInfo) {
      localStorage.setItem('userInfo', JSON.stringify({
        ...userInfo,
        ...data
      }));
    }
    
    dispatch({ 
      type: USER_DETAILS_SUCCESS, 
      payload: data 
    });
    
    return data;
  } catch (error) {
    dispatch({
      type: USER_DETAILS_FAIL,
      payload: error.response?.data?.message || error.message,
    });
    
    // If we get a 401, it means the token is invalid
    if (error.response?.status === 401) {
      dispatch(logout());
    }
    
    throw error;
  }
};

// Logout action
export const logout = () => (dispatch) => {
  // Clear all authentication related data
  localStorage.removeItem('userInfo');
  // Clear any other auth-related items if they exist
  ['token', 'user', 'tokenExpiration'].forEach(item => {
    localStorage.removeItem(item);
  });
  
  dispatch({ type: USER_LOGOUT });
  
  // Optional: Redirect to login page if not already there
  if (window.location.pathname !== '/login') {
    window.location.href = '/login';
  }
};

// Register action
export const register = (username, email, password, confirmPassword) => async (
  dispatch
) => {
  try {
    dispatch({ type: USER_REGISTER_REQUEST });

    const config = {
      headers: {
        'Content-Type': 'application/json',
      },
    };

    const { data } = await api.post(
      '/auth/register',
      { username, email, password, confirmPassword },
      config
    );

    dispatch({
      type: USER_REGISTER_SUCCESS,
      payload: data,
    });

    dispatch({
      type: USER_LOGIN_SUCCESS,
      payload: data,
    });

    localStorage.setItem('userInfo', JSON.stringify(data));
  } catch (error) {
    dispatch({
      type: USER_REGISTER_FAIL,
      payload:
        error.response && error.response.data.message
          ? error.response.data.message
          : error.message,
    });
  }
};
