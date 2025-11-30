import request from 'supertest';
import app from '../server.js';
import { createTestUser, createTestAdmin, getAuthToken } from './testUtils.js';

describe('User Routes', () => {
  let adminToken;
  let userToken;
  let testAdmin;
  let testRegularUser;

  beforeEach(async () => {
    // Create test users
    testAdmin = await createTestAdmin();
    testRegularUser = await createTestUser({
      name: 'Regular User',
      email: 'regular@example.com',
      username: 'regularuser'
    });
    
    adminToken = getAuthToken(testAdmin);
    userToken = getAuthToken(testRegularUser);
  });

  describe('GET /api/users', () => {
    it('should get all users (admin only)', async () => {
      const res = await request(app)
        .get('/api/users')
        .set('Authorization', `Bearer ${adminToken}`);

      expect(res.statusCode).toBe(200);
      expect(Array.isArray(res.body)).toBeTruthy();
      expect(res.body.length).toBeGreaterThanOrEqual(2);
      // Check that passwords are not included
      res.body.forEach(user => {
        expect(user).not.toHaveProperty('password');
      });
    });

    it('should not allow non-admin to get all users', async () => {
      const res = await request(app)
        .get('/api/users')
        .set('Authorization', `Bearer ${userToken}`);

      expect(res.statusCode).toBe(403);
    });
  });

  describe('GET /api/users/:id', () => {
    it('should get user by ID (admin only)', async () => {
      const res = await request(app)
        .get(`/api/users/${testRegularUser._id}`)
        .set('Authorization', `Bearer ${adminToken}`);

      expect(res.statusCode).toBe(200);
      expect(res.body).toHaveProperty('_id', testRegularUser._id.toString());
      expect(res.body).not.toHaveProperty('password');
    });

    it('should return 404 for non-existent user', async () => {
      const nonExistentId = '507f1f77bcf86cd799439011';
      const res = await request(app)
        .get(`/api/users/${nonExistentId}`)
        .set('Authorization', `Bearer ${adminToken}`);

      expect(res.statusCode).toBe(404);
    });
  });

  describe('PUT /api/users/:id', () => {
    it('should update user role (admin only)', async () => {
      const updates = { role: 'moderator' };
      
      const res = await request(app)
        .put(`/api/users/${testRegularUser._id}`)
        .set('Authorization', `Bearer ${adminToken}`)
        .send(updates);

      expect(res.statusCode).toBe(200);
      expect(res.body).toHaveProperty('role', 'moderator');
    });

    it('should not allow non-admin to update users', async () => {
      const res = await request(app)
        .put(`/api/users/${testRegularUser._id}`)
        .set('Authorization', `Bearer ${userToken}`)
        .send({ role: 'admin' }); // Try to self-promote

      expect(res.statusCode).toBe(403);
    });
  });

  describe('DELETE /api/users/:id', () => {
    let userToDelete;

    beforeEach(async () => {
      // Create a user to delete in each test
      userToDelete = await createTestUser({
        email: 'todelete@example.com',
        username: 'todelete'
      });
    });

    it('should delete a user (admin only)', async () => {
      const res = await request(app)
        .delete(`/api/users/${userToDelete._id}`)
        .set('Authorization', `Bearer ${adminToken}`);

      expect(res.statusCode).toBe(200);
      expect(res.body).toHaveProperty('message', 'User removed');

      // Verify the user is deleted
      const getRes = await request(app)
        .get(`/api/users/${userToDelete._id}`)
        .set('Authorization', `Bearer ${adminToken}`);

      expect(getRes.statusCode).toBe(404);
    });

    it('should not allow non-admin to delete users', async () => {
      const res = await request(app)
        .delete(`/api/users/${userToDelete._id}`)
        .set('Authorization', `Bearer ${userToken}`);

      expect(res.statusCode).toBe(403);
    });
  });
});
