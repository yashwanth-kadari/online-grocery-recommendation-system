const Product = require('../models/Product');
const Order = require('../models/Order');

// Recommendation Logic mapping exactly what the user provided as examples:
// If user buys bread → recommend butter, jam
// If user buys rice → recommend dal, oil
const ruleBasedRecs = {
  'bread': ['butter', 'jam', 'eggs', 'milk'],
  'rice': ['dal', 'oil', 'spices', 'salt'],
  'milk': ['bread', 'eggs', 'cereal'],
  'dal': ['rice', 'oil', 'spices']
};

// @desc    Get recommendations for a user based on their history or general usage
// @route   GET /api/recommendations
// @access  Private
const getRecommendations = async (req, res) => {
  try {
    const userId = req.user._id;
    
    // 1. Get user purchase history
    const orders = await Order.find({ user: userId }).populate('orderItems.product');
    
    let purchasedCategories = new Set();
    let purchasedProductNames = new Set();
    
    orders.forEach(order => {
      order.orderItems.forEach(item => {
        purchasedProductNames.add(item.name.toLowerCase());
      });
    });

    let recommendationNames = new Set();
    
    // 2. Apply Rule-based recommendations
    purchasedProductNames.forEach(name => {
      for (const [key, values] of Object.entries(ruleBasedRecs)) {
        if (name.includes(key)) {
          values.forEach(v => recommendationNames.add(v));
        }
      }
    });

    // 3. Find products matching the recommended names
    let recommendations = [];
    if (recommendationNames.size > 0) {
      const nameRegexArray = Array.from(recommendationNames).map(name => new RegExp(name, 'i'));
      recommendations = await Product.find({ name: { $in: nameRegexArray } }).limit(5);
    }

    // 4. Fill with popular products if we don't have enough recommendations
    if (recommendations.length < 5) {
      const popularProducts = await Product.find()
        .sort({ popularity: -1 })
        .limit(10);
        
      // Filter out products already in recommendations
      const recIds = recommendations.map(r => r._id.toString());
      const filteredPopular = popularProducts.filter(p => !recIds.includes(p._id.toString()));
      
      const needed = 5 - recommendations.length;
      recommendations = [...recommendations, ...filteredPopular.slice(0, needed)];
    }

    res.json(recommendations);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get recommendations based on similar product category (for product details page)
// @route   GET /api/recommendations/similar/:id
// @access  Public
const getSimilarProducts = async (req, res) => {
  try {
    const productId = req.params.id;
    const currentProduct = await Product.findById(productId);
    
    if (!currentProduct) {
      return res.status(404).json({ message: 'Product not found' });
    }

    // Find products in the same category, excluding the current product
    const similarProducts = await Product.find({ 
      category: currentProduct.category,
      _id: { $ne: currentProduct._id }
    }).limit(4);

    res.json(similarProducts);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getRecommendations, getSimilarProducts };
