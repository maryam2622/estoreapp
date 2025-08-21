import logo from './logo.svg';
import './App.css';
import React, { useState } from 'react';
import AddProduct from './categroy';

function App() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);

  function generateId() {
    return Date.now() + Math.random().toString(36).substr(2, 9);
  }

  function addProduct(productData) {
    const newProduct = {
      ...productData,
      id: generateId(),
      createdAt: new Date().toISOString()
    };
    setProducts(prev => [...prev, newProduct]);
    return newProduct;
  }

  function deleteProduct(id) {
    if (!window.confirm('Delete this product?')) return;
    setProducts(prev => prev.filter(p => p.id !== id));
  }

  return (
    <div className="App">
      <header>
        <h1>Fashion Store</h1>
        <p className="subtitle">Manage your clothing inventory with style</p>
      </header>

      <AddProduct onCreated={addProduct} />

      <div className="products-section">
        <div className="products-header">
          <h2 className="products-title">Your Products</h2>
        </div>

        {loading ? (
          <div className="status-message">
            <div className="loading-message">
              <div className="loading-spinner"></div>
              Loading your products...
            </div>
          </div>
        ) : products.length === 0 ? (
          <div className="status-message">
            <div className="empty-message">
              No products found yet. Add your first item above!
            </div>
          </div>
        ) : (
          <ul>
            {products.map(product => (
              <li key={product.id}>
                <div className="product-info">
                  <div className="product-name">{product.name}</div>
                  <div className="product-details">
                    <span className="product-price">${product.price.toFixed(2)}</span>
                    {product.stock > 0 && (
                      <span className="product-stock">{product.stock} in stock</span>
                    )}
                  </div>
                </div>
                <button
                  onClick={() => deleteProduct(product.id)}
                  className="delete-btn"
                >
                  Delete
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

export default App;
