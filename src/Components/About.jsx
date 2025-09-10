import React from 'react'

const About = () => {
    return (
        <div className="container mx-auto px-6 py-16" id='About'>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

                <div>
                    <h1 className="text-3xl md:text-4xl font-bold mb-6 text-green-700">
                        ABOUT US
                    </h1>
                    <p className="text-gray-600 leading-relaxed mb-4">
                        Welcome to <span className="font-semibold text-green-600">GreenLeaf</span>,
                        your one-stop destination for discovering, learning, and caring for plants.
                        We believe every home deserves the beauty and freshness of nature, and our
                        mission is to make plant care simple, fun, and accessible for everyone.
                    </p>

                    <p className="text-gray-600 leading-relaxed mb-4">
                        Whether you are a beginner or a plant enthusiast, our app helps you explore
                        different plant species, learn how to care for them, and find the perfect
                        plant that suits your lifestyle.
                    </p>

                    <p className="text-gray-600 leading-relaxed">
                        At <span className="font-semibold text-green-600">GreenLeaf</span>, we’re
                        passionate about growing a greener world — one plant at a time.
                    </p>
                </div>

                <div className="flex justify-center">
                    <img
                        src="/about.jpg"
                        alt="About us"
                        className="rounded-2xl shadow-lg w-[500px] h-[400px] object-cover"
                    />
                </div>

            </div>
        </div>
    )
}

export default About
