import React from 'react';
import HeadLine from '../../components/HeadLine/HeadLine';
import ProjectsContent from './ProjectsContent';
import NeurosofticHealthSystem from './NeurosofticHealthSystem';

const Projects = () => {
    return (
        <div>
             <HeadLine heading={' Projects'} subHeading={'Explore our wide range of professional services crafted to meet your digital needs.'} ></HeadLine>
             <ProjectsContent></ProjectsContent>
             <NeurosofticHealthSystem></NeurosofticHealthSystem>
        
        </div>
    );
};

export default Projects;