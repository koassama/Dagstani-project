const mongoose = require('mongoose');

const DeviceSchema = new mongoose.Schema({
  deviceName: { type: String, required: true, trim: true },
  serialNumber: { type: String, required: true, trim: true, unique: true },
  category: { type: String, trim: true, default: 'Other' },
  location: { type: String, trim: true, default: '' },
  quantity: { type: Number, default: 1, min: 0 },
  status: { type: String, enum: ['Available','In Use','Broken','Maintenance'], default: 'Available' },
  notes: { type: String, trim: true, default: '' },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Device', DeviceSchema);
