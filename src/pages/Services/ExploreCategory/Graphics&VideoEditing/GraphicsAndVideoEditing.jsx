import React from 'react';
import CategoryHeadline from '../../../../components/ServicesCategoryHeadline/CategoryHeadline';
import CreativeGraphicDesign from './CreativeGraphicDesign/CreativeGraphicDesign';
import VideoEditingPost from './VideoEditingPost/VideoEditingPost';
import SocialMediaDesign from './SocialMediaDesign/SocialMediaDesign';
import MotionGraphics from '../DesignAndDevelopment/MotionGraphics/MotionGraphics';

const GraphicsAndVideoEditing = () => {
    return (
        <div>
            <CategoryHeadline heading={'Graphics & Video Editing'}></CategoryHeadline>
            <CreativeGraphicDesign></CreativeGraphicDesign>
            <VideoEditingPost></VideoEditingPost>
            <SocialMediaDesign></SocialMediaDesign>
            <MotionGraphics></MotionGraphics>
            
        </div>
    );
};

export default GraphicsAndVideoEditing;