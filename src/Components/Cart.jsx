import React from "react";

const Cart = ({ cartItems, setCartItems, setCartCount }) => {
  const handleRemove = (id) => {
    const updatedItems = cartItems.filter(item => item.id !== id);
    setCartItems(updatedItems);
    setCartCount(updatedItems.length);
  };

  // Calculate subtotal
  const subtotal = cartItems.reduce((total, item) => total + item.price, 0);

  if (cartItems.length === 0) {
    return (
      <div className="container mx-auto p-6">
        <h1 className="text-3xl font-bold mb-4">Your Cart</h1>
        <p>Your cart is empty.</p>
      </div>
    );
  }

  return (
    <div className="container mx-auto p-6">
      <h1 className="text-3xl font-bold mb-4">Your Cart</h1>
      
      <table className="w-full border-collapse">
        <thead>
          <tr className="bg-green-600 text-white">
            <th className="p-3 text-left">Product</th>
            <th className="p-3 text-left">Description</th>
            <th className="p-3 text-left">Price</th>
            <th className="p-3 text-left">Action</th>
          </tr>
        </thead>
        <tbody>
          {cartItems.map((item) => (
            <tr key={item.id} className="border-b hover:bg-gray-100">
              <td className="p-3 flex items-center gap-3">
                <img src={item.image} alt={item.name} className="w-20 h-20 object-cover rounded" />
                <span>{item.name}</span>
              </td>
              <td className="p-3">{item.description}</td>
              <td className="p-3 font-bold text-green-600">${item.price}</td>
              <td className="p-3">
                <button
                  onClick={() => handleRemove(item.id)}
                  className="bg-red-500 text-white py-1 px-3 rounded hover:bg-red-600"
                >
                  Remove
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Subtotal */}
      <div className="mt-6 text-right">
        <span className="text-xl font-bold">
          Subtotal: <span className="text-green-600">${subtotal.toFixed(2)}</span>
        </span>
      </div>
    </div>
  );
};

export default Cart;
