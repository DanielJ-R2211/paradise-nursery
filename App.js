import React, { useState } from 'react';
import ProductList from './ProductList';
import AboutUs from './AboutUs';
import './App.css';

function App() {
  const [showProducts, setShowProducts] = useState(false);

  const handleGetStarted = () => {
    setShowProducts(true);
  };

  return (
    <div className="app-container">
      {!showProducts ? (
        <div className="landing-page">
          <h1>Paradise Nursery</h1>
          <div className="divider"></div>
          <AboutUs />
          <button className="get-started-button" onClick={handleGetStarted}>
            Comenzar
          </button>
        </div>
      ) : (
        <ProductList />
      )}
    </div>
  );
}

export default App;