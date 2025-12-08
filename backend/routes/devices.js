const express = require('express');
const router = express.Router();
const Device = require('../models/Device');

// Create device
router.post('/', async (req, res) => {
  try {
    const { deviceName, serialNumber, category, location, quantity, status, notes } = req.body;
    if (!deviceName || !serialNumber) {
      return res.status(400).json({ message: 'deviceName and serialNumber are required.' });
    }
    const existing = await Device.findOne({ serialNumber });
    if (existing) return res.status(400).json({ message: 'serialNumber already exists.' });

    const device = new Device({ deviceName, serialNumber, category, location, quantity, status, notes });
    await device.save();
    res.status(201).json(device);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Read all (with optional query: category, location, status)
router.get('/', async (req, res) => {
  try {
    const filter = {};
    const { category, location, status, q } = req.query;
    if (category) filter.category = category;
    if (location) filter.location = location;
    if (status) filter.status = status;
    if (q) {
      const escapeRegex = (text) => text.replace(/[-[\]{}()*+?.,\\^$|#\s]/g, '\\$&');
      const regex = new RegExp(escapeRegex(q), 'i');
      filter.$or = [
        { deviceName: regex },
        { serialNumber: regex },
        { category: regex },
        { location: regex },
        { notes: regex }
      ];
    }
    const devices = await Device.find(filter).sort({ createdAt: -1 });
    res.json(devices);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Read one
router.get('/:id', async (req, res) => {
  try {
    const device = await Device.findById(req.params.id);
    if (!device) return res.status(404).json({ message: 'Device not found' });
    res.json(device);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Update
router.put('/:id', async (req, res) => {
  try {
    const { deviceName, serialNumber, category, location, quantity, status, notes } = req.body;
    const device = await Device.findById(req.params.id);
    if (!device) return res.status(404).json({ message: 'Device not found' });

    // If changing serialNumber, ensure uniqueness
    if (serialNumber && serialNumber !== device.serialNumber) {
      const exists = await Device.findOne({ serialNumber });
      if (exists) return res.status(400).json({ message: 'serialNumber already used' });
      device.serialNumber = serialNumber;
    }

    device.deviceName = deviceName ?? device.deviceName;
    device.category = category ?? device.category;
    device.location = location ?? device.location;
    device.quantity = quantity ?? device.quantity;
    device.status = status ?? device.status;
    device.notes = notes ?? device.notes;

    await device.save();
    res.json(device);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Delete
router.delete('/:id', async (req, res) => {
  try {
    const device = await Device.findByIdAndDelete(req.params.id);
    if (!device) return res.status(404).json({ message: 'Device not found' });
    res.json({ message: 'Deleted', device });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
