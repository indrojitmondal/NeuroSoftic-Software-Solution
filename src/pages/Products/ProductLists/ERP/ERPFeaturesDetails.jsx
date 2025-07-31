import React from 'react';
import { FaBoxOpen, FaUsersCog, FaChartLine, FaFileInvoiceDollar, FaUserShield, FaDatabase } from 'react-icons/fa';

const features = [
  {
    icon: <FaBoxOpen className="text-[#E86441] text-3xl" />,
    title: 'Inventory & Stock Management',
    description:
      'Keep track of your stock levels, manage warehouses, monitor product movements, and set automatic reorder points to ensure you never run out of inventory.',
  },
  {
    icon: <FaUsersCog className="text-[#E86441] text-3xl" />,
    title: 'Human Resource Management',
    description:
      'Manage employee records, attendance, payroll, recruitment, and performance evaluations all in one centralized system.',
  },
  {
    icon: <FaChartLine className="text-[#E86441] text-3xl" />,
    title: 'Sales & CRM Integration',
    description:
      'Boost your sales with integrated CRM. Track leads, manage customer interactions, and monitor your sales pipeline in real time.',
  },
  {
    icon: <FaFileInvoiceDollar className="text-[#E86441] text-3xl" />,
    title: 'Accounting & Financial Reports',
    description:
      'Automate accounting tasks, generate balance sheets and income statements, and maintain accurate financial records with compliance.',
  },
  {
    icon: <FaUserShield className="text-[#E86441] text-3xl" />,
    title: 'User Roles & Permissions',
    description:
      'Assign specific roles and access levels to users to ensure data security and controlled access across your organization.',
  },
  {
    icon: <FaDatabase className="text-[#E86441] text-3xl" />,
    title: 'Real-time Data Analysis',
    description:
      'Access real-time reports and dashboards for data-driven decision-making. Monitor KPIs and trends across all business units.',
  },
];

const ERPFeaturesDetails = () => {
  return (
    <section className="bg-white py-16 px-4 md:px-12">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-center text-[#1E3A8A] mb-12">
          ERP Feature Highlights
        </h2>

        <div className="grid md:grid-cols-2 gap-10">
          {features.map((feature, index) => (
            <div key={index} className="flex items-start space-x-5 bg-gray-50 p-6 rounded-xl shadow-sm hover:shadow-md transition">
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

export default ERPFeaturesDetails;
