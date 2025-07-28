import brandingImage from './Images/portfolio.jpg'; // Replace with actual path

const PersonalBranding = () => {
  return (
    <div className="bg-white py-3 px-6">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center">
        
      <div className="md:hidden space-y-5">
          <h2 className="text-3xl font-bold text-[#0D47A1]">Creative Personal Branding</h2>
          <p className="text-gray-700 text-lg">
            Create a unique online identity that represents who you are and what you stand for.
          </p>
          <ul className="list-disc list-inside text-gray-600 space-y-2">
            <li>Custom logo and visual identity</li>
            <li>Signature tagline and bio</li>
            <li>Consistent color palette and fonts</li>
            <li>SEO-friendly metadata</li>
            <li>Personal blog or story timeline</li>
          </ul>
        </div>
     
     
      <div className="w-full">
          <img
            src={brandingImage}
            alt="Personal Branding"
            className="w-full h-auto rounded-xl shadow-md"
          />
        </div>
        
        
        <div className="hidden md:block space-y-5">
          <h2 className="text-3xl font-bold text-[#0D47A1]">Creative Personal Branding</h2>
          <p className="text-gray-700 text-lg">
            Create a unique online identity that represents who you are and what you stand for.
          </p>
          <ul className="list-disc list-inside text-gray-600 space-y-2">
            <li>Custom logo and visual identity</li>
            <li>Signature tagline and bio</li>
            <li>Consistent color palette and fonts</li>
            <li>SEO-friendly metadata</li>
            <li>Personal blog or story timeline</li>
          </ul>
        </div>

       
      </div>
    </div>
  );
};

export default PersonalBranding;
