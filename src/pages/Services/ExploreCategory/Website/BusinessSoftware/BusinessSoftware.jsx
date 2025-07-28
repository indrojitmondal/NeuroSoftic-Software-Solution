import React from 'react';
import erpImage from './Images/businessWeb.jpg'; // Replace with your actual image

const BusinessSoftware = () => {
  return (
    <div className="bg-whiten py-3  px-6">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center">
        
         {/* Text Section */}
         <div className="space-y-5 md:hidden">
          <h2 className="text-3xl font-bold text-[#0D47A1]">
             Business Software & ERP Solutions
          </h2>
          <p className="text-gray-700 text-lg">
            We develop custom business software and ERP systems that help you streamline operations, reduce costs, and boost productivity.
            Our solutions are flexible and fully tailored to your company’s workflows and scale.
          </p>

          <ul className="list-disc list-inside text-gray-600 space-y-2">
            <li>Inventory, HR, and Finance Management Modules</li>
            <li>Custom Reporting & Role-Based Dashboards</li>
            <li>Multi-user Support with Secure Authentication</li>
            <li>Real-time Data Sync and Cloud Backup</li>
            <li>Third-party API & Payment Gateway Integration</li>
          </ul>

          <p className="text-gray-700">
            From startups to enterprises, we deliver scalable, secure, and efficient business platforms designed to drive success.
          </p>
        </div>

        {/* Image Section */}
        <div className="w-full">
          <img
            src={erpImage}
            alt="Business Software & ERP Solutions"
            className="w-full h-auto rounded-xl shadow-md"
          />
        </div>

        {/* Text Section */}
        <div className="hidden md:block space-y-5">
          <h2 className="text-3xl font-bold text-[#0D47A1]">
             Business Software & ERP Solutions
          </h2>
          <p className="text-gray-700 text-lg">
            We develop custom business software and ERP systems that help you streamline operations, reduce costs, and boost productivity.
            Our solutions are flexible and fully tailored to your company’s workflows and scale.
          </p>

          <ul className="list-disc list-inside text-gray-600 space-y-2">
            <li>Inventory, HR, and Finance Management Modules</li>
            <li>Custom Reporting & Role-Based Dashboards</li>
            <li>Multi-user Support with Secure Authentication</li>
            <li>Real-time Data Sync and Cloud Backup</li>
            <li>Third-party API & Payment Gateway Integration</li>
          </ul>

          <p className="text-gray-700">
            From startups to enterprises, we deliver scalable, secure, and efficient business platforms designed to drive success.
          </p>
        </div>
      </div>
    </div>
  );
};

export default BusinessSoftware;
