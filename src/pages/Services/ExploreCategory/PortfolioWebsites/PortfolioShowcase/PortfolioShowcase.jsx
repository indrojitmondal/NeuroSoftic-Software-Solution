import portfolioShowcaseImage from './Images/portfolio.jpg'; // Replace with actual path

const PortfolioShowcase = () => {
  return (
    <div className="bg-white py-3 px-6">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center">
        
      <div className="space-y-5">
          <h2 className="text-3xl font-bold text-[#0D47A1]">Professional Portfolio Showcase</h2>
          <p className="text-gray-700 text-lg">
            Display your expertise with a clean, structured layout that highlights your projects, achievements, and contributions.
          </p>
          <ul className="list-disc list-inside text-gray-600 space-y-2">
            <li>Featured Projects with GitHub links</li>
            <li>Skills & Tools tags (React, Node.js, etc.)</li>
            <li>Role-based project descriptions</li>
            <li>Downloadable Resume & CV</li>
            <li>Clean, responsive design</li>
          </ul>
        </div>
        
        <div className="w-full">
          <img
            src={portfolioShowcaseImage}
            alt="Portfolio Showcase"
            className="w-full h-auto rounded-xl shadow-md"
          />
        </div>
       
      </div>
    </div>
  );
};

export default PortfolioShowcase;
