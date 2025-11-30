import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import {
  Box,
  Typography,
  Paper,
  Grid,
  Button,
  Chip,
  MenuItem,
  Select,
  InputLabel,
  FormControl,
  createTheme,
  ThemeProvider,
} from '@mui/material';
import Loader from '../components/Loader';
import Message from '../components/Message';
import { getMovieDetails } from '../redux/actions/movieActions';
import { createBooking } from '../redux/actions/bookingActions';

const theme = createTheme({
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          marginTop: '1rem',
          padding: '0.8rem 2rem',
          fontSize: '1rem',
          fontWeight: 600,
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: {
          margin: '0.5rem 0.5rem 0.5rem 0',
        },
      },
    },
  },
});

const MovieDetailsPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const { loading, error, movie } = useSelector((s) => s.movieDetails);
  const { userInfo } = useSelector((s) => s.userLogin);
  const [showTime, setShowTime] = useState('');
  const [seats, setSeats] = useState(1);

  useEffect(() => {
    dispatch(getMovieDetails(id));
  }, [dispatch, id]);

  useEffect(() => {
    if (movie?.showTimes?.length && !showTime) {
      setShowTime(movie.showTimes[0].time);
    }
  }, [movie, showTime]);

  const handleBook = () => {
    if (!userInfo) return navigate(`/login?redirect=/movie/${id}`);
    dispatch(createBooking({ movieId: id, showTime, seats }));
    navigate('/my-bookings');
  };

  if (error) return <Message severity="error">{error}</Message>;
  if (!movie) return null;

  return (
    <ThemeProvider theme={theme}>
      <Box sx={{ py: 4, px: 2 }}>
        {loading ? (
          <Loader />
        ) : (
          <Paper elevation={3} sx={{ p: 3, borderRadius: 2 }}>
            <Typography variant="h4" component="h1" gutterBottom>
              {movie.title}
            </Typography>
            <Grid container spacing={4}>
              <Grid item xs={12} md={4}>
                <Box
                  component="img"
                  src={movie.image}
                  alt={movie.title}
                  sx={{
                    width: '100%',
                    borderRadius: 2,
                    boxShadow: 3,
                    transition: 'transform 0.3s ease-in-out',
                    '&:hover': {
                      transform: 'scale(1.02)',
                    },
                  }}
                />
              </Grid>
              <Grid item xs={12} md={8}>
                <Typography variant="subtitle1" gutterBottom>
                  About
                </Typography>
                <Typography variant="body1" paragraph>
                  {movie.description}
                </Typography>
                <Box mb={2}>
                  {movie.genre?.map((g, i) => (
                    <Chip key={i} label={g} size="small" sx={{ marginRight: 1 }} />
                  ))}
                </Box>
                <Typography variant="body2">
                  Duration: {movie.duration} min
                </Typography>
                <Typography variant="body2">
                  Release: {new Date(movie.releaseDate).toLocaleDateString()}
                </Typography>
              </Grid>
              <Grid item xs={12} md={4}>
                <Paper sx={{ p: 2, borderRadius: 2 }}>
                  <Typography variant="subtitle1" gutterBottom>
                    Book Tickets
                  </Typography>
                  <FormControl fullWidth margin="normal">
                    <InputLabel>Show Time</InputLabel>
                    <Select 
                      value={showTime} 
                      onChange={(e) => setShowTime(e.target.value)} 
                      label="Show Time"
                    >
                      {movie.showTimes?.map((s) => (
                        <MenuItem key={s.time} value={s.time}>
                          {s.time} (available {s.availableSeats}/{s.totalSeats})
                        </MenuItem>
                      ))}
                    </Select>
                  </FormControl>
                  <FormControl fullWidth margin="normal">
                    <InputLabel>Seats</InputLabel>
                    <Select 
                      value={seats} 
                      onChange={(e) => setSeats(Number(e.target.value))} 
                      label="Seats"
                    >
                      {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((n) => (
                        <MenuItem key={n} value={n}>
                          {n}
                        </MenuItem>
                      ))}
                    </Select>
                  </FormControl>
                  <Box mt={2}>
                    <Button 
                      color="primary" 
                      variant="contained" 
                      fullWidth 
                      onClick={handleBook} 
                      disabled={!showTime}
                    >
                      Book Now
                    </Button>
                  </Box>
                </Paper>
              </Grid>
            </Grid>
          </Paper>
        )}
      </Box>
    </ThemeProvider>
  );
};

export default MovieDetailsPage;
