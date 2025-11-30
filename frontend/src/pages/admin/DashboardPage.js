import React, { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { 
  Box, 
  Grid, 
  Paper, 
  Typography, 
  Card, 
  CardContent,
  useTheme,
  useMediaQuery,
  Button,
  styled,
  Chip
} from '@mui/material';
import {
  People as PeopleIcon,
  Movie as MovieIcon,
  Receipt as ReceiptIcon,
  AttachMoney as MoneyIcon,
  Refresh as RefreshIcon
} from '@mui/icons-material';
import api from '../../utils/axios';
import Loader from '../../components/Loader';
import Message from '../../components/Message';

const StatCard = styled(Card)(({ theme, color = 'primary' }) => ({
  height: '100%',
  display: 'flex',
  flexDirection: 'column',
  transition: 'transform 0.2s, box-shadow 0.2s',
  borderLeft: `4px solid ${theme.palette[color].main}`,
  '&:hover': {
    transform: 'translateY(-4px)',
    boxShadow: theme.shadows[8],
  },
}));

const StatIcon = styled('div')(({ theme, color = 'primary' }) => ({
  display: 'inline-flex',
  padding: theme.spacing(1.5),
  borderRadius: '50%',
  backgroundColor: theme.palette[color].light,
  color: theme.palette[color].contrastText,
  marginBottom: theme.spacing(2),
}));

const StatCardComponent = ({ title, value, icon: Icon, color = 'primary' }) => (
  <StatCard color={color}>
    <CardContent>
      <StatIcon color={color}>
        <Icon />
      </StatIcon>
      <Typography variant="h6" color="textSecondary" gutterBottom>
        {title}
      </Typography>
      <Typography variant="h4" component="div" sx={{ fontWeight: 'bold' }}>
        {value}
      </Typography>
    </CardContent>
  </StatCard>
);

const DashboardPage = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const navigate = useNavigate();
  const { userInfo } = useSelector((s) => s.userLogin);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState('');
  const [stats, setStats] = useState({
    usersCount: 0,
    moviesCount: 0,
    bookingsCount: 0,
    totalRevenue: 0,
    recentBookings: [],
    popularMovies: []
  });

  const loadStats = async () => {
    try {
      const { data } = await api.get('/admin/analytics');
      setStats(data);
      setError('');
    } catch (e) {
      setError(e.response?.data?.message || 'Failed to load dashboard data');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    loadStats();
  }, [userInfo]);

  const handleRefresh = () => {
    setRefreshing(true);
    loadStats();
  };

  if (loading && !refreshing) return <Loader />;
  if (error && !refreshing) return <Message severity="error">{error}</Message>;

  return (
    <Box sx={{ p: isMobile ? 2 : 4 }}>
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={4}>
        <Typography variant="h4" component="h1" sx={{ fontWeight: 'bold' }}>
          Admin Dashboard
        </Typography>
        <Button
          variant="outlined"
          startIcon={<RefreshIcon />}
          onClick={handleRefresh}
          disabled={refreshing}
        >
          {refreshing ? 'Refreshing...' : 'Refresh'}
        </Button>
      </Box>

      {error && <Message severity="error">{error}</Message>}

      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} sm={6} md={3}>
          <StatCardComponent 
            title="Total Users" 
            value={stats.usersCount} 
            icon={PeopleIcon} 
            color="primary"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCardComponent 
            title="Total Movies" 
            value={stats.moviesCount} 
            icon={MovieIcon}
            color="secondary"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCardComponent 
            title="Total Bookings" 
            value={stats.bookingsCount} 
            icon={ReceiptIcon}
            color="success"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCardComponent 
            title="Total Revenue" 
            value={`$${stats.totalRevenue?.toLocaleString()}`} 
            icon={MoneyIcon}
            color="warning"
          />
        </Grid>
      </Grid>

      <Grid container spacing={3}>
        <Grid item xs={12} md={6}>
          <Paper sx={{ p: 3, height: '100%' }}>
            <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
              <Typography variant="h6" sx={{ fontWeight: 'bold' }}>Recent Bookings</Typography>
              <Button size="small" onClick={() => navigate('/admin/bookings')}>
                View All
              </Button>
            </Box>
            {stats.recentBookings?.length > 0 ? (
              <Box>
                {stats.recentBookings.map((booking) => (
                  <Box key={booking._id} mb={2} pb={2} borderBottom="1px solid #eee">
                    <Box display="flex" justifyContent="space-between">
                      <Typography variant="subtitle2">{booking.movie?.title}</Typography>
                      <Chip 
                        label={booking.status} 
                        size="small" 
                        color={booking.status === 'confirmed' ? 'success' : 'default'}
                      />
                    </Box>
                    <Typography variant="body2" color="textSecondary">
                      {new Date(booking.createdAt).toLocaleString()}
                    </Typography>
                  </Box>
                ))}
              </Box>
            ) : (
              <Typography variant="body2" color="textSecondary" align="center" py={4}>
                No recent bookings
              </Typography>
            )}
          </Paper>
        </Grid>
        <Grid item xs={12} md={6}>
          <Paper sx={{ p: 3, height: '100%' }}>
            <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
              <Typography variant="h6" sx={{ fontWeight: 'bold' }}>Popular Movies</Typography>
              <Button size="small" onClick={() => navigate('/admin/movies')}>
                View All
              </Button>
            </Box>
            {stats.popularMovies?.length > 0 ? (
              <Box>
                {stats.popularMovies.map((movie) => (
                  <Box key={movie._id} mb={2} pb={2} display="flex" alignItems="center" borderBottom="1px solid #eee">
                    <Box 
                      component="img" 
                      src={movie.image} 
                      alt={movie.title} 
                      sx={{ 
                        width: 50, 
                        height: 70, 
                        objectFit: 'cover',
                        borderRadius: 1,
                        mr: 2
                      }} 
                    />
                    <Box flexGrow={1}>
                      <Typography variant="subtitle2">{movie.title}</Typography>
                      <Typography variant="body2" color="textSecondary">
                        {movie.bookingsCount} bookings
                      </Typography>
                    </Box>
                    <Chip 
                      label={`$${movie.revenue || 0}`} 
                      size="small" 
                      color="primary"
                      variant="outlined"
                    />
                  </Box>
                ))}
              </Box>
            ) : (
              <Typography variant="body2" color="textSecondary" align="center" py={4}>
                No movie data available
              </Typography>
            )}
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
};

export default DashboardPage;
