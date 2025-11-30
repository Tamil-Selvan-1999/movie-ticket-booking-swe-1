import jwt from 'jsonwebtoken';
import User from '../models/User.js';
import Movie from '../models/Movie.js';

export const createTestUser = async (userData = {}) => {
  const defaultUser = {
    username: 'testuser',
    email: 'test@example.com',
    password: 'password123',
    role: 'customer',
    ...userData
  };

  const user = new User(defaultUser);
  await user.save();
  return user;
};

export const createTestAdmin = async () => {
  return createTestUser({
    username: 'testadmin',
    email: 'admin@example.com',
    password: 'adminpass123',
    role: 'admin'
  });
};

export const createTestMovie = async (movieData = {}) => {
  const defaultMovie = {
    title: 'Inception',
    description: 'A thief who steals corporate secrets through the use of dream-sharing technology.',
    duration: 148,
    genre: ['Sci-Fi'],
    director: 'Christopher Nolan',
    cast: [
      { name: 'Leonardo DiCaprio', role: 'Cobb' },
      { name: 'Joseph Gordon-Levitt', role: 'Arthur' }
    ],
    releaseDate: new Date('2010-07-16'),
    poster: 'https://example.com/poster.jpg',
    price: 12.99,
    showTimes: [
      {
        time: '18:00',
        totalSeats: 100,
        availableSeats: 100
      }
    ],
    ...movieData
  };

  const movie = new Movie(defaultMovie);
  await movie.save();
  return movie;
};

export const getAuthToken = (user) => {
  return jwt.sign(
    { userId: user._id, role: user.role },
    process.env.JWT_SECRET,
    { expiresIn: '1h' }
  );
};

export const getAuthHeader = (user) => ({
  'Authorization': `Bearer ${getAuthToken(user)}`,
  'Content-Type': 'application/json'
});
