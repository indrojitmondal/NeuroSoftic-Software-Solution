import mobileQaImage from './Images/testing.jpg';

const MobileQA = () => {
  return (
    <div className="bg-white py-3 px-6">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center">
        
        <div className="space-y-5">
          <h2 className="text-3xl font-bold text-[#0D47A1]">
            Mobile App QA & Device Testing
          </h2>
          <p className="text-gray-700 text-lg">
            Ensure smooth performance and compatibility across Android devices with detailed QA strategies.
          </p>
          <ul className="list-disc list-inside text-gray-600 space-y-2">
            <li>UI/UX testing on multiple screen sizes</li>
            <li>Installation, upgrade & uninstallation testing</li>
            <li>Crash and stability analysis</li>
            <li>Network condition simulation</li>
          </ul>
        </div>

        <div className="w-full">
          <img src={mobileQaImage} alt="Mobile QA Testing" className="w-full h-auto rounded-xl shadow-md" />
        </div>
      </div>
    </div>
  );
};

export default MobileQA;
