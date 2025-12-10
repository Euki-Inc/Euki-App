import { ScreenInfoPage } from '@/src/components/layout/ScreenInfo';
import { pregnancyData } from '@/src/data/pregnancy-data';
import React from 'react';

const ParentingPage = () => {
    const data = pregnancyData.items[0];
    return (
        <ScreenInfoPage data={data} />
    )
}

export default ParentingPage;