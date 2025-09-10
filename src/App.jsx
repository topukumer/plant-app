import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from './Components/Navbar';
import Hero from './Components/Hero';
import Products from './Components/Products';
import About from './Components/About';
import Contact from './Components/Contact';
import Footer from './Components/Footer';
import FAQ from './Components/FAQ';
import Cart from './Components/Cart';
import Profile from './Components/Profile';

function App() {
  const [cartCount, setCartCount] = useState(0);
  const [cartItems, setCartItems] = useState([]);

  const handleAddToCart = (item) => {
    setCartCount(cartCount + 1);
    setCartItems([...cartItems, item]);
  };

  return (
    <Router>
      <Navbar cartCount={cartCount} />

      <Routes>
        {/* Home Page */}
        <Route
          path="/"
          element={
            <>
              <Hero />
              <Products onAddToCart={handleAddToCart} />
              <About />
              <FAQ />
              <Contact />
              <Footer />
            </>
          }
        />

        {/* Cart Page */}
        <Route
          path="/cart"
          element={
            <Cart
              cartItems={cartItems}
              setCartItems={setCartItems}
              setCartCount={setCartCount}
            />
          }
        />
        <Route
          path="/profile"
          element={
            <Profile
            />
          }
        />
      </Routes>
    </Router>
  );
}

export default App;
