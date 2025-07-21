import React from 'react';
import Header from '../../components/Header/Header';
import Navbar from '../../components/Navbar/Navbar';
import Footer from '../../components/Footer/Footer';
import { Outlet } from 'react-router';

const Root = ({ children }) => {
    return (
        <div className='flex flex-col min-h-screen'>
            <Header></Header>
            <Navbar></Navbar>

            {/* Main content */}
            <main className="flex-1">
                <Outlet />
            </main>
            <Footer></Footer>

        </div>
    );
};

export default Root;


