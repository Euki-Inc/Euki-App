import { ScreenInfoPage } from '@/src/components/layout/ScreenInfo';
import { pregnancyData } from '@/src/data/pregnancy-data';
import React from 'react';

const MoreInfoPage = () => {
    const data = pregnancyData.items[4];
    return (
        <ScreenInfoPage data={data} />
    )
}

export default MoreInfoPage;