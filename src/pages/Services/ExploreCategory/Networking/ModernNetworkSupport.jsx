import React from 'react';
import modernNetworkImage from './Images/networking.jpg'; // Replace with your image path

const ModernNetworkSupport = () => {
  return (
    <div className="bg-white py-6 px-6">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center">
        

        <div className="w-full order-2 md:order-1
        ">
          <img
            src={modernNetworkImage}
            alt="Modern Network Support"
            className="w-full h-auto rounded-xl shadow-md"
          />
        </div>

        <div className="space-y-5 order-1 md:order-2">
          <h2 className="text-3xl font-bold text-[#0D47A1]">
            End-to-End Network Support for Modern Businesses
          </h2>
          <p className="text-gray-700 text-lg">
            We deliver complete network solutions that grow with your business. From infrastructure design to real-time issue resolution, we provide full-spectrum networking support.
          </p>
          <ul className="list-disc list-inside text-gray-600 space-y-2">
            <li>Structured network planning & scalable architecture</li>
            <li>Ongoing health checks & proactive maintenance</li>
            <li>Cloud, hybrid & on-premises network support</li>
            <li>Disaster recovery & failover systems</li>
            <li>24/7 monitoring & technical support</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default ModernNetworkSupport;
