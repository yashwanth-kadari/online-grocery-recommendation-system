const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/authMiddleware');
const { getRecentlyViewed, addToRecentlyViewed } = require('../controllers/recentlyViewedController');

router.get('/', protect, getRecentlyViewed);
router.post('/:productId', protect, addToRecentlyViewed);

module.exports = router;
