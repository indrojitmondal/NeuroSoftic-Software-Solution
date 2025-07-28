import React from 'react';
import customApiImage from './Images/2.jpg'; // Replace with actual path

const CustomAPIDev = () => {
  return (
    <div className="bg-white py-3 px-6">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center">
        
      <div className="md:hidden space-y-5">
          <h2 className="text-3xl font-bold text-[#0D47A1]">
            Custom API Development Tailored to Your Needs
          </h2>
          <p className="text-gray-700 text-lg">
            We develop powerful, scalable, and secure APIs tailored to your application’s logic and architecture. Our APIs are built to integrate, scale, and evolve with your platform.
          </p>
          <ul className="list-disc list-inside text-gray-600 space-y-2">
            <li>RESTful APIs using Node.js, Express, or Django</li>
            <li>Clean, scalable & modular structure</li>
            <li>Swagger/OpenAPI documentation</li>
            <li>Token-based role-based access (JWT, OAuth)</li>
            <li>Performance-optimized endpoints</li>
          </ul>
          <p className="text-gray-700">
            Whether it’s for web or mobile apps, we create backend APIs that drive real business logic and performance.
          </p>
        </div>

        <div className="w-full">
          <img
            src={customApiImage}
            alt="Custom API Development"
            className="w-full h-auto rounded-xl shadow-md"
          />
        </div>

        <div className="hidden md:block space-y-5">
          <h2 className="text-3xl font-bold text-[#0D47A1]">
            Custom API Development Tailored to Your Needs
          </h2>
          <p className="text-gray-700 text-lg">
            We develop powerful, scalable, and secure APIs tailored to your application’s logic and architecture. Our APIs are built to integrate, scale, and evolve with your platform.
          </p>
          <ul className="list-disc list-inside text-gray-600 space-y-2">
            <li>RESTful APIs using Node.js, Express, or Django</li>
            <li>Clean, scalable & modular structure</li>
            <li>Swagger/OpenAPI documentation</li>
            <li>Token-based role-based access (JWT, OAuth)</li>
            <li>Performance-optimized endpoints</li>
          </ul>
          <p className="text-gray-700">
            Whether it’s for web or mobile apps, we create backend APIs that drive real business logic and performance.
          </p>
        </div>
      </div>
    </div>
  );
};

export default CustomAPIDev;
