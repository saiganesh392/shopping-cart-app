const express = require('express');
const router = express.Router();
const Cart = require('../models/Cart');
const Item = require('../models/Item');
const auth = require('../middleware/auth');

// POST /carts - Add item to cart (protected)
router.post('/', auth, async (req, res) => {
  try {
    const { itemId, quantity = 1 } = req.body;
    const userId = req.user._id;

    // Validate input
    if (!itemId) {
      return res.status(400).json({ message: 'Item ID is required' });
    }

    // Check if item exists
    const item = await Item.findById(itemId);
    if (!item) {
      return res.status(404).json({ message: 'Item not found' });
    }

    // Find or create cart for user
    let cart = await Cart.findOne({ userId });
    
    if (!cart) {
      // Create new cart if it doesn't exist
      cart = new Cart({
        userId,
        items: [{ itemId, quantity }],
        totalPrice: item.price * quantity
      });
    } else {
      // Check if item already exists in cart
      const existingItem = cart.items.find(item => item.itemId.toString() === itemId);
      
      if (existingItem) {
        // Update quantity if item already in cart
        existingItem.quantity += quantity;
      } else {
        // Add new item to cart
        cart.items.push({ itemId, quantity });
      }

      // Recalculate total price
      let totalPrice = 0;
      for (let cartItem of cart.items) {
        const itemData = await Item.findById(cartItem.itemId);
        totalPrice += itemData.price * cartItem.quantity;
      }
      cart.totalPrice = totalPrice;
    }

    await cart.save();

    // Populate item details before sending response
    await cart.populate('items.itemId');

    res.json({ 
      message: 'Item added to cart successfully',
      cart 
    });
  } catch (err) {
    res.status(500).json({ message: 'Error adding item to cart', error: err.message });
  }
});

// GET /carts - List all carts
router.get('/', async (req, res) => {
  try {
    const carts = await Cart.find().populate('userId', 'username').populate('items.itemId');
    res.json(carts);
  } catch (err) {
    res.status(500).json({ message: 'Error fetching carts', error: err.message });
  }
});

// GET /carts/user/:userId - Get cart for specific user (protected)
router.get('/user/:userId', auth, async (req, res) => {
  try {
    // Users can only view their own cart
    if (req.user._id.toString() !== req.params.userId) {
      return res.status(403).json({ message: 'Unauthorized access' });
    }

    const cart = await Cart.findOne({ userId: req.params.userId }).populate('items.itemId');
    
    if (!cart) {
      return res.json({ message: 'No cart found for this user', cart: null });
    }

    res.json(cart);
  } catch (err) {
    res.status(500).json({ message: 'Error fetching cart', error: err.message });
  }
});

// DELETE /carts/:cartId - Clear cart (protected)
router.delete('/:cartId', auth, async (req, res) => {
  try {
    const cart = await Cart.findById(req.params.cartId);

    if (!cart) {
      return res.status(404).json({ message: 'Cart not found' });
    }

    // Ensure user can only delete their own cart
    if (cart.userId.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Unauthorized access' });
    }

    // Clear items from cart instead of deleting the cart
    cart.items = [];
    cart.totalPrice = 0;
    await cart.save();

    res.json({ message: 'Cart cleared successfully' });
  } catch (err) {
    res.status(500).json({ message: 'Error clearing cart', error: err.message });
  }
});

module.exports = router;
