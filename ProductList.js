import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addItem } from './CartSlice';
import CartItem from './CartItem';

const plantsArray = [
  {
    category: "Plantas Purificadoras de Aire",
    plants: [
      { name: "Planta Serpiente", image: "url_serpiente.jpg", cost: "$15" },
      { name: "Lirio de la Paz", image: "url_lirio.jpg", cost: "$12" }
    ]
  },
  {
    category: "Plantas Aromáticas",
    plants: [
      { name: "Lavanda", image: "url_lavanda.jpg", cost: "$20" },
      { name: "Jazmín", image: "url_jazmin.jpg", cost: "$18" }
    ]
  },
  {
    category: "Suculentas",
    plants: [
      { name: "Aloe Vera", image: "url_aloe.jpg", cost: "$10" },
      { name: "Planta de Jade", image: "url_jade.jpg", cost: "$14" }
    ]
  }
];

function ProductList() {
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);
  const [showCart, setShowCart] = useState(false);
  const [addedToCart, setAddedToCart] = useState({}); // Rastrea plantas añadidas

  const totalItems = cartItems.reduce((total, item) => total + item.quantity, 0);

  const handleAddToCart = (plant) => {
    dispatch(addItem(plant));
    setAddedToCart((prevState) => ({
      ...prevState,
      [plant.name]: true
    }));
  };

  return (
    <div>
      {/* Navbar que se muestra en Listado y Carrito */}
      <nav className="navbar">
        <div onClick={() => setShowCart(false)} style={{ cursor: 'pointer' }}>Inicio / Plantas</div>
        <div onClick={() => setShowCart(true)} style={{ cursor: 'pointer' }}>
          🛒 Carrito ({totalItems})
        </div>
      </nav>

      {!showCart ? (
        <div className="product-list">
          {plantsArray.map((category, index) => (
            <div key={index}>
              <h2>{category.category}</h2>
              <div className="plant-grid">
                {category.plants.map((plant, idx) => (
                  <div className="plant-card" key={idx}>
                    <img src={plant.image} alt={plant.name} width="150" />
                    <h3>{plant.name}</h3>
                    <p>{plant.cost}</p>
                    <button 
                      onClick={() => handleAddToCart(plant)} 
                      disabled={addedToCart[plant.name]}
                    >
                      {addedToCart[plant.name] ? "Añadido a la Cesta" : "Añadir a la Cesta"}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <CartItem onContinueShopping={() => setShowCart(false)} />
      )}
    </div>
  );
}

export default ProductList;