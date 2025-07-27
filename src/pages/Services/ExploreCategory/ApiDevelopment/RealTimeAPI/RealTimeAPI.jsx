import React from 'react';
import realtimeApiImage from './Images/1.jpg'; // Replace with actual path

const RealTimeAPI = () => {
  return (
    <div className="bg-white py-3 px-6">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center">
        <div className="space-y-5">
          <h2 className="text-3xl font-bold text-[#0D47A1]">
            Real-Time API Solutions for Dynamic Applications
          </h2>
          <p className="text-gray-700 text-lg">
            Power your app with real-time capabilities. From live chat to dynamic dashboards, we build APIs that keep your data fast, interactive, and always in sync.
          </p>
          <ul className="list-disc list-inside text-gray-600 space-y-2">
            <li>WebSocket-based bi-directional communication</li>
            <li>Event-driven APIs using Socket.io or Firebase</li>
            <li>Live dashboards & push notifications</li>
            <li>Scalable server-sent events (SSE)</li>
            <li>Real-time tracking & updates</li>
          </ul>
          <p className="text-gray-700">
            Keep your users engaged and informed with APIs designed for instant interaction and live updates.
          </p>
        </div>

        <div className="w-full">
          <img
            src={realtimeApiImage}
            alt="Real-Time API"
            className="w-full h-auto rounded-xl shadow-md"
          />
        </div>
      </div>
    </div>
  );
};

export default RealTimeAPI;
