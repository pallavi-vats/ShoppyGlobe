// src/App.jsx
import React, { Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import './styles/App.css'; // We will create this main stylesheet

// Lazy load page components for better performance
const ProductList = React.lazy(() => import('./pages/ProductList'));
const ProductDetail = React.lazy(() => import('./pages/ProductDetail'));
const Cart = React.lazy(() => import('./pages/Cart'));
const NotFound = React.lazy(() => import('./pages/NotFound'));

function App() {
  return (
    <Router>
      <Header />
      <main className="container">
        <Suspense fallback={<div className="loader">Loading...</div>}>
          <Routes>
            <Route path="/" element={<ProductList />} />
            <Route path="/product/:productId" element={<ProductDetail />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="*" element={<NotFound />} />
            {/* The assignment mentions a Checkout page route, but no component. We can add the route for completeness. */}
            <Route path="/checkout" element={<div><h1>Checkout Page</h1></div>} />
          </Routes>
        </Suspense>
      </main>
    </Router>
  );
}

export default App;