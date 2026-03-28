require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const authRoutes = require('./routes/auth');
const cropsRoutes = require('./routes/crops');
const ordersRoutes = require('./routes/orders');
const aiRoutes = require('./routes/ai');

const app = express();
const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/agromitra';

app.use(cors());
app.use(express.json());

// Connect to MongoDB
mongoose.connect(MONGO_URI)
  .then(() => {
    console.log('MongoDB Connected');
    console.log('MongoDB connected successfully');
  })
  .catch(err => {
    console.error('MongoDB connection error:', err);
    console.log('WARNING: The server is running, but database operations will fail.');
  });

// Test Route
app.get('/api/test', (req, res) => {
  res.json({ message: "Backend working" });
});

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/crops', cropsRoutes);
app.use('/api/orders', ordersRoutes);
app.use('/api/ai', aiRoutes);

// Healthcheck
app.get('/', (req, res) => {
  res.json({ message: 'Agromitra API is running with Mongoose' });
});

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
