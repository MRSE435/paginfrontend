'use client';
import { useState } from 'react';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

export default function AdminPage() {
  const [count, setCount] = useState('10000');
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState('');

  const handleSeed = async (e) => {
    e.preventDefault();
    const productCount = parseInt(count);

    if (isNaN(productCount) || productCount < 1 || productCount > 200000) {
      setStatus('Please enter a number between 1 and 200,000.');
      return;
    }

    setLoading(true);
    setStatus(`Processing factory generation for ${productCount} products. Please wait...`);

    try {
      const response = await fetch(`${API_BASE_URL}/api/admin/seed`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ count: productCount }),
      });

      const data = await response.json();
      
      if (data.success) {
        setStatus(`Success: ${data.message}`);
      } else {
        setStatus(`Error: ${data.error}`);
      }
    } catch (error) {
      console.error(error);
      setStatus('Error: Failed to connect to backend.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h1>Admin Control Panel</h1>
      <p>Generate mock products to test index performance.</p>
      
      <form onSubmit={handleSeed}>
        <div>
          <label htmlFor="quantity">Number of Products (1 - 200,000): </label>
          <input
            id="quantity"
            type="number"
            min="1"
            max="200000"
            value={count}
            onChange={(e) => setCount(e.target.value)}
            disabled={loading}
            required
          />
        </div>

        <br />

        <button type="submit" disabled={loading}>
          {loading ? 'Seeding...' : 'Generate Products'}
        </button>
      </form>

      {status && (
        <div>
          <hr />
          <p>{status}</p>
        </div>
      )}
    </div>
  );
}