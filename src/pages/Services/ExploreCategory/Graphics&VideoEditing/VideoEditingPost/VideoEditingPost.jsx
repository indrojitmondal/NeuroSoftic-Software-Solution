import videoEdit2 from './Images/editing.jpg';

const VideoEditingPost = () => (
  <div className="bg-white py-6 px-6">
    <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center">
      
    <div className="w-full order-2 md:order-1">
        <img src={videoEdit2} alt="Video Editing" className="w-full rounded-xl shadow-md" />
      </div>

      <div className="space-y-5 order-1 md:order-2">
        <h2 className="text-3xl font-bold text-[#1E88E5]">Video Editing & Post Production</h2>
        <p className="text-gray-700 text-lg">Bring your raw footage to life with engaging transitions, effects, and storytelling that resonates with your audience.</p>
        <ul className="list-disc list-inside text-gray-600 space-y-2">
          <li>Cutting, trimming, sequencing</li>
          <li>Color correction & grading</li>
          <li>Subtitles & overlays</li>
          <li>Sound syncing & enhancements</li>
        </ul>
      </div>

   
    </div>
  </div>
);

export default VideoEditingPost;
