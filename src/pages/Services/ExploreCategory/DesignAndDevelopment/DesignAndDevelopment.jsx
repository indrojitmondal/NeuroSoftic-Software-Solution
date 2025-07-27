import React from 'react';
import CategoryHeadline from '../../../../components/ServicesCategoryHeadline/CategoryHeadline';
import UiUxDesignComponent from './UiUxDesignComponent/UiUxDesignComponent';
import UserResearchComponent from './UserResearchComponent/UserResearchComponent';
import PrototypingComponent from './PrototypingComponent/PrototypingComponent';
import DesignSystemComponent from './DesignSystemComponent/DesignSystemComponent';

const DesignAndDevelopment = () => {
    return (
        <div>
            <CategoryHeadline heading={'UI/UX Design & Development'}></CategoryHeadline>
            <UiUxDesignComponent></UiUxDesignComponent>
            <UserResearchComponent></UserResearchComponent>
            <PrototypingComponent></PrototypingComponent>
            <DesignSystemComponent></DesignSystemComponent>
        </div>
    );
};

export default DesignAndDevelopment;