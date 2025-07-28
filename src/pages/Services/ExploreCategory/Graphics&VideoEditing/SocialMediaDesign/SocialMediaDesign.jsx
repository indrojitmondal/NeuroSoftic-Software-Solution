import social3 from './Images/editing.jpg';

const SocialMediaDesign = () => (
  <div className="bg-white py-6 px-6">
    <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center">
      
      <div className="space-y-5">
        <h2 className="text-3xl font-bold text-[#1E88E5]">Social Media Visual Design</h2>
        <p className="text-gray-700 text-lg">Boost your online presence with scroll-stopping visuals designed for engagement on every platform.</p>
        <ul className="list-disc list-inside text-gray-600 space-y-2">
          <li>Instagram/Facebook banners</li>
          <li>Animated story designs</li>
          <li>Post templates & layouts</li>
          <li>Platform-optimized visuals</li>
        </ul>
      </div>
      <div className="w-full">
        <img src={social3} alt="Social Media Visuals" className="w-full rounded-xl shadow-md" />
      </div>
    </div>
  </div>
);

export default SocialMediaDesign;
