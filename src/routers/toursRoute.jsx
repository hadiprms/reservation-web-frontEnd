import React from 'react';
import Header from "../components/sections/header/headerRoute";
import Tours from '../components/tour/toursPage';
import Footer from '../components/sections/footer/footer';

const ToursRouter = () => {

    return (
        <div>
            <Header/>
            <Tours/>
            <Footer/>
        </div>  
    );
};

export default ToursRouter;