import React from "react";

// Example user data (replace with real data later)
const user = {
  name: "John Doe",
  email: "john@example.com",
  phone: "+880123456789",
  address: "Dhaka, Bangladesh",
  joined: "2024-01-01",
};

// Example orders data
const orders = [
  {
    id: 1,
    product: "Aloe Vera",
    price: 15,
    date: "2024-09-10",
    status: "Delivered",
  },
  {
    id: 2,
    product: "Ficus Plant",
    price: 25,
    date: "2024-09-12",
    status: "Pending",
  },
];

const Profile = () => {
  return (
    <div className="container mx-auto p-6 pt-24">
      {/* Header */}
      <h1 className="text-3xl font-bold mb-8">My Profile</h1>

      {/* Profile Card */}
      <div className="bg-white shadow rounded-lg p-6 max-w-4xl mx-auto mb-10">
        <div className="flex flex-col md:flex-row items-center md:items-start space-y-4 md:space-y-0 md:space-x-6">
          {/* Avatar */}
          <div className="w-28 h-28 bg-green-100 rounded-full flex items-center justify-center text-4xl font-bold text-green-600">
            {user.name.charAt(0)}
          </div>

          {/* User Info */}
          <div className="flex-1">
            <h2 className="text-2xl font-semibold">{user.name}</h2>
            <p className="text-gray-600">{user.email}</p>
            <p className="text-gray-600">{user.phone}</p>
            <p className="text-gray-700 mt-2"><span className="font-semibold">Address:</span> {user.address}</p>
            <p className="text-gray-700"><span className="font-semibold">Member Since:</span> {user.joined}</p>

            {/* Action Buttons */}
            <div className="flex space-x-4 mt-4">
              <button className="bg-green-600 text-white py-2 px-4 rounded hover:bg-green-700">
                Edit Profile
              </button>
              <button className="bg-red-500 text-white py-2 px-4 rounded hover:bg-red-600">
                Logout
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Orders Section */}
      <div className="max-w-4xl mx-auto mb-10">
        <h2 className="text-2xl font-bold mb-4">My Orders</h2>

        {orders.length === 0 ? (
          <p className="text-gray-600">You have not placed any orders yet.</p>
        ) : (
          <table className="w-full border-collapse shadow rounded-lg overflow-hidden">
            <thead>
              <tr className="bg-green-600 text-white">
                <th className="p-3 text-left">Order ID</th>
                <th className="p-3 text-left">Product</th>
                <th className="p-3 text-left">Price</th>
                <th className="p-3 text-left">Date</th>
                <th className="p-3 text-left">Status</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((order) => (
                <tr key={order.id} className="border-b hover:bg-gray-100">
                  <td className="p-3">{order.id}</td>
                  <td className="p-3">{order.product}</td>
                  <td className="p-3 text-green-600 font-semibold">${order.price}</td>
                  <td className="p-3">{order.date}</td>
                  <td className={`p-3 font-semibold ${order.status === "Delivered" ? "text-green-600" : "text-yellow-600"}`}>
                    {order.status}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {/* Settings Section */}
      <div className="max-w-4xl mx-auto mb-10">
        <h2 className="text-2xl font-bold mb-4">Settings</h2>
        <p className="text-gray-600">You can update your preferences here.</p>
      </div>
    </div>
  );
};

export default Profile;
