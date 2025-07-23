import React from 'react';
import './mission.css'
const MissionVission = () => {
    return (
        <div className='mission-item -mt-10 border border-green-500 min-h-[500px] bg-fixed bg-cover text-white flex items-center'>


            <div className="max-w-7xl  mx-auto px-4 grid grid-cols-1 md:grid-cols-2  gap-8 text-center">
                {/* Mission */}
                <div className=''>
                    <h2 className="text-3xl font-bold mb-4">Our Mission</h2>
                    <p className="text-lg">
                        Our mission is to create innovative solutions that empower individuals and businesses to succeed. We strive to deliver exceptional value with cutting-edge technology, focusing on quality, collaboration, and continuous improvement.
                    </p>
                </div>

                {/* Vision */}
                <div>
                    <h2 className="text-3xl font-bold mb-4">Our Vision</h2>
                    <p className="text-lg">
                        Our vision is to lead the way in technological innovation, creating impactful solutions that drive progress and transform industries. We aim to inspire growth, foster creativity, and shape a future where technology enriches lives and businesses..
                    </p>
                </div>
            </div>


        </div>
    );
};

export default MissionVission;