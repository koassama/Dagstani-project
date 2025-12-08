import React from 'react';

export default function DeviceList({ devices, onRefresh, apiBase }) {

  const handleDelete = async (id) => {
    if (!window.confirm('Confirm delete?')) return;
    try {
      const res = await fetch(`${apiBase}/devices/${id}`, { method: 'DELETE' });
      if (!res.ok) {
        const d = await res.json();
        throw new Error(d.message || 'Delete failed');
      }
      onRefresh();
    } catch (err) {
      alert('Error: ' + err.message);
    }
  };

  const handleEdit = async (d) => {
    const updated = { ...d };
    const newName = prompt('Device Name', d.deviceName);
    if (newName === null) return;
    updated.deviceName = newName;
    // you can add more fields editing UI later
    try {
      const res = await fetch(`${apiBase}/devices/${d._id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updated)
      });
      if (!res.ok) {
        const dd = await res.json();
        throw new Error(dd.message || 'Update failed');
      }
      onRefresh();
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <div className="list">
      <h2>Devices ({devices.length})</h2>
      {devices.length === 0 && <p>No devices yet.</p>}
      <table className="devices-table">
        <thead>
          <tr>
            <th>Name</th><th>Serial</th><th>Category</th><th>Location</th><th>Qty</th><th>Status</th><th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {devices.map(d => (
            <tr key={d._id}>
              <td>{d.deviceName}</td>
              <td>{d.serialNumber}</td>
              <td>{d.category}</td>
              <td>{d.location}</td>
              <td>{d.quantity}</td>
              <td>{d.status}</td>
              <td>
                <button onClick={() => handleEdit(d)}>Edit</button>
                <button onClick={() => handleDelete(d._id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
