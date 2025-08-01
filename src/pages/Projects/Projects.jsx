import React from 'react';
import HeadLine from '../../components/HeadLine/HeadLine';
import ProjectsContent from './ProjectsContent';

const Projects = () => {
    return (
        <div>
             <HeadLine heading={' Projects'} subHeading={'Explore our wide range of professional services crafted to meet your digital needs.'} ></HeadLine>
             <ProjectsContent></ProjectsContent>
        
        </div>
    );
};

export default Projects;