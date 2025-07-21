import React from 'react';
import Header from '../../components/Header/Header';
import Navbar from '../../components/Navbar/Navbar';

const Root = ({children}) => {
    return (
        <div> 
            <Header></Header>
            <Navbar></Navbar>
            
        </div>
    );
};

export default Root;