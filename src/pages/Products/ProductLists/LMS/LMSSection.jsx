import React, { useState } from 'react';
import lmsImage from './Images/lms.jpg'; // Update with your LMS image path
import { FaCheckCircle } from 'react-icons/fa';
import BookNowModal from '../../../../components/BookNowModal/BookNowModal';
import { Link, useNavigate } from 'react-router';

const LMSSection = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const navigate = useNavigate();
  const handleDemo =()=>{
    navigate('/ready-products/course-selling');
    window.scrollTo({
      top: 0,
      behavior: 'auto'
    })
  }
  return (
    <section className="bg-gray-50 py-16 px-4 md:px-12 relative">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-10">
        <div className="md:w-1/2">
          <img src={lmsImage} alt="Learning Management System" className="rounded-xl shadow-lg w-full" />
        </div>

        <div className="md:w-1/2">
          <h2 className="text-3xl md:text-4xl font-bold text-[#1E3A8A] mb-4">
            Learning Management System (LMS)
          </h2>
          <p className="text-gray-700 mb-6">
            Empower educators and learners with our flexible LMS platform. Create courses, track progress, manage assessments, and enhance learning outcomes.
          </p>

          <ul className="space-y-2 mb-6">
            {[
              'Course Creation & Management',
              'Student Enrollment & Progress Tracking',
              'Online Assessments & Quizzes',
              'Certification & Badges',
              'Discussion Forums & Messaging',
              'Detailed Analytics & Reports',
            ].map((feature, i) => (
              <li key={i} className="flex items-center text-gray-800">
                <FaCheckCircle className="text-green-500 mr-2" />
                {feature}
              </li>
            ))}
          </ul>

          <Link
            onClick={() => handleDemo()}
            className="bg-[#E86441] hover:bg-[#4766C5] text-white px-6 py-3 rounded-full transition duration-300"
          >
            Get a Demo
          </Link>
        </div>
      </div>

      {isModalOpen && <BookNowModal onClose={() => setIsModalOpen(false)} />}
    </section>
  );
};

export default LMSSection;
