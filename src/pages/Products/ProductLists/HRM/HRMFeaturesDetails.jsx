import React from 'react';
import {
  FaUserFriends,
  FaUserClock,
  FaMoneyCheckAlt,
  FaChartBar,
  FaFileAlt,
  FaUserTie,
} from 'react-icons/fa';

const hrmFeatures = [
  {
    icon: <FaUserFriends className="text-[#E86441] text-3xl" />,
    title: 'Employee Management',
    description:
      'Manage employee records including contact details, roles, departments, and employment history in one secure place.',
  },
  {
    icon: <FaUserClock className="text-[#E86441] text-3xl" />,
    title: 'Attendance & Leave Tracking',
    description:
      'Track daily attendance, leaves, holidays, and working hours with flexible approval workflows.',
  },
  {
    icon: <FaMoneyCheckAlt className="text-[#E86441] text-3xl" />,
    title: 'Payroll Automation',
    description:
      'Automate salary calculation, tax deductions, payslips generation, and payment processing on schedule.',
  },
  {
    icon: <FaChartBar className="text-[#E86441] text-3xl" />,
    title: 'Performance Management',
    description:
      'Conduct regular evaluations, set performance goals, and monitor KPIs to help employees grow.',
  },
  {
    icon: <FaFileAlt className="text-[#E86441] text-3xl" />,
    title: 'Recruitment & Onboarding',
    description:
      'Manage job postings, applicant tracking, interview scheduling, and onboarding tasks in a streamlined workflow.',
  },
  {
    icon: <FaUserTie className="text-[#E86441] text-3xl" />,
    title: 'Compliance & Documents',
    description:
      'Securely store employee documents, manage contracts, and ensure regulatory compliance with built-in reminders.',
  },
];

const HRMFeaturesDetails = () => {
  return (
    <section className="bg-white py-16 px-4 md:px-12">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-center text-[#1E3A8A] mb-12">
          HRM Feature Highlights
        </h2>

        <div className="grid md:grid-cols-2 gap-10">
          {hrmFeatures.map((feature, index) => (
            <div
              key={index}
              className="flex items-start space-x-5 bg-gray-50 p-6 rounded-xl shadow-sm hover:shadow-md transition"
            >
              <div>{feature.icon}</div>
              <div>
                <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HRMFeaturesDetails;
