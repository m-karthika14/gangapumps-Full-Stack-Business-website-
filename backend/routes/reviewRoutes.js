const express = require('express');
const router = express.Router();
const requireAdmin = require('../middleware/requireAdmin');
const reviewController = require('../controllers/reviewController');

router.get('/', reviewController.getAllReviews);                     // public
router.post('/', reviewController.createReview);                     // public
router.delete('/:id', requireAdmin, reviewController.deleteReview);  // admin only

module.exports = router;
