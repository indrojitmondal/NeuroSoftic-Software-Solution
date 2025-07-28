import uiuxImage from './Images/uiUx.jpg'; // Replace with the actual image path

const UiUxDesignComponent = () => {
  return (
    <div className="bg-white py-3 px-6">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center">
        
        <div className="space-y-5">
          <h2 className="text-3xl font-bold text-[#1565C0]">
            UI/UX Design & Front-End Experience
          </h2>
          <p className="text-gray-700 text-lg">
            Elevate your digital presence through human-centered UI/UX designs that engage, convert, and retain users. We blend creativity with usability.
          </p>
          <ul className="list-disc list-inside text-gray-600 space-y-2">
            <li>Wireframes, mockups & prototyping</li>
            <li>Responsive & adaptive design implementation</li>
            <li>Figma, Adobe XD, Sketch-based workflows</li>
            <li>Accessibility & usability-focused layouts</li>
            <li>UI component libraries (Tailwind, Material UI, etc.)</li>
          </ul>
          <p className="text-gray-700">
            Ensure every pixel matters—design experiences, not just interfaces.
          </p>
        </div>

        <div className="w-full">
          <img
            src={uiuxImage}
            alt="UI/UX Design"
            className="w-full h-auto rounded-xl shadow-md"
          />
        </div>
      </div>
    </div>
  );
};

export default UiUxDesignComponent;
