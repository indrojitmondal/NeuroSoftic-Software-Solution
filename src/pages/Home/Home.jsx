import React from 'react';
import Hero from './Hero/Hero';
import AboutUs from './AboutUs/AboutUs';
import WhatWeDo from './WhatWeDo/WhatWeDo';

const Home = () => {
    return (
        <div>
              <Hero></Hero>
              <AboutUs></AboutUs>
              <WhatWeDo></WhatWeDo>
        </div>
    );
};

export default Home;