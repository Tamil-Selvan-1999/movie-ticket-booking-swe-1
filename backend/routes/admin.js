import express from 'express';
import { protect, authorize } from '../middleware/auth.js';
import User from '../models/User.js';
import Movie from '../models/Movie.js';
import Booking from '../models/Booking.js';

const router = express.Router();

// @desc Get analytics summary
// @route GET /api/admin/analytics
// @access Private/Admin
router.get('/analytics', protect, authorize('admin'), async (req, res) => {
  try {
    const [usersCount, moviesCount, bookingsCount] = await Promise.all([
      User.countDocuments(),
      Movie.countDocuments({ isActive: true }),
      Booking.countDocuments(),
    ]);

    const revenueAgg = await Booking.aggregate([
      { $match: { status: 'completed', paymentStatus: 'completed' } },
      { $group: { _id: null, total: { $sum: '$totalPrice' } } },
    ]);
    const totalRevenue = revenueAgg[0]?.total || 0;

    // Bookings by status
    const byStatus = await Booking.aggregate([
      { $group: { _id: '$status', count: { $sum: 1 } } },
    ]);

    // Daily bookings last 14 days
    const since = new Date();
    since.setDate(since.getDate() - 13);
    const daily = await Booking.aggregate([
      { $match: { createdAt: { $gte: since } } },
      { $group: { _id: { $dateToString: { format: '%Y-%m-%d', date: '$createdAt' } }, count: { $sum: 1 } } },
      { $sort: { _id: 1 } },
    ]);

    // Top movies by bookings
    const topMovies = await Booking.aggregate([
      { $group: { _id: '$movie', count: { $sum: 1 }, revenue: { $sum: '$totalPrice' } } },
      { $sort: { count: -1 } },
      { $limit: 5 },
      { $lookup: { from: 'movies', localField: '_id', foreignField: '_id', as: 'movie' } },
      { $unwind: '$movie' },
      { $project: { _id: 0, movieId: '$movie._id', title: '$movie.title', count: 1, revenue: 1 } },
    ]);

    res.json({ usersCount, moviesCount, bookingsCount, totalRevenue, byStatus, daily, topMovies });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

export default router;
