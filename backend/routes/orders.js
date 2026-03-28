const express = require('express');
const Order = require('../models/Order');
const router = express.Router();

// Get user orders
router.get('/:userId', async (req, res) => {
  try {
    const { userId } = req.params;
    const orders = await Order.find({
      $or: [{ buyerId: userId }, { farmerId: userId }]
    }).populate('cropId').sort({ createdAt: -1 });

    const mappedOrders = orders.map(o => {
      const order = o.toObject();
      order.id = order._id;
      // Extract crop name for display if populated
      order.cropName = order.cropId ? order.cropId.name : 'Unknown Crop';
      return order;
    });

    res.json(mappedOrders);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch orders' });
  }
});

// Place order
router.post('/', async (req, res) => {
  try {
    const { cropId, quantity, price, buyerId, farmerId } = req.body;

    const newOrder = new Order({
      cropId,
      buyerId,
      farmerId: farmerId || '60d0fe4f5311236168a109cb', // fallback
      quantity,
      price,
      status: 'PENDING'
    });

    await newOrder.save();
    
    const orderObj = newOrder.toObject();
    orderObj.id = orderObj._id;
    res.status(201).json(orderObj);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to place order' });
  }
});

module.exports = router;
