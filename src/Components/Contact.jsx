import React from 'react'
import { FaPhone, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";


const Contact = () => {
    return (
        <div className="container mx-auto px-6 py-16" id='Contact'>
            {/* Heading */}
            <div className="text-center mb-12">
                <h1 className="text-3xl md:text-4xl font-bold text-green-700">Contact Us</h1>
                <p className="text-gray-600 mt-2">
                    Have questions or need help? We’d love to hear from you.
                </p>
            </div>

            {/* Grid Layout */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">

                {/* Contact Information */}
                <div className="space-y-6">
                    <div>
                        <h2 className="text-xl font-semibold text-green-600">Get in Touch</h2>
                        <p className="text-gray-600 mt-2">
                            We are here to assist you with any inquiries related to plants, gardening, or our app.
                            Feel free to reach out through the details below or send us a message.
                        </p>
                    </div>

                    <div className="space-y-4">
                        <div className="flex items-center space-x-4">
                            <span className="w-10 h-10 flex items-center justify-center rounded-full bg-green-100 text-green-700">
                                <FaPhone />
                            </span>
                            <span className="text-gray-700">+880 123 456 789</span>
                        </div>

                        <div className="flex items-center space-x-4">
                            <span className="w-10 h-10 flex items-center justify-center rounded-full bg-green-100 text-green-700">
                                <FaEnvelope />
                            </span>
                            <span className="text-gray-700">support@greenleaf.com</span>
                        </div>

                        <div className="flex items-center space-x-4">
                            <span className="w-10 h-10 flex items-center justify-center rounded-full bg-green-100 text-green-700">
                                <FaMapMarkerAlt />
                            </span>
                            <span className="text-gray-700">Dhaka, Bangladesh</span>
                        </div>
                    </div>

                </div>

                {/* Contact Form */}
                <div>
                    <form className="bg-white shadow-lg rounded-2xl p-8 space-y-6">
                        <div>
                            <label className="block text-gray-700 mb-2 font-medium">Name</label>
                            <input
                                type="text"
                                placeholder="Your name"
                                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-400 outline-none"
                            />
                        </div>

                        <div>
                            <label className="block text-gray-700 mb-2 font-medium">Email</label>
                            <input
                                type="email"
                                placeholder="Your email"
                                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-400 outline-none"
                            />
                        </div>

                        <div>
                            <label className="block text-gray-700 mb-2 font-medium">Message</label>
                            <textarea
                                rows="4"
                                placeholder="Write your message..."
                                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-400 outline-none"
                            ></textarea>
                        </div>

                        <button
                            type="submit"
                            className="w-full bg-green-600 text-white py-2 px-4 rounded-lg hover:bg-green-700 transition"
                        >
                            Send Message
                        </button>
                    </form>
                </div>
            </div>
        </div>
    )
}

export default Contact
