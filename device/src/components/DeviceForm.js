import React, { useState } from 'react';

export default function DeviceForm({ onSuccess, apiBase }) {
  const [form, setForm] = useState({
    deviceName: '', serialNumber: '', category: 'Desktop', location: '', quantity: 1, status: 'Available', notes: ''
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = e => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: name === 'quantity' ? Number(value) : value }));
  };

  const handleSubmit = async e => {
    e.preventDefault();
    setError('');
    if (!form.deviceName || !form.serialNumber) {
      setError('Device name and serial number are required.');
      return;
    }
    setLoading(true);
    try {
      const res = await fetch(`${apiBase}/devices`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form)
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Failed to create');
      setForm({ deviceName: '', serialNumber: '', category: 'Desktop', location: '', quantity: 1, status: 'Available', notes: '' });
      onSuccess();
    } catch (err) {
      setError(err.message);
    } finally { setLoading(false); }
  };

  return (
    <form className="form" onSubmit={handleSubmit}>
      <label>Device Name</label>
      <input name="deviceName" value={form.deviceName} onChange={handleChange} />

      <label>Serial Number</label>
      <input name="serialNumber" value={form.serialNumber} onChange={handleChange} />

      <label>Category</label>
      <select name="category" value={form.category} onChange={handleChange}>
        <option>Desktop</option><option>Laptop</option><option>Printer</option><option>Monitor</option><option>Other</option>
      </select>

      <label>Location</label>
      <input name="location" value={form.location} onChange={handleChange} />

      <label>Quantity</label>
      <input type="number" min="0" name="quantity" value={form.quantity} onChange={handleChange} />

      <label>Status</label>
      <select name="status" value={form.status} onChange={handleChange}>
        <option>Available</option><option>In Use</option><option>Broken</option><option>Maintenance</option>
      </select>

      <label>Notes</label>
      <textarea name="notes" value={form.notes} onChange={handleChange} />

      {error && <div className="error">{error}</div>}
      <button type="submit" disabled={loading}>{loading ? 'Saving...' : 'Add Device'}</button>
    </form>
  );
}
