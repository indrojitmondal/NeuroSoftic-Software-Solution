import React from 'react';
import mobileInnovationImage from './Images/finger.jpg'; // Replace with actual path

const MobileInnovation = () => {
  return (
    <div className="bg-white py-3 px-6">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center">
        <div className="space-y-5">
          <h2 className="text-3xl font-bold text-[#0D47A1]">
            Mobile Innovation at Your Fingertips
          </h2>
          <p className="text-gray-700 text-lg">
            Embrace the future with mobile apps powered by innovation, intuitive design, and reliable performance—built with the latest tech and trends.
          </p>
          <ul className="list-disc list-inside text-gray-600 space-y-2">
            <li>Smart features like AI integration and personalization</li>
            <li>Innovative UI/UX for a modern user experience</li>
            <li>Cross-platform solutions with Flutter or React Native</li>
            <li>Cloud-connected and data-driven apps</li>
            <li>Designed for speed, engagement, and conversion</li>
          </ul>
          <p className="text-gray-700">
            Innovation isn’t just a feature—it’s our foundation. Let’s build something ahead of its time, together.
          </p>
        </div>

        <div className="w-full">
          <img
            src={mobileInnovationImage}
            alt="Mobile Innovation"
            className="w-full h-auto rounded-xl shadow-md"
          />
        </div>
      </div>
    </div>
  );
};

export default MobileInnovation;
