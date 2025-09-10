import React from 'react';
import { products } from "../assets/assets";

const Products = ({ onAddToCart }) => {
  return (
    <div className="container m-auto p-6 overflow-hidden" id='Products'>
      <h1 className="text-3xl font-bold text-center mb-8">OUR PRODUCTS</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
        {products.map((item) => (
          <div key={item.id} className="border rounded-lg p-4 shadow hover:shadow-lg">
            <img src={item.image} alt={item.name} className="w-full h-40 object-cover mb-4 rounded" />
            <h2 className="text-xl font-semibold">{item.name}</h2>
            <p className="text-gray-600">{item.description}</p>
            <p className="text-green-600 font-bold mt-2">${item.price}</p>

            <button
              onClick={() => onAddToCart(item)} // ✅ Pass product to App
              className="mt-4 w-full bg-green-600 text-white py-2 rounded hover:bg-green-700"
            >
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Products;
