import React from 'react';
import AboutUs from '../../Home/AboutUs/AboutUs';
import MissionVission from '../../Home/MissionVission/MissionVission';
import { Helmet } from 'react-helmet-async';
import OurTeam from '../OurTeam/OurTeam';

const About = () => {
    return (
        <div>
              <Helmet>
                <title>About US – Neurosoftic Software Solution</title>
            </Helmet>
              
              <MissionVission></MissionVission>
              <AboutUs></AboutUs>
              <OurTeam></OurTeam>
    
        </div>
    );
};

export default About;