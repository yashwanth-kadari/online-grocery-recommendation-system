# Online Grocery Recommendation System (MERN Stack)

A complete e-commerce solution with smart recommendation logic based on user purchases.

## Tech Stack
- MongoDB & Mongoose
- Express.js
- React.js with Vite
- Node.js
- Tailwind CSS

## Features
- User Registration & Login with JWT
- Browse complete grocery catalog with search & category filtering
- Intelligent Recommendation Engine:
  - Suggests items based on history (if user bought bread, recommends butter, jam).
  - Matches items based on associated categories (if user bought rice, recommends dal, oil).
  - Fills empty slots with globally popular products.
- Similar product suggestions on the product details page.
- Add items to the cart, modify quantity, or remove them.
- Checkout and place an order.
- Order history tracking.

## Getting Started

### Prerequisites
- Node.js installed
- MongoDB installed locally or MongoDB Atlas connection string

### 1. Backend Setup

1. Open a terminal and navigate to the backend directory:
   ```bash
   cd backend
   ```
2. Install backend dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file based on `.env.example` in the backend folder. Add your MongoDB URI and JWT Secret:
   ```env
   PORT=5000
   MONGO_URI=mongodb://localhost:27017/grocery-recommender
   JWT_SECRET=your_super_secret_jwt_key_12345
   ```
4. Seed the database with sample products and admin user:
   ```bash
   npm run seed
   ```
5. Start the backend server:
   ```bash
   npm start
   ```
   *(Or `npm run dev` to use nodemon)*

### 2. Frontend Setup

1. Open a new terminal and navigate to the frontend directory:
   ```bash
   cd frontend
   ```
2. Install frontend dependencies:
   ```bash
   npm install
   ```
3. Start the Vite React development server:
   ```bash
   npm run dev
   ```

### Default Credentials
After running the seed script, you can log in with:
- **Email:** `admin@example.com`
- **Password:** `password123`

You can also register a brand new account and start purchasing to see the recommendation engine in action!
