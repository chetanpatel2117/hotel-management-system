import mongoose from 'mongoose';

const roomSchema = new mongoose.Schema({
  roomNumber: { type: String, required: true, unique: true },
  type: { type: String, required: true },
  floor: { type: String, required: true },
  price: { type: Number, required: true },
  status: { type: String, enum: ['Available', 'Occupied', 'Maintenance'], default: 'Available' },
  description: { type: String, default: '' }
}, { timestamps: true });

export default mongoose.model('Room', roomSchema);
