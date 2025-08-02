import React from 'react';
import { CheckCircle } from 'lucide-react';
import realEstateImage from './Images/realState.jpg'; // Replace with your actual image path

const ProjectsContent = () => {
  return (
    <div className="bg-white py-3 px-6">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center">
        {/* Text Content */}
        <div>
          <h2 className="text-3xl text-center font-bold text-[#224067] mb-4">
            Neurosoftic Real Estate – SaaS-Based Property Management Platform
          </h2>
          <p className="text-gray-700 mb-6">
            Neurosoftic Real Estate is a powerful SaaS platform designed to manage the full lifecycle of real estate operations — from land acquisition to post-handover services, rental/resale, and facility management. The platform is fully developed and supported by Neurosoftic.
          </p>

          <ul className="space-y-4 text-gray-800">
            <li className="flex items-start gap-2">
              <CheckCircle size={18} className="text-green-600 mt-1" />
              <span><span className="font-semibold">Land Buying & Selling:</span> Digital records, ownership verification, and joint purchase management.</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle size={18} className="text-green-600 mt-1" />
              <span><span className="font-semibold">Appointment & Client Management:</span> CRM with booking, reminders, and lead tracking.</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle size={18} className="text-green-600 mt-1" />
              <span><span className="font-semibold">Installment Collection & Finance:</span> Custom EMI, auto alerts, ledger & statements.</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle size={18} className="text-green-600 mt-1" />
              <span><span className="font-semibold">Construction Management:</span> Material tracking, PO approval, BOQ & budget control.</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle size={18} className="text-green-600 mt-1" />
              <span><span className="font-semibold">Post-Handover Facility Services:</span> Maintenance, utility tracking, digital notice board.</span>
            </li>
          </ul>
        </div>

        {/* Image Section */}
        <div>
          <img 
            src={realEstateImage} 
            alt="Neurosoftic Real Estate Platform" 
            className="w-full h-[300px] md:h-[400px] rounded-xl shadow-md"
          />
        </div>
      </div>
    </div>
  );
};

export default ProjectsContent;
