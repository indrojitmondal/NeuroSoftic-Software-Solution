import React from 'react';
import networkingImage from './Images/networking.jpg'; // Replace with your actual image path

const NetworkingSupport = () => {
  return (
    <div className="bg-white py-6 px-6">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center">
        <div className="space-y-5">
          <h2 className="text-3xl font-bold text-[#0D47A1]">
            Reliable Networking Solutions for Seamless Connectivity
          </h2>
          <p className="text-gray-700 text-lg">
            Our expert networking team ensures your business stays connected with high-performance and secure infrastructure. Whether it’s a new setup or ongoing support, we tailor solutions that fit your organization’s needs.
          </p>
          <ul className="list-disc list-inside text-gray-600 space-y-2">
            <li>Wired & wireless network setup and configuration</li>
            <li>Router, switch, and firewall installation</li>
            <li>Network performance monitoring & optimization</li>
            <li>Secure access control & VPN implementation</li>
            <li>Quick response to outages and network issues</li>
          </ul>
          <p className="text-gray-700">
            Empower your team with uninterrupted and secure connectivity — backed by professional support.
          </p>
        </div>

        <div className="w-full">
          <img
            src={networkingImage}
            alt="Networking Support"
            className="w-full h-auto rounded-xl shadow-md"
          />
        </div>
      </div>
    </div>
  );
};

export default NetworkingSupport;
