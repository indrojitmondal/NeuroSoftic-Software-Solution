import React from 'react';
import CategoryHeadline from '../../../../components/ServicesCategoryHeadline/CategoryHeadline';
import ManualAutomatedTesting from './ManualAutomatedTesting/ManualAutomatedTesting';
import PerformanceTesting from './PerformanceTestin/PerformanceTestin';
import MobileQA from './MobileQA/MobileQA';
import SecurityTesting from './SecurityTesting/SecurityTesting';

const SoftwareTesting= () => {
    return (
        <div>
            <CategoryHeadline heading={'Software & QA Testing'}></CategoryHeadline>
            <ManualAutomatedTesting></ManualAutomatedTesting>
            <PerformanceTesting></PerformanceTesting>
            <MobileQA></MobileQA>
            <SecurityTesting></SecurityTesting>
        </div>
    );
};

export default SoftwareTesting;