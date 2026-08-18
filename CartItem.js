import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { removeItem, updateQuantity } from './CartSlice';

const CartItem = ({ onContinueShopping }) => {
  const cartItems = useSelector(state => state.cart.items);
  const dispatch = useDispatch();

  // Calcular importe total
  const calculateTotalAmount = () => {
    return cartItems.reduce((total, item) => {
      const cost = parseFloat(item.cost.substring(1)); // Remueve el signo '$'
      return total + cost * item.quantity;
    }, 0);
  };

  const handleIncrement = (item) => {
    dispatch(updateQuantity({ name: item.name, quantity: item.quantity + 1 }));
  };

  const handleDecrement = (item) => {
    if (item.quantity > 1) {
      dispatch(updateQuantity({ name: item.name, quantity: item.quantity - 1 }));
    } else {
      dispatch(removeItem(item.name));
    }
  };

  const handleRemove = (item) => {
    dispatch(removeItem(item.name));
  };

  return (
    <div className="cart-container">
      <h2>Total en la cesta: ${calculateTotalAmount()}</h2>
      
      <div className="cart-items">
        {cartItems.map((item, index) => (
          <div className="cart-item" key={index}>
            <img src={item.image} alt={item.name} width="100" />
            <div>
              <h3>{item.name}</h3>
              <p>Precio Unitario: {item.cost}</p>
              <p>Subtotal: ${(parseFloat(item.cost.substring(1)) * item.quantity).toFixed(2)}</p>
            </div>
            <div className="cart-controls">
              <button onClick={() => handleDecrement(item)}>-</button>
              <span>{item.quantity}</span>
              <button onClick={() => handleIncrement(item)}>+</button>
              <button onClick={() => handleRemove(item)}>Eliminar</button>
            </div>
          </div>
        ))}
      </div>

      <div className="cart-actions">
        <button onClick={onContinueShopping}>Continuar Comprando</button>
        <button onClick={() => alert('Próximamente')}>Pagar (Próximamente)</button>
      </div>
    </div>
  );
};

export default CartItem;