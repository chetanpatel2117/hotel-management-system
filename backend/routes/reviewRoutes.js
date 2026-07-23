import express from 'express';
const router = express.Router();

const reviews = [
  { id: 1, guest: 'Maya', rating: 5, comment: 'Incredible stay and elegant service.' },
  { id: 2, guest: 'James', rating: 5, comment: 'Luxury interiors and perfect hospitality.' }
];

router.get('/', (_req, res) => {
  res.json(reviews);
});

export default router;
