import mlModelImage from './Images/1.png'; // Replace with actual path

const CustomMLModel = () => {
  return (
    <div className="bg-white py-3 px-6">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center">
       
        <div className="space-y-5">
          <h2 className="text-3xl font-bold text-[#0D47A1]">
            Custom Machine Learning Models for Your Use Case
          </h2>
          <p className="text-gray-700 text-lg">
            We design, train, and deploy ML models tailored to your domain—enabling intelligent automation, smart search, fraud detection, and more.
          </p>
          <ul className="list-disc list-inside text-gray-600 space-y-2">
            <li>Supervised & unsupervised learning</li>
            <li>Natural Language Processing (NLP)</li>
            <li>Computer Vision & OCR tasks</li>
            <li>Model deployment via FastAPI or Flask</li>
            <li>Monitoring & continuous model improvement</li>
          </ul>
          <p className="text-gray-700">
            Build smarter apps and automate decisions with our ML expertise.
          </p>
        </div>

        <div className="w-full">
          <img
            src={mlModelImage}
            alt="Machine Learning Development"
            className="w-full h-auto rounded-xl shadow-md"
          />
        </div>
      </div>
    </div>
  );
};

export default CustomMLModel;
