import React from 'react';
import {
  FaUserGraduate,
  FaCalendarAlt,
  FaClipboardList,
  FaChalkboardTeacher,
  FaFileInvoiceDollar,
  FaComments,
} from 'react-icons/fa';

const emisFeatures = [
  {
    icon: <FaUserGraduate className="text-[#E86441] text-3xl" />,
    title: 'Student Enrollment & Records',
    description:
      'Maintain detailed student profiles, enrollment history, and personal information securely.',
  },
  {
    icon: <FaCalendarAlt className="text-[#E86441] text-3xl" />,
    title: 'Attendance & Timetable Management',
    description:
      'Track student attendance and manage class schedules with an intuitive calendar interface.',
  },
  {
    icon: <FaClipboardList className="text-[#E86441] text-3xl" />,
    title: 'Grade & Exam Results Tracking',
    description:
      'Record grades and exam scores easily with customizable grading systems and report cards.',
  },
  {
    icon: <FaChalkboardTeacher className="text-[#E86441] text-3xl" />,
    title: 'Teacher & Staff Management',
    description:
      'Manage staff profiles, schedules, payroll, and performance evaluations in one place.',
  },
  {
    icon: <FaFileInvoiceDollar className="text-[#E86441] text-3xl" />,
    title: 'Fee Collection & Financial Reports',
    description:
      'Handle fee payments, generate invoices, and track financial health with detailed reports.',
  },
  {
    icon: <FaComments className="text-[#E86441] text-3xl" />,
    title: 'Parental Communication Portal',
    description:
      'Engage parents with updates on attendance, grades, announcements, and school events.',
  },
];

const EMISFeaturesDetails = () => {
  return (
    <section className="bg-white py-16 px-4 md:px-12">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-center text-[#1E3A8A] mb-12">
          EMIS Feature Highlights
        </h2>

        <div className="grid md:grid-cols-2 gap-10">
          {emisFeatures.map((feature, index) => (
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

export default EMISFeaturesDetails;
