import React, { useEffect, useState } from 'react';
import { Link as RouterLink } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import {
  Container,
  Typography,
  Box,
  Button,
  Grid,
  Card,
  CardMedia,
  CardContent,
  CardActions,
  CardActionArea,
  useMediaQuery,
  useTheme,
  Paper,
  Chip,
  LinearProgress,
} from '@mui/material';
import { Movie, LocalMovies, Star, CalendarToday } from '@mui/icons-material';
import { listMovies } from '../redux/actions/movieActions';
import Message from '../components/Message';
import Meta from '../components/Meta';

const HomePage = () => {
  const dispatch = useDispatch();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  
  const [featuredMovies, setFeaturedMovies] = useState([]);
  const [upcomingMovies, setUpcomingMovies] = useState([]);

  const movieList = useSelector((state) => state.movieList);
  const { loading, error, movies } = movieList;

  useEffect(() => {
    dispatch(listMovies());
  }, [dispatch]);

  useEffect(() => {
    if (movies && movies.length > 0) {
      // Get 3 featured movies (you can implement your own logic for featured)
      setFeaturedMovies(movies.slice(0, 3));
      // Get upcoming movies (filter by release date)
      const upcoming = movies
        .filter((movie) => new Date(movie.releaseDate) > new Date())
        .sort((a, b) => new Date(a.releaseDate) - new Date(b.releaseDate))
        .slice(0, 4);
      setUpcomingMovies(upcoming);
    }
  }, [movies]);

  return (
    <>
      <Meta />
      {/* Hero Section */}
      <Box
        sx={{
          bgcolor: 'primary.main',
          color: 'primary.contrastText',
          pt: 8,
          pb: 6,
          mb: 4,
        }}
      >
        <Container maxWidth="lg">
          <Typography
            component="h1"
            variant={isMobile ? 'h4' : 'h2'}
            align="center"
            gutterBottom
            sx={{ fontWeight: 'bold' }}
          >
            Book Your Movie Tickets Online
          </Typography>
          <Typography
            variant={isMobile ? 'subtitle1' : 'h6'}
            align="center"
            paragraph
            sx={{ mb: 4 }}
          >
            Discover the latest movies, book tickets, and enjoy a great cinema experience
          </Typography>
          <Box sx={{ textAlign: 'center' }}>
            <Button
              component={RouterLink}
              to="/movies"
              variant="contained"
              color="secondary"
              size="large"
              sx={{ mr: 2, mb: 2 }}
              startIcon={<Movie />}
            >
              Browse Movies
            </Button>
            <Button
              component={RouterLink}
              to="/register"
              variant="outlined"
              color="inherit"
              size="large"
              sx={{ mb: 2 }}
            >
              Sign Up Now
            </Button>
          </Box>
        </Container>
      </Box>

      <Container maxWidth="lg">
        {/* Featured Movies */}
        <Box sx={{ mb: 6 }}>
          <Box
            sx={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              mb: 3,
            }}
          >
            <Typography variant="h5" component="h2" sx={{ fontWeight: 'bold' }}>
              <Star color="primary" sx={{ verticalAlign: 'middle', mr: 1 }} />
              Featured Movies
            </Typography>
            <Button
              component={RouterLink}
              to="/movies"
              color="primary"
              endIcon={<LocalMovies />}
            >
              View All
            </Button>
          </Box>

          {loading ? (
            <LinearProgress />
          ) : error ? (
            <Message severity="error">{error}</Message>
          ) : (
            <Grid container spacing={3}>
              {featuredMovies.map((movie) => (
                <Grid item key={movie._id} xs={12} sm={6} md={4}>
                  <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
                    <CardActionArea component={RouterLink} to={`/movie/${movie._id}`}>
                      <CardMedia
                        component="img"
                        height="400"
                        image={movie.poster || '/images/no-poster.jpg'}
                        alt={movie.title}
                        sx={{
                          objectFit: 'cover',
                          '&:hover': {
                            opacity: 0.9,
                          },
                        }}
                      />
                      <CardContent>
                        <Typography gutterBottom variant="h6" component="h3" noWrap>
                          {movie.title}
                        </Typography>
                        <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                          <Chip
                            size="small"
                            label={movie.genre[0]}
                            color="primary"
                            variant="outlined"
                            sx={{ mr: 1 }}
                          />
                          <Typography variant="body2" color="text.secondary">
                            {movie.duration} min
                          </Typography>
                        </Box>
                        <Box sx={{ display: 'flex', alignItems: 'center' }}>
                          <CalendarToday
                            fontSize="small"
                            color="action"
                            sx={{ mr: 0.5 }}
                          />
                          <Typography variant="body2" color="text.secondary">
                            {new Date(movie.releaseDate).toLocaleDateString()}
                          </Typography>
                        </Box>
                      </CardContent>
                    </CardActionArea>
                    <CardActions sx={{ mt: 'auto', p: 2 }}>
                      <Button
                        component={RouterLink}
                        to={`/movie/${movie._id}`}
                        size="small"
                        color="primary"
                        variant="contained"
                        fullWidth
                      >
                        Book Now
                      </Button>
                    </CardActions>
                  </Card>
                </Grid>
              ))}
            </Grid>
          )}
        </Box>

        {/* Upcoming Movies */}
        {upcomingMovies.length > 0 && (
          <Box sx={{ mb: 6 }}>
            <Box
              sx={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                mb: 3,
              }}
            >
              <Typography variant="h5" component="h2" sx={{ fontWeight: 'bold' }}>
                <CalendarToday color="primary" sx={{ verticalAlign: 'middle', mr: 1 }} />
                Coming Soon
              </Typography>
              <Button
                component={RouterLink}
                to="/movies?filter=upcoming"
                color="primary"
                endIcon={<LocalMovies />}
              >
                View All
              </Button>
            </Box>

            <Grid container spacing={3}>
              {upcomingMovies.map((movie) => (
                <Grid item key={movie._id} xs={6} sm={4} md={3}>
                  <Card>
                    <CardActionArea component={RouterLink} to={`/movie/${movie._id}`}>
                      <CardMedia
                        component="img"
                        height="300"
                        image={movie.poster || '/images/no-poster.jpg'}
                        alt={movie.title}
                        sx={{
                          opacity: 0.7,
                          '&:hover': {
                            opacity: 0.9,
                          },
                        }}
                      />
                      <CardContent>
                        <Typography variant="subtitle2" noWrap>
                          {movie.title}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          {new Date(movie.releaseDate).toLocaleDateString()}
                        </Typography>
                      </CardContent>
                    </CardActionArea>
                  </Card>
                </Grid>
              ))}
            </Grid>
          </Box>
        )}

        {/* Why Choose Us */}
        <Paper elevation={0} sx={{ p: 4, mb: 6, bgcolor: 'grey.100' }}>
          <Typography
            variant="h5"
            component="h2"
            align="center"
            gutterBottom
            sx={{ fontWeight: 'bold', mb: 4 }}
          >
            Why Choose Us
          </Typography>
          <Grid container spacing={4}>
            {[
              {
                icon: <Movie color="primary" sx={{ fontSize: 40, mb: 2 }} />,
                title: 'Wide Selection',
                description: 'Choose from a wide range of movies across different genres.',
              },
              {
                icon: <LocalMovies color="primary" sx={{ fontSize: 40, mb: 2 }} />,
                title: 'Easy Booking',
                description: 'Book your tickets in just a few clicks from the comfort of your home.',
              },
              {
                icon: <Star color="primary" sx={{ fontSize: 40, mb: 2 }} />,
                title: 'Best Experience',
                description: 'Enjoy the best cinema experience with high-quality picture and sound.',
              },
            ].map((feature, index) => (
              <Grid item xs={12} md={4} key={index} sx={{ textAlign: 'center' }}>
                {feature.icon}
                <Typography variant="h6" gutterBottom>
                  {feature.title}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {feature.description}
                </Typography>
              </Grid>
            ))}
          </Grid>
        </Paper>
      </Container>
    </>
  );
};

export default HomePage;
