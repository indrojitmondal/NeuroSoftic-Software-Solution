import graphic1 from './Images/editing.jpg';

const CreativeGraphicDesign = () => (
  <div className="bg-white py-6 px-6">
    <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center">
     
      <div className="space-y-5">
        <h2 className="text-3xl font-bold text-[#1E88E5]">Creative Graphic Design Solutions</h2>
        <p className="text-gray-700 text-lg">We craft visual content that tells your story with impact—from social media posts to complete brand identities.</p>
        <ul className="list-disc list-inside text-gray-600 space-y-2">
          <li>Logo & brand identity</li>
          <li>Brochures, flyers & posters</li>
          <li>Business card design</li>
          <li>Infographics & custom illustrations</li>
        </ul>
      </div>
      <div className="w-full">
        <img src={graphic1} alt="Graphic Design" className="w-full rounded-xl shadow-md" />
      </div>
    </div>
  </div>
);

export default CreativeGraphicDesign;
