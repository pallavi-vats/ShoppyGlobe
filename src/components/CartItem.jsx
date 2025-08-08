// src/components/CartItem.jsx
import React from 'react';
import { useDispatch } from 'react-redux';
import { removeProduct, updateQuantity } from '../redux/cartSlice';

function CartItem({ item }) {
  const dispatch = useDispatch();

  const handleRemove = () => {
    dispatch(removeProduct({ id: item.id }));
  };

  const handleQuantityChange = (e) => {
    const quantity = parseInt(e.target.value, 10);
    if (quantity > 0) {
      dispatch(updateQuantity({ id: item.id, quantity }));
    }
  };

  return (
    <div className="cart-item">
      <img src={item.thumbnail} alt={item.title} className="cart-item-image" />
      <div className="cart-item-details">
        <h3>{item.title}</h3>
        <p>${item.price}</p>
      </div>
      <div className="cart-item-actions">
        <input 
          type="number" 
          value={item.quantity} 
          onChange={handleQuantityChange}
          min="1"
        />
        <button onClick={handleRemove}>Remove</button>
      </div>
    </div>
  );
}

export default CartItem;