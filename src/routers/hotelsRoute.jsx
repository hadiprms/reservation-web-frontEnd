import React from 'react';
import Hotels from '../components/hotel/hotelsPage';
import Header from "../components/sections/header/headerRoute";

const HotelsRouter = () => {

    return (
        <div>
            <Header/>
            <Hotels/>
        </div>  
    );
};

export default HotelsRouter;