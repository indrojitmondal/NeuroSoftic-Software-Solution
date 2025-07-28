import socialImage from './Images/seo.jpg'; // Replace with valid path

const SocialMediaMarketing = () => {
  return (
    <div className="bg-white py-6 px-6">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center">
       
        <div className="space-y-5">
          <h2 className="text-3xl font-bold text-[#1E88E5]">Social Media Marketing</h2>
          <p className="text-gray-700 text-lg">
            Drive brand awareness and customer loyalty with targeted social media campaigns.
          </p>
          <ul className="list-disc list-inside text-gray-600 space-y-2">
            <li>Facebook & Instagram marketing</li>
            <li>Engagement strategies</li>
            <li>Post scheduling & analytics</li>
            <li>Ad creation & A/B testing</li>
          </ul>
        </div>
        <div className="w-full">
          <img src={socialImage} alt="Social Media" className="w-full rounded-xl shadow-md" />
        </div>
      </div>
    </div>
  );
};

export default SocialMediaMarketing;
