import request from 'supertest';
import app from '../server.js';
import { 
  createTestUser, 
  createTestAdmin, 
  createTestMovie,
  getAuthToken,
  getAuthHeader
} from './testUtils.js';

describe('Booking Routes', () => {
  let userToken;
  let adminToken;
  let testMovie;
  let testUser;
  let testBooking;
  const showTime = '2023-12-25T18:00:00.000Z';

  beforeEach(async () => {
    // Create test users and movie
    testUser = await createTestUser();
    const admin = await createTestAdmin();
    userToken = getAuthToken(testUser);
    adminToken = getAuthToken(admin);
    
    // Create a test movie with show times
    testMovie = await createTestMovie({
      title: 'Test Movie for Booking',
      showTimes: [
        { time: showTime, availableSeats: 50, totalSeats: 50 }
      ],
      price: 12.99
    });
  });

  describe('POST /api/bookings', () => {
    it('should create a new booking', async () => {
      const bookingData = {
        movieId: testMovie._id,
        showTime: showTime,
        seats: 2
      };

      const res = await request(app)
        .post('/api/bookings')
        .set('Authorization', `Bearer ${userToken}`)
        .send(bookingData);

      expect(res.statusCode).toBe(201);
      expect(res.body).toHaveProperty('_id');
      expect(res.body.user).toBe(testUser._id.toString());
      expect(res.body.movie).toBe(testMovie._id.toString());
      expect(res.body.seats).toBe(bookingData.seats);
      expect(res.body.totalPrice).toBe(testMovie.price * bookingData.seats);
      expect(res.body.status).toBe('confirmed');

      // Save the booking for later tests
      testBooking = res.body;
    });

    it('should not allow booking more seats than available', async () => {
      const bookingData = {
        movieId: testMovie._id,
        showTime: showTime,
        seats: 100 // More than available seats
      };

      const res = await request(app)
        .post('/api/bookings')
        .set('Authorization', `Bearer ${userToken}`)
        .send(bookingData);

      expect(res.statusCode).toBe(400);
      expect(res.body.message).toContain('Only');
      expect(res.body.message).toContain('seats available');
    });

    it('should not allow booking with invalid show time', async () => {
      const res = await request(app)
        .post('/api/bookings')
        .set('Authorization', `Bearer ${userToken}`)
        .send({
          movieId: testMovie._id,
          showTime: '2023-01-01T00:00:00.000Z',
          seats: 1
        });

      expect(res.statusCode).toBe(400);
      expect(res.body.message).toBe('Invalid show time');
    });
  });

  describe('GET /api/bookings/mybookings', () => {
    it('should get user\'s bookings', async () => {
      await request(app)
        .post('/api/bookings')
        .set('Authorization', `Bearer ${userToken}`)
        .send({
          movieId: testMovie._id,
          showTime: showTime,
          seats: 1
        });

      const res = await request(app)
        .get('/api/bookings/mybookings')
        .set('Authorization', `Bearer ${userToken}`);

      expect(res.statusCode).toBe(200);
      expect(Array.isArray(res.body)).toBeTruthy();
      expect(res.body.length).toBeGreaterThan(0);
      expect(res.body[0]).toHaveProperty('movie.title');
    });
  });

  describe('GET /api/bookings/:id', () => {
    beforeEach(async () => {
      const bookingData = {
        movieId: testMovie._id,
        showTime: showTime,
        seats: 2
      };

      const res = await request(app)
        .post('/api/bookings')
        .set('Authorization', `Bearer ${userToken}`)
        .send(bookingData);
      
      testBooking = res.body;
    });

    it('should get booking by ID', async () => {
      const res = await request(app)
        .get(`/api/bookings/${testBooking._id}`)
        .set('Authorization', `Bearer ${userToken}`);

      expect(res.statusCode).toBe(200);
      expect(res.body).toHaveProperty('_id', testBooking._id.toString());
      expect(res.body).toHaveProperty('movie.title');
    });

    it('should not allow viewing other users\' bookings', async () => {
      // Create another user
      const anotherUser = await createTestUser({
        email: 'another@example.com',
        username: 'anotheruser'
      });
      const anotherUserToken = getAuthToken(anotherUser);

      const res = await request(app)
        .get(`/api/bookings/${testBooking._id}`)
        .set('Authorization', `Bearer ${anotherUserToken}`);

      expect(res.statusCode).toBe(401);
    });
  });

  describe('PUT /api/bookings/:id/cancel', () => {
    beforeEach(async () => {
      const bookingData = {
        movieId: testMovie._id,
        showTime: showTime,
        seats: 2
      };

      const res = await request(app)
        .post('/api/bookings')
        .set('Authorization', `Bearer ${userToken}`)
        .send(bookingData);
      
      testBooking = res.body;
    });

    it('should allow user to cancel their booking', async () => {
      const res = await request(app)
        .put(`/api/bookings/${testBooking._id}/cancel`)
        .set('Authorization', `Bearer ${userToken}`);

      expect(res.statusCode).toBe(200);
      expect(res.body).toHaveProperty('message', 'Booking cancelled successfully');
    });
  });

  describe('Admin Operations', () => {
    beforeEach(async () => {
      const bookingData = {
        movieId: testMovie._id,
        showTime: showTime,
        seats: 2
      };

      const res = await request(app)
        .post('/api/bookings')
        .set('Authorization', `Bearer ${userToken}`)
        .send(bookingData);
      
      testBooking = res.body;
    });

    it('should allow admin to update booking status', async () => {
      const res = await request(app)
        .put(`/api/bookings/${testBooking._id}`)
        .set('Authorization', `Bearer ${adminToken}`)
        .send({ status: 'completed' });

      expect(res.statusCode).toBe(200);
      expect(res.body).toHaveProperty('status', 'completed');
    });
  });
});
