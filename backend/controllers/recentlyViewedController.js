const User = require('../models/User');

// @desc    Get user's recently viewed products
// @route   GET /api/recently-viewed
// @access  Private
const getRecentlyViewed = async (req, res) => {
  try {
    const user = await User.findById(req.user._id).populate('recentlyViewed.product');
    const recentlyViewed = user.recentlyViewed
      .sort((a, b) => new Date(b.viewedAt) - new Date(a.viewedAt))
      .slice(0, 10)
      .map(item => item.product);
    res.json(recentlyViewed);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Add product to recently viewed (called when viewing a product)
// @route   POST /api/recently-viewed/:productId
// @access  Private
const addToRecentlyViewed = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    const productId = req.params.productId;

    // Remove if already exists
    user.recentlyViewed = user.recentlyViewed.filter(
      item => item.product.toString() !== productId
    );

    // Add to beginning
    user.recentlyViewed.unshift({
      product: productId,
      viewedAt: new Date()
    });

    // Keep only last 20
    if (user.recentlyViewed.length > 20) {
      user.recentlyViewed = user.recentlyViewed.slice(0, 20);
    }

    await user.save();
    await user.populate('recentlyViewed.product');

    res.json(user.recentlyViewed);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getRecentlyViewed, addToRecentlyViewed };
