import { ScreenInfoPage } from '@/src/components/layout/ScreenInfo';
import { pregnancyData } from '@/src/data/pregnancy-data';
import React from 'react';

const AdoptionPage = () => {
    const data = pregnancyData.items[1];
    return (
        <ScreenInfoPage data={data} />
    )
}

export default AdoptionPage;