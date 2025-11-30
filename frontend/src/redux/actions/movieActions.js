import api from '../../utils/axios';
import {
  MOVIE_LIST_REQUEST,
  MOVIE_LIST_SUCCESS,
  MOVIE_LIST_FAIL,
  MOVIE_DETAILS_REQUEST,
  MOVIE_DETAILS_SUCCESS,
  MOVIE_DETAILS_FAIL,
} from '../constants/movieConstants';

export const listMovies = (params = {}) => async (dispatch) => {
  try {
    dispatch({ type: MOVIE_LIST_REQUEST });
    const query = new URLSearchParams(params).toString();
    const { data } = await api.get(`/movies${query ? `?${query}` : ''}`);
    dispatch({ type: MOVIE_LIST_SUCCESS, payload: { movies: data, page: 1, pages: 1, count: data.length } });
  } catch (error) {
    dispatch({ type: MOVIE_LIST_FAIL, payload: error.response?.data?.message || error.message });
  }
};

export const getMovieDetails = (id) => async (dispatch) => {
  try {
    dispatch({ type: MOVIE_DETAILS_REQUEST });
    const { data } = await api.get(`/movies/${id}`);
    dispatch({ type: MOVIE_DETAILS_SUCCESS, payload: data });
  } catch (error) {
    dispatch({ type: MOVIE_DETAILS_FAIL, payload: error.response?.data?.message || error.message });
  }
};
