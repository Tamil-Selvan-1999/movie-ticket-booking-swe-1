import express from 'express';
import { protect, authorize, optionalProtect } from '../middleware/auth.js';
import { validateObjectId } from '../middleware/objectIdValidator.js';
import Movie from '../models/Movie.js';

const router = express.Router();

// @desc    Get all movies
// @route   GET /api/movies
// @access  Public
router.get('/', optionalProtect, async (req, res) => {
  try {
    const query = (req.user && req.user.role === 'admin') ? {} : { isActive: true };
    const movies = await Movie.find(query);
    res.json(movies);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @desc    Get single movie
// @route   GET /api/movies/:id
// @access  Public
router.get('/:id', validateObjectId('id'), optionalProtect, async (req, res) => {
  try {
    const query = (req.user && req.user.role === 'admin') 
      ? { _id: req.params.id } 
      : { _id: req.params.id, isActive: true };
    const movie = await Movie.findOne(query);
    
    if (!movie) {
      return res.status(404).json({ message: 'Movie not found' });
    }
    
    res.json(movie);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @desc    Create a movie
// @route   POST /api/movies
// @access  Private/Admin
router.post('/', protect, authorize('admin'), async (req, res) => {
  try {
    const movie = await Movie.create(req.body);
    res.status(201).json(movie);
  } catch (error) {
    if (error.name === 'ValidationError') {
      const messages = Object.values(error.errors).map(val => val.message);
      return res.status(400).json({ message: messages.join(', ') });
    }
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @desc    Update a movie
// @route   PUT /api/movies/:id
// @access  Private/Admin
router.put('/:id', validateObjectId('id'), protect, authorize('admin'), async (req, res) => {
  try {
    const movie = await Movie.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!movie) {
      return res.status(404).json({ message: 'Movie not found' });
    }

    res.json(movie);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @desc    Delete a movie
// @route   DELETE /api/movies/:id
// @access  Private/Admin
router.delete('/:id', validateObjectId('id'), protect, authorize('admin'), async (req, res) => {
  try {
    // Soft delete by setting isActive to false
    const movie = await Movie.findByIdAndUpdate(
      req.params.id,
      { isActive: false },
      { new: true }
    );

    if (!movie) {
      return res.status(404).json({ message: 'Movie not found' });
    }

    res.json({ message: 'Movie removed' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

export default router;
