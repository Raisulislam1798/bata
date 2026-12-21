import React from 'react';
import Heroui from '../sneaker-studio-component/Heroui';
import MadeForMoving from '../sneaker-studio-component/MadeForMoving';
import BestSeller from '../component/BestSeller';
import Banner from '../sneaker-studio-component/Banner';
import Filter from '../sneaker-studio-component/Filter';
import StyleList from '../sneaker-studio-component/StyleList';
import OurBrands from '../component/OurBrands';
import SneakerJournal from '../sneaker-studio-component/SneakerJournal';

const SneakerStudio = () => {
    return (
        <div>
            <Heroui/>
            <Banner/>
            <MadeForMoving/>
            <BestSeller/>
            <Filter/>
            <StyleList/>
            <OurBrands/>
            <SneakerJournal/>
        </div>
    );
};

export default SneakerStudio;