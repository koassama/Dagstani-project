import React, { useEffect, useState } from 'react';
import DeviceForm from './components/DeviceForm';
import DeviceList from './components/DeviceList';

const API_BASE = process.env.REACT_APP_API;

function App() {
  const [devices, setDevices] = useState([]);
  const [query, setQuery] = useState('');

  const fetchDevices = async (q = '') => {
    try {
      const url = q ? `${API_BASE}/devices?q=${encodeURIComponent(q)}` : `${API_BASE}/devices`;
      const res = await fetch(url);
      if (!res.ok) throw new Error('Fetch failed');
      const data = await res.json();
      setDevices(data);
    } catch (err) {
      console.error('Fetch devices error', err);
    }
  };

  useEffect(() => {
    console.log('API_BASE =', API_BASE); // للتأكد
    fetchDevices();
  }, []);

  return (
    <div className="container">
      <h1>Device Inventory</h1>
      <DeviceForm onSuccess={() => fetchDevices(query)} apiBase={API_BASE} />
      <div style={{ marginTop: 20 }}>
        <input placeholder="Search..." value={query} onChange={e => setQuery(e.target.value)} />
        <button onClick={() => fetchDevices(query)}>Search</button>
        <button onClick={() => { setQuery(''); fetchDevices(); }}>Clear</button>
      </div>
      <DeviceList devices={devices} onRefresh={() => fetchDevices(query)} apiBase={API_BASE} />
    </div>
  );
}

export default App;
