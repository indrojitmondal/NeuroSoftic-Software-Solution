import React from 'react';
import hostingImage from './Images/hosting2.jpg'; // Replace with actual image path

const SecureHosting = () => {
  return (
    <div className="bg-[#F9FAFB] py-3 px-6">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center">


          {/* Image Section */}
        <div className="w-full order-2 md:order-1">
          <img
            src={hostingImage}
            alt="Secure Hosting and Domain"
            className="w-full h-auto rounded-xl shadow-md"
          />
        </div>

         {/* Text Section */}
        <div className="space-y-5 order-1 md:order-2">
          <h2 className="text-3xl font-bold text-[#1A237E]">
            Secure, Fast & Scalable Hosting with Seamless Domain Registration
          </h2>
          <p className="text-gray-700 text-lg">
            Get everything you need to launch and grow your website — from secure hosting to fast-loading speeds and easy domain setup.
          </p>
          <ul className="list-disc list-inside text-gray-600 space-y-2">
            <li>One-click domain setup & instant activation</li>
            <li>Advanced security with malware protection</li>
            <li>High-speed servers with global CDN</li>
            <li>Flexible plans built for growth</li>
            <li>24/7 expert support and uptime monitoring</li>
          </ul>
          <p className="text-gray-700">
            We make it simple for you to go live with confidence and scale without limits.
          </p>
        </div>

       
      </div>
    </div>
  );
};

export default SecureHosting;
