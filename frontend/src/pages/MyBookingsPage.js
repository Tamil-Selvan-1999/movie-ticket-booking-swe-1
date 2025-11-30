import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { listMyBookings, cancelBooking } from '../redux/actions/bookingActions';
import {
  Box,
  Typography,
  Paper,
  Grid,
  Button,
  Chip,
  Card,
  CardContent,
  CardActions,
  Divider,
  useTheme,
  useMediaQuery,
  Tooltip,
  styled
} from '@mui/material';
import { Cancel as CancelIcon, EventSeat as EventSeatIcon, Schedule as ScheduleIcon, Payment as PaymentIcon } from '@mui/icons-material';
import Loader from '../components/Loader';
import Message from '../components/Message';

const StyledCard = styled(Card)(({ theme }) => ({
  height: '100%',
  display: 'flex',
  flexDirection: 'column',
  transition: 'transform 0.2s, box-shadow 0.2s',
  '&:hover': {
    transform: 'translateY(-4px)',
    boxShadow: theme.shadows[8],
  },
}));

const StatusChip = styled(Chip)(({ theme, status }) => ({
  marginRight: theme.spacing(1),
  marginBottom: theme.spacing(1),
  backgroundColor: status === 'confirmed' 
    ? theme.palette.success.light 
    : status === 'cancelled' 
      ? theme.palette.error.light 
      : theme.palette.grey[300],
  color: theme.palette.getContrastText(
    status === 'confirmed' 
      ? theme.palette.success.light 
      : status === 'cancelled' 
        ? theme.palette.error.light 
        : theme.palette.grey[300]
  ),
}));

const MyBookingsPage = () => {
  const dispatch = useDispatch();
  const { loading, error, bookings, cancelling } = useSelector((s) => s.myBookings);

  useEffect(() => {
    dispatch(listMyBookings());
  }, [dispatch]);

  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

  return (
    <Box sx={{ p: isMobile ? 2 : 4 }}>
      <Typography variant="h4" component="h1" gutterBottom sx={{ mb: 4, fontWeight: 'bold' }}>
        My Bookings
      </Typography>
      
      {loading && <Loader />}
      {error && <Message severity="error">{error}</Message>}

      {bookings?.length === 0 && !loading && (
        <Paper sx={{ p: 4, textAlign: 'center' }}>
          <Typography variant="h6" color="textSecondary">
            You don't have any bookings yet.
          </Typography>
        </Paper>
      )}

      <Grid container spacing={3}>
        {bookings?.map((booking) => (
          <Grid item xs={12} md={6} key={booking._id}>
            <StyledCard>
              <CardContent sx={{ flexGrow: 1 }}>
                <Box display="flex" justifyContent="space-between" alignItems="flex-start" mb={2}>
                  <Typography variant="h6" component="h2" sx={{ fontWeight: 'bold' }}>
                    {booking.movie?.title}
                  </Typography>
                  <StatusChip 
                    label={booking.status.toUpperCase()} 
                    size="small"
                    status={booking.status}
                  />
                </Box>
                
                <Divider sx={{ my: 2 }} />
                
                <Box display="flex" alignItems="center" mb={1}>
                  <ScheduleIcon color="action" sx={{ mr: 1 }} fontSize="small" />
                  <Typography variant="body2" color="text.secondary">
                    {new Date(booking.showTime).toLocaleString()}
                  </Typography>
                </Box>
                
                <Box display="flex" alignItems="center" mb={1}>
                  <EventSeatIcon color="action" sx={{ mr: 1 }} fontSize="small" />
                  <Typography variant="body2" color="text.secondary">
                    {booking.seats} {booking.seats === 1 ? 'Seat' : 'Seats'}
                  </Typography>
                </Box>
                
                <Box display="flex" alignItems="center" mb={2}>
                  <PaymentIcon color="action" sx={{ mr: 1 }} fontSize="small" />
                  <Typography variant="body2" color="text.secondary">
                    ${booking.totalPrice.toFixed(2)}
                  </Typography>
                </Box>
                
                <Chip 
                  label={`Payment: ${booking.paymentStatus}`}
                  size="small"
                  color={booking.paymentStatus === 'paid' ? 'success' : 'default'}
                  variant="outlined"
                  sx={{ mt: 1 }}
                />
              </CardContent>
              
              {booking.status === 'confirmed' && (
                <CardActions sx={{ justifyContent: 'flex-end', p: 2 }}>
                  <Tooltip title="Cancel Booking">
                    <Button
                      variant="outlined"
                      color="error"
                      startIcon={<CancelIcon />}
                      onClick={() => dispatch(cancelBooking(booking._id))}
                      disabled={cancelling}
                      size={isMobile ? 'small' : 'medium'}
                    >
                      {cancelling ? 'Cancelling...' : 'Cancel'}
                    </Button>
                  </Tooltip>
                </CardActions>
              )}
            </StyledCard>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

export default MyBookingsPage;
