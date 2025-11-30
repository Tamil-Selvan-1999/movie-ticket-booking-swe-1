import api from '../../utils/axios';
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

export const createBooking = (payload) => async (dispatch) => {
  try {
    dispatch({ type: BOOKING_CREATE_REQUEST });
    const { data } = await api.post('/bookings', payload);
    dispatch({ type: BOOKING_CREATE_SUCCESS, payload: data });
  } catch (error) {
    dispatch({ type: BOOKING_CREATE_FAIL, payload: error.response?.data?.message || error.message });
  }
};

export const listMyBookings = () => async (dispatch) => {
  try {
    dispatch({ type: BOOKING_MY_LIST_REQUEST });
    const { data } = await api.get('/bookings/mybookings');
    dispatch({ type: BOOKING_MY_LIST_SUCCESS, payload: data });
  } catch (error) {
    dispatch({ type: BOOKING_MY_LIST_FAIL, payload: error.response?.data?.message || error.message });
  }
};

export const cancelBooking = (id) => async (dispatch) => {
  try {
    dispatch({ type: BOOKING_CANCEL_REQUEST });
    await api.put(`/bookings/${id}/cancel`);
    dispatch({ type: BOOKING_CANCEL_SUCCESS, payload: id });
    dispatch(listMyBookings());
  } catch (error) {
    dispatch({ type: BOOKING_CANCEL_FAIL, payload: error.response?.data?.message || error.message });
  }
};

export const adminListBookings = () => async (dispatch) => {
  try {
    dispatch({ type: BOOKING_ADMIN_LIST_REQUEST });
    const { data } = await api.get('/bookings');
    dispatch({ type: BOOKING_ADMIN_LIST_SUCCESS, payload: data });
  } catch (error) {
    dispatch({ type: BOOKING_ADMIN_LIST_FAIL, payload: error.response?.data?.message || error.message });
  }
};

export const adminUpdateBooking = (id, updates) => async (dispatch) => {
  try {
    dispatch({ type: BOOKING_ADMIN_UPDATE_REQUEST });
    const { data } = await api.put(`/bookings/${id}`, updates);
    dispatch({ type: BOOKING_ADMIN_UPDATE_SUCCESS, payload: data });
    dispatch(adminListBookings());
  } catch (error) {
    dispatch({ type: BOOKING_ADMIN_UPDATE_FAIL, payload: error.response?.data?.message || error.message });
  }
};
