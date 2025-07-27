import React from 'react';
import CategoryHeadline from '../../../../components/ServicesCategoryHeadline/CategoryHeadline';
import PortfolioShowcase from './PortfolioShowcase/PortfolioShowcase';
import PersonalBranding from './PersonalBranding/PersonalBranding';
import InteractiveResume from './InteractiveResume/InteractiveResume';
import ClientTestimonials from './ClientTestimonials/ClientTestimonials';

const PortfolioWebsites = () => {
    return (
        <div>
            <CategoryHeadline heading={'Portfolio & Personal Websites'}></CategoryHeadline>
            <PortfolioShowcase></PortfolioShowcase>
            <PersonalBranding></PersonalBranding>
            <InteractiveResume></InteractiveResume>
            <ClientTestimonials></ClientTestimonials>
        </div>
    );
};

export default PortfolioWebsites;