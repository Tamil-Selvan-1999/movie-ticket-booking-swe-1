import request from 'supertest';
import app from '../server.js';
import { createTestUser, createTestAdmin, createTestMovie, getAuthToken } from './testUtils.js';

describe('Movie Routes', () => {
  let adminToken;
  let userToken;
  let testMovie;

  beforeEach(async () => {
    // Create admin and regular user for testing
    const admin = await createTestAdmin();
    const user = await createTestUser();
    adminToken = getAuthToken(admin);
    userToken = getAuthToken(user);
    
    // Create a test movie
    testMovie = await createTestMovie();
  });

  describe('GET /api/movies', () => {
    it('should get all active movies', async () => {
      // Create a second movie
      await createTestMovie({
        title: 'The Shawshank Redemption',
        description: 'Two imprisoned men bond over a number of years...',
        duration: 142
      });

      const res = await request(app)
        .get('/api/movies')
        .expect('Content-Type', /json/);

      expect(res.statusCode).toBe(200);
      expect(Array.isArray(res.body)).toBeTruthy();
      expect(res.body.length).toBe(2);
      expect(res.body[0]).toHaveProperty('title');
      expect(res.body[0]).toHaveProperty('isActive', true);
    });
  });

  describe('GET /api/movies/:id', () => {
    it('should get a single movie by ID', async () => {
      const res = await request(app)
        .get(`/api/movies/${testMovie._id}`)
        .expect('Content-Type', /json/);

      expect(res.statusCode).toBe(200);
      expect(res.body).toHaveProperty('_id', testMovie._id.toString());
      expect(res.body).toHaveProperty('title', testMovie.title);
    });

    it('should return 404 for non-existent movie', async () => {
      const nonExistentId = '507f1f77bcf86cd799439011'; // Valid ObjectId but doesn't exist
      const res = await request(app)
        .get(`/api/movies/${nonExistentId}`)
        .expect('Content-Type', /json/);

      expect(res.statusCode).toBe(404);
      expect(res.body).toHaveProperty('message', 'Movie not found');
    });

    it('should return 400 for invalid ID format', async () => {
      const res = await request(app)
        .get('/api/movies/invalid-id')
        .expect('Content-Type', /json/);

      expect(res.statusCode).toBe(400);
    });
  });

  describe('POST /api/movies', () => {
    const newMovie = {
      title: 'The Dark Knight',
      description: 'When the menace known as the Joker wreaks havoc and chaos...',
      duration: 152,
      genre: 'Action',
      language: 'English',
      releaseDate: '2008-07-18',
      poster: 'https://example.com/dark-knight.jpg',
      director: 'Christopher Nolan',
      price: 15
    };

    it('should create a new movie as admin', async () => {
      const res = await request(app)
        .post('/api/movies')
        .set('Authorization', `Bearer ${adminToken}`)
        .send(newMovie)
        .expect('Content-Type', /json/);

      expect(res.statusCode).toBe(201);
      expect(res.body).toHaveProperty('_id');
      expect(res.body.title).toBe(newMovie.title);
      expect(res.body.description).toBe(newMovie.description);
      expect(res.body.isActive).toBe(true);
    });

    it('should not create movie without required fields', async () => {
      const invalidMovie = { ...newMovie };
      delete invalidMovie.title;
      delete invalidMovie.description;

      const res = await request(app)
        .post('/api/movies')
        .set('Authorization', `Bearer ${adminToken}`)
        .send(invalidMovie);

      expect(res.statusCode).toBe(400);
    });

    it('should not allow non-admin to create movie', async () => {
      const res = await request(app)
        .post('/api/movies')
        .set('Authorization', `Bearer ${userToken}`)
        .send(newMovie);

      expect(res.statusCode).toBe(403);
      expect(res.body).toHaveProperty('message', 'User role customer is not authorized to access this route');
    });

    it('should not allow unauthenticated access', async () => {
      const res = await request(app)
        .post('/api/movies')
        .send(newMovie);

      expect(res.statusCode).toBe(401);
    });
  });

  describe('PUT /api/movies/:id', () => {
    it('should update a movie as admin', async () => {
      const updates = {
        title: 'Inception (Updated)',
        description: 'Updated description',
        duration: 150
      };

      const res = await request(app)
        .put(`/api/movies/${testMovie._id}`)
        .set('Authorization', `Bearer ${adminToken}`)
        .send(updates);

      expect(res.statusCode).toBe(200);
      expect(res.body.title).toBe(updates.title);
      expect(res.body.description).toBe(updates.description);
      expect(res.body.duration).toBe(updates.duration);
    });

    it('should return 404 for non-existent movie', async () => {
      const nonExistentId = '507f1f77bcf86cd799439011';
      const res = await request(app)
        .put(`/api/movies/${nonExistentId}`)
        .set('Authorization', `Bearer ${adminToken}`)
        .send({ title: 'Non-existent' });

      expect(res.statusCode).toBe(404);
    });
  });

  describe('DELETE /api/movies/:id', () => {
    let movieToDelete;

    beforeEach(async () => {
      // Create a new movie to delete in each test
      movieToDelete = await createTestMovie({
        title: 'Movie to delete',
        description: 'This movie will be deleted'
      });
    });

    it('should soft delete a movie as admin', async () => {
      const res = await request(app)
        .delete(`/api/movies/${movieToDelete._id}`)
        .set('Authorization', `Bearer ${adminToken}`);

      expect(res.statusCode).toBe(200);
      expect(res.body).toHaveProperty('message', 'Movie removed');

      // Verify the movie is soft-deleted (isActive: false)
      const getRes = await request(app)
        .get(`/api/movies/${movieToDelete._id}`)
        .set('Authorization', `Bearer ${adminToken}`)
        .expect('Content-Type', /json/);

      expect(getRes.statusCode).toBe(200);
      expect(getRes.body).toHaveProperty('isActive', false);
    });

    it('should not allow non-admin to delete movie', async () => {
      const res = await request(app)
        .delete(`/api/movies/${movieToDelete._id}`)
        .set('Authorization', `Bearer ${userToken}`);

      expect(res.statusCode).toBe(403);
    });
  });
});
