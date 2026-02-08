require('dotenv').config();
const mongoose = require('mongoose');
const Item = require('./models/Item');

const items = [
  { name: 'Laptop', description: 'High-performance laptop', price: 999.99 },
  { name: 'Mouse', description: 'Wireless mouse', price: 29.99 },
  { name: 'Monitor', description: '27 inch 4K monitor', price: 399.99 },
  { name: 'Keyboard', description: 'Mechanical keyboard', price: 149.99 },
  { name: 'Headphones', description: 'Noise-cancelling headphones', price: 299.99 },
  { name: 'Webcam', description: '4K HD webcam', price: 79.99 },
  { name: 'USB Hub', description: '7-port USB 3.0 hub', price: 39.99 },
  { name: 'Phone Stand', description: 'Adjustable phone stand', price: 19.99 },
];

async function seedDatabase() {
  try {
    await mongoose.connect(process.env.MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true
    });

    console.log('✓ Connected to MongoDB');

    // Clear existing items
    await Item.deleteMany({});
    console.log('✓ Cleared existing items');

    // Insert new items
    const createdItems = await Item.insertMany(items);
    console.log(`✓ Created ${createdItems.length} items:`);

    createdItems.forEach(item => {
      console.log(`  - ${item.name} ($${item.price})`);
    });

    await mongoose.disconnect();
    console.log('✓ Database disconnected');

    process.exit(0);
  } catch (err) {
    console.error('✗ Error seeding database:', err.message);
    process.exit(1);
  }
}

seedDatabase();
