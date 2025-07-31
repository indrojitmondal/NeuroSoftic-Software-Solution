import React from 'react';
import CategoryHeadline from '../../../../components/ServicesCategoryHeadline/CategoryHeadline';
import NetworkingSupport from './NetworkingSupport';
import ModernNetworkSupport from './ModernNetworkSupport';
import ExpertNetworkingSupport from './ExpertNetworkingSupport';

const Networking = () => {
    return (
        <div>
             <CategoryHeadline heading={'Networking Support'}></CategoryHeadline>
             <NetworkingSupport></NetworkingSupport>
             <ModernNetworkSupport></ModernNetworkSupport>
             <ExpertNetworkingSupport></ExpertNetworkingSupport> 
        </div>
    );
};

export default Networking;