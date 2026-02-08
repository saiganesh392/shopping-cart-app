const express = require('express');
const router = express.Router();
const Item = require('../models/Item');

// POST /items - Create a new item
router.post('/', async (req, res) => {
  try {
    const { name, description, price } = req.body;

    // Validate input
    if (!name || price === undefined) {
      return res.status(400).json({ message: 'Name and price are required' });
    }

    // Check if item already exists
    let item = await Item.findOne({ name });
    if (item) {
      return res.status(400).json({ message: 'Item already exists' });
    }

    // Create new item
    item = new Item({
      name,
      description,
      price
    });

    await item.save();

    res.status(201).json({ 
      message: 'Item created successfully',
      item 
    });
  } catch (err) {
    res.status(500).json({ message: 'Error creating item', error: err.message });
  }
});

// GET /items - List all items
router.get('/', async (req, res) => {
  try {
    const items = await Item.find();
    res.json(items);
  } catch (err) {
    res.status(500).json({ message: 'Error fetching items', error: err.message });
  }
});

module.exports = router;
