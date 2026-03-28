# Complete E-Commerce Grocery Platform - Setup Guide

## Project Overview

This is a full-featured e-commerce grocery platform built with:
- **Backend**: Node.js + Express + MongoDB
- **Frontend**: React + Vite + Tailwind CSS
- **Payment**: Stripe
- **Authentication**: JWT

## Features Implemented

### Core Features ✅
1. **Smart Recommendation Engine** - Based on purchase history & categories
2. **Search & Filter** - By name, category, price, rating
3. **Shopping Cart** - Add, remove, update quantities
4. **User Authentication** - Register, login, logout with JWT
5. **Order Management** - Place orders, view history, track status

### Advanced Features ✅
6. **Admin Panel** - Manage products, orders, users, view dashboard stats
7. **Wishlist** - Save products for later
8. **Product Rating & Reviews** - Rate and review products
9. **Recently Viewed Products** - Track viewing history
10. **Stripe Payment Integration** - Secure payment processing

## Project Structure

```
project/
├── backend/
│   ├── config/          # Database configuration
│   ├── controllers/     # Route handlers
│   ├── middleware/      # Authentication middleware
│   ├── models/          # MongoDB schemas
│   ├── routes/          # API routes
│   ├── data/            # Sample data
│   ├── server.js        # Express server entry point
│   ├── package.json
│   └── .env
│
├── frontend/
│   ├── src/
│   │   ├── components/  # React components
│   │   ├── context/     # Context API providers
│   │   ├── pages/       # Page components
│   │   ├── utils/       # Helper functions
│   │   ├── App.jsx      # Main app component
│   │   └── main.jsx     # Entry point
│   ├── package.json
│   ├── .env
│   └── vite.config.js
│
└── README.md
```

## Installation & Setup

### Prerequisites
- Node.js (v16+)
- npm or yarn
- MongoDB (local or Atlas)
- Stripe account (for payment)

### Backend Setup

1. **Navigate to backend directory**
   ```bash
   cd backend
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or with yarn
   yarn install
   ```

3. **Configure environment variables** (`.env` already created)
   ```
   MONGO_URI=your_mongodb_connection_string
   JWT_SECRET=your_secret_key
   PORT=5000
   STRIPE_SECRET_KEY=your_stripe_secret_key
   STRIPE_WEBHOOK_SECRET=your_webhook_secret
   ```

4. **Start the server**
   ```bash
   npm run dev        # Development with nodemon
   # or
   npm start          # Production
   ```

The backend will run on `http://localhost:5000`

### Frontend Setup

1. **Navigate to frontend directory**
   ```bash
   cd frontend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment variables** (`.env` already created)
   ```
   VITE_API_URL=http://localhost:5000/api
   VITE_STRIPE_PUBLIC_KEY=your_stripe_public_key
   ```

4. **Start development server**
   ```bash
   npm run dev
   ```

The frontend will run on `http://localhost:5173`

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user

### Products
- `GET /api/products` - Get all products (with filters)
- `GET /api/products/:id` - Get product details
- `GET /api/products/categories` - Get all categories
- `POST /api/products/:id/reviews` - Add review (Protected)

### Cart & Orders
- `POST /api/orders` - Create order (Protected)
- `GET /api/orders/myorders` - Get user orders (Protected)

### Wishlist
- `GET /api/wishlist` - Get wishlist (Protected)
- `POST /api/wishlist/:productId` - Add to wishlist (Protected)
- `DELETE /api/wishlist/:productId` - Remove from wishlist (Protected)

### Recently Viewed
- `GET /api/recently-viewed` - Get recently viewed products (Protected)
- `POST /api/recently-viewed/:productId` - Track product view (Protected)

### Recommendations
- `GET /api/recommendations` - Get personalized recommendations (Protected)
- `GET /api/recommendations/similar/:id` - Get similar products

### Payment
- `POST /api/payment/create-payment-intent` - Create Stripe payment intent (Protected)
- `PUT /api/payment/orders/:id` - Update order payment status (Protected)
- `POST /api/payment/webhook` - Stripe webhook handler

### Admin (Protected - requires isAdmin: true)
- `GET /api/admin/stats` - Dashboard statistics
- `GET /api/admin/orders` - View all orders
- `PUT /api/admin/orders/:id` - Update order status
- `GET /api/admin/users` - View all users
- `PUT /api/admin/users/:id` - Update user role
- `DELETE /api/admin/users/:id` - Delete user

## User Roles

### Regular User
- Browse products
- Add to cart & checkout
- View recommendations
- Add to wishlist
- View order history
- Write reviews

### Admin User
- All regular user features +
- Add/Edit/Delete products
- View all orders and update status
- View all users and manage roles
- View dashboard statistics

**Default Admin Credentials** (auto-seeded):
- Email: `admin@example.com`
- Password: `password123`

## Stripe Setup

1. **Create Stripe Account**: https://stripe.com
2. **Get API Keys**:
   - Go to Dashboard > Developers > API Keys
   - Get your Publishable Key (pk_test_...)
   - Get your Secret Key (sk_test_...)

3. **Add to Environment Variables**:
   - Backend `.env`: `STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET`
   - Frontend `.env`: `VITE_STRIPE_PUBLIC_KEY`

4. **For Production**: Use live keys (pk_live_..., sk_live_...)

## Running the Application

### Terminal 1 - Backend
```bash
cd backend
npm run dev
```

### Terminal 2 - Frontend
```bash
cd frontend
npm run dev
```

### Access Application
- Frontend: http://localhost:5173
- Backend API: http://localhost:5000/api

## Testing

### Sample Products
The database is auto-seeded with grocery products when first run.

### Test Payment (Stripe)
Use these test card numbers:
- **Successful**: 4242 4242 4242 4242
- **Fails**: 4000 0000 0000 0002
- Expiry: Any future date
- CVC: Any 3 digits

### Admin Dashboard
1. Login with admin credentials (or register as user and promote to admin)
2. Click the admin icon (dashboard) in navbar
3. Access product, order, and user management

## Build for Production

### Frontend
```bash
cd frontend
npm run build
# Output in dist/ folder
```

### Backend
```bash
cd backend
# Set NODE_ENV=production in .env
npm start
```

## Troubleshooting

### MongoDB Connection Issues
- Ensure MongoDB is running: `mongod`
- Check connection string in `.env`
- Verify network access in MongoDB Atlas if using cloud

### CORS Errors
- Backend has CORS enabled for development
- Update frontend API URL in frontend `.env` if needed

### Stripe Payment Issues
- Verify test keys are used in development
- Check that payment intent creation succeeds before card element
- Ensure webhook secret is correct for local testing

### Port Already in Use
- Backend default: 5000 (change in `.env`)
- Frontend default: 5173 (change in vite.config.js)

## Database Schema

### User
- name, email, password (hashed with bcrypt)
- isAdmin flag
- wishlist array
- recentlyViewed array with timestamps

### Product
- name, description, price
- category, countInStock
- image URL
- reviews array with ratings
- rating and numReviews calculated fields
- popularity counter

### Order
- user reference
- orderItems array
- shippingAddress
- paymentMethod, paymentResult
- totalPrice, taxPrice, shippingPrice
- isPaid, paidAt
- isDelivered, deliveredAt

## Performance Tips

1. **Enable Caching**
   - Frontend: Use React.memo for components
   - Backend: Implement Redis for frequently accessed data

2. **Database Optimization**
   - Add indexes on frequently queried fields
   - Use pagination for large collections

3. **Frontend Optimization**
   - Lazy load images
   - Code splitting with React.lazy
   - Minify CSS/JS

4. **API Optimization**
   - Implement rate limiting
   - Add request caching
   - Use compression middleware

## Security Considerations

1. **JWT Tokens**
   - Stored in localStorage (consider using httpOnly cookies)
   - 30-day expiration
   - Change JWT_SECRET in production

2. **Password Security**
   - Hashed with bcryptjs (10 salt rounds)
   - No plaintext storage

3. **Admin Protection**
   - All admin endpoints verify isAdmin flag
   - Middleware prevents unauthorized access

4. **Payment Security**
   - Stripe handles sensitive card data
   - Never expose sk_ keys in frontend

## Next Steps & Enhancements

1. **Email Notifications**
   - Setup with Nodemailer or SendGrid
   - Send order confirmations

2. **Inventory Management**
   - Auto-update stock on order
   - Low stock notifications

3. **Analytics**
   - Track user behavior
   - Product performance metrics

4. **Mobile App**
   - React Native version
   - PWA configuration

5. **Multi-language Support**
   - i18n integration
   - Localized content

6. **Advanced Recommendations**
   - Machine learning algorithms
   - Collaborative filtering

## Support & Documentation

- Backend: Express.js docs
- Frontend: React docs
- Database: MongoDB docs
- Payment: Stripe API docs
- CSS: Tailwind CSS docs

---

**Last Updated**: March 2024
**Version**: 1.0.0
