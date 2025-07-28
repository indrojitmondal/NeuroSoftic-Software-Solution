import contentImage from './Images/seo.jpg'; // Replace with valid path

const ContentMarketing = () => {
  return (
    <div className="bg-white py-6 px-6">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center">
        
      <div className="md:hidden space-y-5">
          <h2 className="text-3xl font-bold text-[#1E88E5]">Content Marketing & Strategy</h2>
          <p className="text-gray-700 text-lg">
            Engage audiences with informative, relevant, and high-quality content across platforms.
          </p>
          <ul className="list-disc list-inside text-gray-600 space-y-2">
            <li>Blog writing & editing</li>
            <li>SEO-optimized copywriting</li>
            <li>Editorial calendar planning</li>
            <li>Audience targeting & engagement</li>
          </ul>
        </div>

        <div className="w-full">
          <img src={contentImage} alt="Content Strategy" className="w-full rounded-xl shadow-md" />
        </div>
        <div className="hidden md:block space-y-5">
          <h2 className="text-3xl font-bold text-[#1E88E5]">Content Marketing & Strategy</h2>
          <p className="text-gray-700 text-lg">
            Engage audiences with informative, relevant, and high-quality content across platforms.
          </p>
          <ul className="list-disc list-inside text-gray-600 space-y-2">
            <li>Blog writing & editing</li>
            <li>SEO-optimized copywriting</li>
            <li>Editorial calendar planning</li>
            <li>Audience targeting & engagement</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default ContentMarketing;
