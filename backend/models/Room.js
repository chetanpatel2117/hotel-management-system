import mongoose from 'mongoose';

const roomSchema = new mongoose.Schema({
  roomNumber: { type: String, required: true, unique: true },
  title: { type: String, required: true },
  type: { type: String, enum: ['Standard', 'Deluxe', 'Executive', 'Suite', 'Family', 'Presidential Suite'], default: 'Standard' },
  category: { type: String, default: 'Luxury' },
  capacity: { type: Number, default: 2 },
  price: { type: Number, required: true },
  floor: { type: Number, default: 1 },
  amenities: [{ type: String }],
  images: [{ type: String }],
  status: { type: String, enum: ['Available', 'Reserved', 'Occupied', 'Cleaning', 'Maintenance'], default: 'Available' },
  maintenanceStatus: { type: Boolean, default: false },
  description: String,
  createdAt: { type: Date, default: Date.now }
});

const Room = mongoose.model('Room', roomSchema);
export default Room;
