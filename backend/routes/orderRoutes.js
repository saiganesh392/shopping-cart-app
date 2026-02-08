const express = require('express');
const router = express.Router();
const Order = require('../models/Order');
const Cart = require('../models/Cart');
const Item = require('../models/Item');
const auth = require('../middleware/auth');

// POST /orders - Convert cart to order (protected)
router.post('/', auth, async (req, res) => {
  try {
    const userId = req.user._id;

    // Find user's cart
    const cart = await Cart.findOne({ userId }).populate('items.itemId');

    if (!cart || cart.items.length === 0) {
      return res.status(400).json({ message: 'Cart is empty. Cannot place order.' });
    }

    // Create order from cart
    const order = new Order({
      userId,
      items: cart.items,
      totalPrice: cart.totalPrice,
      orderStatus: 'confirmed'
    });

    await order.save();

    // Clear the cart after order is placed
    cart.items = [];
    cart.totalPrice = 0;
    await cart.save();

    res.status(201).json({ 
      message: 'Order placed successfully',
      order 
    });
  } catch (err) {
    res.status(500).json({ message: 'Error placing order', error: err.message });
  }
});

// GET /orders - List all orders
router.get('/', async (req, res) => {
  try {
    const orders = await Order.find().populate('userId', 'username').populate('items.itemId');
    res.json(orders);
  } catch (err) {
    res.status(500).json({ message: 'Error fetching orders', error: err.message });
  }
});

// GET /orders/user/:userId - Get orders for specific user (protected)
router.get('/user/:userId', auth, async (req, res) => {
  try {
    // Users can only view their own orders
    if (req.user._id.toString() !== req.params.userId) {
      return res.status(403).json({ message: 'Unauthorized access' });
    }

    const orders = await Order.find({ userId: req.params.userId }).populate('items.itemId');
    
    res.json(orders);
  } catch (err) {
    res.status(500).json({ message: 'Error fetching orders', error: err.message });
  }
});

module.exports = router;
