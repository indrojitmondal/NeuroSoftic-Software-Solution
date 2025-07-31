import React from 'react';
import domainHostingImage from './Images/hosting.jpg'; // Replace with actual image path

const DomainHosting = () => {
  return (
    <div className="bg-white py-3 px-6">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center">
        <div className="space-y-5">
          <h2 className="text-3xl font-bold text-[#0D47A1]">
            Reliable Domain & Hosting Solutions to Power Your Online Presence
       
          </h2>
          <p className="text-gray-700 text-lg">
            Our comprehensive domain and hosting services ensure your business stays online, loads fast, and remains secure — 24/7.
          </p>
          <ul className="list-disc list-inside text-gray-600 space-y-2">
            <li>Instant domain registration & transfer</li>
            <li>High-speed SSD hosting with 99.9% uptime</li>
            <li>Free SSL certificates and daily backups</li>
            <li>Scalable plans to fit any business size</li>
            <li>Expert support to help you anytime</li>
          </ul>
          <p className="text-gray-700">
            Whether you're launching a startup or managing a growing site, we deliver hosting solutions that scale with you.
          </p>
        </div>

        <div className="w-full">
          <img
            src={domainHostingImage}
            alt="Domain and Hosting"
            className="w-full h-auto rounded-xl shadow-md"
          />
        </div>
      </div>
    </div>
  );
};

export default DomainHosting;
