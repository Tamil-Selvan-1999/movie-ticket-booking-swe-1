import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import {
  Container,
  Grid,
  Card,
  CardMedia,
  CardContent,
  CardActions,
  CardActionArea,
  Typography,
  Button,
  Box,
  Paper,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  TextField,
  InputAdornment,
  Chip,
  Pagination,
  useMediaQuery,
  useTheme,
  LinearProgress,
  IconButton,
  Tooltip,
} from '@mui/material';
import {
  Search as SearchIcon,
  FilterList as FilterIcon,
  Movie as MovieIcon,
  CalendarToday,
  Schedule,
  Star,
  ViewModule,
  ViewList,
} from '@mui/icons-material';

import { listMovies } from '../redux/actions/movieActions';
import Message from '../components/Message';
import Meta from '../components/Meta';

const MovieListPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

  // Get query parameters
  const searchParams = new URLSearchParams(location.search);
  const pageNumber = parseInt(searchParams.get('page')) || 1;
  const keyword = searchParams.get('keyword') || '';
  const genre = searchParams.get('genre') || 'all';
  const sort = searchParams.get('sort') || 'newest';
  const filter = searchParams.get('filter') || 'all';

  // State for UI
  const [viewMode, setViewMode] = useState('grid');
  const [searchTerm, setSearchTerm] = useState(keyword);
  const [showFilters, setShowFilters] = useState(false);
  const [filters, setFilters] = useState({
    genre: genre,
    sort: sort,
    filter: filter,
  });

  // Get movie list from Redux store
  const movieList = useSelector((state) => state.movieList);
  const { loading, error, movies, page, pages, count } = movieList;

  // Available genres (you can fetch this from API or define it here)
  const genres = [
    'Action',
    'Adventure',
    'Comedy',
    'Drama',
    'Horror',
    'Sci-Fi',
    'Thriller',
    'Romance',
    'Fantasy',
    'Animation',
    'Documentary',
  ];

  // Handle search
  const handleSearch = (e) => {
    e.preventDefault();
    updateUrl({ keyword: searchTerm, page: 1 });
  };

  // Handle filter changes
  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters({
      ...filters,
      [name]: value,
    });
    updateUrl({ [name]: value, page: 1 });
  };

  // Handle page change
  const handlePageChange = (event, value) => {
    updateUrl({ page: value });
  };

  // Update URL with new query parameters
  const updateUrl = (updates) => {
    const params = new URLSearchParams(location.search);
    
    // Update parameters
    Object.entries(updates).forEach(([key, value]) => {
      if (value) {
        params.set(key, value);
      } else {
        params.delete(key);
      }
    });

    // Navigate to new URL
    navigate(`${location.pathname}?${params.toString()}`, { replace: true });
  };

  // Fetch movies when URL parameters change
  useEffect(() => {
    const params = {
      pageNumber,
      keyword: keyword || undefined,
      genre: genre !== 'all' ? genre : undefined,
      sort,
      filter,
    };

    dispatch(listMovies(params));
  }, [dispatch, pageNumber, keyword, genre, sort, filter]);

  // Toggle filters on mobile
  const toggleFilters = () => {
    setShowFilters(!showFilters);
  };

  // Toggle view mode
  const toggleViewMode = () => {
    setViewMode(viewMode === 'grid' ? 'list' : 'grid');
  };

  // Format duration
  const formatDuration = (minutes) => {
    const hrs = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return `${hrs}h ${mins}m`;
  };

  return (
    <Container maxWidth="xl" sx={{ mt: 4, mb: 6 }}>
      <Meta title="Browse Movies | MovieTix" />
      
      {/* Page Header */}
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" component="h1" gutterBottom sx={{ fontWeight: 'bold' }}>
          Browse Movies
        </Typography>
        <Typography variant="subtitle1" color="textSecondary">
          {count} {count === 1 ? 'movie' : 'movies'} found
        </Typography>
      </Box>

      {/* Search and Filter Bar */}
      <Paper elevation={0} sx={{ p: 2, mb: 3, bgcolor: 'grey.100' }}>
        <Box
          component="form"
          onSubmit={handleSearch}
          sx={{ display: 'flex', flexWrap: 'wrap', gap: 2, alignItems: 'center' }}
        >
          <TextField
            fullWidth={isMobile}
            size="small"
            variant="outlined"
            placeholder="Search movies..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon />
                </InputAdornment>
              ),
            }}
            sx={{ flexGrow: 1, minWidth: 200 }}
          />
          
          <Button
            type="submit"
            variant="contained"
            color="primary"
            sx={{ ml: 'auto' }}
          >
            Search
          </Button>
          
          <Tooltip title="Toggle filters">
            <IconButton
              onClick={toggleFilters}
              color={showFilters ? 'primary' : 'default'}
              sx={{ display: { xs: 'flex', md: 'none' } }}
            >
              <FilterIcon />
            </IconButton>
          </Tooltip>
          
          <Tooltip title={`View as ${viewMode === 'grid' ? 'list' : 'grid'}`}>
            <IconButton onClick={toggleViewMode}>
              {viewMode === 'grid' ? <ViewList /> : <ViewModule />}
            </IconButton>
          </Tooltip>
        </Box>

        {/* Filters */}
        <Box
          sx={{
            mt: 2,
            display: showFilters || !isMobile ? 'flex' : 'none',
            flexDirection: { xs: 'column', md: 'row' },
            gap: 2,
            pt: { xs: 2, md: 0 },
            borderTop: { xs: '1px solid', borderColor: 'divider', md: 'none' },
          }}
        >
          <FormControl size="small" sx={{ minWidth: 120 }} fullWidth={isMobile}>
            <InputLabel>Genre</InputLabel>
            <Select
              name="genre"
              value={filters.genre}
              onChange={handleFilterChange}
              label="Genre"
            >
              <MenuItem value="all">All Genres</MenuItem>
              {genres.map((genre) => (
                <MenuItem key={genre} value={genre}>
                  {genre}
                </MenuItem>
              ))}
            </Select>
          </FormControl>

          <FormControl size="small" sx={{ minWidth: 120 }} fullWidth={isMobile}>
            <InputLabel>Sort By</InputLabel>
            <Select
              name="sort"
              value={filters.sort}
              onChange={handleFilterChange}
              label="Sort By"
            >
              <MenuItem value="newest">Newest First</MenuItem>
              <MenuItem value="oldest">Oldest First</MenuItem>
              <MenuItem value="title-asc">Title (A-Z)</MenuItem>
              <MenuItem value="title-desc">Title (Z-A)</MenuItem>
              <MenuItem value="rating">Highest Rated</MenuItem>
            </Select>
          </FormControl>

          <FormControl size="small" sx={{ minWidth: 140 }} fullWidth={isMobile}>
            <InputLabel>Filter</InputLabel>
            <Select
              name="filter"
              value={filters.filter}
              onChange={handleFilterChange}
              label="Filter"
            >
              <MenuItem value="all">All Movies</MenuItem>
              <MenuItem value="now-showing">Now Showing</MenuItem>
              <MenuItem value="coming-soon">Coming Soon</MenuItem>
              <MenuItem value="featured">Featured</MenuItem>
            </Select>
          </FormControl>
        </Box>
      </Paper>

      {/* Loading and Error States */}
      {loading && <LinearProgress sx={{ mb: 2 }} />}
      {error && <Message severity="error">{error}</Message>}

      {/* Movie Grid/List */}
      {viewMode === 'grid' ? (
        // Grid View
        <Grid container spacing={3}>
          {movies.map((movie) => (
            <Grid item key={movie._id} xs={12} sm={6} md={4} lg={3}>
              <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
                <CardActionArea component="a" href={`/movie/${movie._id}`}>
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
                    <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mb: 1 }}>
                      {movie.genre.slice(0, 2).map((g, i) => (
                        <Chip
                          key={i}
                          label={g}
                          size="small"
                          color="primary"
                          variant="outlined"
                        />
                      ))}
                      {movie.genre.length > 2 && (
                        <Chip
                          label={`+${movie.genre.length - 2}`}
                          size="small"
                          variant="outlined"
                        />
                      )}
                    </Box>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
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
                      <Box sx={{ display: 'flex', alignItems: 'center' }}>
                        <Schedule
                          fontSize="small"
                          color="action"
                          sx={{ mr: 0.5 }}
                        />
                        <Typography variant="body2" color="text.secondary">
                          {formatDuration(movie.duration)}
                        </Typography>
                      </Box>
                    </Box>
                    <Box sx={{ display: 'flex', alignItems: 'center' }}>
                      {[1, 2, 3, 4, 5].map((star) => (
                        <Star
                          key={star}
                          fontSize="small"
                          color={star <= Math.floor(movie.rating || 0) ? 'primary' : 'action'}
                        />
                      ))}
                      <Typography variant="body2" color="text.secondary" sx={{ ml: 1 }}>
                        ({movie.numReviews || 0} reviews)
                      </Typography>
                    </Box>
                  </CardContent>
                </CardActionArea>
                <CardActions sx={{ mt: 'auto', p: 2 }}>
                  <Button
                    component="a"
                    href={`/movie/${movie._id}`}
                    size="small"
                    color="primary"
                    variant="contained"
                    fullWidth
                    startIcon={<MovieIcon />}
                  >
                    View Details
                  </Button>
                </CardActions>
              </Card>
            </Grid>
          ))}
        </Grid>
      ) : (
        // List View
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          {movies.map((movie) => (
            <Paper key={movie._id} elevation={1}>
              <Box sx={{ display: 'flex', flexDirection: { xs: 'column', sm: 'row' } }}>
                <Box sx={{ width: { xs: '100%', sm: 200 }, height: 300 }}>
                  <CardMedia
                    component="img"
                    height="100%"
                    image={movie.poster || '/images/no-poster.jpg'}
                    alt={movie.title}
                    sx={{ objectFit: 'cover' }}
                  />
                </Box>
                <Box sx={{ p: 2, flex: 1, display: 'flex', flexDirection: 'column' }}>
                  <Box sx={{ flex: 1 }}>
                    <Typography variant="h6" component="h3" gutterBottom>
                      {movie.title}
                    </Typography>
                    <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mb: 2 }}>
                      {movie.genre.map((g, i) => (
                        <Chip
                          key={i}
                          label={g}
                          size="small"
                          color="primary"
                          variant="outlined"
                        />
                      ))}
                    </Box>
                    <Typography variant="body2" paragraph>
                      {movie.description.length > 200
                        ? `${movie.description.substring(0, 200)}...`
                        : movie.description}
                    </Typography>
                    <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2, mb: 2 }}>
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
                      <Box sx={{ display: 'flex', alignItems: 'center' }}>
                        <Schedule
                          fontSize="small"
                          color="action"
                          sx={{ mr: 0.5 }}
                        />
                        <Typography variant="body2" color="text.secondary">
                          {formatDuration(movie.duration)}
                        </Typography>
                      </Box>
                      <Box sx={{ display: 'flex', alignItems: 'center' }}>
                        {[1, 2, 3, 4, 5].map((star) => (
                          <Star
                            key={star}
                            fontSize="small"
                            color={star <= Math.floor(movie.rating || 0) ? 'primary' : 'action'}
                          />
                        ))}
                        <Typography variant="body2" color="text.secondary" sx={{ ml: 1 }}>
                          ({movie.numReviews || 0} reviews)
                        </Typography>
                      </Box>
                    </Box>
                  </Box>
                  <Box sx={{ display: 'flex', justifyContent: 'flex-end', pt: 2, borderTop: 1, borderColor: 'divider' }}>
                    <Button
                      component="a"
                      href={`/movie/${movie._id}`}
                      variant="contained"
                      color="primary"
                      startIcon={<MovieIcon />}
                    >
                      View Details & Book
                    </Button>
                  </Box>
                </Box>
              </Box>
            </Paper>
          ))}
        </Box>
      )}

      {/* Pagination */}
      {pages > 1 && (
        <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
          <Pagination
            count={pages}
            page={page}
            onChange={handlePageChange}
            color="primary"
            showFirstButton
            showLastButton
            size={isMobile ? 'small' : 'medium'}
          />
        </Box>
      )}
    </Container>
  );
};

export default MovieListPage;
