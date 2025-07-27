import React from 'react';
import CategoryHeadline from '../../../../components/ServicesCategoryHeadline/CategoryHeadline';
import DataScraping from './DataScraping/DataScraping';
import AIPredictiveAnalytics from './AIPredictiveAnalytics/AIPredictiveAnalytics';
import CustomMLModel from './CustomMLMode/CustomMLModel';
import AIChatbot from './AIChatbot/AIChatbot';

const AIAndML = () => {
    return (
        <div>
            <CategoryHeadline heading={'Data Scraping, AI & Machine Learning'}></CategoryHeadline>

            <DataScraping></DataScraping>
            <AIPredictiveAnalytics></AIPredictiveAnalytics>
            <CustomMLModel></CustomMLModel>
            <AIChatbot></AIChatbot>
        </div>
    );
};

export default AIAndML;