import React from 'react';
import neurosofticImage from './Images/health.jpg'; // Replace with your actual image path
import { CheckCircle } from 'lucide-react';

const NeurosofticHealthSystem = () => {
  return (
    <div className="bg-white py-3 px-6">
         
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center">

        

        <div className="w-full order-2 md:order-1">
          <img
            src={neurosofticImage}
            alt="Neurosoftic Health System"
            className="w-full h-auto rounded-xl shadow-md"
          />
        </div>

        <div className="space-y-5 order-1 md:order-2">

        <h2 className="text-3xl py-4 text-center font-bold text-[#0D47A1]">
            Neurosoftic Health Management System (SaaS)
          </h2>
         
          <p className="text-gray-700 text-lg">
            Smart, All-in-One Healthcare Software for Doctors, Medical Reps, Hospitals & Patients — in Bangladesh & beyond.
          </p>

          <ul className="list-none space-y-2 text-gray-600">
            <li className="flex items-start gap-2">
              <CheckCircle className="text-green-600 mt-1" size={18} />
              Doctor-Representative Meeting Scheduler, with alerts, notes & reminders
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle className="text-green-600 mt-1" size={18} />
              Medical Rep Dashboard — planner, reports, manager view
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle className="text-green-600 mt-1" size={18} />
              Doctor Panel — e-Prescriptions, appointments, auto follow-ups
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle className="text-green-600 mt-1" size={18} />
              Diagnostic, Hospital & Pharmacy ERP integration
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle className="text-green-600 mt-1" size={18} />
              Patient Health Record, Nurse Service, Ambulance System & Admin Superpanel
            </li>
          </ul>

          <p className="text-sm text-gray-500 pt-2">
            🌍 Bangla + English | 🔐 HIPAA-ready, secure & scalable
          </p>
        </div>

      </div>
    </div>
  );
};

export default NeurosofticHealthSystem;
