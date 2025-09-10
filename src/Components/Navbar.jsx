import React, { useState } from "react";
import { FaBars, FaTimes, FaUser } from "react-icons/fa";
import { Link, useLocation, useNavigate } from "react-router-dom";

const Navbar = ({ cartCount }) => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const toggleMenu = () => setIsOpen(!isOpen);

  // Handle home link click
  const handleHomeClick = (e) => {
    e.preventDefault();
    if (location.pathname === "/") {
      // Already on home page, scroll to #Hero
      document.querySelector("#Hero")?.scrollIntoView({ behavior: "smooth" });
    } else {
      // Navigate to home page first
      navigate("/");
      setTimeout(() => {
        document.querySelector("#Hero")?.scrollIntoView({ behavior: "smooth" });
      }, 50); // slight delay to ensure element is rendered
    }
    if (isOpen) setIsOpen(false);
  };

  return (
    <nav className="bg-green-600 text-white shadow-md fixed w-full z-50">
      <div className="container mx-auto flex justify-between items-center px-6 py-4">
        {/* Left - Logo */}
        <div className="text-2xl font-bold">
          <a href="#Hero" onClick={handleHomeClick}>🌱 Plant Shop</a>
        </div>

        {/* Middle - Menu */}
        <ul className="hidden md:flex space-x-8 text-lg">
          <li><a href="#Hero" onClick={handleHomeClick} className="hover:text-gray-200">Home</a></li>
          <li><a href="#Products" onClick={() => {
            if (location.pathname !== "/") navigate("/");
            setTimeout(() => document.querySelector("#Products")?.scrollIntoView({ behavior: "smooth" }), 50);
          }} className="hover:text-gray-200">Products</a></li>
          <li><a href="#About" onClick={() => {
            if (location.pathname !== "/") navigate("/");
            setTimeout(() => document.querySelector("#About")?.scrollIntoView({ behavior: "smooth" }), 50);
          }} className="hover:text-gray-200">About</a></li>
          <li><a href="#FAQ" onClick={() => {
            if (location.pathname !== "/") navigate("/");
            setTimeout(() => document.querySelector("#FAQ")?.scrollIntoView({ behavior: "smooth" }), 50);
          }} className="hover:text-gray-200">FAQ</a></li>
          <li><a href="#Contact" onClick={() => {
            if (location.pathname !== "/") navigate("/");
            setTimeout(() => document.querySelector("#Contact")?.scrollIntoView({ behavior: "smooth" }), 50);
          }} className="hover:text-gray-200">Contact</a></li>
        </ul>

        {/* Right - Cart & Profile */}
        <div className="hidden md:flex items-center space-x-6">
          <Link to="/cart" className="relative hover:text-gray-200">
            🛒 Cart
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-4 bg-red-500 text-white text-xs rounded-full px-2">
                {cartCount}
              </span>
            )}
          </Link>
          <Link to="/profile" className="flex items-center hover:text-gray-200">
            <FaUser className="mr-1" /> Profile
          </Link>
        </div>

        {/* Mobile Menu */}
        <button
          onClick={toggleMenu}
          className="md:hidden text-2xl focus:outline-none"
        >
          {isOpen ? <FaTimes /> : <FaBars />}
        </button>
      </div>

      {isOpen && (
        <ul className="md:hidden bg-green-700 space-y-4 px-6 py-4">
          <li><a href="#Hero" onClick={handleHomeClick}>Home</a></li>
          <li><a href="#Products" onClick={() => {
            if (location.pathname !== "/") navigate("/");
            setTimeout(() => document.querySelector("#Products")?.scrollIntoView({ behavior: "smooth" }), 50);
            setIsOpen(false);
          }}>Products</a></li>
          <li><a href="#About" onClick={() => {
            if (location.pathname !== "/") navigate("/");
            setTimeout(() => document.querySelector("#About")?.scrollIntoView({ behavior: "smooth" }), 50);
            setIsOpen(false);
          }}>About</a></li>
          <li><a href="#FAQ" onClick={() => {
            if (location.pathname !== "/") navigate("/");
            setTimeout(() => document.querySelector("#FAQ")?.scrollIntoView({ behavior: "smooth" }), 50);
            setIsOpen(false);
          }}>FAQ</a></li>
          <li><a href="#Contact" onClick={() => {
            if (location.pathname !== "/") navigate("/");
            setTimeout(() => document.querySelector("#Contact")?.scrollIntoView({ behavior: "smooth" }), 50);
            setIsOpen(false);
          }}>Contact</a></li>
          <li className="relative">
            <Link to="/cart" onClick={toggleMenu}>🛒 Cart</Link>
            {cartCount > 0 && (
              <span className="absolute -top-2 left-16 bg-red-500 text-white text-xs rounded-full px-2">
                {cartCount}
              </span>
            )}
          </li>
          <li>
            <Link to="/profile" onClick={toggleMenu} className="flex items-center">
              <FaUser className="mr-1" /> Profile
            </Link>
          </li>
        </ul>
      )}
    </nav>
  );
};

export default Navbar;
