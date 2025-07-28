import seoImage from './Images/seo.jpg'; // Replace with valid path

const SEOComponent = () => {
  return (
    <div className="bg-white py-6 px-6">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center">
       
        <div className="space-y-5">
          <h2 className="text-3xl font-bold text-[#1E88E5]">Search Engine Optimization (SEO)</h2>
          <p className="text-gray-700 text-lg">
            Improve your website’s visibility and ranking on major search engines like Google.
          </p>
          <ul className="list-disc list-inside text-gray-600 space-y-2">
            <li>On-page & off-page SEO</li>
            <li>Keyword research & optimization</li>
            <li>Technical SEO audit & fixes</li>
            <li>Content SEO & backlink building</li>
          </ul>
        </div>

        <div className="w-full">
          <img src={seoImage} alt="SEO Optimization" className="w-full rounded-xl shadow-md" />
        </div>
      </div>
    </div>
  );
};

export default SEOComponent;
