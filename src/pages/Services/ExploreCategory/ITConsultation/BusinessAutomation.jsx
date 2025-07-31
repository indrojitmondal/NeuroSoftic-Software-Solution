import React from 'react';
import itConsultImage from './Images/itConsultation.jpg'; // Replace with actual path

const BusinessAutomation = () => {
  return (
    <div className="bg-white py-8 px-6">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center">
        {/* Left content */}
        <div className="space-y-5">
          <h2 className="text-3xl md:text-4xl font-bold text-[#0D47A1]">
            Strategic IT Consultation to Drive Business Innovation
          </h2>
          <p className="text-gray-700 text-lg">
            Whether you're a startup or an established enterprise, our IT consulting services are designed to help you make smart technology choices that align with your long-term business goals.
          </p>
          <ul className="list-disc list-inside text-gray-600 space-y-2">
            <li>Technology roadmap development & digital strategy</li>
            <li>Infrastructure planning and cloud transformation</li>
            <li>Software system evaluation and modernization</li>
            <li>Risk assessment & cybersecurity consulting</li>
            <li>Custom IT solutions tailored to your industry</li>
          </ul>
          <p className="text-gray-700">
            Let our experts guide you through IT challenges so you can innovate with confidence.
          </p>
        </div>

        {/* Right image */}
        <div className="w-full">
          <img
            src={itConsultImage}
            alt="IT Consultation"
            className="w-full h-auto rounded-xl shadow-md"
          />
        </div>
      </div>
    </div>
  );
};

export default BusinessAutomation;
