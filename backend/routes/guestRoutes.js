import express from 'express';
import User from '../models/User.js';
import { protect, authorizeRoles } from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/', protect, authorizeRoles('admin', 'manager', 'receptionist'), async (_req, res) => {
  try {
    const guests = await User.find({ role: 'customer' }).select('-password');
    res.json(guests);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;
