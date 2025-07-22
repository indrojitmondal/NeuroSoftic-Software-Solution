import React from 'react';
import Hero from './Hero/Hero';
import AboutUs from './AboutUs/AboutUs';
import WhatWeDo from './WhatWeDo/WhatWeDo';
import OurTechStack from './OurTechStack/OurTechStack';
import MissionVission from './MissionVission/MissionVission';

const Home = () => {
    return (
        <div>
              <Hero></Hero>
               <MissionVission></MissionVission>
              <AboutUs></AboutUs>
              <WhatWeDo></WhatWeDo>
              <OurTechStack></OurTechStack>
        </div>
    );
};

export default Home;