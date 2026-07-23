import express from 'express';
import User from '../models/User.js';
import { protect, authorizeRoles } from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/', protect, authorizeRoles('admin', 'manager'), async (_req, res) => {
  try {
    const staff = await User.find({ role: { $in: ['manager', 'receptionist', 'housekeeping', 'accountant', 'chef', 'security'] } }).select('-password');
    res.json(staff);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;
