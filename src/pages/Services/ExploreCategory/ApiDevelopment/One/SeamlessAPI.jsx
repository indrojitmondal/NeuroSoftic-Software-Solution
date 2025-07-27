import React from 'react';
import seamlessApiImage from './Images/1.jpg'; // Replace with actual path

const SeamlessAPI = () => {
  return (
    <div className="bg-white py-3 px-6">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center">
        {/* Text Section */}
        <div className="space-y-5">
          <h2 className="text-3xl font-bold text-[#0D47A1]">
            Seamless API Integration for Smarter Systems
          </h2>
          <p className="text-gray-700 text-lg">
            Connect and enhance your applications with powerful third-party services. Our seamless API integration enables better performance, automation, and communication between systems.
          </p>
          <ul className="list-disc list-inside text-gray-600 space-y-2">
            <li>Integrate payment, email, maps, and CRM APIs</li>
            <li>RESTful & GraphQL API consumption</li>
            <li>Automated data synchronization</li>
            <li>Robust error handling and retries</li>
            <li>Secure with OAuth, API keys, and JWT</li>
          </ul>
          <p className="text-gray-700">
            Let your software speak the language of modern platforms with smart, reliable integrations built to scale.
          </p>
        </div>

        {/* Image Section */}
        <div className="w-full">
          <img
            src={seamlessApiImage}
            alt="Seamless API Integration"
            className="w-full h-auto rounded-xl shadow-md"
          />
        </div>
      </div>
    </div>
  );
};

export default SeamlessAPI;
