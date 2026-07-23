import express from 'express';
import Booking from '../models/Booking.js';
import Room from '../models/Room.js';
import { protect, authorizeRoles } from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/', protect, authorizeRoles('admin', 'manager', 'receptionist'), async (_req, res) => {
  try {
    const bookings = await Booking.find().populate('room').populate('guest');
    res.json(bookings);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.post('/', protect, async (req, res) => {
  try {
    const booking = await Booking.create(req.body);
    await Room.findByIdAndUpdate(req.body.room, { status: 'Reserved' });
    res.status(201).json(booking);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.put('/:id', protect, async (req, res) => {
  try {
    const booking = await Booking.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(booking);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;
