import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../utils/axios';
import { 
  Box, 
  Typography, 
  Paper, 
  Grid, 
  Button, 
  Card, 
  CardContent,
  CardMedia,
  CardActions,
  Chip,
  IconButton,
  useTheme,
  useMediaQuery,
  styled
} from '@mui/material';
import { 
  Add as AddIcon, 
  Edit as EditIcon, 
  Delete as DeleteIcon,
  Movie as MovieIcon
} from '@mui/icons-material';
import Loader from '../../components/Loader';
import Message from '../../components/Message';

const MovieCard = styled(Card)(({ theme }) => ({
  height: '100%',
  display: 'flex',
  flexDirection: 'column',
  transition: 'transform 0.2s, box-shadow 0.2s',
  '&:hover': {
    transform: 'translateY(-4px)',
    boxShadow: theme.shadows[8],
  },
}));

const MoviesPage = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [movies, setMovies] = useState([]);

  const load = async () => {
    try {
      const { data } = await api.get('/movies');
      setMovies(data);
    } catch (e) {
      setError(e.response?.data?.message || e.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []);

  const toggleActive = async (movie) => {
    try {
      await api.delete(`/movies/${movie._id}`);
      load();
    } catch (e) { setError(e.response?.data?.message || e.message); }
  };

  if (loading) return <Loader />;
  if (error) return <Message severity="error">{error}</Message>;

  return (
    <Box sx={{ p: isMobile ? 1 : 3 }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant='h4' component='h1'>
          <MovieIcon sx={{ verticalAlign: 'middle', mr: 1 }} />
          Movies Management
        </Typography>
        <Button
          variant='contained'
          color='primary'
          startIcon={<AddIcon />}
          onClick={() => navigate('/admin/movies/create')}
        >
          Add Movie
        </Button>
      </Box>

      {loading ? (
        <Loader />
      ) : error ? (
        <Message severity="error">{error}</Message>
      ) : (
        <Grid container spacing={3}>
          {movies.length > 0 ? (
            movies.map((movie) => (
              <Grid item xs={12} sm={6} md={4} lg={3} key={movie._id}>
                <MovieCard>
                  <CardMedia
                    component="img"
                    height="200"
                    image={movie.image || '/images/movie-placeholder.jpg'}
                    alt={movie.title}
                  />
                  <CardContent sx={{ flexGrow: 1 }}>
                    <Typography gutterBottom variant="h6" component="h2" noWrap>
                      {movie.title}
                    </Typography>
                    <Box display="flex" alignItems="center" mb={1}>
                      <Chip 
                        label={movie.genre} 
                        size="small" 
                        color="primary"
                        variant="outlined"
                        sx={{ mr: 1 }}
                      />
                      <Typography variant="body2" color="text.secondary">
                        {movie.duration} min
                      </Typography>
                    </Box>
                    <Typography variant="body2" color="text.secondary" paragraph>
                      {movie.description?.substring(0, 100)}...
                    </Typography>
                    <Box display="flex" alignItems="center" mb={1}>
                      <MovieIcon color="action" fontSize="small" sx={{ mr: 0.5 }} />
                      <Typography variant="body2" color="text.secondary">
                        {movie.language}
                      </Typography>
                    </Box>
                    <Chip 
                      label={movie.status || 'Upcoming'} 
                      size="small" 
                      color={movie.status === 'Now Showing' ? 'success' : 'default'}
                      variant="outlined"
                    />
                  </CardContent>
                  <CardActions sx={{ p: 2, pt: 0 }}>
                    <IconButton 
                      size="small" 
                      color="primary"
                      onClick={() => navigate(`/admin/movies/${movie._id}/edit`)}
                    >
                      <EditIcon />
                    </IconButton>
                    <IconButton size="small" color="error" onClick={() => toggleActive(movie)}>
                      <DeleteIcon />
                    </IconButton>
                    <Box flexGrow={1} />
                    <Button 
                      size="small" 
                      onClick={() => navigate(`/movie/${movie._id}`)}
                    >
                      View
                    </Button>
                  </CardActions>
                </MovieCard>
              </Grid>
            ))
          ) : (
            <Grid item xs={12}>
              <Paper sx={{ p: 4, textAlign: 'center' }}>
                <Typography variant="h6" color="textSecondary" gutterBottom>
                  No movies found
                </Typography>
                <Typography variant="body2" color="textSecondary">
                  Get started by adding a new movie
                </Typography>
                <Button 
                  variant="contained" 
                  color="primary" 
                  startIcon={<AddIcon />}
                  sx={{ mt: 2 }}
                  onClick={() => navigate('/admin/movies/create')}
                >
                  Add Movie
                </Button>
              </Paper>
            </Grid>
          )}
        </Grid>
      )}
    </Box>
  );
};

export default MoviesPage;
