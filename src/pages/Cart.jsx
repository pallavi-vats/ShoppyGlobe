// src/pages/Cart.jsx
import React from 'react';
import { useSelector } from 'react-redux';
import CartItem from '../components/CartItem';

function Cart() {
  const cartItems = useSelector((state) => state.cart.items);

  if (cartItems.length === 0) {
    return <div className="cart-empty">Your cart is empty.</div>;
  }
  
  const totalPrice = cartItems.reduce((total, item) => total + (item.price * item.quantity), 0);

  return (
    <div className="cart-page">
      <h1>Your Shopping Cart</h1>
      <div className="cart-items">
        {cartItems.map(item => (
          <CartItem key={item.id} item={item} />
        ))}
      </div>
      <div className="cart-summary">
        <h2>Total: ${totalPrice.toFixed(2)}</h2>
        <button className="checkout-btn">Proceed to Checkout</button>
      </div>
    </div>
  );
}

export default Cart;