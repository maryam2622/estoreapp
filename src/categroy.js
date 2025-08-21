import React, { useState } from 'react';

export default function AddProduct({ onCreated }) {
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [stock, setStock] = useState('');
  const [submitting, setSubmitting] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    if (!name.trim()) return alert('Enter product name');
    if (!price) return alert('Enter price');

    const productData = {
      name: name.trim(),
      price: parseFloat(price),
      stock: parseInt(stock, 10) || 0,
      description: '',
      category: 'clothing' 
    };

    setSubmitting(true);
    
    setTimeout(() => {
      if (onCreated) {
        onCreated(productData);
      }
      
      setName('');
      setPrice('');
      setStock('');
      setSubmitting(false);
    }, 500);
  }

  return (
    <form onSubmit={handleSubmit}>
      <h3 className="form-title">Add New Product</h3>
      
      <div className="form-grid">
        <div className="input-group">
          <label className="input-label">Product Name</label>
          <input
            value={name}
            onChange={e => setName(e.target.value)}
            placeholder="Enter product name"
            required
          />
        </div>
        
        <div className="input-group">
          <label className="input-label">Price ($)</label>
          <input
            value={price}
            onChange={e => setPrice(e.target.value)}
            placeholder="0.00"
            type="number"
            step="0.01"
            min="0"
            required
          />
        </div>
        
        <div className="input-group">
          <label className="input-label">Stock Quantity</label>
          <input
            value={stock}
            onChange={e => setStock(e.target.value)}
            placeholder="0"
            type="number"
            min="0"
          />
        </div>
      </div>
      
      <button type="submit" className="submit-btn" disabled={submitting}>
        {submitting ? (
          <>
            <div className="loading-spinner" style={{width: '16px', height: '16px'}}></div>
            Adding Product...
          </>
        ) : (
          <>
            ➕ Add Product
          </>
        )}
      </button>
    </form>
  );
}
