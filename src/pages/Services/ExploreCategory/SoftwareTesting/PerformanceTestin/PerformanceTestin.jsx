import performanceTestingImage from './Images/testing.jpg';

const PerformanceTesting = () => {
  return (
    <div className="bg-white py-3 px-6">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center">
       
      <div className="md:hidden space-y-5">
          <h2 className="text-3xl font-bold text-[#0D47A1]">
            Performance & Load Testing Services
          </h2>
          <p className="text-gray-700 text-lg">
            We simulate real-world traffic and monitor bottlenecks to ensure your application scales smoothly.
          </p>
          <ul className="list-disc list-inside text-gray-600 space-y-2">
            <li>Stress testing with JMeter & Gatling</li>
            <li>Server and database response monitoring</li>
            <li>Resource usage analysis</li>
            <li>Recommendations for scaling</li>
          </ul>
        </div>
        

        <div className="w-full">
          <img src={performanceTestingImage} alt="Performance Testing" className="w-full h-auto rounded-xl shadow-md" />
        </div>
        <div className="hidden md:block space-y-5">
          <h2 className="text-3xl font-bold text-[#0D47A1]">
            Performance & Load Testing Services
          </h2>
          <p className="text-gray-700 text-lg">
            We simulate real-world traffic and monitor bottlenecks to ensure your application scales smoothly.
          </p>
          <ul className="list-disc list-inside text-gray-600 space-y-2">
            <li>Stress testing with JMeter & Gatling</li>
            <li>Server and database response monitoring</li>
            <li>Resource usage analysis</li>
            <li>Recommendations for scaling</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default PerformanceTesting;
