import React from 'react';
import {
  FaChalkboardTeacher,
  FaUserGraduate,
  FaFileAlt,
  FaAward,
  FaComments,
  FaChartLine,
} from 'react-icons/fa';

const lmsFeatures = [
  {
    icon: <FaChalkboardTeacher className="text-[#E86441] text-3xl" />,
    title: 'Course Creation & Management',
    description:
      'Design and organize multimedia-rich courses with flexible modules and scheduling.',
  },
  {
    icon: <FaUserGraduate className="text-[#E86441] text-3xl" />,
    title: 'Student Enrollment & Progress Tracking',
    description:
      'Manage enrollments and monitor learner progress with interactive dashboards.',
  },
  {
    icon: <FaFileAlt className="text-[#E86441] text-3xl" />,
    title: 'Online Assessments & Quizzes',
    description:
      'Create quizzes, exams, and assignments with automated grading and feedback.',
  },
  {
    icon: <FaAward className="text-[#E86441] text-3xl" />,
    title: 'Certification & Badges',
    description:
      'Award certificates and badges upon course completion to motivate learners.',
  },
  {
    icon: <FaComments className="text-[#E86441] text-3xl" />,
    title: 'Discussion Forums & Messaging',
    description:
      'Facilitate communication between students and instructors with forums and messaging tools.',
  },
  {
    icon: <FaChartLine className="text-[#E86441] text-3xl" />,
    title: 'Detailed Analytics & Reports',
    description:
      'Gain insights on course effectiveness and learner performance with comprehensive reports.',
  },
];

const LMSFeaturesDetails = () => {
  return (
    <section className="bg-white py-16 px-4 md:px-12">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-center text-[#1E3A8A] mb-12">
          LMS Feature Highlights
        </h2>

        <div className="grid md:grid-cols-2 gap-10">
          {lmsFeatures.map((feature, index) => (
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

export default LMSFeaturesDetails;
