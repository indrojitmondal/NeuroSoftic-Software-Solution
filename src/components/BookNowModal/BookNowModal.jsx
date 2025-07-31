import React from 'react';

const BookNowModal = ({ onClose }) => {
  return (
    <div className="md:fixed inset-0 z-50  flex items-center justify-center overflow-y-auto">
      <div className="bg-white p-6 md:p-8 rounded-xl w-[95%] max-w-lg mx-auto my-8 shadow-lg relative">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-3 right-4 text-gray-600 text-xl font-bold hover:text-red-500"
        >
          ×
        </button>

        <h3 className="text-2xl font-bold mb-4 text-[#1E3A8A]">Book a Demo</h3>

        <form className="space-y-4">
          <input type="text" placeholder="Company Name" className="w-full p-3 border rounded-md" />
          <input type="text" placeholder="Your Name" className="w-full p-3 border rounded-md" />
          <input type="text" placeholder="Contact Number" className="w-full p-3 border rounded-md" />
          <input type="email" placeholder="Email Address" className="w-full p-3 border rounded-md" />

          <select className="w-full p-3 border rounded-md">
            <option>Select Software</option>
            <option>ERP</option>
            <option>HRM</option>
            <option>POS</option>
            <option>Accounting</option>
          </select>

          <label className="flex items-start gap-2 text-sm">
            <input type="checkbox" className="mt-1" />
            I agree to receive updates and communication regarding the demo.
          </label>

          <button
            type="submit"
            className="w-full bg-[#E86441] hover:bg-[#4766C5] text-white py-3 rounded-md transition duration-300"
          >
            Book Demo
          </button>
        </form>
      </div>
    </div>
  );
};

export default BookNowModal;
