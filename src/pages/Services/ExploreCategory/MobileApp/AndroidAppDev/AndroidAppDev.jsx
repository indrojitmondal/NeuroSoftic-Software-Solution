import React from 'react';
import androidAppImage from './Images/android.jpg'; // Replace with actual path

const AndroidAppDev = () => {
  return (
    <div className="bg-white py-3 px-6">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center">
        
      <div className="md:hidden space-y-5">
          <h2 className="text-3xl font-bold text-[#0D47A1]">
            Seamless Android App Development Services
          </h2>
          <p className="text-gray-700 text-lg">
            We design and develop robust Android applications that offer excellent performance, reliability, and user satisfaction—tailored to your goals.
          </p>
          <ul className="list-disc list-inside text-gray-600 space-y-2">
            <li>Native Android apps using Kotlin and Java</li>
            <li>Optimized for speed, performance, and responsiveness</li>
            <li>Integration with Google APIs and services</li>
            <li>Play Store deployment & optimization</li>
            <li>Ongoing maintenance & feature updates</li>
          </ul>
          <p className="text-gray-700">
            Tap into the world’s largest mobile OS with a polished Android app that stands out in both design and functionality.
          </p>
        </div>
        <div className="w-full">
          <img
            src={androidAppImage}
            alt="Android App Development"
            className="w-full h-auto rounded-xl shadow-md"
          />
        </div>

        <div className="hidden md:block space-y-5">
          <h2 className="text-3xl font-bold text-[#0D47A1]">
            Seamless Android App Development Services
          </h2>
          <p className="text-gray-700 text-lg">
            We design and develop robust Android applications that offer excellent performance, reliability, and user satisfaction—tailored to your goals.
          </p>
          <ul className="list-disc list-inside text-gray-600 space-y-2">
            <li>Native Android apps using Kotlin and Java</li>
            <li>Optimized for speed, performance, and responsiveness</li>
            <li>Integration with Google APIs and services</li>
            <li>Play Store deployment & optimization</li>
            <li>Ongoing maintenance & feature updates</li>
          </ul>
          <p className="text-gray-700">
            Tap into the world’s largest mobile OS with a polished Android app that stands out in both design and functionality.
          </p>
        </div>
      </div>
    </div>
  );
};

export default AndroidAppDev;
