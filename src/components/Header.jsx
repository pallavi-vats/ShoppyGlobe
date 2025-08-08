// src/components/Header.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { selectTotalCartItems } from '../redux/cartSlice';

function Header() {
  const totalItems = useSelector(selectTotalCartItems);

  return (
    <header className="header">
      <Link to="/" className="logo">ShoppyGlobe</Link>
      <nav>
        <Link to="/cart" className="cart-link">
          Cart 
          <span className="cart-count">{totalItems}</span>
        </Link>
      </nav>
    </header>
  );
}

export default Header;