import express from 'express';
import { protect, authorize } from '../middleware/auth.js';
import { validateObjectId } from '../middleware/objectIdValidator.js';
import User from '../models/User.js';

const router = express.Router();

// @desc Get all users
// @route GET /api/users
// @access Private/Admin
router.get('/', protect, authorize('admin'), async (req, res) => {
  try {
    const users = await User.find().select('-password');
    res.json(users);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// @desc Get user by id
// @route GET /api/users/:id
// @access Private/Admin
router.get('/:id', validateObjectId('id'), protect, authorize('admin'), async (req, res) => {
  try {
    const user = await User.findById(req.params.id).select('-password');
    if (!user) return res.status(404).json({ message: 'User not found' });
    res.json(user);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// @desc Update user (role)
// @route PUT /api/users/:id
// @access Private/Admin
router.put('/:id', validateObjectId('id'), protect, authorize('admin'), async (req, res) => {
  try {
    const updates = {};
    if (req.body.role) updates.role = req.body.role;
    const user = await User.findByIdAndUpdate(req.params.id, updates, { new: true }).select('-password');
    if (!user) return res.status(404).json({ message: 'User not found' });
    res.json(user);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// @desc Delete user
// @route DELETE /api/users/:id
// @access Private/Admin
router.delete('/:id', validateObjectId('id'), protect, authorize('admin'), async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ message: 'User not found' });
    await user.deleteOne();
    res.json({ message: 'User removed' });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

export default router;
