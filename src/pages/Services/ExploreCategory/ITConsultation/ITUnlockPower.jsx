import React from 'react';
import techPowerImage from './Images/itConsultation.jpg'; // Replace with actual path

const ITUnlockPower = () => {
  return (
    <div className="bg-white py-8 px-6">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center">
        {/* Left content */}
        <div className="space-y-5">
          <h2 className="text-3xl md:text-4xl font-bold text-[#0D47A1]">
            Unlock the Power of Technology with Our IT Consulting Services
          </h2>
          <p className="text-gray-700 text-lg">
            From IT infrastructure upgrades to cloud adoption and cybersecurity, our expert consultants deliver tailored solutions that future-proof your business.
          </p>
          <ul className="list-disc list-inside text-gray-600 space-y-2">
            <li>Infrastructure assessment and optimization</li>
            <li>Cloud strategy and managed services</li>
            <li>Cybersecurity and compliance management</li>
            <li>Custom software and system integration</li>
            <li>Ongoing IT support and performance monitoring</li>
          </ul>
          <p className="text-gray-700">
            Partner with us to harness technology’s full potential for your organization.
          </p>
        </div>

        {/* Right image */}
        <div className="w-full">
          <img
            src={techPowerImage}
            alt="Technology Power"
            className="w-full h-auto rounded-xl shadow-md"
          />
        </div>
      </div>
    </div>
  );
};

export default ITUnlockPower;
