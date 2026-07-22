import mongoose from 'mongoose';

const bookingSchema = new mongoose.Schema({
  guestName: { type: String, required: true },
  guestEmail: { type: String, required: true },
  phone: { type: String, required: true },
  roomNumber: { type: String, required: true },
  checkIn: { type: Date, required: true },
  checkOut: { type: Date, required: true },
  status: { type: String, enum: ['Pending', 'Approved', 'Checked-In', 'Checked-Out', 'Cancelled'], default: 'Pending' },
  amount: { type: Number, required: true }
}, { timestamps: true });

export default mongoose.model('Booking', bookingSchema);
