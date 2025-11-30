import api from '../../utils/axios';
import {
  MOVIE_LIST_REQUEST,
  MOVIE_LIST_SUCCESS,
  MOVIE_LIST_FAIL,
  MOVIE_DETAILS_REQUEST,
  MOVIE_DETAILS_SUCCESS,
  MOVIE_DETAILS_FAIL,
  MOVIE_CREATE_REQUEST,
  MOVIE_CREATE_SUCCESS,
  MOVIE_CREATE_FAIL,
  MOVIE_CREATE_RESET,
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

export const createMovie = (movieData, navigate) => async (dispatch, getState) => {
  try {
    dispatch({ type: MOVIE_CREATE_REQUEST });

    const { data } = await api.post('/movies', movieData);
    
    dispatch({ 
      type: MOVIE_CREATE_SUCCESS, 
      payload: data 
    });
    
    // Reset the create state after successful creation
    dispatch({ type: MOVIE_CREATE_RESET });
    
    // Redirect to the movies list
    navigate('/admin/movies');
    
  } catch (error) {
    dispatch({ 
      type: MOVIE_CREATE_FAIL, 
      payload: error.response?.data?.message || error.message 
    });
    
    // Re-throw the error to be caught by the form
    throw error;
  }
};
