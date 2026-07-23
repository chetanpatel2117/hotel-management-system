import express from 'express';
import { protect, authorizeRoles } from '../middleware/authMiddleware.js';

const router = express.Router();

const inventory = [
  { name: 'Bedsheets', stock: 120 },
  { name: 'Towels', stock: 95 },
  { name: 'Toiletries', stock: 80 },
  { name: 'Water Bottles', stock: 300 },
  { name: 'Cleaning Items', stock: 60 }
];

router.get('/', protect, authorizeRoles('admin', 'manager', 'housekeeping'), (_req, res) => {
  res.json(inventory);
});

export default router;
