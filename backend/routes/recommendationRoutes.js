const express = require('express');
const router = express.Router();
const { getRecommendations, getSimilarProducts } = require('../controllers/recommendationController');
const { protect } = require('../middleware/authMiddleware');

router.route('/').get(protect, getRecommendations);
router.route('/similar/:id').get(getSimilarProducts);

module.exports = router;
