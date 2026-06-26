'use client';
import { useState, useEffect } from 'react';

// Next.js client environment configuration fallback
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

export default function ProductsPage() {
  const [products, setProducts] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('electronics');
  const [loading, setLoading] = useState(false);

  // Pagination fetch coordinator
  const fetchProducts = async (direction = 'next', cursorTime = '', cursorId = '') => {
    setLoading(true);
    try {
      let url = `${API_BASE_URL}/api/products?category=${selectedCategory}&direction=${direction}`;
      if (cursorTime && cursorId) {
        url += `&createdAt=${cursorTime}&id=${cursorId}`;
      }

      
      const res = await fetch(url);
      const data = await res.json();
      setProducts(data.products || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  // Triggers ONLY when the selected category changes (Resets to page 1)
  useEffect(() => {
    fetchProducts('next', '', '');
  }, [selectedCategory]);

  const handleNext = () => {
    if (products.length === 0) return;
    const lastProduct = products[products.length - 1];
    fetchProducts('next', lastProduct.created_at, lastProduct.id);
  };

  const handlePrev = () => {
    if (products.length === 0) return;
    const firstProduct = products[0];
    fetchProducts('prev', firstProduct.created_at, firstProduct.id);
  };

  return (
    <div style={{ padding: '20px', fontFamily: 'sans-serif' }}>
      <h1>Product Catalog</h1>

      {/* Hardcoded options to drop separate backend category query overhead */}
      <label htmlFor="cat" style={{ marginRight: '10px' }}>Category:</label>
      <select 
        id="cat"
        value={selectedCategory} 
        onChange={(e) => setSelectedCategory(e.target.value)}
        disabled={loading}
      >
        <option value="all">All Products</option>
        <option value="electronics">electronics</option>
        <option value="clothing">clothing</option>
        <option value="shoes">shoes</option>
      </select>

      <hr style={{ margin: '20px 0' }} />

      {loading ? (
        <p>Loading items...</p>
      ) : (
        /* Pure unstyled HTML block div cards */
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '20px' }}>
          {products.map((product) => (
            <div key={product.id} style={{ border: '1px solid black', padding: '10px' }}>
              <strong>{product.name}</strong> — {product.category}
              <div style={{ fontSize: '11px', color: 'gray' }}>ID: {product.id}</div>
            </div>
          ))}
          {products.length === 0 && <p>No products found.</p>}
        </div>
      )}

      <div>
        <button onClick={handlePrev} disabled={loading || products.length === 0}>◀ Previous</button>
        <button onClick={handleNext} disabled={loading || products.length < 30} style={{ marginLeft: '10px' }}>Next ▶</button>
      </div>
    </div>
  );
}