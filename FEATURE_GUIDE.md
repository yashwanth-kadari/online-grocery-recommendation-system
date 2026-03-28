# E-Commerce Grocery Platform - Feature Guide

## 🚀 Quick Start

The application is now running:
- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:5000/api

### Default Test Accounts

**Admin User:**
- Email: `admin@example.com`
- Password: `password123`

**Regular User:**
- Email: `john@example.com`
- Password: `password123`

Or create a new account by clicking "Sign Up"

---

## 📱 User Features

### 1. **Authentication System** 🔐
- **Register**: Create new account with name, email, password
- **Login**: Access your account securely with JWT tokens
- **Logout**: Clear session and token
- **Protected Routes**: Only authenticated users can access certain features

**Where to find**:
- Login page: `/login`
- Register page: `/register`
- Navbar: Login/Register buttons when not authenticated

### 2. **Product Browsing & Search** 🔍
- **Browse All Products**: Home page displays all products
- **Search by Name**: Type in search box to find products
- **Filter by Category**: Select category to narrow results
- **Filter by Price Range**: Set min and max price
- **Filter by Rating**: Show only products with specific ratings
- **Sort Options**: Organize results by popularity, newest, price

**How to use**:
1. Go to Home page
2. Use search bar for keyword search
3. Click filters on sidebar (Category, Price, Rating)
4. Results update in real-time

### 3. **Product Details & Reviews** ⭐
- **View Full Details**: Click product card to see complete information
- **View Reviews**: Read customer reviews with ratings
- **Add Review**: Submit your own rating and comment (requires login)
- **View Recommendations**: See similar products
- **Stock Status**: Real-time inventory display

**How to use**:
1. Click on any product card
2. See product image, description, price, stock
3. Scroll to see reviews section
4. Write your review (login required)
5. See similar products at the bottom

### 4. **Shopping Cart** 🛍️
- **Add to Cart**: Add products with quantity selection
- **Remove Items**: Delete products from cart
- **Update Quantities**: Change quantities using dropdown
- **View Total**: See subtotal, taxes, shipping, total price
- **Clear Cart**: Empty all items at once
- **Persist Cart**: Cart saves to localStorage

**How to use**:
1. Click "Add to Cart" on product page
2. Select quantity from dropdown
3. View your cart (heart icon in navbar shows count)
4. Adjust quantities or remove items
5. Click "Proceed to Checkout"

### 5. **Wishlist** ❤️
- **Add to Wishlist**: Save products for later
- **View Wishlist**: See all saved items
- **Remove from Wishlist**: Remove items from wishlist
- **Add to Cart**: Directly add wishlist items to cart
- **Wishlist Persistence**: Saves to user account

**How to use**:
1. Click heart icon on product detail page
2. View wishlist from navbar heart icon
3. Click heart icon in navbar to see count
4. Add items to cart from wishlist page

### 6. **Recently Viewed Products** 👀
- **Auto Tracking**: System automatically tracks viewed products
- **View History**: Access from user profile (when implemented)
- **Personalization**: Helps with recommendations

**How it works**:
- Automatically tracked when viewing product details
- Stored in user account
- Used for personalized recommendations

### 7. **Smart Recommendations** 🤖
- **Purchase-Based**: Recommend based on your order history
- **Category-Based**: Suggest items from categories you browse
- **Frequently Bought Together**: Show products often bought with current items
- **Popular Products**: See trending items

**Where to find**:
- Product detail page: Similar Products section
- Homepage: Recommendations carousel
- Protected route: `/api/recommendations`

### 8. **Order Management** 📦
- **Place Order**: Complete purchase with shipping & payment
- **View History**: See all past orders
- **Order Status**: Track delivery status
- **Order Details**: View items, amounts, dates

**How to use**:
1. Proceed through checkout flow
2. Choose shipping address
3. Enter payment details
4. Complete payment
5. View order in Order History

### 9. **Checkout & Payment** 💳
- **Shipping Address**: Enter delivery address
- **Stripe Payment**: Secure card payment processing
- **Order Summary**: Review all items and amounts
- **Payment Confirmation**: Get confirmation after payment
- **Multiple Steps**: Address → Payment → Confirmation

**How to use**:
1. Click "Proceed to Checkout" from cart
2. Enter shipping address
3. Review order summary
4. Enter card details (use test cards for dev)
5. Complete payment
6. Redirected to order confirmation

**Test Payment Cards**:
- Success: `4242 4242 4242 4242`
- Decline: `4000 0000 0000 0002`
- Expiry: Any future date
- CVC: Any 3 digits

---

## 👨‍💼 Admin Features

### Access Admin Panel
1. Login with admin account (admin@example.com / password123)
2. Click admin icon (dashboard) in navbar
3. Access admin dashboard

### 1. **Dashboard** 📊
Shows overview statistics:
- Total Products count
- Total Users count
- Total Orders count
- Total Revenue
- Quick links to management areas

**Location**: `/admin/dashboard`

### 2. **Product Management** 📦
- **View All Products**: Table of all products
- **Add Product**: Create new product with details
- **Edit Product**: Modify existing product info
- **Delete Product**: Remove products from store
- **Fields**: Name, price, category, stock, image, description

**How to use**:
1. Go to "Manage Products" from dashboard
2. Click "+ Add Product" to create new
3. Fill form with product details
4. Click Edit icon to modify existing
5. Click Delete icon to remove (with confirmation)

**Product Fields**:
- Name: Product title
- Price: Product cost
- Category: Grocery category (vegetables, fruits, etc.)
- Stock: Quantity available
- Description: Details about product
- Image: Product image URL

### 3. **Order Management** 📋
- **View All Orders**: List of all customer orders
- **Order Details**: See items, customer, total
- **Update Status**: Mark orders as delivered
- **Payment Status**: View if payment is confirmed
- **Delivery Status**: Track delivery progress

**How to use**:
1. Go to "Manage Orders" from dashboard
2. Review order list
3. Click "Mark Delivered" to update status
4. See payment and delivery status for each order

**Status Indicators**:
- ✓ Green: Completed/Paid/Delivered
- ⏱ Yellow: Pending/Not Paid/Not Delivered

### 4. **User Management** 👥
- **View All Users**: List of all registered users
- **User Roles**: See who is admin and who is regular user
- **Change Role**: Promote user to admin or demote from admin
- **Delete User**: Remove users from system

**How to use**:
1. Go to "Manage Users" from dashboard
2. See all users with their roles
3. Click "Make Admin" to promote user
4. Click "Remove Admin" to demote user
5. Click "Delete" to remove user

---

## 🌟 Advanced Features

### Personalized Recommendations Logic

The system recommends products based on:

1. **Purchase History**: If you bought Milk → suggests Bread, Butter, Eggs
2. **Category Matching**: If viewing vegetables → suggests similar vegetables
3. **Frequently Bought Together**: Products commonly purchased together
4. **Popular Products**: Trending items in store

### Search Filter Combinations

You can combine multiple filters:
- Search "organic" + Filter by "Vegetables" + Price $0-20 + Rating 4+ 
- Results show organic vegetables under $20 with 4+ star rating

### Smart Price Display

- All prices clearly displayed
- Tax calculated at checkout (10% sales tax)
- Free shipping on orders over $100
- Flat $10 shipping for smaller orders

---

## 🔒 Security Features

### JWT Authentication
- Tokens expire after 30 days
- Tokens sent with every API request
- Protected endpoints verify token before access
- Logout clears token

### Password Security
- Passwords hashed with bcryptjs (industry standard)
- Never displayedplain text
- Validated on both frontend and backend

### Payment Security
- Stripe handles all sensitive card data
- Backend never sees full card numbers
- Payment intent verification before order creation
- HTTPS encryption in production

### Admin Protection
- Admin endpoints check `isAdmin` flag
- Non-admins cannot access admin routes
- Admin status in JWT token
- Middleware enforces admin-only access

---

## 💡 Tips & Tricks

### For Better Experience

1. **Add Multiple Items to Wishlist** before checkout
2. **Filter Products** before searching to narrow down options
3. **Check Recently Viewed** to quickly return to products
4. **Read Reviews** before purchasing to see customer feedback
5. **Use Test Cards** when testing payments (don't use real cards)

### For Admins

1. **Bulk Upload**: Add multiple products efficiently
2. **Regular Stats Check**: Monitor dashboard metrics
3. **Timely Updates**: Mark orders delivered promptly for customer satisfaction
4. **Stock Management**: Keep stock updated to reflect real inventory
5. **User Oversight**: Monitor new user registrations

---

## 🐛 Troubleshooting

### Login Issues
- **Problem**: "Invalid email or password"
  - **Solution**: Check credentials carefully, try test account
  
- **Problem**: Session expires
  - **Solution**: Login again, token expires after 30 days

### Wishlist/Cart Issues
- **Problem**: Items disappear from cart
  - **Solution**: Check localStorage, ensure browser hasn't cleared data
  
- **Problem**: Can't add to wishlist
  - **Solution**: Must be logged in to save to wishlist

### Checkout Issues
- **Problem**: Payment fails
  - **Solution**: Use test card numbers, check card details
  
- **Problem**: Address not saved
  - **Solution**: Fill all address fields before proceeding

### Admin Panel Issues
- **Problem**: Can't access admin dashboard
  - **Solution**: Must be logged in as admin user
  
- **Problem**: Can't create product
  - **Solution**: Fill all required fields, ensure valid image URL

---

## 📊 Database Structure

### User Profile
```
{
  name: "John Doe",
  email: "john@example.com",
  isAdmin: false,
  wishlist: [ProductId1, ProductId2],
  recentlyViewed: [
    { product: ProductId, viewedAt: Date },
    ...
  ]
}
```

### Product
```
{
  name: "Organic Carrots",
  price: 4.99,
  category: "Vegetables",
  countInStock: 50,
  description: "Fresh organic carrots",
  rating: 4.5,
  numReviews: 12,
  reviews: [
    {
      name: "User",
      rating: 5,
      comment: "Great quality!",
      user: UserId
    }
  ]
}
```

### Order
```
{
  user: UserId,
  orderItems: [
    {
      name: "Carrots",
      qty: 2,
      price: 4.99,
      product: ProductId
    }
  ],
  shippingAddress: {...},
  paymentMethod: "Stripe",
  totalPrice: 19.96,
  itemsPrice: 9.98,
  taxPrice: 1.00,
  shippingPrice: 10.00,
  isPaid: true,
  isDelivered: false
}
```

---

## 🚀 Next Steps

1. **Explore all features** as regular user
2. **Test checkout** with test payment cards
3. **Login as admin** to manage products/orders
4. **Add reviews** and build product ratings
5. **Test recommendations** by browsing different categories

---

**Version**: 1.0.0
**Last Updated**: March 2024
