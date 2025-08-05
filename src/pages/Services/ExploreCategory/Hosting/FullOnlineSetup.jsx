import React from 'react';
import fullServiceImage from './Images/hosting3.jpg'; // Replace with actual image path

const FullOnlineSetup = () => {
  return (
    <div className="bg-white py-5 px-6">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center">
        {/* Text Section */}
        <div className="space-y-5">
          <h2 className="text-3xl font-bold text-[#0D47A1]">
            Everything You Need to Get Online — Domain, Hosting & Expert Support
          </h2>
          <p className="text-gray-700 text-lg">
            Launch your online presence with confidence. We provide a complete suite of tools and support to help you build and grow your brand online.
          </p>
          <ul className="list-disc list-inside text-gray-600 space-y-2">
            <li>Instant domain registration with global extensions</li>
            <li>High-performance web hosting optimized for speed</li>
            <li>Free SSL, backups & email setup</li>
            <li>Step-by-step onboarding and migration assistance</li>
            <li>24/7 expert guidance — whenever you need it</li>
          </ul>
          <p className="text-gray-700">
            From your first click to your first customer, we’re with you every step of the way.
          </p>
        </div>

        {/* Image Section */}
        <div className="w-full">
          <img
            src={fullServiceImage}
            alt="Full Domain and Hosting Services"
            className="w-full h-auto rounded-xl shadow-lg"
          />
        </div>
      </div>
    </div>
  );
};

export default FullOnlineSetup;
