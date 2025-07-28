import aiAnalyticsImage from './Images/1.jpg'; // Replace with actual path

const AIPredictiveAnalytics = () => {
  return (
    <div className="bg-white py-3 px-6">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center">
        
      <div className="md:hidden space-y-5">
          <h2 className="text-3xl font-bold text-[#0D47A1]">
            AI-Powered Data Insights & Predictive Analytics
          </h2>
          <p className="text-gray-700 text-lg">
            Unlock valuable insights from raw data using AI algorithms tailored for your business case—whether it’s trend forecasting, behavior analysis, or smart recommendations.
          </p>
          <ul className="list-disc list-inside text-gray-600 space-y-2">
            <li>Data cleaning & feature engineering</li>
            <li>Regression, classification & clustering</li>
            <li>Real-time analytics dashboards</li>
            <li>Predictive models using TensorFlow / Scikit-learn</li>
            <li>Actionable insights from unstructured data</li>
          </ul>
          <p className="text-gray-700">
            Make faster and smarter decisions with data-driven predictions.
          </p>
        </div>
        
        <div className="w-full">
          <img
            src={aiAnalyticsImage}
            alt="AI Data Analytics"
            className="w-full h-auto rounded-xl shadow-md"
          />
        </div>
        <div className="hidden md:block space-y-5">
          <h2 className="text-3xl font-bold text-[#0D47A1]">
            AI-Powered Data Insights & Predictive Analytics
          </h2>
          <p className="text-gray-700 text-lg">
            Unlock valuable insights from raw data using AI algorithms tailored for your business case—whether it’s trend forecasting, behavior analysis, or smart recommendations.
          </p>
          <ul className="list-disc list-inside text-gray-600 space-y-2">
            <li>Data cleaning & feature engineering</li>
            <li>Regression, classification & clustering</li>
            <li>Real-time analytics dashboards</li>
            <li>Predictive models using TensorFlow / Scikit-learn</li>
            <li>Actionable insights from unstructured data</li>
          </ul>
          <p className="text-gray-700">
            Make faster and smarter decisions with data-driven predictions.
          </p>
        </div>
      </div>
    </div>
  );
};

export default AIPredictiveAnalytics;
