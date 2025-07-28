import testimonialsImage from './Images/portfolio.jpg'; // Replace with actual path

const ClientTestimonials = () => {
  return (
    <div className="bg-white py-10 px-6">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center">
        
      <div className="md:hidden space-y-5">
          <h2 className="text-3xl font-bold text-[#0D47A1]">Client Testimonials & Case Studies</h2>
          <p className="text-gray-700 text-lg">
            Build trust by showcasing successful collaborations and real feedback from clients.
          </p>
          <ul className="list-disc list-inside text-gray-600 space-y-2">
            <li>Written and video testimonials</li>
            <li>Detailed project case studies</li>
            <li>Before & after project insights</li>
            <li>Client logos and ratings</li>
            <li>Quotes with visual emphasis</li>
          </ul>
        </div>
      
      <div className="w-full">
          <img
            src={testimonialsImage}
            alt="Client Testimonials"
            className="w-full h-auto rounded-xl shadow-md"
          />
        </div>

        <div className="hidden md:block space-y-5">
          <h2 className="text-3xl font-bold text-[#0D47A1]">Client Testimonials & Case Studies</h2>
          <p className="text-gray-700 text-lg">
            Build trust by showcasing successful collaborations and real feedback from clients.
          </p>
          <ul className="list-disc list-inside text-gray-600 space-y-2">
            <li>Written and video testimonials</li>
            <li>Detailed project case studies</li>
            <li>Before & after project insights</li>
            <li>Client logos and ratings</li>
            <li>Quotes with visual emphasis</li>
          </ul>
        </div>
        
      </div>
    </div>
  );
};

export default ClientTestimonials;
