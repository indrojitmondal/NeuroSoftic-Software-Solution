import React from 'react';
import ideaToAppImage from './Images/idea.jpg'; // Replace with actual path

const IdeaToApp = () => {
  return (
    <div className="bg-white py-10 px-6">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center">

      <div className="md:hidden space-y-5">
          <h2 className="text-3xl font-bold text-[#0D47A1]">
            From Idea to App Store – Complete Mobile Development
          </h2>
          <p className="text-gray-700 text-lg">
            We guide you through every step of your app journey—from brainstorming and design to development and deployment on the App Store or Play Store.
          </p>
          <ul className="list-disc list-inside text-gray-600 space-y-2">
            <li>Project planning, wireframing, and UI/UX design</li>
            <li>Development using modern tech stack</li>
            <li>QA testing and performance optimization</li>
            <li>App Store/Play Store launch and support</li>
            <li>Post-launch analytics and feature upgrades</li>
          </ul>
          <p className="text-gray-700">
            We don't just build apps—we build digital experiences that turn your ideas into impactful products.
          </p>
        </div>

      <div className="w-full">
          <img
            src={ideaToAppImage}
            alt="Idea to App"
            className="w-full h-auto rounded-xl shadow-md"
          />
        </div>

        <div className="hidden md:block space-y-5">
          <h2 className="text-3xl font-bold text-[#0D47A1]">
            From Idea to App Store – Complete Mobile Development
          </h2>
          <p className="text-gray-700 text-lg">
            We guide you through every step of your app journey—from brainstorming and design to development and deployment on the App Store or Play Store.
          </p>
          <ul className="list-disc list-inside text-gray-600 space-y-2">
            <li>Project planning, wireframing, and UI/UX design</li>
            <li>Development using modern tech stack</li>
            <li>QA testing and performance optimization</li>
            <li>App Store/Play Store launch and support</li>
            <li>Post-launch analytics and feature upgrades</li>
          </ul>
          <p className="text-gray-700">
            We don't just build apps—we build digital experiences that turn your ideas into impactful products.
          </p>
        </div>

        
      </div>
    </div>
  );
};

export default IdeaToApp;
