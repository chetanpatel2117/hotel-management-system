import mongoose from 'mongoose';

const roomSchema = new mongoose.Schema(
  {
    roomNumber: { type: String, required: true, unique: true },
    type: { type: String, required: true, enum: ['Single', 'Double', 'Deluxe', 'Executive', 'Suite', 'Family'] },
    price: { type: Number, required: true },
    status: { type: String, enum: ['Available', 'Occupied', 'Reserved', 'Cleaning', 'Maintenance'], default: 'Available' },
    capacity: { type: Number, default: 2 },
    description: { type: String, default: '' }
  },
  { timestamps: true }
);

const Room = mongoose.model('Room', roomSchema);
export default Room;
