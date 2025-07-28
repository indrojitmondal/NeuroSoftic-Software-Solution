import resumeImage from './Images/portfolio.jpg'; // Replace with actual path

const InteractiveResume = () => {
  return (
    <div className="bg-white py-3 px-6">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center">
      <div className="space-y-5">
          <h2 className="text-3xl font-bold text-[#0D47A1]">Interactive Resume & Timeline Bio</h2>
          <p className="text-gray-700 text-lg">
            Present your career path and academic milestones with visual storytelling.
          </p>
          <ul className="list-disc list-inside text-gray-600 space-y-2">
            <li>Animated timeline of experience</li>
            <li>Highlight education and certifications</li>
            <li>Downloadable resume & CV</li>
            <li>Live links to references and certificates</li>
            <li>Tech stack visualizer</li>
          </ul>
        </div>
        
        <div className="w-full">
          <img
            src={resumeImage}
            alt="Interactive Resume"
            className="w-full h-auto rounded-xl shadow-md"
          />
        </div>
       
      </div>
    </div>
  );
};

export default InteractiveResume;
