import React from "react";
import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-green-800 text-white py-12">
      <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-8">

        <div>
          <h1 className="text-2xl font-bold text-green-200 mb-4">GreenLeaf</h1>
          <p className="text-gray-200">
            Growing a greener world, one plant at a time. Explore, learn, and care for plants with us.
          </p>
        </div>

        <div>
          <h2 className="text-xl font-semibold mb-4">Quick Links</h2>
          <ul className="space-y-2 text-gray-200">
            <li><a href="#Hero" className="hover:text-green-400 transition">Home</a></li>
            <li><a href="#About" className="hover:text-green-400 transition">About</a></li>
            <li><a href="#Contact" className="hover:text-green-400 transition">Contact</a></li>
            <li><a href="#FAQ" className="hover:text-green-400 transition">FAQ</a></li>
          </ul>
        </div>

        <div>
          <h2 className="text-xl font-semibold mb-4">Connect with Us</h2>
          <p className="text-gray-200 mb-4">support@greenleaf.com</p>
          <div className="flex space-x-4">
            <a href="#" className="bg-green-600 p-2 rounded-full hover:bg-green-500 transition">
              <FaFacebookF />
            </a>
            <a href="#" className="bg-green-600 p-2 rounded-full hover:bg-green-500 transition">
              <FaTwitter />
            </a>
            <a href="#" className="bg-green-600 p-2 rounded-full hover:bg-green-500 transition">
              <FaInstagram />
            </a>
            <a href="#" className="bg-green-600 p-2 rounded-full hover:bg-green-500 transition">
              <FaLinkedinIn />
            </a>
          </div>
        </div>

      </div>

      <div className="border-t border-green-700 mt-8 pt-6 text-center text-gray-300 text-sm">
        &copy; {new Date().getFullYear()} GreenLeaf. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
