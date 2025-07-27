import React from 'react';
import customAppImage from './Images/1.jpg'; // Replace with your actual image path

const CustomWebApp = () => {
  return (
    <div className="bg-white py-3  px-6">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center">
        
        

        {/* Text Section */}
        <div className="space-y-5">
          <h2 className="text-3xl font-bold text-[#0D47A1]">
           Custom Web Application Development
          </h2>
          <p className="text-gray-700 text-lg">
            We build powerful, scalable, and secure web applications tailored specifically to your business logic, workflow, and goals. Our custom web solutions are not only visually engaging but are also engineered to perform.
          </p>

          <ul className="list-disc list-inside text-gray-600 space-y-2">
            <li>Tailored UI/UX based on your users' needs</li>
            <li>Built using modern frameworks like React, NextJS & Node.js</li>
            <li>Highly scalable & secure architecture</li>
            <li>Third-party API integrations & automation</li>
            <li>Fully responsive for mobile and desktop</li>
          </ul>

          <p className="text-gray-700">
            Whether you're launching a startup MVP or streamlining enterprise operations, our custom applications give you full control and competitive edge—crafted exactly how you envision it.
          </p>
        </div>

        {/* Image Section */}
        <div className="w-full">
          <img
            src={customAppImage}
            alt="Custom Web Application"
            className="w-full h-auto rounded-xl shadow-md"
          />
        </div>
      </div>
    </div>
  );
};

export default CustomWebApp;
