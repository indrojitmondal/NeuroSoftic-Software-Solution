import React from 'react';
import saasImage from './Images/mvp.jpg'; // Replace with your actual image

const SaasMvp = () => {
  return (
    <div className="bg-white pt-3 pb-10 px-6">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center">
        
        

        {/* Text Section */}
        <div className="space-y-5">
          <h2 className="text-3xl font-bold text-[#0D47A1]">
             SaaS & Startup MVP Development
          </h2>
          <p className="text-gray-700 text-lg">
            We help startups and visionaries launch fast with scalable MVPs and SaaS platforms—ready for user feedback, market validation, and growth.
          </p>

          <ul className="list-disc list-inside text-gray-600 space-y-2">
            <li>Lean, fast-loading MVPs built for iteration</li>
            <li>Secure authentication and admin dashboards</li>
            <li>Billing systems, subscriptions, and user tiers</li>
            <li>Cloud deployment and CI/CD integration</li>
            <li>Scale-ready architecture for future expansion</li>
          </ul>

          <p className="text-gray-700">
            Whether you're building your first product or scaling a SaaS business, we provide the tools to move fast and build right.
          </p>
        </div>

        {/* Image Section */}
        <div className="w-full">
          <img
            src={saasImage}
            alt="SaaS & Startup MVP Development"
            className="w-full h-auto rounded-xl shadow-md"
          />
        </div>
      </div>
    </div>
  );
};

export default SaasMvp;
