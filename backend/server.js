const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const connectDB = require('./config/db');

const authRoutes = require('./routes/authRoutes');
const productRoutes = require('./routes/productRoutes');
const orderRoutes = require('./routes/orderRoutes');
const recommendationRoutes = require('./routes/recommendationRoutes');
const wishlistRoutes = require('./routes/wishlistRoutes');
const adminRoutes = require('./routes/adminRoutes');
const recentlyViewedRoutes = require('./routes/recentlyViewedRoutes');
const paymentRoutes = require('./routes/paymentRoutes');

dotenv.config();

// Connect to Database
connectDB().then(async () => {
  try {
    const User = require('./models/User');
    const Product = require('./models/Product');
    const Order = require('./models/Order');
    const products = require('./data/products');
    
    // Auto-seed if database is empty
    const count = await User.countDocuments();
    if (count === 0) {
      console.log('Database empty, seeding init data...');
      await User.insertMany([
        {
          name: 'Admin User',
          email: 'admin@example.com',
          password: 'password123',
          isAdmin: true,
        },
        {
          name: 'John Doe',
          email: 'john@example.com',
          password: 'password123',
        }
      ]);
      await Product.insertMany(products);
      console.log('Database seeded successfully!');
    }
  } catch (err) {
    console.error('Failed to auto-seed database:', err);
  }
});

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/products', productRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/recommendations', recommendationRoutes);
app.use('/api/wishlist', wishlistRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/recently-viewed', recentlyViewedRoutes);
app.use('/api/payment', paymentRoutes);

// Root route
app.get('/', (req, res) => {
  res.send('API is running...');
});

// Error handling middleware
app.use((req, res, next) => {
  const error = new Error(`Not Found - ${req.originalUrl}`);
  res.status(404);
  next(error);
});

app.use((err, req, res, next) => {
  const statusCode = res.statusCode === 200 ? 500 : res.statusCode;
  res.status(statusCode);
  res.json({
    message: err.message,
    stack: process.env.NODE_ENV === 'production' ? null : err.stack,
  });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
