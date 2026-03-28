const express = require('express');
const Crop = require('../models/Crop');
const router = express.Router();

// Get all crops
router.get('/', async (req, res) => {
  try {
    // Populate farmer info for better frontend representation
    const crops = await Crop.find().populate('farmerId', 'name email phone').sort({ createdAt: -1 });
    
    // Map _id to id for frontend compatibility
    const mappedCrops = crops.map(c => {
      const crop = c.toObject();
      crop.id = crop._id;
      return crop;
    });

    res.json(mappedCrops);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch crops' });
  }
});

// Add new crop
router.post('/', async (req, res) => {
  try {
    const { name, quantity, price, image, farmerId } = req.body;
    if (!name || !quantity || !price || !farmerId) {
      return res.status(400).json({ error: 'Missing required fields including farmerId' });
    }

    const mongoose = require('mongoose');
    if (!mongoose.Types.ObjectId.isValid(farmerId)) {
      return res.status(400).json({ error: 'Invalid Farmer ID format provided' });
    }

    const newCrop = new Crop({
      name,
      quantity,
      price,
      image: image || 'https://via.placeholder.com/150/2e7d32/FFFFFF?text=Crop',
      farmerId: farmerId,
    });

    await newCrop.save();
    
    const cropObj = newCrop.toObject();
    cropObj.id = cropObj._id;
    res.status(201).json(cropObj);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to add crop' });
  }
});

// Fake Mandi Data (Kept mock as requested since there's no official API key provided for Data.gov.in)
router.get('/mandi', (req, res) => {
  const mandiData = [
    { id: 'm1', commodity: 'Wheat', state: 'Punjab', market: 'Ludhiana', min_price: 2000, max_price: 2200, modal_price: 2100 },
    { id: 'm2', commodity: 'Rice', state: 'Haryana', market: 'Karnal', min_price: 3000, max_price: 3400, modal_price: 3200 },
    { id: 'm3', commodity: 'Tomato', state: 'Maharashtra', market: 'Pune', min_price: 1500, max_price: 2500, modal_price: 2000 },
    { id: 'm4', commodity: 'Onion', state: 'Maharashtra', market: 'Lasalgaon', min_price: 1000, max_price: 1800, modal_price: 1400 },
  ];
  res.json(mandiData);
});

module.exports = router;
