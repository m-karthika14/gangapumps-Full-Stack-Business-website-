const Review = require('../models/Review');

exports.getAllReviews = async (req, res) => {
  try {
    const reviews = await Review.find();
    res.json(reviews);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch reviews' });
  }
};

exports.createReview = async (req, res) => {
  try {
    const { productId, name, rating, comment } = req.body || {};
    const r = Number(rating);
    if (!name || !comment || !(r >= 1 && r <= 5)) {
      return res.status(400).json({ error: 'name, comment and a rating from 1 to 5 are required' });
    }
    const review = new Review({
      productId: productId ? String(productId).slice(0, 100) : undefined,
      name: String(name).trim().slice(0, 100),
      rating: Math.round(r),
      comment: String(comment).trim().slice(0, 2000),
      date: new Date().toISOString().split('T')[0]
    });
    const saved = await review.save();
    res.status(201).json(saved);
  } catch (err) {
    res.status(500).json({ error: 'Failed to create review' });
  }
};

exports.deleteReview = async (req, res) => {
  try {
    await Review.findByIdAndDelete(req.params.id);
    res.status(204).end();
  } catch (err) {
    res.status(500).json({ error: 'Failed to delete review' });
  }
};
