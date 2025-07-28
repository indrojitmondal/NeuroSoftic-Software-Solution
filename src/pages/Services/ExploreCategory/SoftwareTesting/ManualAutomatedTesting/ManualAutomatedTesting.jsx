import manualTestingImage from './Images/testing.jpg';

const ManualAutomatedTesting = () => {
  return (
    <div className="bg-white py-3 px-6">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center">
      <div className="space-y-5">
          <h2 className="text-3xl font-bold text-[#1565C0]">
            Manual & Automated Testing Solutions
          </h2>
          <p className="text-gray-700 text-lg">
            We ensure your software performs reliably across all devices using industry-standard testing tools and scripts.
          </p>
          <ul className="list-disc list-inside text-gray-600 space-y-2">
            <li>Selenium & Cypress automation frameworks</li>
            <li>Detailed test cases and bug reporting</li>
            <li>Cross-browser compatibility testing</li>
            <li>Regression & smoke testing</li>
          </ul>
        </div>
        
        
        <div className="w-full">
          <img src={manualTestingImage} alt="Manual & Automated Testing" className="w-full h-auto rounded-xl shadow-md" />
        </div>
        
      </div>
    </div>
  );
};

export default ManualAutomatedTesting;
