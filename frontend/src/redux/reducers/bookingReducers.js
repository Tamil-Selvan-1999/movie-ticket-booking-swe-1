import {
  BOOKING_CREATE_REQUEST,
  BOOKING_CREATE_SUCCESS,
  BOOKING_CREATE_FAIL,
  BOOKING_MY_LIST_REQUEST,
  BOOKING_MY_LIST_SUCCESS,
  BOOKING_MY_LIST_FAIL,
  BOOKING_CANCEL_REQUEST,
  BOOKING_CANCEL_SUCCESS,
  BOOKING_CANCEL_FAIL,
  BOOKING_ADMIN_LIST_REQUEST,
  BOOKING_ADMIN_LIST_SUCCESS,
  BOOKING_ADMIN_LIST_FAIL,
  BOOKING_ADMIN_UPDATE_REQUEST,
  BOOKING_ADMIN_UPDATE_SUCCESS,
  BOOKING_ADMIN_UPDATE_FAIL,
} from '../constants/bookingConstants';

export const bookingCreateReducer = (state = {}, action) => {
  switch (action.type) {
    case BOOKING_CREATE_REQUEST:
      return { loading: true };
    case BOOKING_CREATE_SUCCESS:
      return { loading: false, success: true, booking: action.payload };
    case BOOKING_CREATE_FAIL:
      return { loading: false, error: action.payload };
    default:
      return state;
  }
};

export const myBookingsReducer = (state = { bookings: [] }, action) => {
  switch (action.type) {
    case BOOKING_MY_LIST_REQUEST:
      return { loading: true, bookings: [] };
    case BOOKING_MY_LIST_SUCCESS:
      return { loading: false, bookings: action.payload };
    case BOOKING_MY_LIST_FAIL:
      return { loading: false, error: action.payload, bookings: [] };
    case BOOKING_CANCEL_REQUEST:
      return { ...state, cancelling: true };
    case BOOKING_CANCEL_SUCCESS:
      return { ...state, cancelling: false };
    case BOOKING_CANCEL_FAIL:
      return { ...state, cancelling: false, error: action.payload };
    default:
      return state;
  }
};

export const adminBookingsReducer = (state = { bookings: [] }, action) => {
  switch (action.type) {
    case BOOKING_ADMIN_LIST_REQUEST:
      return { loading: true, bookings: [] };
    case BOOKING_ADMIN_LIST_SUCCESS:
      return { loading: false, bookings: action.payload };
    case BOOKING_ADMIN_LIST_FAIL:
      return { loading: false, error: action.payload, bookings: [] };
    case BOOKING_ADMIN_UPDATE_REQUEST:
      return { ...state, updating: true };
    case BOOKING_ADMIN_UPDATE_SUCCESS:
      return { ...state, updating: false };
    case BOOKING_ADMIN_UPDATE_FAIL:
      return { ...state, updating: false, error: action.payload };
    default:
      return state;
  }
};
