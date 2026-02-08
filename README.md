# Shopping Cart Application - MERN Stack

A complete e-commerce shopping cart application built with MongoDB, Express, React, and Node.js.

## Features

✅ User Signup & Login  
✅ Token-based Authentication (JWT)  
✅ Single Device Session Management  
✅ Browse Items  
✅ Add Items to Cart  
✅ View Cart Items  
✅ Checkout & Order Placement  
✅ View Order History  

## Project Structure

```
shopping-cart-app/
├── backend/
│   ├── models/
│   │   ├── User.js
│   │   ├── Item.js
│   │   ├── Cart.js
│   │   └── Order.js
│   ├── middleware/
│   │   └── auth.js
│   ├── routes/
│   │   ├── userRoutes.js
│   │   ├── itemRoutes.js
│   │   ├── cartRoutes.js
│   │   └── orderRoutes.js
│   ├── server.js
│   ├── package.json
│   └── .env
└── frontend/
    ├── src/
    │   ├── components/
    │   │   ├── Login.jsx
    │   │   └── ItemList.jsx
    │   ├── App.jsx
    │   ├── main.jsx
    │   ├── index.css
    │   └── apiService.js
    ├── index.html
    ├── vite.config.js
    ├── tailwind.config.js
    ├── postcss.config.js
    └── package.json
```

## Installation & Setup

### Prerequisites
- Node.js (v14+)
- MongoDB (running locally or MongoDB Atlas)

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Update `.env` file with your MongoDB connection:
```
MONGODB_URI=mongodb://localhost:27017/shopping-cart
JWT_SECRET=your_secret_key_here
PORT=5000
```

4. Start the backend server:
```bash
npm start
# or for development with auto-reload:
npm run dev
```

The backend will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

The frontend will run on `http://localhost:3000`

## API Endpoints

### User Endpoints
- `POST /users` - Create a new user (Signup)
- `GET /users` - List all users
- `POST /users/login` - Login user
- `POST /users/logout` - Logout user (Protected)

### Item Endpoints
- `POST /items` - Create a new item
- `GET /items` - List all items

### Cart Endpoints
- `POST /carts` - Add item to cart (Protected)
- `GET /carts` - List all carts
- `GET /carts/user/:userId` - Get user's cart (Protected)
- `DELETE /carts/:cartId` - Clear cart (Protected)

### Order Endpoints
- `POST /orders` - Convert cart to order (Protected)
- `GET /orders` - List all orders
- `GET /orders/user/:userId` - Get user's orders (Protected)

## Single Device Session Management

The application enforces single device login:
- When a user logs in, a JWT token is generated and stored in the database
- If the same user tries to login from another device, the request is blocked
- The user must logout to login from a different device
- On logout, the token is cleared from the database

## Testing the Application

### Step 1: Create Sample Items (using Terminal/Postman)
```bash
curl -X POST http://localhost:5000/items \
  -H "Content-Type: application/json" \
  -d '{"name":"Laptop","description":"High-performance laptop","price":999.99}'

curl -X POST http://localhost:5000/items \
  -H "Content-Type: application/json" \
  -d '{"name":"Mouse","description":"Wireless mouse","price":29.99}'

curl -X POST http://localhost:5000/items \
  -H "Content-Type: application/json" \
  -d '{"name":"Monitor","description":"27 inch 4K monitor","price":399.99}'
```

### Step 2: Test the Frontend
1. Open http://localhost:3000
2. Signup with any username/password
3. Login with the same credentials
4. Add items to cart
5. Checkout to place an order
6. View order history

## Technologies Used

### Backend
- Node.js
- Express.js
- MongoDB & Mongoose
- JWT (jsonwebtoken)
- Bcryptjs
- CORS

### Frontend
- React 18
- Vite
- Tailwind CSS
- Lucide React (Icons)
- Axios

## Key Features Explained

1. **Authentication**: JWT-based with token stored in MongoDB for session management
2. **Single Device Session**: Only one active token per user
3. **Cart Management**: Users can add items to their cart and view before checkout
4. **Order History**: Users can view all their past orders
5. **Protected Routes**: Cart and order endpoints require valid JWT tokens

## Security Notes

- Passwords are hashed using bcryptjs
- JWT tokens are verified against database records
- CORS is enabled for frontend communication
- Change JWT_SECRET in production
- Use HTTPS in production
- Consider adding rate limiting for login attempts
