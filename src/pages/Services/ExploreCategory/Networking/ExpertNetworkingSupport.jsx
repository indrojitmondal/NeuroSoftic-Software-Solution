import React from 'react';
import expertSupportImage from './Images/networking.jpg'; // Replace with your image path

const ExpertNetworkingSupport = () => {
  return (
    <div className="bg-white py-6 px-6">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center">
        <div className="space-y-5">
          <h2 className="text-3xl font-bold text-[#0D47A1]">
            Expert Networking Support — From Setup to Optimization
          </h2>
          <p className="text-gray-700 text-lg">
            Leverage our deep technical knowledge to build and maintain a high-performing network environment. We handle everything from first-time installation to advanced optimization.
          </p>
          <ul className="list-disc list-inside text-gray-600 space-y-2">
            <li>Initial network installation & hardware setup</li>
            <li>Advanced routing and switching configuration</li>
            <li>Wi-Fi optimization for speed and coverage</li>
            <li>Security audits and risk mitigation</li>
            <li>Custom solutions for small to enterprise environments</li>
          </ul>
        </div>

        <div className="w-full">
          <img
            src={expertSupportImage}
            alt="Expert Networking"
            className="w-full h-auto rounded-xl shadow-md"
          />
        </div>
      </div>
    </div>
  );
};

export default ExpertNetworkingSupport;
