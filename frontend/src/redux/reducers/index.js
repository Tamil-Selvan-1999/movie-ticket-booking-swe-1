import { combineReducers } from 'redux';
import { userLoginReducer, userRegisterReducer } from './userReducers';
import { movieListReducer, movieDetailsReducer } from './movieReducers';
import { bookingCreateReducer, myBookingsReducer, adminBookingsReducer } from './bookingReducers';

export default combineReducers({
  userLogin: userLoginReducer,
  userRegister: userRegisterReducer,
  movieList: movieListReducer,
  movieDetails: movieDetailsReducer,
  bookingCreate: bookingCreateReducer,
  myBookings: myBookingsReducer,
  adminBookings: adminBookingsReducer,
});
