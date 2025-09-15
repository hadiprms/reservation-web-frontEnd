import React from 'react';
import Hotels from '../components/hotel/hotelsPage';
import Header from "../components/sections/header/headerRoute";
import Footer from '../components/sections/footer/footer';

const HotelsRouter = () => {

    return (
        <div>
            <Header/>
            <Hotels/>
            <Footer/>
        </div>  
    );
};

export default HotelsRouter;