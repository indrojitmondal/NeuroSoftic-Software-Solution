import prototypeImage from './Images/uiUx.jpg'; // Replace with actual image path

const PrototypingComponent = () => {
  return (
    <div className="bg-white py-3 px-6">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center">
        
        <div className="space-y-5">
          <h2 className="text-3xl font-bold text-[#1565C0]">
            Interactive Prototyping & Usability Testing
          </h2>
          <p className="text-gray-700 text-lg">
            Test before you build. Our interactive prototypes and usability sessions save time and improve user satisfaction from the ground up.
          </p>
          <ul className="list-disc list-inside text-gray-600 space-y-2">
            <li>Clickable Figma/Adobe XD prototypes</li>
            <li>User flow validation</li>
            <li>Remote usability testing</li>
            <li>Feedback loops and iteration</li>
            <li>Conversion-focused UX tweaks</li>
          </ul>
        </div>

        <div className="w-full">
          <img
            src={prototypeImage}
            alt="Prototyping"
            className="w-full h-auto rounded-xl shadow-md"
          />
        </div>
      </div>
    </div>
  );
};

export default PrototypingComponent;
