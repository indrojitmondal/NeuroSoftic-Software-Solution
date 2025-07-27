import React from 'react';
import customMobileImage from './Images/custom.jpg'; // Replace with actual path

const CustomMobileApp = () => {
  return (
    <div className="bg-white py-3 px-6">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center">
        <div className="space-y-5">
          <h2 className="text-3xl font-bold text-[#0D47A1]">
            Custom Mobile App Solutions for Every Need
          </h2>
          <p className="text-gray-700 text-lg">
            We craft mobile apps that are custom-tailored to your business goals. From concept to code, we ensure the solution is intuitive, engaging, and high-performing.
          </p>
          <ul className="list-disc list-inside text-gray-600 space-y-2">
            <li>End-to-end mobile development for startups & enterprises</li>
            <li>Customized features and UI/UX for your target audience</li>
            <li>Support for Android and cross-platform technologies</li>
            <li>Seamless deployment and post-launch maintenance</li>
            <li>Real-time data sync & offline capabilities</li>
          </ul>
          <p className="text-gray-700">
            Whether you're solving a business problem or launching a new idea, we build custom apps that deliver measurable results.
          </p>
        </div>

        <div className="w-full">
          <img
            src={customMobileImage}
            alt="Custom Mobile App"
            className="w-full h-auto rounded-xl shadow-md"
          />
        </div>
      </div>
    </div>
  );
};

export default CustomMobileApp;
