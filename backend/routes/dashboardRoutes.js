import express from 'express';
import Room from '../models/Room.js';
import Booking from '../models/Booking.js';
import Payment from '../models/Payment.js';
import User from '../models/User.js';
import { protect, authorizeRoles } from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/summary', protect, authorizeRoles('admin', 'manager', 'receptionist'), async (_req, res) => {
  try {
    const totalRooms = await Room.countDocuments();
    const availableRooms = await Room.countDocuments({ status: 'Available' });
    const occupiedRooms = await Room.countDocuments({ status: 'Occupied' });
    const reservedRooms = await Room.countDocuments({ status: 'Reserved' });
    const bookings = await Booking.countDocuments();
    const guests = await User.countDocuments({ role: 'customer' });
    const staff = await User.countDocuments({ role: { $in: ['manager', 'receptionist', 'housekeeping', 'accountant', 'chef', 'security'] } });
    const payments = await Payment.aggregate([{ $group: { _id: null, total: { $sum: '$amount' } } }]);

    res.json({
      totalRooms,
      availableRooms,
      occupiedRooms,
      reservedRooms,
      bookings,
      guests,
      staff,
      monthlyRevenue: payments[0]?.total || 0
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;
