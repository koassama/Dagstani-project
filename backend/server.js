const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const devicesRouter = require('./routes/devices');

const app = express();

// Allow requests from any origin (works for Codespaces / React)
app.use(cors({
  origin: '*'
}));

app.use(express.json());

const PORT = process.env.PORT || 5000;
const MONGODB_URI = process.env.MONGODB_URI;

// Connect to MongoDB (Mongoose v7+)
mongoose.connect(MONGODB_URI)
  .then(() => console.log('MongoDB connected'))
  .catch(err => {
    console.error('MongoDB connection error:', err.message);
    process.exit(1);
  });

// API routes
app.use('/api/devices', devicesRouter);
app.get('/', (req, res) => res.send('Device Inventory API is running'));

// Start server
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
