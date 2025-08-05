import React from 'react';
import Carousel from '../components/Carousel.jsx';
import MidBanner from "../components/MidBanner.jsx";
import Features from "../components/Features.jsx";

const Home = () => {
    return (
        <>
            <Carousel/>
            <MidBanner/>
            <Features/>
        </>

    );
};

export default Home;