// src/pages/ProductList.jsx
import React, { useState } from 'react';
import useProducts from '../hooks/useProducts';
import ProductItem from '../components/ProductItem';

function ProductList() {
  const { products, loading, error } = useProducts();
  const [searchTerm, setSearchTerm] = useState('');

  const filteredProducts = products.filter(product =>
    product.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading) return <div className="loader">Loading products...</div>;
  if (error) return <div className="error">{error}</div>;

  return (
    <div className="product-list-page">
      <div className="search-container">
        <input
          type="text"
          placeholder="Search for products..."
          className="search-bar"
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>
      <div className="product-grid">
        {filteredProducts.map(product => (
          <ProductItem key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}

export default ProductList;