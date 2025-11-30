import { createStore, combineReducers, applyMiddleware, compose } from 'redux';
import thunk from 'redux-thunk';

// Import reducers
import {
  userLoginReducer,
  userRegisterReducer,
} from './reducers/userReducers';

import {
  movieListReducer,
  movieDetailsReducer,
} from './reducers/movieReducers';

import {
  bookingCreateReducer,
  myBookingsReducer,
  adminBookingsReducer
} from './reducers/bookingReducers';

const reducer = combineReducers({
  // User related reducers
  userLogin: userLoginReducer,
  userRegister: userRegisterReducer,
  
  // Movie related reducers
  movieList: movieListReducer,
  movieDetails: movieDetailsReducer,
  
  // Booking related reducers
  bookingCreate: bookingCreateReducer,
  myBookings: myBookingsReducer,
  adminBookings: adminBookingsReducer
});

// Get user info from localStorage if it exists
const userInfoFromStorage = localStorage.getItem('userInfo')
  ? JSON.parse(localStorage.getItem('userInfo'))
  : null;

const initialState = {
  userLogin: { 
    userInfo: userInfoFromStorage,
    loading: false,
    error: null
  },
};

// Configure middleware
const middleware = [thunk];

// Create the Redux store with middleware and dev tools
const composeEnhancers = window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__ || compose;

const store = createStore(
  reducer,
  initialState,
  composeEnhancers(
    applyMiddleware(...middleware)
  )
);

export default store;
