import motion4 from './Images/uiUx.jpg';

const MotionGraphics = () => (
  <div className="bg-white py-6 px-6">
    <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center">
     
      <div className="w-full order-2 md:order-1">
        <img src={motion4} alt="Motion Graphics" className="w-full rounded-xl shadow-md" />
      </div>

      <div className="space-y-5 order-1 md:order-2">
        <h2 className="text-3xl font-bold text-[#1E88E5]">Motion Graphics & Animation</h2>
        <p className="text-gray-700 text-lg">Capture attention and communicate complex ideas with animated graphics that move your message.</p>
        <ul className="list-disc list-inside text-gray-600 space-y-2">
          <li>2D animation & transitions</li>
          <li>Explainer videos</li>
          <li>Title sequences & lower thirds</li>
          <li>Logo animation & intros</li>
        </ul>
      </div>
    </div>
  </div>
);

export default MotionGraphics;
