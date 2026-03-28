# E-Commerce API Documentation

## Base URL
```
http://localhost:5000/api
```

## Authentication

### JWT Token Format
All authenticated endpoints require this header:
```
Authorization: Bearer <token>
```

The token is obtained from login/register endpoints and stored in localStorage as part of `userInfo` object.

---

## 🔐 Authentication Endpoints

### 1. Register User
```http
POST /auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}
```

**Response (201 Created)**:
```json
{
  "_id": "user_id",
  "name": "John Doe",
  "email": "john@example.com",
  "isAdmin": false,
  "token": "jwt_token_here"
}
```

**Error (400)**:
```json
{
  "message": "User already exists"
}
```

### 2. Login User
```http
POST /auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123"
}
```

**Response (200 OK)**:
```json
{
  "_id": "user_id",
  "name": "John Doe",
  "email": "john@example.com",
  "isAdmin": false,
  "token": "jwt_token_here"
}
```

**Error (401)**:
```json
{
  "message": "Invalid email or password"
}
```

---

## 📦 Product Endpoints

### 1. Get All Products (with filters)
```http
GET /products?keyword=apple&category=Fruits&minPrice=0&maxPrice=100&rating=3
```

**Query Parameters**:
- `keyword` (optional): Search by product name
- `category` (optional): Filter by category
- `minPrice` (optional): Minimum product price (default: 0)
- `maxPrice` (optional): Maximum product price (default: 100000)
- `rating` (optional): Minimum product rating (1-5)

**Response (200 OK)**:
```json
[
  {
    "_id": "product_id",
    "name": "Apple",
    "price": 3.99,
    "category": "Fruits",
    "description": "Fresh red apples",
    "image": "image_url",
    "countInStock": 50,
    "rating": 4.5,
    "numReviews": 12,
    "reviews": [],
    "popularity": 150,
    "createdAt": "2024-03-01T00:00:00Z"
  },
  ...
]
```

### 2. Get Product Details
```http
GET /products/:id
```

**Parameters**:
- `id`: Product MongoDB ObjectId

**Response (200 OK)**:
```json
{
  "_id": "product_id",
  "name": "Apple",
  "price": 3.99,
  "category": "Fruits",
  "description": "Fresh red apples",
  "image": "image_url",
  "countInStock": 50,
  "rating": 4.5,
  "numReviews": 12,
  "reviews": [
    {
      "_id": "review_id",
      "name": "John",
      "rating": 5,
      "comment": "Great apples!",
      "user": "user_id",
      "createdAt": "2024-03-10T00:00:00Z"
    }
  ],
  "popularity": 150,
  "relatedProducts": ["product_id1", "product_id2"]
}
```

**Note**: Increases popularity counter by 1 on each view.

### 3. Get All Categories
```http
GET /products/categories
```

**Response (200 OK)**:
```json
["Fruits", "Vegetables", "Dairy", "Bakery", "Meat"]
```

### 4. Add Product Review
```http
POST /products/:id/reviews
Authorization: Bearer <token>
Content-Type: application/json

{
  "rating": 5,
  "comment": "Excellent quality apples!"
}
```

**Parameters**:
- `id`: Product MongoDB ObjectId

**Request Body**:
- `rating` (required, 1-5): Star rating
- `comment` (required): Review text

**Response (201 Created)**:
```json
{
  "message": "Review added"
}
```

**Errors**:
- `400`: "Product already reviewed" (user can only review once)
- `404`: "Product not found"

### 5. Create Product (Admin)
```http
POST /products
Authorization: Bearer <token>
Content-Type: application/json

{
  "name": "Organic Tomatoes",
  "price": 5.99,
  "description": "Fresh organic tomatoes",
  "image": "image_url",
  "category": "Vegetables",
  "countInStock": 30
}
```

**Response (201 Created)**:
```json
{
  "_id": "new_product_id",
  "name": "Organic Tomatoes",
  "price": 5.99,
  ...
}
```

**Requirements**: User must be admin

### 6. Update Product (Admin)
```http
PUT /products/:id
Authorization: Bearer <token>
Content-Type: application/json

{
  "name": "Organic Tomatoes",
  "price": 6.99,
  "countInStock": 25,
  "description": "Updated description",
  "image": "new_image_url",
  "category": "Vegetables"
}
```

**Response (200 OK)**: Updated product object

### 7. Delete Product (Admin)
```http
DELETE /products/:id
Authorization: Bearer <token>
```

**Response (200 OK)**:
```json
{
  "message": "Product removed"
}
```

---

## 🛍️ Cart & Order Endpoints

### 1. Create Order
```http
POST /orders
Authorization: Bearer <token>
Content-Type: application/json

{
  "orderItems": [
    {
      "name": "Apple",
      "qty": 2,
      "image": "image_url",
      "price": 3.99,
      "product": "product_id"
    }
  ],
  "shippingAddress": {
    "address": "123 Main St",
    "city": "New York",
    "postalCode": "10001",
    "country": "USA"
  },
  "paymentMethod": "Stripe",
  "itemsPrice": 7.98,
  "taxPrice": 0.80,
  "shippingPrice": 10,
  "totalPrice": 18.78
}
```

**Response (201 Created)**:
```json
{
  "_id": "order_id",
  "user": "user_id",
  "orderItems": [...],
  "shippingAddress": {...},
  "paymentMethod": "Stripe",
  "totalPrice": 18.78,
  "isPaid": false,
  "isDelivered": false,
  "createdAt": "2024-03-15T00:00:00Z"
}
```

**Requirements**: User must be authenticated

### 2. Get My Orders
```http
GET /orders/myorders
Authorization: Bearer <token>
```

**Response (200 OK)**:
```json
[
  {
    "_id": "order_id",
    "user": "user_id",
    "orderItems": [...],
    "totalPrice": 18.78,
    "isPaid": true,
    "isDelivered": false,
    "createdAt": "2024-03-15T00:00:00Z"
  },
  ...
]
```

---

## ❤️ Wishlist Endpoints

### 1. Get Wishlist
```http
GET /wishlist
Authorization: Bearer <token>
```

**Response (200 OK)**:
```json
[
  {
    "_id": "product_id",
    "name": "Organic Carrots",
    "price": 4.99,
    "image": "image_url",
    ...
  },
  ...
]
```

### 2. Add to Wishlist
```http
POST /wishlist/:productId
Authorization: Bearer <token>
```

**Parameters**:
- `productId`: Product MongoDB ObjectId

**Response (200 OK)**:
```json
[
  // Updated wishlist with new product
]
```

**Errors**:
- `400`: "Product already in wishlist"
- `404`: "Product not found"

### 3. Remove from Wishlist
```http
DELETE /wishlist/:productId
Authorization: Bearer <token>
```

**Response (200 OK)**:
```json
[
  // Updated wishlist with product removed
]
```

---

## 👀 Recently Viewed Endpoints

### 1. Get Recently Viewed Products
```http
GET /recently-viewed
Authorization: Bearer <token>
```

**Response (200 OK)**:
```json
[
  {
    "_id": "product_id",
    "name": "Apple",
    "price": 3.99,
    ...
  },
  ...
]
```

Returns last 20 most recently viewed products, sorted by view time.

### 2. Add to Recently Viewed
```http
POST /recently-viewed/:productId
Authorization: Bearer <token>
```

**Parameters**:
- `productId`: Product MongoDB ObjectId

**Response (200 OK)**:
```json
[
  // Updated recently viewed list
]
```

**Note**: This endpoint is called automatically when viewing product details.

---

## 🤖 Recommendation Endpoints

### 1. Get Personalized Recommendations
```http
GET /recommendations
Authorization: Bearer <token>
```

**Response (200 OK)**:
```json
[
  {
    "_id": "product_id",
    "name": "Bread",
    "price": 3.99,
    "category": "Bakery",
    ...
  },
  ...
]
```

Returns up to 5 recommendations based on:
1. Purchase history with rule-based logic
2. Popular products if not enough rule-based matches

**Rules**:
- Buy Milk → Suggest Bread, Eggs, Cereal
- Buy Bread → Suggest Butter, Jam, Eggs, Milk
- Buy Rice → Suggest Dal, Oil, Spices, Salt
- Buy Dal → Suggest Rice, Oil, Spices

### 2. Get Similar Products
```http
GET /recommendations/similar/:id
```

**Parameters**:
- `id`: Product MongoDB ObjectId

**Response (200 OK)**:
```json
[
  {
    "_id": "product_id",
    "name": "Red Tomatoes",
    "price": 5.99,
    "category": "Vegetables",
    ...
  },
  ...
]
```

Returns products in same category (max 4), excluding the current product.

---

## 💳 Payment Endpoints

### 1. Create Payment Intent
```http
POST /payment/create-payment-intent
Authorization: Bearer <token>
Content-Type: application/json

{
  "amount": 19.99,
  "orderItems": [
    {
      "name": "Apple",
      "qty": 2,
      "price": 3.99,
      "product": "product_id"
    }
  ]
}
```

**Response (200 OK)**:
```json
{
  "clientSecret": "pi_test_secret_...",
  "paymentIntentId": "pi_test_..."
}
```

**Frontend Usage**:
```javascript
// Use clientSecret with Stripe.js
const { paymentIntent } = await stripe.confirmCardPayment(clientSecret, {
  payment_method: { card: cardElement }
});
```

### 2. Update Order Payment Status
```http
PUT /payment/orders/:id
Authorization: Bearer <token>
Content-Type: application/json

{
  "paymentIntentId": "pi_test_..."
}
```

**Response (200 OK)**:
```json
{
  "_id": "order_id",
  "isPaid": true,
  "paidAt": "2024-03-15T12:00:00Z",
  "paymentResult": {
    "id": "pi_test_...",
    "status": "succeeded",
    "email_address": "john@example.com"
  },
  ...
}
```

### 3. Stripe Webhook
```http
POST /payment/webhook
Content-Type: application/json
Stripe-Signature: <signature>

{
  "type": "payment_intent.succeeded",
  "data": {...}
}
```

**Handled Events**:
- `payment_intent.succeeded`: Payment completed
- `payment_intent.payment_failed`: Payment failed

---

## 👨‍💼 Admin Endpoints

All admin endpoints require `isAdmin: true` in JWT token.

### 1. Get Dashboard Statistics
```http
GET /admin/stats
Authorization: Bearer <token>
```

**Response (200 OK)**:
```json
{
  "totalProducts": 45,
  "totalUsers": 23,
  "totalOrders": 156,
  "totalRevenue": 3450.75
}
```

### 2. Get All Orders
```http
GET /admin/orders
Authorization: Bearer <token>
```

**Response (200 OK)**:
```json
[
  {
    "_id": "order_id",
    "user": {
      "_id": "user_id",
      "name": "John Doe",
      "email": "john@example.com"
    },
    "orderItems": [...],
    "totalPrice": 18.78,
    "isPaid": true,
    "isDelivered": false,
    "paidAt": "2024-03-15T00:00:00Z",
    "createdAt": "2024-03-15T00:00:00Z"
  },
  ...
]
```

### 3. Update Order Status
```http
PUT /admin/orders/:id
Authorization: Bearer <token>
Content-Type: application/json

{
  "isDelivered": true
}
```

**Response (200 OK)**:
```json
{
  "_id": "order_id",
  "isDelivered": true,
  "deliveredAt": "2024-03-20T00:00:00Z",
  ...
}
```

### 4. Get All Users
```http
GET /admin/users
Authorization: Bearer <token>
```

**Response (200 OK)**:
```json
[
  {
    "_id": "user_id",
    "name": "John Doe",
    "email": "john@example.com",
    "isAdmin": false,
    "createdAt": "2024-03-01T00:00:00Z"
  },
  ...
]
```

### 5. Update User Role
```http
PUT /admin/users/:id
Authorization: Bearer <token>
Content-Type: application/json

{
  "isAdmin": true
}
```

**Response (200 OK)**:
```json
{
  "_id": "user_id",
  "name": "John Doe",
  "isAdmin": true,
  ...
}
```

### 6. Delete User
```http
DELETE /admin/users/:id
Authorization: Bearer <token>
```

**Response (200 OK)**:
```json
{
  "message": "User removed"
}
```

---

## Error Handling

### Common Error Responses

**400 Bad Request**:
```json
{
  "message": "Invalid request data"
}
```

**401 Unauthorized**:
```json
{
  "message": "Not authorized, token failed"
}
```

**403 Forbidden**:
```json
{
  "message": "Not authorized as an admin"
}
```

**404 Not Found**:
```json
{
  "message": "Product not found"
}
```

**500 Internal Server Error**:
```json
{
  "message": "Server error message"
}
```

---

## Rate Limiting

Currently no rate limiting implemented. For production, implement:
- Express rate limit middleware
- 100 requests per 15 minutes per IP
- Different limits for admin vs user endpoints

---

## Pagination

Currently no pagination implemented. For large datasets, implement:
- Query parameters: `?page=1&limit=20`
- Response metadata: `{ data: [...], total: 100, page: 1, pages: 5 }`

---

## Caching

For production optimization:
- Redis cache for popular products
- 1-hour cache for product listings
- Invalidate on product updates

---

## Testing with cURL

### Example: Get all products
```bash
curl -X GET http://localhost:5000/api/products
```

### Example: Create order (with token)
```bash
curl -X POST http://localhost:5000/api/orders \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  -H "Content-Type: application/json" \
  -d '{
    "orderItems": [...],
    "shippingAddress": {...},
    "paymentMethod": "Stripe",
    "totalPrice": 19.99
  }'
```

### Example: Add review
```bash
curl -X POST http://localhost:5000/api/products/PRODUCT_ID/reviews \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  -H "Content-Type: application/json" \
  -d '{
    "rating": 5,
    "comment": "Great product!"
  }'
```

---

**API Version**: 1.0.0
**Last Updated**: March 2024
