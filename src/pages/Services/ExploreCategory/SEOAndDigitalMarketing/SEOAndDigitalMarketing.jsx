import React from 'react';
import CategoryHeadline from '../../../../components/ServicesCategoryHeadline/CategoryHeadline';
import SEOComponent from './SEOComponent/SEOComponent';
import ContentMarketing from './ContentMarketing/ContentMarketing';
import SocialMediaMarketing from './SocialMediaMarketing/SocialMediaMarketing';
import PPCMarketing from './PPCMarketing/PPCMarketing';

const SEOAndDigitalMarketing = () => {
    return (
        <div>
             <CategoryHeadline heading={'SEO & Digital Marketing'}></CategoryHeadline>
             <SEOComponent></SEOComponent>
             <ContentMarketing></ContentMarketing>
             <SocialMediaMarketing></SocialMediaMarketing>
             <PPCMarketing></PPCMarketing>
        </div>
    );
};

export default SEOAndDigitalMarketing;