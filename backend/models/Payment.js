import mongoose from 'mongoose';

const paymentSchema = new mongoose.Schema({
  booking: { type: mongoose.Schema.Types.ObjectId, ref: 'Booking' },
  guest: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  amount: Number,
  method: { type: String, enum: ['Cash', 'Credit Card', 'Debit Card', 'UPI', 'Net Banking'], default: 'Cash' },
  status: { type: String, enum: ['Pending', 'Paid', 'Refunded'], default: 'Pending' },
  createdAt: { type: Date, default: Date.now }
});

const Payment = mongoose.model('Payment', paymentSchema);
export default Payment;
