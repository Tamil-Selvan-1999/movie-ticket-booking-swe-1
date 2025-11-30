import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { adminListBookings, adminUpdateBooking } from '../../redux/actions/bookingActions';
import { Box, Typography, Paper, Grid, Button, Chip } from '@mui/material';
import Loader from '../../components/Loader';
import Message from '../../components/Message';

const BookingsPage = () => {
  const dispatch = useDispatch();
  const { loading, error, bookings, updating } = useSelector((s) => s.adminBookings);

  useEffect(() => {
    dispatch(adminListBookings());
  }, [dispatch]);

  const markCompleted = (id) => dispatch(adminUpdateBooking(id, { status: 'completed', paymentStatus: 'completed' }));

  return (
    <Box>
      <Typography variant="h5" gutterBottom>All Bookings</Typography>
      {loading && <Loader />}
      {error && <Message severity="error">{error}</Message>}

      <Grid container spacing={2}>
        {bookings?.map((b) => (
          <Grid item xs={12} md={6} key={b._id}>
            <Paper style={{ padding: 16 }}>
              <Typography variant="h6">{b.movie?.title}</Typography>
              <Typography variant="body2">User: {b.user?.username} ({b.user?.email})</Typography>
              <Typography variant="body2">Showtime: {b.showTime}</Typography>
              <Typography variant="body2">Seats: {b.seats}</Typography>
              <Typography variant="body2">Total: ${b.totalPrice}</Typography>
              <Box mt={1}>
                <Chip label={b.status} size="small" style={{ marginRight: 8 }} />
                <Chip label={`Payment: ${b.paymentStatus}`} size="small" />
              </Box>
              <Box mt={2}>
                <Button
                  variant="contained"
                  color="primary"
                  onClick={() => markCompleted(b._id)}
                  disabled={updating}
                >
                  Mark Completed
                </Button>
              </Box>
            </Paper>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

export default BookingsPage;
