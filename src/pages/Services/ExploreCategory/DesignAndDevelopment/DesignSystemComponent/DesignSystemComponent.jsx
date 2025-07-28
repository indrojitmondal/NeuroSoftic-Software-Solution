import designSystemImage from './Images/uiUx.jpg'; // Replace with actual image path

const DesignSystemComponent = () => {
  return (
    <div className="bg-white py-10 px-6">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center">
       
      <div className="md:hidden space-y-5">
          <h2 className="text-3xl font-bold text-[#1E88E5]">
            Design Systems & UI Component Libraries
          </h2>
          <p className="text-gray-700 text-lg">
            Bring consistency and scalability to your product design with centralized UI libraries and living design systems.
          </p>
          <ul className="list-disc list-inside text-gray-600 space-y-2">
            <li>Atomic design principles</li>
            <li>Reusable UI components</li>
            <li>Style guides & tokens</li>
            <li>Tailwind, Material UI, Bootstrap</li>
            <li>Figma component libraries</li>
          </ul>
        </div>

        <div className="w-full">
          <img
            src={designSystemImage}
            alt="Design System"
            className="w-full h-auto rounded-xl shadow-md"
          />
        </div>
        
        <div className="hidden md:block space-y-5">
          <h2 className="text-3xl font-bold text-[#1E88E5]">
            Design Systems & UI Component Libraries
          </h2>
          <p className="text-gray-700 text-lg">
            Bring consistency and scalability to your product design with centralized UI libraries and living design systems.
          </p>
          <ul className="list-disc list-inside text-gray-600 space-y-2">
            <li>Atomic design principles</li>
            <li>Reusable UI components</li>
            <li>Style guides & tokens</li>
            <li>Tailwind, Material UI, Bootstrap</li>
            <li>Figma component libraries</li>
          </ul>
        </div>

      </div>
    </div>
  );
};

export default DesignSystemComponent;
