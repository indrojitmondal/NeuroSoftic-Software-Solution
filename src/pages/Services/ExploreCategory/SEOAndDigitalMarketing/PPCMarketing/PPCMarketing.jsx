import ppcImage from './Images/seo.jpg'; // Replace with valid path

const PPCMarketing = () => {
  return (
    <div className="bg-white py-6 px-6">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center">
       
      <div className="md:hidden space-y-5">
          <h2 className="text-3xl font-bold text-[#1E88E5]">Pay-Per-Click (PPC) & Google Ads</h2>
          <p className="text-gray-700 text-lg">
            Maximize ROI with data-driven ad campaigns across search engines and platforms.
          </p>
          <ul className="list-disc list-inside text-gray-600 space-y-2">
            <li>Google Ads setup & optimization</li>
            <li>Bidding strategy & conversion tracking</li>
            <li>Campaign A/B testing</li>
            <li>Budget control & performance reporting</li>
          </ul>
        </div>

        <div className="w-full">
          <img src={ppcImage} alt="PPC Ads" className="w-full rounded-xl shadow-md" />
        </div>
        <div className="hidden md:block space-y-5">
          <h2 className="text-3xl font-bold text-[#1E88E5]">Pay-Per-Click (PPC) & Google Ads</h2>
          <p className="text-gray-700 text-lg">
            Maximize ROI with data-driven ad campaigns across search engines and platforms.
          </p>
          <ul className="list-disc list-inside text-gray-600 space-y-2">
            <li>Google Ads setup & optimization</li>
            <li>Bidding strategy & conversion tracking</li>
            <li>Campaign A/B testing</li>
            <li>Budget control & performance reporting</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default PPCMarketing;
