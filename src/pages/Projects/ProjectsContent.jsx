import React from 'react';
import realEstateImage from './Images/realState.jpg'; // Replace with your actual image path

const ProjectsContent = () => {
  return (
    <div className="bg-white py-16 px-4 md:px-10 lg:px-20">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
        
        {/* Image Section */}
        <div>
          <img 
            src={realEstateImage} 
            alt="Neurosoftic Real Estate Platform" 
            className="w-full rounded-xl shadow-lg"
          />
        </div>

        {/* Text Content */}
        <div>
          <h2 className="text-3xl font-bold text-[#224067] mb-4">
            Neurosoftic Real Estate – SaaS-Based End-to-End Property Management Platform
          </h2>
          <p className="text-gray-700 mb-6">
            Neurosoftic Real Estate is a powerful SaaS platform designed to manage the full lifecycle of real estate operations — from land acquisition to post-handover services, rental/resale, and facility management. The platform is fully developed and supported by Neurosoftic.
          </p>

          <ul className="space-y-4 text-gray-800">
            <li>
              <span className="font-semibold">🏞 Land Buying & Selling:</span> Digital records, ownership verification, and joint purchase management.
            </li>
            <li>
              <span className="font-semibold">📅 Appointment & Client Management:</span> CRM with booking, reminders, and lead tracking.
            </li>
            <li>
              <span className="font-semibold">💳 Installment Collection & Finance:</span> Custom EMI, auto alerts, ledger & statements.
            </li>
            <li>
              <span className="font-semibold">🏗 Construction Management:</span> Material tracking, PO approval, BOQ & budget control.
            </li>
            <li>
              <span className="font-semibold">🏢 Post-Handover Facility Services:</span> Maintenance, utility tracking, digital notice board.
            </li>
            <li>
              <span className="font-semibold">🔐 Security & Gate Pass:</span> QR gate pass, staff logs, emergency visitor control.
            </li>
            <li>
              <span className="font-semibold">🔄 Rent & Resale Management:</span> Resale support, rental agreements, agent tools.
            </li>
            <li>
              <span className="font-semibold">🚗 Fleet & Support Staff Management:</span> Vehicle & driver scheduling, task tracking.
            </li>
            <li>
              <span className="font-semibold">✅ Fully Supported by Neurosoftic:</span> Cloud hosting, IT support, web/mobile integration.
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default ProjectsContent;
