import React from 'react';
import legacyApiImage from './Images/1.jpg'; // Replace with actual path

const LegacyAPIModernization = () => {
  return (
    <div className="bg-white py-10 px-6">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center">
        
      <div className="md:hidden space-y-5">
          <h2 className="text-3xl font-bold text-[#0D47A1]">
            Legacy System Modernization via API Wrappers
          </h2>
          <p className="text-gray-700 text-lg">
            Don’t let outdated software slow you down. We wrap legacy systems in modern APIs, enabling easy integration with new apps and platforms—without a full system overhaul.
          </p>
          <ul className="list-disc list-inside text-gray-600 space-y-2">
            <li>Expose legacy databases & services as REST APIs</li>
            <li>Bridge SOAP-based services with modern clients</li>
            <li>Middleware for format transformation & validation</li>
            <li>Documentation and developer onboarding</li>
            <li>Works with mobile, web, and cloud apps</li>
          </ul>
          <p className="text-gray-700">
            Extend the life of your existing systems by making them accessible, flexible, and ready for integration with today's technology stack.
          </p>
        </div>

        <div className="w-full">
          <img
            src={legacyApiImage}
            alt="Legacy System Modernization"
            className="w-full h-auto rounded-xl shadow-md"
          />
        </div>

        <div className="hidden md:block space-y-5">
          <h2 className="text-3xl font-bold text-[#0D47A1]">
            Legacy System Modernization via API Wrappers
          </h2>
          <p className="text-gray-700 text-lg">
            Don’t let outdated software slow you down. We wrap legacy systems in modern APIs, enabling easy integration with new apps and platforms—without a full system overhaul.
          </p>
          <ul className="list-disc list-inside text-gray-600 space-y-2">
            <li>Expose legacy databases & services as REST APIs</li>
            <li>Bridge SOAP-based services with modern clients</li>
            <li>Middleware for format transformation & validation</li>
            <li>Documentation and developer onboarding</li>
            <li>Works with mobile, web, and cloud apps</li>
          </ul>
          <p className="text-gray-700">
            Extend the life of your existing systems by making them accessible, flexible, and ready for integration with today's technology stack.
          </p>
        </div>
      </div>
    </div>
  );
};

export default LegacyAPIModernization;
