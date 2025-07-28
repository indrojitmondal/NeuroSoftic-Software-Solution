import researchImage from './Images/uiUx.jpg'; // Replace with actual image path

const UserResearchComponent = () => {
  return (
    <div className="bg-white py-3 px-6">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center">
        
      <div className="md:hidden space-y-5">
          <h2 className="text-3xl font-bold text-[#1565C0]">
            User Research & Persona Mapping
          </h2>
          <p className="text-gray-700 text-lg">
            Understand your users better with qualitative and quantitative insights. We create detailed personas and map user journeys to drive intuitive UX.
          </p>
          <ul className="list-disc list-inside text-gray-600 space-y-2">
            <li>Stakeholder interviews & surveys</li>
            <li>User behavior analytics & heatmaps</li>
            <li>Persona creation based on real data</li>
            <li>Customer journey mapping</li>
            <li>Problem & goal identification</li>
          </ul>
        </div>

        <div className="w-full">
          <img
            src={researchImage}
            alt="User Research"
            className="w-full h-auto rounded-xl shadow-md"
          />
        </div>

        <div className="hidden md:block space-y-5">
          <h2 className="text-3xl font-bold text-[#1565C0]">
            User Research & Persona Mapping
          </h2>
          <p className="text-gray-700 text-lg">
            Understand your users better with qualitative and quantitative insights. We create detailed personas and map user journeys to drive intuitive UX.
          </p>
          <ul className="list-disc list-inside text-gray-600 space-y-2">
            <li>Stakeholder interviews & surveys</li>
            <li>User behavior analytics & heatmaps</li>
            <li>Persona creation based on real data</li>
            <li>Customer journey mapping</li>
            <li>Problem & goal identification</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default UserResearchComponent;
