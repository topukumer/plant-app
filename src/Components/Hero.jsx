import React from 'react';

const Hero = () => {
  return (
    <div
      className="min-h-screen mb-4 bg-cover bg-center flex items-center justify-center w-full overflow-hidden relative"
      style={{ backgroundImage: "url('/hero.jpg')" }} id='Hero'
    >
      {/* Overlay for better text visibility */}
      <div className="absolute inset-0 bg-black/50"></div>

      {/* Content */}
      <div className="relative text-center text-white px-4">
        <h1 className="text-4xl md:text-6xl font-bold mb-4 drop-shadow-lg">
          Welcome to our shop
        </h1>
        <p className="text-lg md:text-2xl mb-6 drop-shadow-md">
          Choose your favourite plant here
        </p>
        <button
  onClick={() => {
    const element = document.querySelector("#Products");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  }}
  className="bg-green-500 hover:bg-green-600 text-white font-semibold px-6 py-3 rounded-lg transition"
>
  Shop Now
</button>

      </div>
    </div>
  );
};

export default Hero;
