import React from 'react';
import digitalTransformImage from './Images/itConsultation.jpg'; // Replace with actual path

const ITDigitalTransformation = () => {
  return (
    <div className="bg-white py-8 px-6">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center">
        

        {/* Right image */}
        <div className="w-full order-2 md:order-1">
          <img
            src={digitalTransformImage}
            alt="Digital Transformation"
            className="w-full h-auto rounded-xl shadow-md"
          />
        </div>

        {/* Left content */}
        <div className="space-y-5 order-1 md:order-2">
          <h2 className="text-3xl md:text-4xl font-bold text-[#0D47A1]">
            Expert IT Solutions to Streamline Your Digital Transformation
          </h2>
          <p className="text-gray-700 text-lg">
            We help organizations adopt the latest technologies and optimize IT infrastructure to enhance efficiency, agility, and competitive advantage.
          </p>
          <ul className="list-disc list-inside text-gray-600 space-y-2">
            <li>Cloud migration and hybrid IT strategies</li>
            <li>Process automation and integration services</li>
            <li>Data analytics and business intelligence</li>
            <li>IT service management and governance</li>
            <li>Change management and staff training</li>
          </ul>
          <p className="text-gray-700">
            Our goal is to make your digital transformation seamless and successful.
          </p>
        </div>
      </div>
    </div>
  );
};

export default ITDigitalTransformation;
